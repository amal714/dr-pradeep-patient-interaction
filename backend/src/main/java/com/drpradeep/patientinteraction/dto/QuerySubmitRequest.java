package com.drpradeep.patientinteraction.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class QuerySubmitRequest {

    @NotBlank(message = "Subject is required")
    @Size(min = 3, max = 200, message = "Subject must be between 3 and 200 characters")
    private String subject;

    @NotBlank(message = "Description of your health issue is required")
    @Size(min = 10, max = 4000, message = "Please provide details between 10 and 4000 characters")
    private String description;

    @Size(max = 100, message = "Symptoms duration must be at most 100 characters")
    private String symptomsDuration;

    @Size(max = 1000, message = "Current medications text must be at most 1000 characters")
    private String currentMedications;

    public QuerySubmitRequest() {
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getSymptomsDuration() {
        return symptomsDuration;
    }

    public void setSymptomsDuration(String symptomsDuration) {
        this.symptomsDuration = symptomsDuration;
    }

    public String getCurrentMedications() {
        return currentMedications;
    }

    public void setCurrentMedications(String currentMedications) {
        this.currentMedications = currentMedications;
    }
}
