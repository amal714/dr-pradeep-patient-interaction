package com.drpradeep.patientinteraction.config;

import com.drpradeep.patientinteraction.service.AiConcernService;
import com.drpradeep.patientinteraction.service.AiRateLimiter;
import com.drpradeep.patientinteraction.service.ClinicTelemetryService;
import com.drpradeep.patientinteraction.service.impl.AiConcernServiceImpl;
import com.drpradeep.patientinteraction.service.impl.DisabledAiConcernService;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.swagger.v3.oas.models.OpenAPI;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.springframework.boot.autoconfigure.AutoConfigurations;
import org.springframework.boot.test.context.FilteredClassLoader;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.cache.CacheManager;
import org.springframework.cache.concurrent.ConcurrentMapCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.web.client.RestClient;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

import static org.assertj.core.api.Assertions.assertThat;

@Timeout(15)
class ProfileAndConditionalConfigTest {

    private final ApplicationContextRunner contextRunner = new ApplicationContextRunner();

    @Nested
    @DisplayName("@Profile tests")
    class ProfileTests {

        @Test
        @DisplayName("dev profile activates DevStartupLogger and OpenApiConfig, but not ProdEnvironmentChecker")
        void devProfileActivatesDevBeans() {
            contextRunner
                    .withUserConfiguration(DevStartupLogger.class, ProdEnvironmentChecker.class, OpenApiConfig.class)
                    .withPropertyValues("spring.profiles.active=dev", "server.port=8080")
                    .run(context -> {
                        assertThat(context).hasSingleBean(DevStartupLogger.class);
                        assertThat(context).doesNotHaveBean(ProdEnvironmentChecker.class);
                        assertThat(context).hasSingleBean(OpenAPI.class);
                    });
        }

        @Test
        @DisplayName("prod profile activates ProdEnvironmentChecker, but not DevStartupLogger")
        void prodProfileActivatesProdBeans() {
            contextRunner
                    .withUserConfiguration(DevStartupLogger.class, ProdEnvironmentChecker.class, OpenApiConfig.class)
                    .withPropertyValues(
                            "spring.profiles.active=prod",
                            "app.openapi.enabled=false"
                    )
                    .run(context -> {
                        assertThat(context).hasSingleBean(ProdEnvironmentChecker.class);
                        assertThat(context).doesNotHaveBean(DevStartupLogger.class);
                        assertThat(context).doesNotHaveBean(OpenAPI.class);
                    });
        }

        @Test
        @DisplayName("test profile disables OpenApiConfig (@Profile('!test')) and DevStartupLogger")
        void testProfileExcludesNonTestBeans() {
            contextRunner
                    .withUserConfiguration(DevStartupLogger.class, ProdEnvironmentChecker.class, OpenApiConfig.class)
                    .withPropertyValues("spring.profiles.active=test")
                    .run(context -> {
                        assertThat(context).doesNotHaveBean(DevStartupLogger.class);
                        assertThat(context).doesNotHaveBean(ProdEnvironmentChecker.class);
                        assertThat(context).doesNotHaveBean(OpenAPI.class);
                    });
        }
    }

    @Nested
    @DisplayName("@ConditionalOnProperty, @ConditionalOnClass, @ConditionalOnMissingBean tests")
    class ConditionalAnnotationsTests {

        @Test
        @DisplayName("CorsConfig honors @ConditionalOnProperty, @ConditionalOnClass, and @ConditionalOnMissingBean")
        void corsConfigConditionals() {
            contextRunner
                    .withConfiguration(AutoConfigurations.of(CorsConfig.class))
                    .run(context -> assertThat(context).hasSingleBean(CorsFilter.class));

            contextRunner
                    .withConfiguration(AutoConfigurations.of(CorsConfig.class))
                    .withPropertyValues("app.cors.enabled=false")
                    .run(context -> assertThat(context).doesNotHaveBean(CorsFilter.class));

            contextRunner
                    .withUserConfiguration(CustomCorsBeanConfig.class)
                    .withConfiguration(AutoConfigurations.of(CorsConfig.class))
                    .run(context -> {
                        assertThat(context).hasSingleBean(CorsFilter.class);
                        assertThat(context.getBean(CorsFilter.class)).isSameAs(CustomCorsBeanConfig.CUSTOM_CORS_FILTER);
                    });

            contextRunner
                    .withConfiguration(AutoConfigurations.of(CorsConfig.class))
                    .withClassLoader(new FilteredClassLoader(CorsFilter.class))
                    .run(context -> assertThat(context).doesNotHaveBean(CorsConfig.class));
        }

        @Test
        @DisplayName("OpenApiConfig honors @ConditionalOnClass and @ConditionalOnMissingBean")
        void openApiConditionals() {
            contextRunner
                    .withUserConfiguration(CustomOpenApiConfig.class)
                    .withConfiguration(AutoConfigurations.of(OpenApiConfig.class))
                    .withPropertyValues("spring.profiles.active=dev")
                    .run(context -> {
                        assertThat(context).hasSingleBean(OpenAPI.class);
                        assertThat(context.getBean(OpenAPI.class).getInfo().getTitle()).isEqualTo("Custom API");
                    });

            contextRunner
                    .withConfiguration(AutoConfigurations.of(OpenApiConfig.class))
                    .withPropertyValues("spring.profiles.active=dev")
                    .withClassLoader(new FilteredClassLoader(OpenAPI.class))
                    .run(context -> assertThat(context).doesNotHaveBean(OpenApiConfig.class));
        }

        @Test
        @DisplayName("RedisCacheConfig provides ConcurrentMapCacheManager for simple cache, backs off on custom CacheManager, and checks Redis class presence")
        void cacheConfigConditionals() {
            contextRunner
                    .withConfiguration(AutoConfigurations.of(RedisCacheConfig.class))
                    .withPropertyValues("spring.cache.type=simple")
                    .run(context -> {
                        assertThat(context).hasSingleBean(CacheManager.class);
                        assertThat(context.getBean(CacheManager.class)).isInstanceOf(ConcurrentMapCacheManager.class);
                    });

            contextRunner
                    .withUserConfiguration(CustomCacheManagerConfig.class)
                    .withConfiguration(AutoConfigurations.of(RedisCacheConfig.class))
                    .withPropertyValues("spring.cache.type=simple")
                    .run(context -> {
                        assertThat(context).hasSingleBean(CacheManager.class);
                        assertThat(context.getBean(CacheManager.class).getCacheNames()).containsExactly("customCache");
                    });

            contextRunner
                    .withConfiguration(AutoConfigurations.of(RedisCacheConfig.class))
                    .withClassLoader(new FilteredClassLoader(RedisConnectionFactory.class))
                    .run(context -> assertThat(context).doesNotHaveBean(RedisCacheConfig.class));
        }

        @Test
        @DisplayName("ConcurrencyConfig & AiConfig honor @ConditionalOnProperty and @ConditionalOnMissingBean")
        void concurrencyAndRateLimiterConditionals() {
            contextRunner
                    .withConfiguration(AutoConfigurations.of(ConcurrencyConfig.class, AiConfig.class))
                    .run(context -> {
                        assertThat(context).hasBean("clinicTaskExecutor");
                        assertThat(context).hasBean("clinicScheduledExecutor");
                        assertThat(context).hasSingleBean(AiRateLimiter.class);
                    });

            contextRunner
                    .withConfiguration(AutoConfigurations.of(ConcurrencyConfig.class, AiConfig.class))
                    .withPropertyValues("app.ai.rate-limit.enabled=false")
                    .run(context -> {
                        assertThat(context).hasBean("clinicTaskExecutor");
                        assertThat(context).doesNotHaveBean(AiRateLimiter.class);
                    });

            contextRunner
                    .withUserConfiguration(CustomExecutorConfig.class)
                    .withConfiguration(AutoConfigurations.of(ConcurrencyConfig.class))
                    .run(context -> assertThat(context.getBean("clinicTaskExecutor"))
                            .isSameAs(CustomExecutorConfig.CUSTOM_EXECUTOR));
        }

        @Test
        @DisplayName("AiConcernService switches to DisabledAiConcernService when app.ai.enabled=false or RestClient is absent")
        void aiConcernServiceConditionals() {
            contextRunner
                    .withUserConfiguration(ObjectMapperConfig.class, ClinicTelemetryService.class, AiConcernServiceImpl.class)
                    .withConfiguration(AutoConfigurations.of(ConcurrencyConfig.class, AiConfig.class))
                    .withPropertyValues("app.ai.enabled=true")
                    .run(context -> {
                        assertThat(context).hasSingleBean(AiConcernService.class);
                        assertThat(context.getBean(AiConcernService.class)).isInstanceOf(AiConcernServiceImpl.class);
                    });

            contextRunner
                    .withUserConfiguration(ObjectMapperConfig.class, ClinicTelemetryService.class, AiConcernServiceImpl.class)
                    .withConfiguration(AutoConfigurations.of(ConcurrencyConfig.class, AiConfig.class))
                    .withPropertyValues("app.ai.enabled=false")
                    .run(context -> {
                        assertThat(context).hasSingleBean(AiConcernService.class);
                        assertThat(context.getBean(AiConcernService.class)).isInstanceOf(DisabledAiConcernService.class);
                        assertThat(context.getBean(AiConcernService.class).runDiagnostics().get("status"))
                                .isEqualTo("DISABLED");
                        assertThat(context.getBean(AiConcernService.class).processConcern(
                                new com.drpradeep.patientinteraction.dto.AiConcernRequest("test")).getReply())
                                .contains("disabled");
                    });

            contextRunner
                    .withUserConfiguration(ObjectMapperConfig.class, ClinicTelemetryService.class, AiConcernServiceImpl.class)
                    .withConfiguration(AutoConfigurations.of(ConcurrencyConfig.class, AiConfig.class))
                    .withClassLoader(new FilteredClassLoader(RestClient.class))
                    .run(context -> assertThat(context.getBean(AiConcernService.class))
                            .isInstanceOf(DisabledAiConcernService.class));
        }
    }

    @TestConfiguration
    static class CustomCorsBeanConfig {
        static final CorsFilter CUSTOM_CORS_FILTER = new CorsFilter(new UrlBasedCorsConfigurationSource());

        @Bean
        CorsFilter corsFilter() {
            return CUSTOM_CORS_FILTER;
        }
    }

    @TestConfiguration
    static class CustomOpenApiConfig {
        @Bean
        OpenAPI customOpenApi() {
            return new OpenAPI().info(new io.swagger.v3.oas.models.info.Info().title("Custom API"));
        }
    }

    @TestConfiguration
    static class CustomCacheManagerConfig {
        @Bean
        CacheManager cacheManager() {
            return new ConcurrentMapCacheManager("customCache");
        }
    }

    @TestConfiguration
    static class CustomExecutorConfig {
        static final ExecutorService CUSTOM_EXECUTOR = Executors.newSingleThreadExecutor(r -> {
            Thread t = new Thread(r, "custom-test-executor");
            t.setDaemon(true);
            return t;
        });

        @Bean(name = "clinicTaskExecutor", destroyMethod = "shutdown")
        ExecutorService clinicTaskExecutor() {
            return CUSTOM_EXECUTOR;
        }
    }

    @TestConfiguration
    static class ObjectMapperConfig {
        @Bean
        ObjectMapper objectMapper() {
            return new ObjectMapper();
        }
    }
}
