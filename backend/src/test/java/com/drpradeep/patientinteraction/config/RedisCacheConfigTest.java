package com.drpradeep.patientinteraction.config;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.redis.cache.RedisCacheManager;
import org.springframework.data.redis.connection.RedisConnectionFactory;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class RedisCacheConfigTest {

    @Mock
    private RedisConnectionFactory redisConnectionFactory;

    @Test
    @DisplayName("Should build RedisCacheManager with preconfigured cache names")
    void buildsRedisCacheManagerWithExpectedCaches() {
        RedisCacheConfig config = new RedisCacheConfig();
        RedisCacheManager manager = config.redisCacheManager(redisConnectionFactory);
        manager.afterPropertiesSet();

        assertAll(
                () -> assertNotNull(manager),
                () -> assertTrue(manager.getCacheNames().contains(RedisCacheConfig.CACHE_DOCTOR_INFO)),
                () -> assertTrue(manager.getCacheNames().contains(RedisCacheConfig.CACHE_DOCTOR_STATS)),
                () -> assertTrue(manager.getCacheNames().contains(RedisCacheConfig.CACHE_PATIENT_QUERIES)),
                () -> assertTrue(manager.getCacheNames().contains(RedisCacheConfig.CACHE_SINGLE_QUERY))
        );
    }
}
