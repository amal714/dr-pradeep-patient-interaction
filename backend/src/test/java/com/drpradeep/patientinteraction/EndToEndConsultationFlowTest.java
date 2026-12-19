package com.drpradeep.patientinteraction;

import com.drpradeep.patientinteraction.dto.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
public class EndToEndConsultationFlowTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    @DisplayName("End-to-end: Register patient, submit query, doctor responds, check status, admin password reset")
    void testFullPatientDoctorInteractionLifecycle() throws Exception {
        // 1. Patient Registration
        RegisterRequest registerReq = new RegisterRequest();
        registerReq.setName("Vineeth Balakrishnan");
        registerReq.setMobileNumber("9447123999");
        registerReq.setPassword("patientPass123");
        registerReq.setConfirmPassword("patientPass123");
        registerReq.setAge(52);
        registerReq.setPlace("Koothuparamba");
        registerReq.setGender("Male");

        MvcResult registerResult = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andReturn();

        String patientToken = objectMapper.readTree(registerResult.getResponse().getContentAsString())
                .path("data").path("token").asText();
        assertThat(patientToken).isNotEmpty();

        // 2. Patient submits a medical inquiry
        QuerySubmitRequest queryReq = new QuerySubmitRequest();
        queryReq.setSubject("Elevated Serum Creatinine 1.7 mg/dL with bilateral ankle edema");
        queryReq.setDescription("I noticed mild bilateral pedal edema for the past 2 weeks. Recent lab test shows Serum Creatinine 1.7 mg/dL and Blood Urea 46 mg/dL. Urine routine shows 1+ protein. No burning sensation or fever. Currently taking Telmisartan 40mg.");
        queryReq.setSymptomsDuration("2 weeks");
        queryReq.setCurrentMedications("Telmisartan 40mg once daily");

        MvcResult queryResult = mockMvc.perform(post("/api/queries")
                        .header("Authorization", "Bearer " + patientToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(queryReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.status").value("PENDING"))
                .andReturn();

        long queryId = objectMapper.readTree(queryResult.getResponse().getContentAsString())
                .path("data").path("id").asLong();
        assertThat(queryId).isPositive();

        // 3. Doctor Admin logs in with seeded credentials (1111111111 / password)
        LoginRequest doctorLogin = new LoginRequest("1111111111", "password");
        MvcResult doctorLoginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(doctorLogin)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.role").value("ROLE_DOCTOR_ADMIN"))
                .andReturn();

        String doctorToken = objectMapper.readTree(doctorLoginResult.getResponse().getContentAsString())
                .path("data").path("token").asText();

        // 4. Doctor checks stats and reviews queries
        mockMvc.perform(get("/api/doctor/stats")
                        .header("Authorization", "Bearer " + doctorToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.totalPatients").isNumber())
                .andExpect(jsonPath("$.data.pendingQueries").isNumber());

        // 5. Doctor posts response to patient's query
        DoctorReplyRequest doctorReply = new DoctorReplyRequest(
                "Dear Vineeth, with Creatinine 1.7 mg/dL and proteinuria, you require clinical evaluation to determine if this is diabetic nephropathy or hypertensive renal damage. Please perform: 1) 24-hr Urine Protein or Spot Urine Protein-Creatinine Ratio (UPCR), 2) Renal Doppler Ultrasound. Temporarily continue Telmisartan 40mg unless dizziness occurs. Please visit me at Aster MIMS Kannur or HNC Clinic on Tuesday morning for physical assessment."
        );

        mockMvc.perform(post("/api/doctor/queries/" + queryId + "/respond")
                        .header("Authorization", "Bearer " + doctorToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(doctorReply)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.status").value("ANSWERED"))
                .andExpect(jsonPath("$.data.responses[0].responseMessage").isNotEmpty());

        // 6. Patient checks /api/queries/my and verifies answered status
        mockMvc.perform(get("/api/queries/my")
                        .header("Authorization", "Bearer " + patientToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].status").value("ANSWERED"))
                .andExpect(jsonPath("$.data[0].responses[0].responseMessage").isNotEmpty());

        // 7. Admin resets patient password (when patient forgets and calls clinic)
        ResetPasswordRequest resetReq = new ResetPasswordRequest("9447123999", "newSecurePassword2026");
        mockMvc.perform(post("/api/doctor/reset-patient-password")
                        .header("Authorization", "Bearer " + doctorToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(resetReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        // 8. Patient can now login with new password
        LoginRequest patientNewLogin = new LoginRequest("9447123999", "newSecurePassword2026");
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(patientNewLogin)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.mobileNumber").value("9447123999"));
    }
}
