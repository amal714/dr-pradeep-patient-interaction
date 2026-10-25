package com.drpradeep.patientinteraction;

import com.drpradeep.patientinteraction.dto.LoginRequest;
import com.drpradeep.patientinteraction.dto.RegisterRequest;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void testDoctorAdminLoginWithSeededCredentials() throws Exception {
        LoginRequest login = new LoginRequest("1111111111", "password");

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(login)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.role").value("ROLE_DOCTOR_ADMIN"))
                .andExpect(jsonPath("$.data.token").isNotEmpty());
    }

    @Test
    void testPatientRegistrationAndLoginFlow() throws Exception {
        RegisterRequest register = new RegisterRequest();
        register.setName("Ramesh Kumar");
        register.setMobileNumber("9847123456");
        register.setPassword("secret123");
        register.setConfirmPassword("secret123");
        register.setAge(42);
        register.setPlace("Thalassery");
        register.setGender("Male");

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(register)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.role").value("ROLE_PATIENT"))
                .andExpect(jsonPath("$.data.mobileNumber").value("9847123456"));

        // Login with newly registered patient
        LoginRequest login = new LoginRequest("9847123456", "secret123");
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(login)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.token").isNotEmpty());
    }

    @Test
    void testRegistrationFailsWhenPasswordsDoNotMatch() throws Exception {
        RegisterRequest register = new RegisterRequest();
        register.setName("Suresh Nair");
        register.setMobileNumber("9847654321");
        register.setPassword("pass123");
        register.setConfirmPassword("mismatch456");
        register.setAge(35);
        register.setPlace("Kannur");

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(register)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false));
    }
}
