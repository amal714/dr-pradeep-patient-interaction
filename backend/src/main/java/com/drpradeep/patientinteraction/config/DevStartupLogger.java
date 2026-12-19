package com.drpradeep.patientinteraction.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

@Component
@Profile("dev")
@ConditionalOnProperty(name = "app.dev.banner.enabled", havingValue = "true", matchIfMissing = true)
public class DevStartupLogger implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DevStartupLogger.class);

    @Value("${server.port:8080}")
    private String serverPort;

    @Override
    public void run(String... args) {
        logger.info("=== [DEV PROFILE ACTIVE] Patient Interaction API running on port {} ===", serverPort);
        logger.info("Swagger UI : http://localhost:{}/swagger-ui.html", serverPort);
        logger.info("H2 Console : http://localhost:{}/h2-console (jdbc:h2:mem:patientdb)", serverPort);
    }
}
