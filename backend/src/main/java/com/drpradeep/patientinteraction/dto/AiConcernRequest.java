package com.drpradeep.patientinteraction.dto;

import jakarta.validation.constraints.NotBlank;
import java.util.ArrayList;
import java.util.List;

public class AiConcernRequest {

    @NotBlank(message = "Prompt cannot be empty")
    private String prompt;

    private List<AiChatMessageDto> history = new ArrayList<>();

    private Integer patientAge;
    private String patientGender;
    private String knownCondition;

    public AiConcernRequest() {
    }

    public AiConcernRequest(String prompt) {
        this.prompt = prompt;
    }

    public String getPrompt() {
        return prompt;
    }

    public void setPrompt(String prompt) {
        this.prompt = prompt;
    }

    public List<AiChatMessageDto> getHistory() {
        return history;
    }

    public void setHistory(List<AiChatMessageDto> history) {
        this.history = history != null ? history : new ArrayList<>();
    }

    public Integer getPatientAge() {
        return patientAge;
    }

    public void setPatientAge(Integer patientAge) {
        this.patientAge = patientAge;
    }

    public String getPatientGender() {
        return patientGender;
    }

    public void setPatientGender(String patientGender) {
        this.patientGender = patientGender;
    }

    public String getKnownCondition() {
        return knownCondition;
    }

    public void setKnownCondition(String knownCondition) {
        this.knownCondition = knownCondition;
    }
}
