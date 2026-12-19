package com.drpradeep.patientinteraction.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

@Component
@Profile("prod")
@ConditionalOnProperty(name = "app.prod.security-check.enabled", havingValue = "true", matchIfMissing = true)
public class ProdEnvironmentChecker implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(ProdEnvironmentChecker.class);

    private static final String DEFAULT_JWT_SECRET =
            "DrPradeepPatientInteractionSecureJwtSecretKeyMustBeAtLeast256BitsLong2026";

    @Value("${app.jwt.secret:}")
    private String jwtSecret;

    @Value("${app.seed.doctor.password:}")
    private String doctorPassword;

    @Override
    public void run(String... args) {
        if (DEFAULT_JWT_SECRET.equals(jwtSecret)) {
            logger.warn("[PROD SECURITY CHECK] Default JWT_SECRET is in use. Set a strong JWT_SECRET in production.");
        }
        if ("password".equals(doctorPassword)) {
            logger.warn("[PROD SECURITY CHECK] Default DOCTOR_ADMIN_PASSWORD is in use. Rotate it for production.");
        }
    }
}
