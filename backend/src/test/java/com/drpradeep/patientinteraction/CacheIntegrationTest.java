package com.drpradeep.patientinteraction;

import com.drpradeep.patientinteraction.config.RedisCacheConfig;
import com.drpradeep.patientinteraction.dto.DoctorInfoResponse;
import com.drpradeep.patientinteraction.dto.DoctorStatsDto;
import com.drpradeep.patientinteraction.service.DoctorService;
import com.drpradeep.patientinteraction.service.PublicInfoService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.test.context.ActiveProfiles;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@ActiveProfiles("test")
public class CacheIntegrationTest {

    @Autowired
    private CacheManager cacheManager;

    @Autowired
    private PublicInfoService publicInfoService;

    @Autowired
    private DoctorService doctorService;

    @Autowired
    private RedisCacheConfig redisCacheConfig;

    @Test
    @DisplayName("Verify cache error handler gracefully handles Redis connection failures without throwing exception")
    void testCacheErrorHandlerResilience() {
        org.springframework.cache.interceptor.CacheErrorHandler errorHandler = redisCacheConfig.errorHandler();
        assertThat(errorHandler).isNotNull();

        // Simulating a Redis connection error on get/put/evict/clear should not throw runtime exceptions
        RuntimeException simulatedRedisError = new RuntimeException("Unable to connect to Redis: connection refused");

        org.junit.jupiter.api.Assertions.assertDoesNotThrow(() -> {
            errorHandler.handleCacheGetError(simulatedRedisError, null, "testKey");
            errorHandler.handleCachePutError(simulatedRedisError, null, "testKey", "testValue");
            errorHandler.handleCacheEvictError(simulatedRedisError, null, "testKey");
            errorHandler.handleCacheClearError(simulatedRedisError, null);
        });
    }

    @Test
    @DisplayName("Verify doctor info is cached in CacheManager on first call")
    void testDoctorInfoCaching() {
        Cache doctorInfoCache = cacheManager.getCache(RedisCacheConfig.CACHE_DOCTOR_INFO);
        assertThat(doctorInfoCache).isNotNull();

        // Initially clear cache to verify cold call
        doctorInfoCache.clear();

        DoctorInfoResponse response1 = publicInfoService.getDoctorInfo();
        assertThat(response1).isNotNull();
        assertThat(response1.getName()).isEqualTo("Dr. Pradeep V.R.");

        // Verify value is now cached in cacheManager
        Cache.ValueWrapper cachedWrapper = doctorInfoCache.get("public_doctor_profile");
        assertThat(cachedWrapper).isNotNull();
        assertThat(cachedWrapper.get()).isInstanceOf(DoctorInfoResponse.class);
        DoctorInfoResponse cachedResponse = (DoctorInfoResponse) cachedWrapper.get();
        assertThat(cachedResponse.getSpecialty()).isEqualTo("Nephrology & Renal Medicine");

        // Second call should return identical cached data
        DoctorInfoResponse response2 = publicInfoService.getDoctorInfo();
        assertThat(response2).isEqualTo(response1);
    }

    @Test
    @DisplayName("Verify doctor stats caching and presence in CacheManager")
    void testDoctorStatsCaching() {
        Cache statsCache = cacheManager.getCache(RedisCacheConfig.CACHE_DOCTOR_STATS);
        assertThat(statsCache).isNotNull();

        DoctorStatsDto stats1 = doctorService.getStats();
        assertThat(stats1).isNotNull();

        Cache.ValueWrapper cachedStats = statsCache.get("overview_stats");
        assertThat(cachedStats).isNotNull();
        assertThat(cachedStats.get()).isInstanceOf(DoctorStatsDto.class);
    }
}
