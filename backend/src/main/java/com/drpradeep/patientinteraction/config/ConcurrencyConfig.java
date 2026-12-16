package com.drpradeep.patientinteraction.config;

import jakarta.annotation.PreDestroy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

@Configuration
public class ConcurrencyConfig {

    private static final Logger logger = LoggerFactory.getLogger(ConcurrencyConfig.class);

    private ExecutorService clinicTaskExecutor;
    private ScheduledExecutorService clinicScheduledExecutor;

    @Bean(name = "clinicTaskExecutor")
    public ExecutorService clinicTaskExecutor() {
        ThreadFactory namedThreadFactory = new ThreadFactory() {
            private final AtomicInteger threadNumber = new AtomicInteger(1);

            @Override
            public Thread newThread(Runnable r) {
                Thread thread = new Thread(r, "clinic-worker-" + threadNumber.getAndIncrement());
                thread.setDaemon(true);
                return thread;
            }
        };

        this.clinicTaskExecutor = new ThreadPoolExecutor(
                4,
                8,
                60L,
                TimeUnit.SECONDS,
                new LinkedBlockingQueue<>(100),
                namedThreadFactory,
                new ThreadPoolExecutor.CallerRunsPolicy()
        );
        return this.clinicTaskExecutor;
    }

    @Bean(name = "clinicScheduledExecutor")
    public ScheduledExecutorService clinicScheduledExecutor() {
        ThreadFactory scheduledFactory = new ThreadFactory() {
            private final AtomicInteger threadNumber = new AtomicInteger(1);

            @Override
            public Thread newThread(Runnable r) {
                Thread thread = new Thread(r, "clinic-scheduler-" + threadNumber.getAndIncrement());
                thread.setDaemon(true);
                return thread;
            }
        };
        this.clinicScheduledExecutor = Executors.newSingleThreadScheduledExecutor(scheduledFactory);
        return this.clinicScheduledExecutor;
    }

    @PreDestroy
    public void shutdownExecutors() {
        shutdownGracefully(clinicTaskExecutor, "clinicTaskExecutor");
        shutdownGracefully(clinicScheduledExecutor, "clinicScheduledExecutor");
    }

    private void shutdownGracefully(ExecutorService executor, String name) {
        if (executor == null || executor.isShutdown()) {
            return;
        }
        logger.info("Initiating graceful shutdown for {}", name);
        executor.shutdown();
        try {
            if (!executor.awaitTermination(5, TimeUnit.SECONDS)) {
                logger.warn("{} did not terminate in 5s; forcing shutdownNow()", name);
                executor.shutdownNow();
            }
        } catch (InterruptedException ex) {
            Thread.currentThread().interrupt();
            executor.shutdownNow();
        }
    }
}
