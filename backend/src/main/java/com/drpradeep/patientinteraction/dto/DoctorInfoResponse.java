package com.drpradeep.patientinteraction.dto;

import java.util.List;

public class DoctorInfoResponse {

    private String name;
    private String title;
    private String specialty;
    private List<String> degrees;
    private String educationSummary;
    private String bio;
    private List<String> areasOfExpertise;
    private List<CenterInfoDto> centers;
    private String facebookUrl;

    public DoctorInfoResponse() {
    }

    public DoctorInfoResponse(String name, String title, String specialty, List<String> degrees, String educationSummary, String bio, List<String> areasOfExpertise, List<CenterInfoDto> centers, String facebookUrl) {
        this.name = name;
        this.title = title;
        this.specialty = specialty;
        this.degrees = degrees;
        this.educationSummary = educationSummary;
        this.bio = bio;
        this.areasOfExpertise = areasOfExpertise;
        this.centers = centers;
        this.facebookUrl = facebookUrl;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getSpecialty() {
        return specialty;
    }

    public void setSpecialty(String specialty) {
        this.specialty = specialty;
    }

    public List<String> getDegrees() {
        return degrees;
    }

    public void setDegrees(List<String> degrees) {
        this.degrees = degrees;
    }

    public String getEducationSummary() {
        return educationSummary;
    }

    public void setEducationSummary(String educationSummary) {
        this.educationSummary = educationSummary;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public List<String> getAreasOfExpertise() {
        return areasOfExpertise;
    }

    public void setAreasOfExpertise(List<String> areasOfExpertise) {
        this.areasOfExpertise = areasOfExpertise;
    }

    public List<CenterInfoDto> getCenters() {
        return centers;
    }

    public void setCenters(List<CenterInfoDto> centers) {
        this.centers = centers;
    }

    public String getFacebookUrl() {
        return facebookUrl;
    }

    public void setFacebookUrl(String facebookUrl) {
        this.facebookUrl = facebookUrl;
    }
}
