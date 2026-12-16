package com.drpradeep.patientinteraction.dto;

import java.util.ArrayList;
import java.util.List;

public class AiConcernResponse {

    private String reply;
    private String disclaimer;
    private boolean emergency;
    private String emergencyMessage;
    private List<String> suggestedFollowUps = new ArrayList<>();

    public AiConcernResponse() {
    }

    public AiConcernResponse(String reply, String disclaimer, boolean emergency, String emergencyMessage, List<String> suggestedFollowUps) {
        this.reply = reply;
        this.disclaimer = disclaimer;
        this.emergency = emergency;
        this.emergencyMessage = emergencyMessage;
        this.suggestedFollowUps = suggestedFollowUps != null ? suggestedFollowUps : new ArrayList<>();
    }

    public String getReply() {
        return reply;
    }

    public void setReply(String reply) {
        this.reply = reply;
    }

    public String getDisclaimer() {
        return disclaimer;
    }

    public void setDisclaimer(String disclaimer) {
        this.disclaimer = disclaimer;
    }

    public boolean isEmergency() {
        return emergency;
    }

    public void setEmergency(boolean emergency) {
        this.emergency = emergency;
    }

    public String getEmergencyMessage() {
        return emergencyMessage;
    }

    public void setEmergencyMessage(String emergencyMessage) {
        this.emergencyMessage = emergencyMessage;
    }

    public List<String> getSuggestedFollowUps() {
        return suggestedFollowUps;
    }

    public void setSuggestedFollowUps(List<String> suggestedFollowUps) {
        this.suggestedFollowUps = suggestedFollowUps != null ? suggestedFollowUps : new ArrayList<>();
    }
}
