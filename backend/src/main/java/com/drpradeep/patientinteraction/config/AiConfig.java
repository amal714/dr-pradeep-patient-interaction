package com.drpradeep.patientinteraction.config;

import com.drpradeep.patientinteraction.service.AiConcernService;
import com.drpradeep.patientinteraction.service.AiRateLimiter;
import com.drpradeep.patientinteraction.service.impl.DisabledAiConcernService;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.concurrent.ScheduledExecutorService;

@Configuration
public class AiConfig {

    @Bean
    @ConditionalOnProperty(name = "app.ai.rate-limit.enabled", havingValue = "true", matchIfMissing = true)
    @ConditionalOnMissingBean(AiRateLimiter.class)
    public AiRateLimiter aiRateLimiter(@Qualifier("clinicScheduledExecutor") ScheduledExecutorService scheduledExecutor) {
        return new AiRateLimiter(scheduledExecutor);
    }

    @Bean
    @ConditionalOnMissingBean(AiConcernService.class)
    public AiConcernService disabledAiConcernService() {
        return new DisabledAiConcernService();
    }
}
