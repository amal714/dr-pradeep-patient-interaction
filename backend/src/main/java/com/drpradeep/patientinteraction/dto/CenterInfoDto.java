package com.drpradeep.patientinteraction.dto;

import java.util.List;

public class CenterInfoDto {

    private String name;
    private String tag; // e.g. "PRIMARY CENTRE", "ONCE OR TWICE A WEEK", "CLINIC"
    private String address;
    private List<String> phoneNumbers;
    private String email;
    private String websiteUrl;
    private String appointmentUrl;
    private String googleMapsQuery;
    private String timingNote;

    public CenterInfoDto() {
    }

    public CenterInfoDto(String name, String tag, String address, List<String> phoneNumbers, String email, String websiteUrl, String appointmentUrl, String googleMapsQuery, String timingNote) {
        this.name = name;
        this.tag = tag;
        this.address = address;
        this.phoneNumbers = phoneNumbers;
        this.email = email;
        this.websiteUrl = websiteUrl;
        this.appointmentUrl = appointmentUrl;
        this.googleMapsQuery = googleMapsQuery;
        this.timingNote = timingNote;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getTag() {
        return tag;
    }

    public void setTag(String tag) {
        this.tag = tag;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public List<String> getPhoneNumbers() {
        return phoneNumbers;
    }

    public void setPhoneNumbers(List<String> phoneNumbers) {
        this.phoneNumbers = phoneNumbers;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getWebsiteUrl() {
        return websiteUrl;
    }

    public void setWebsiteUrl(String websiteUrl) {
        this.websiteUrl = websiteUrl;
    }

    public String getAppointmentUrl() {
        return appointmentUrl;
    }

    public void setAppointmentUrl(String appointmentUrl) {
        this.appointmentUrl = appointmentUrl;
    }

    public String getGoogleMapsQuery() {
        return googleMapsQuery;
    }

    public void setGoogleMapsQuery(String googleMapsQuery) {
        this.googleMapsQuery = googleMapsQuery;
    }

    public String getTimingNote() {
        return timingNote;
    }

    public void setTimingNote(String timingNote) {
        this.timingNote = timingNote;
    }
}
