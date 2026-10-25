package com.drpradeep.patientinteraction.dto;

public class DoctorStatsDto {

    private long totalPatients;
    private long pendingQueries;
    private long answeredQueries;
    private long totalQueries;

    public DoctorStatsDto() {
    }

    public DoctorStatsDto(long totalPatients, long pendingQueries, long answeredQueries, long totalQueries) {
        this.totalPatients = totalPatients;
        this.pendingQueries = pendingQueries;
        this.answeredQueries = answeredQueries;
        this.totalQueries = totalQueries;
    }

    public long getTotalPatients() {
        return totalPatients;
    }

    public void setTotalPatients(long totalPatients) {
        this.totalPatients = totalPatients;
    }

    public long getPendingQueries() {
        return pendingQueries;
    }

    public void setPendingQueries(long pendingQueries) {
        this.pendingQueries = pendingQueries;
    }

    public long getAnsweredQueries() {
        return answeredQueries;
    }

    public void setAnsweredQueries(long answeredQueries) {
        this.answeredQueries = answeredQueries;
    }

    public long getTotalQueries() {
        return totalQueries;
    }

    public void setTotalQueries(long totalQueries) {
        this.totalQueries = totalQueries;
    }
}
