package com.drpradeep.patientinteraction.dto;

import com.drpradeep.patientinteraction.entity.QueryStatus;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class PatientQueryDto {

    private Long id;
    private Long patientId;
    private String patientName;
    private String patientMobile;
    private Integer patientAge;
    private String patientPlace;
    private String patientGender;
    private String subject;
    private String description;
    private String symptomsDuration;
    private String currentMedications;
    private QueryStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<QueryResponseDto> responses = new ArrayList<>();

    public PatientQueryDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getPatientId() {
        return patientId;
    }

    public void setPatientId(Long patientId) {
        this.patientId = patientId;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public String getPatientMobile() {
        return patientMobile;
    }

    public void setPatientMobile(String patientMobile) {
        this.patientMobile = patientMobile;
    }

    public Integer getPatientAge() {
        return patientAge;
    }

    public void setPatientAge(Integer patientAge) {
        this.patientAge = patientAge;
    }

    public String getPatientPlace() {
        return patientPlace;
    }

    public void setPatientPlace(String patientPlace) {
        this.patientPlace = patientPlace;
    }

    public String getPatientGender() {
        return patientGender;
    }

    public void setPatientGender(String patientGender) {
        this.patientGender = patientGender;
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

    public QueryStatus getStatus() {
        return status;
    }

    public void setStatus(QueryStatus status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public List<QueryResponseDto> getResponses() {
        return responses;
    }

    public void setResponses(List<QueryResponseDto> responses) {
        this.responses = responses;
    }
}
