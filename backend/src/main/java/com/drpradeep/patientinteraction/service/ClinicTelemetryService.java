package com.drpradeep.patientinteraction.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.locks.ReentrantLock;

@Service
public class ClinicTelemetryService {

    private static final Logger logger = LoggerFactory.getLogger(ClinicTelemetryService.class);
    private static final int MAX_RECENT_EVENTS = 25;

    private final ExecutorService taskExecutor;

    private final AtomicLong totalAiRequests = new AtomicLong(0);
    private final AtomicLong successfulAiResponses = new AtomicLong(0);
    private final AtomicLong failedAiResponses = new AtomicLong(0);
    private final AtomicLong emergencyAlertsTriggered = new AtomicLong(0);
    private final AtomicLong queriesSubmitted = new AtomicLong(0);
    private final AtomicLong doctorResponsesDelivered = new AtomicLong(0);

    private final ConcurrentHashMap<String, AtomicLong> modelSuccessCounts = new ConcurrentHashMap<>();
    private final Deque<String> recentAuditEvents = new ArrayDeque<>();
    private final ReentrantLock auditEventsLock = new ReentrantLock();

    public ClinicTelemetryService(@Qualifier("clinicTaskExecutor") ExecutorService taskExecutor) {
        this.taskExecutor = taskExecutor;
    }

    public CompletableFuture<Void> recordAiConcernEventAsync(boolean emergency, boolean success, String modelUsed) {
        totalAiRequests.incrementAndGet();
        if (emergency) {
            emergencyAlertsTriggered.incrementAndGet();
        }
        if (success) {
            successfulAiResponses.incrementAndGet();
            if (modelUsed != null && !modelUsed.isBlank()) {
                modelSuccessCounts.computeIfAbsent(modelUsed, k -> new AtomicLong(0)).incrementAndGet();
            }
        } else {
            failedAiResponses.incrementAndGet();
        }

        String summary = String.format("AI_CONCERN [success=%s, emergency=%s, model=%s]",
                success, emergency, modelUsed != null ? modelUsed : "none");
        return dispatchAuditEventAsync(summary);
    }

    public CompletableFuture<Void> recordQuerySubmittedAsync(Long queryId, String patientName) {
        queriesSubmitted.incrementAndGet();
        String summary = String.format("QUERY_SUBMITTED [queryId=%s, patient=%s]", queryId, patientName);
        return dispatchAuditEventAsync(summary);
    }

    public CompletableFuture<Void> recordDoctorResponseAsync(Long queryId, String doctorName) {
        doctorResponsesDelivered.incrementAndGet();
        String summary = String.format("DOCTOR_RESPONDED [queryId=%s, doctor=%s]", queryId, doctorName);
        return dispatchAuditEventAsync(summary);
    }

    private CompletableFuture<Void> dispatchAuditEventAsync(String eventSummary) {
        return CompletableFuture.runAsync(() -> {
            String entry = Instant.now() + " [" + Thread.currentThread().getName() + "] " + eventSummary;
            auditEventsLock.lock();
            try {
                recentAuditEvents.addFirst(entry);
                while (recentAuditEvents.size() > MAX_RECENT_EVENTS) {
                    recentAuditEvents.removeLast();
                }
            } finally {
                auditEventsLock.unlock();
            }
            logger.debug("Async clinic audit recorded: {}", entry);
        }, taskExecutor);
    }

    public Map<String, Object> getSnapshot() {
        Map<String, Object> snapshot = new LinkedHashMap<>();
        snapshot.put("totalAiRequests", totalAiRequests.get());
        snapshot.put("successfulAiResponses", successfulAiResponses.get());
        snapshot.put("failedAiResponses", failedAiResponses.get());
        snapshot.put("emergencyAlertsTriggered", emergencyAlertsTriggered.get());
        snapshot.put("queriesSubmitted", queriesSubmitted.get());
        snapshot.put("doctorResponsesDelivered", doctorResponsesDelivered.get());

        Map<String, Long> perModelUsage = new LinkedHashMap<>();
        modelSuccessCounts.forEach((model, count) -> perModelUsage.put(model, count.get()));
        snapshot.put("modelSuccessCounts", perModelUsage);
        auditEventsLock.lock();
        try {
            snapshot.put("recentEventsCount", recentAuditEvents.size());
        } finally {
            auditEventsLock.unlock();
        }

        if (taskExecutor instanceof ThreadPoolExecutor pool) {
            Map<String, Object> poolStats = new LinkedHashMap<>();
            poolStats.put("activeThreads", pool.getActiveCount());
            poolStats.put("poolSize", pool.getPoolSize());
            poolStats.put("corePoolSize", pool.getCorePoolSize());
            poolStats.put("maxPoolSize", pool.getMaximumPoolSize());
            poolStats.put("queuedTasks", pool.getQueue().size());
            poolStats.put("completedTasks", pool.getCompletedTaskCount());
            snapshot.put("executorPool", poolStats);
        }
        return snapshot;
    }

    public List<String> getRecentAuditEvents() {
        auditEventsLock.lock();
        try {
            return new ArrayList<>(recentAuditEvents);
        } finally {
            auditEventsLock.unlock();
        }
    }
}
