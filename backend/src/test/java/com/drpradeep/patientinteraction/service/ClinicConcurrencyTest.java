package com.drpradeep.patientinteraction.service;

import com.drpradeep.patientinteraction.config.ConcurrencyConfig;
import com.drpradeep.patientinteraction.controller.AiConcernController;
import com.drpradeep.patientinteraction.dto.AiConcernRequest;
import com.drpradeep.patientinteraction.exception.GlobalExceptionHandler;
import com.drpradeep.patientinteraction.exception.RateLimitExceededException;
import org.junit.jupiter.api.*;
import org.springframework.http.MediaType;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.mock;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class ClinicConcurrencyTest {

    private ConcurrencyConfig concurrencyConfig;
    private ExecutorService taskExecutor;
    private ScheduledExecutorService scheduledExecutor;

    @BeforeEach
    void setUp() {
        concurrencyConfig = new ConcurrencyConfig();
        taskExecutor = concurrencyConfig.clinicTaskExecutor();
        scheduledExecutor = concurrencyConfig.clinicScheduledExecutor();
    }

    @AfterEach
    void tearDown() {
        concurrencyConfig.shutdownExecutors();
    }

    @Test
    @DisplayName("ConcurrencyConfig should create named daemon threads and shut down cleanly")
    void executorNamesThreadsAndShutsDownGracefully() throws Exception {
        Future<String> threadNameFuture = taskExecutor.submit(() -> Thread.currentThread().getName());
        String workerName = threadNameFuture.get(3, TimeUnit.SECONDS);
        assertTrue(workerName.startsWith("clinic-worker-"));

        Future<String> schedulerNameFuture = scheduledExecutor.submit(() -> Thread.currentThread().getName());
        String schedulerName = schedulerNameFuture.get(3, TimeUnit.SECONDS);
        assertTrue(schedulerName.startsWith("clinic-scheduler-"));

        concurrencyConfig.shutdownExecutors();
        assertTrue(taskExecutor.isShutdown());
        assertTrue(scheduledExecutor.isShutdown());
    }

    @Test
    @DisplayName("ClinicTelemetryService should safely aggregate concurrent AI, query, and doctor events")
    void telemetryServiceIsThreadSafeUnderConcurrentLoad() throws Exception {
        ClinicTelemetryService telemetry = new ClinicTelemetryService(taskExecutor);

        int threadCount = 16;
        int iterationsPerThread = 10;
        CountDownLatch startLatch = new CountDownLatch(1);
        CountDownLatch doneLatch = new CountDownLatch(threadCount);
        List<CompletableFuture<Void>> asyncFutures = new CopyOnWriteArrayList<>();

        for (int t = 0; t < threadCount; t++) {
            final int workerId = t;
            taskExecutor.submit(() -> {
                try {
                    startLatch.await();
                    for (int i = 0; i < iterationsPerThread; i++) {
                        asyncFutures.add(telemetry.recordAiConcernEventAsync(i % 2 == 0, true, "gemini-3.8-flash"));
                        asyncFutures.add(telemetry.recordQuerySubmittedAsync((long) workerId * 100 + i, "Patient" + workerId));
                        asyncFutures.add(telemetry.recordDoctorResponseAsync((long) workerId * 100 + i, "Dr. Pradeep"));
                    }
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                } finally {
                    doneLatch.countDown();
                }
            });
        }

        startLatch.countDown();
        assertTrue(doneLatch.await(10, TimeUnit.SECONDS));
        CompletableFuture.allOf(asyncFutures.toArray(new CompletableFuture[0])).get(10, TimeUnit.SECONDS);

        Map<String, Object> snapshot = telemetry.getSnapshot();
        long expected = (long) threadCount * iterationsPerThread;
        assertAll(
                () -> assertEquals(expected, snapshot.get("totalAiRequests")),
                () -> assertEquals(expected, snapshot.get("successfulAiResponses")),
                () -> assertEquals(expected / 2, snapshot.get("emergencyAlertsTriggered")),
                () -> assertEquals(expected, snapshot.get("queriesSubmitted")),
                () -> assertEquals(expected, snapshot.get("doctorResponsesDelivered")),
                () -> assertEquals(25, telemetry.getRecentAuditEvents().size()),
                () -> assertNotNull(snapshot.get("executorPool"))
        );
    }

    @Test
    @DisplayName("AiRateLimiter should enforce exact per-client cap across concurrent threads and evict expired windows")
    void rateLimiterEnforcesCapUnderConcurrency() throws Exception {
        AiRateLimiter rateLimiter = new AiRateLimiter(scheduledExecutor);
        ReflectionTestUtils.setField(rateLimiter, "maxRequestsPerWindow", 5);
        ReflectionTestUtils.setField(rateLimiter, "windowDurationMs", 5000L);

        int callers = 12;
        CountDownLatch startLatch = new CountDownLatch(1);
        CountDownLatch doneLatch = new CountDownLatch(callers);
        AtomicInteger allowedCount = new AtomicInteger(0);
        AtomicInteger rejectedCount = new AtomicInteger(0);

        for (int i = 0; i < callers; i++) {
            taskExecutor.submit(() -> {
                try {
                    startLatch.await();
                    rateLimiter.checkAllowed("10.0.0.1");
                    allowedCount.incrementAndGet();
                } catch (RateLimitExceededException ex) {
                    rejectedCount.incrementAndGet();
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                } finally {
                    doneLatch.countDown();
                }
            });
        }

        startLatch.countDown();
        assertTrue(doneLatch.await(5, TimeUnit.SECONDS));
        assertEquals(5, allowedCount.get());
        assertEquals(7, rejectedCount.get());

        // Different client key has its own independent window
        assertDoesNotThrow(() -> rateLimiter.checkAllowed("10.0.0.2"));
        assertEquals(2, rateLimiter.trackedClientCount());

        // Force window expiration threshold to 0ms to verify eviction works cleanly
        ReflectionTestUtils.setField(rateLimiter, "windowDurationMs", 0L);
        Thread.sleep(10);
        int evicted = rateLimiter.evictExpiredWindows();
        assertEquals(2, evicted);
        assertEquals(0, rateLimiter.trackedClientCount());
    }

    @Test
    @DisplayName("AiConcernController should return 429 Too Many Requests via GlobalExceptionHandler when rate limit exceeded")
    void controllerReturns429WhenRateLimited() throws Exception {
        AiConcernService aiService = mock(AiConcernService.class);
        UserService userService = mock(UserService.class);
        AiRateLimiter rateLimiter = new AiRateLimiter(scheduledExecutor);
        ReflectionTestUtils.setField(rateLimiter, "maxRequestsPerWindow", 1);
        ReflectionTestUtils.setField(rateLimiter, "windowDurationMs", 60_000L);

        MockMvc mockMvc = MockMvcBuilders
                .standaloneSetup(new AiConcernController(aiService, userService, rateLimiter))
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();

        String body = "{\"prompt\":\"Explain serum creatinine\"}";

        mockMvc.perform(post("/api/public/ai/clear-concerns")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk());

        mockMvc.perform(post("/api/public/ai/clear-concerns")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isTooManyRequests())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.status").value(429));
    }
}
