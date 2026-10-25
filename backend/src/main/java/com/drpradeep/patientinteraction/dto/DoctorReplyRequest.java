package com.drpradeep.patientinteraction.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class DoctorReplyRequest {

    @NotBlank(message = "Response message cannot be empty")
    @Size(min = 2, max = 4000, message = "Response message must be between 2 and 4000 characters")
    private String responseMessage;

    public DoctorReplyRequest() {
    }

    public DoctorReplyRequest(String responseMessage) {
        this.responseMessage = responseMessage;
    }

    public String getResponseMessage() {
        return responseMessage;
    }

    public void setResponseMessage(String responseMessage) {
        this.responseMessage = responseMessage;
    }
}
