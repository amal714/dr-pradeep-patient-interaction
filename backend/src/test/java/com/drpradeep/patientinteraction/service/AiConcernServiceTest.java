package com.drpradeep.patientinteraction.service;

import com.drpradeep.patientinteraction.dto.AiConcernRequest;
import com.drpradeep.patientinteraction.dto.AiConcernResponse;
import com.drpradeep.patientinteraction.service.impl.AiConcernServiceImpl;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class AiConcernServiceTest {

    private AiConcernService aiConcernService;

    @BeforeEach
    void setUp() {
        ObjectMapper objectMapper = new ObjectMapper();
        // Instantiate without API key to test fallback and safety logic
        aiConcernService = new AiConcernServiceImpl(objectMapper);
    }

    @Test
    @DisplayName("Should return transparent diagnostic notice when API key is missing")
    void testProcessConcernMissingKeyNotice() {
        AiConcernRequest request = new AiConcernRequest("What does high serum creatinine mean for my kidneys?");
        AiConcernResponse response = aiConcernService.processConcern(request);

        assertNotNull(response);
        assertNotNull(response.getReply());
        assertTrue(response.getReply().contains("GEMINI_API_KEY") || response.getReply().contains("Google Gemini API Key Missing"));
        assertNotNull(response.getDisclaimer());
        assertFalse(response.isEmergency());
        assertFalse(response.getSuggestedFollowUps().isEmpty());
    }

    @Test
    @DisplayName("Should detect emergency keywords and activate emergency flag")
    void testEmergencyDetection() {
        AiConcernRequest request = new AiConcernRequest("I have severe chest pain and cannot breathe!");
        AiConcernResponse response = aiConcernService.processConcern(request);

        assertNotNull(response);
        assertTrue(response.isEmergency());
        assertNotNull(response.getEmergencyMessage());
        assertTrue(response.getEmergencyMessage().contains("Aster MIMS Kannur"));
    }

    @Test
    @DisplayName("Should run diagnostics cleanly when key is missing")
    void testDiagnosticsRun() {
        var diag = aiConcernService.runDiagnostics();
        assertNotNull(diag);
        assertEquals(false, diag.get("apiKeyConfigured"));
        assertEquals("CONFIG_REQUIRED", diag.get("status"));
    }
}
