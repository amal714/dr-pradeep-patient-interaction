package com.drpradeep.patientinteraction.service;

import com.drpradeep.patientinteraction.dto.AuthResponse;
import com.drpradeep.patientinteraction.dto.LoginRequest;
import com.drpradeep.patientinteraction.dto.RegisterRequest;
import com.drpradeep.patientinteraction.entity.User;

public interface UserService {
    AuthResponse registerPatient(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    User getCurrentUser();
    void resetPatientPassword(String mobileNumber, String newPassword);
}
