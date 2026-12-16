package com.drpradeep.patientinteraction.service;

import com.drpradeep.patientinteraction.exception.RateLimitExceededException;
import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.locks.ReentrantLock;

@Service
public class AiRateLimiter {

    private static final Logger logger = LoggerFactory.getLogger(AiRateLimiter.class);

    private final ScheduledExecutorService scheduledExecutor;
    private final ConcurrentHashMap<String, ClientWindow> clientWindows = new ConcurrentHashMap<>();

    @Value("${app.ai.rate-limit.max-requests:60}")
    private int maxRequestsPerWindow = 60;

    @Value("${app.ai.rate-limit.window-ms:60000}")
    private long windowDurationMs = 60_000L;

    public AiRateLimiter(@Qualifier("clinicScheduledExecutor") ScheduledExecutorService scheduledExecutor) {
        this.scheduledExecutor = scheduledExecutor;
    }

    @PostConstruct
    void startCleanupScheduler() {
        scheduledExecutor.scheduleAtFixedRate(
                this::evictExpiredWindows,
                windowDurationMs,
                windowDurationMs,
                TimeUnit.MILLISECONDS
        );
    }

    public void checkAllowed(String clientKey) {
        String key = (clientKey == null || clientKey.isBlank()) ? "anonymous" : clientKey;
        long now = System.currentTimeMillis();

        ClientWindow window = clientWindows.computeIfAbsent(key, k -> new ClientWindow(now));
        boolean allowed = window.tryAcquire(now, windowDurationMs, maxRequestsPerWindow);
        if (!allowed) {
            logger.warn("AI rate limit exceeded for client '{}'", key);
            throw new RateLimitExceededException(
                    "Too many AI requests. Please wait a minute before asking another question."
            );
        }
    }

    public int evictExpiredWindows() {
        long now = System.currentTimeMillis();
        int removed = 0;
        for (var entry : clientWindows.entrySet()) {
            if (entry.getValue().isExpired(now, windowDurationMs * 2)) {
                if (clientWindows.remove(entry.getKey(), entry.getValue())) {
                    removed++;
                }
            }
        }
        if (removed > 0) {
            logger.debug("Evicted {} expired AI rate limiter windows", removed);
        }
        return removed;
    }

    public int trackedClientCount() {
        return clientWindows.size();
    }

    private static final class ClientWindow {
        private final ReentrantLock lock = new ReentrantLock();
        private long windowStartMs;
        private int count;

        private ClientWindow(long windowStartMs) {
            this.windowStartMs = windowStartMs;
            this.count = 0;
        }

        private boolean tryAcquire(long nowMs, long windowDurationMs, int maxRequests) {
            lock.lock();
            try {
                if (nowMs - windowStartMs >= windowDurationMs) {
                    windowStartMs = nowMs;
                    count = 0;
                }
                if (count >= maxRequests) {
                    return false;
                }
                count++;
                return true;
            } finally {
                lock.unlock();
            }
        }

        private boolean isExpired(long nowMs, long expiryThresholdMs) {
            lock.lock();
            try {
                return (nowMs - windowStartMs) >= expiryThresholdMs;
            } finally {
                lock.unlock();
            }
        }
    }
}
