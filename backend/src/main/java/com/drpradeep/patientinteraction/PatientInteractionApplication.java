package com.drpradeep.patientinteraction;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories(basePackages = "com.drpradeep.patientinteraction.repository")
public class PatientInteractionApplication {

    public static void main(String[] args) {
        SpringApplication.run(PatientInteractionApplication.class, args);
    }
}
