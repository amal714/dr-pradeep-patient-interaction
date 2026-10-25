package com.drpradeep.patientinteraction.dto;

import java.time.LocalDateTime;

public class QueryResponseDto {

    private Long id;
    private Long doctorId;
    private String doctorName;
    private String responseMessage;
    private LocalDateTime createdAt;

    public QueryResponseDto() {
    }

    public QueryResponseDto(Long id, Long doctorId, String doctorName, String responseMessage, LocalDateTime createdAt) {
        this.id = id;
        this.doctorId = doctorId;
        this.doctorName = doctorName;
        this.responseMessage = responseMessage;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getDoctorId() {
        return doctorId;
    }

    public void setDoctorId(Long doctorId) {
        this.doctorId = doctorId;
    }

    public String getDoctorName() {
        return doctorName;
    }

    public void setDoctorName(String doctorName) {
        this.doctorName = doctorName;
    }

    public String getResponseMessage() {
        return responseMessage;
    }

    public void setResponseMessage(String responseMessage) {
        this.responseMessage = responseMessage;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
