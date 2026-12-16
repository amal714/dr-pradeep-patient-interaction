package com.drpradeep.patientinteraction.service;

import com.drpradeep.patientinteraction.dto.AiChatMessageDto;
import com.drpradeep.patientinteraction.dto.AiConcernRequest;
import com.drpradeep.patientinteraction.dto.AiConcernResponse;
import com.drpradeep.patientinteraction.service.impl.AiConcernServiceImpl;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

import static org.hamcrest.Matchers.containsString;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.client.ExpectedCount.times;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.*;
import static org.springframework.test.web.client.response.MockRestResponseCreators.*;

class AiConcernServiceTest {

    private ObjectMapper objectMapper;
    private RestClient.Builder restClientBuilder;
    private MockRestServiceServer mockServer;
    private AiConcernServiceImpl aiConcernService;

    @BeforeEach
    void setUp() {
        objectMapper = new ObjectMapper();
        restClientBuilder = RestClient.builder();
        mockServer = MockRestServiceServer.bindTo(restClientBuilder).build();
        aiConcernService = createServiceWithMockServer("");
    }

    private AiConcernServiceImpl createServiceWithMockServer(String apiKey) {
        AiConcernServiceImpl service = new AiConcernServiceImpl(objectMapper, restClientBuilder.build());
        ReflectionTestUtils.setField(service, "apiKey", apiKey);
        ReflectionTestUtils.setField(service, "modelName", "gemini-3.8-flash");
        ReflectionTestUtils.setField(service, "baseUrl", "https://generativelanguage.googleapis.com/v1beta/models");
        return service;
    }

    @Nested
    @DisplayName("Configuration & Safety Notice Tests")
    class ConfigurationAndSafetyTests {

        @ParameterizedTest
        @ValueSource(strings = {"", "   ", "YOUR_GEMINI_API_KEY"})
        @DisplayName("Should return transparent diagnostic notice when API key is missing or placeholder")
        void testProcessConcernMissingKeyNotice(String key) {
            AiConcernServiceImpl service = createServiceWithMockServer(key);
            AiConcernRequest request = new AiConcernRequest("What does high serum creatinine mean for my kidneys?");

            AiConcernResponse response = service.processConcern(request);

            assertAll(
                    () -> assertNotNull(response),
                    () -> assertTrue(response.getReply().contains("GEMINI_API_KEY") || response.getReply().contains("Google Gemini API Key Missing")),
                    () -> assertNotNull(response.getDisclaimer()),
                    () -> assertFalse(response.isEmergency()),
                    () -> assertNull(response.getEmergencyMessage()),
                    () -> assertFalse(response.getSuggestedFollowUps().isEmpty())
            );
        }

        @ParameterizedTest
        @ValueSource(strings = {
                "I have severe chest pain and cannot breathe!",
                "Patient is unconscious after dialysis",
                "No urine for 24 hours with severe confusion",
                "Experiencing seizure and blue lips"
        })
        @DisplayName("Should detect emergency keywords and activate emergency flag")
        void testEmergencyDetection(String prompt) {
            AiConcernRequest request = new AiConcernRequest(prompt);
            AiConcernResponse response = aiConcernService.processConcern(request);

            assertAll(
                    () -> assertNotNull(response),
                    () -> assertTrue(response.isEmergency()),
                    () -> assertNotNull(response.getEmergencyMessage()),
                    () -> assertTrue(response.getEmergencyMessage().contains("Aster MIMS Kannur"))
            );
        }

        @ParameterizedTest
        @CsvSource({
                "Explain serum creatinine and eGFR, What lifestyle changes help slow kidney disease progression?",
                "What potassium diet should I follow?, How much water should a kidney patient drink daily?",
                "Why do I have ankle swelling and edema?, Why do kidney patients experience morning facial puffiness?",
                "General nephrology checkup question, What does serum creatinine indicate about kidney health?"
        })
        @DisplayName("Should tailor suggested follow-up prompts based on user concern topic")
        void testSuggestedFollowUps(String prompt, String expectedFirstFollowUp) {
            AiConcernResponse response = aiConcernService.processConcern(new AiConcernRequest(prompt));
            assertFalse(response.getSuggestedFollowUps().isEmpty());
            assertEquals(expectedFirstFollowUp, response.getSuggestedFollowUps().get(0));
        }
    }

    @Nested
    @DisplayName("Gemini API Integration & Fallback Tests")
    class GeminiApiIntegrationTests {

        @Test
        @DisplayName("Should call Gemini API with history and patient context and return generated markdown")
        void processConcernSuccessWithContextAndHistory() {
            AiConcernServiceImpl service = createServiceWithMockServer("test-valid-api-key-123456");

            String geminiSuccessBody = """
                    {
                      "candidates": [
                        {
                          "content": {
                            "parts": [
                              { "text": "### Kidney Guidance\\nMaintain blood pressure below 130/80 mmHg." }
                            ]
                          }
                        }
                      ]
                    }
                    """;

            mockServer.expect(requestTo("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=test-valid-api-key-123456"))
                    .andExpect(method(HttpMethod.POST))
                    .andExpect(header("x-goog-api-key", "test-valid-api-key-123456"))
                    .andExpect(content().string(containsString("Age: 54 yrs")))
                    .andExpect(content().string(containsString("Gender: Male")))
                    .andExpect(content().string(containsString("Condition: CKD Stage 3")))
                    .andExpect(content().string(containsString("Previous question")))
                    .andRespond(withSuccess(geminiSuccessBody, MediaType.APPLICATION_JSON));

            AiConcernRequest request = new AiConcernRequest("Should I check my creatinine again?");
            request.setPatientAge(54);
            request.setPatientGender("Male");
            request.setKnownCondition("CKD Stage 3");
            request.setHistory(List.of(
                    new AiChatMessageDto("user", "Previous question"),
                    new AiChatMessageDto("assistant", "Previous answer"),
                    new AiChatMessageDto("user", "   ")
            ));

            AiConcernResponse response = service.processConcern(request);

            mockServer.verify();
            assertAll(
                    () -> assertTrue(response.getReply().contains("Maintain blood pressure below 130/80 mmHg")),
                    () -> assertFalse(response.isEmergency()),
                    () -> assertNotNull(response.getDisclaimer())
            );
        }

        @Test
        @DisplayName("Should fall back to secondary Gemini model when primary model returns 404")
        void processConcernModelFallbackOn404() {
            AiConcernServiceImpl service = createServiceWithMockServer("test-key-9999");

            String error404 = "{\"error\":{\"message\":\"Model not found\",\"status\":\"NOT_FOUND\"}}";
            String successJson = "{\"candidates\":[{\"content\":{\"parts\":[{\"text\":\"Fallback model guidance\"}]}}]}";

            mockServer.expect(requestTo(containsString("gemini-3.8-flash:generateContent")))
                    .andRespond(withStatus(HttpStatus.NOT_FOUND).contentType(MediaType.APPLICATION_JSON).body(error404));

            mockServer.expect(requestTo(containsString("gemini-3.5-flash-lite:generateContent")))
                    .andRespond(withSuccess(successJson, MediaType.APPLICATION_JSON));

            AiConcernResponse response = service.processConcern(new AiConcernRequest("What is eGFR?"));

            mockServer.verify();
            assertEquals("Fallback model guidance", response.getReply());
        }

        @Test
        @DisplayName("Should format diagnostic message on 401 unauthorized across candidate models")
        void processConcernUnauthorizedFormatsDiagnosticError() {
            AiConcernServiceImpl service = createServiceWithMockServer("bad-api-key-1234");
            String error401 = "{\"error\":{\"message\":\"API key not valid\",\"status\":\"UNAUTHENTICATED\"}}";

            mockServer.expect(times(3), requestTo(containsString(":generateContent")))
                    .andRespond(withStatus(HttpStatus.UNAUTHORIZED).contentType(MediaType.APPLICATION_JSON).body(error401));

            AiConcernResponse response = service.processConcern(new AiConcernRequest("Explain proteinuria"));

            mockServer.verify();
            assertAll(
                    () -> assertTrue(response.getReply().contains("401")),
                    () -> assertTrue(response.getReply().contains("Authentication / Permission Error")),
                    () -> assertTrue(response.getReply().contains("API key not valid"))
            );
        }

        @Test
        @DisplayName("Should handle 503 transient retry and ultimately surface 503 diagnostic message if all attempts fail")
        void processConcern503RetryAndDiagnosticMessage() {
            AiConcernServiceImpl service = createServiceWithMockServer("key-503-test");
            String error503 = "{\"error\":{\"message\":\"High demand\",\"status\":\"UNAVAILABLE\"}}";

            // 3 candidate models x 2 attempts each = 6 calls
            mockServer.expect(times(6), requestTo(containsString(":generateContent")))
                    .andRespond(withServiceUnavailable().contentType(MediaType.APPLICATION_JSON).body(error503));

            AiConcernResponse response = service.processConcern(new AiConcernRequest("What is BUN?"));

            mockServer.verify();
            assertAll(
                    () -> assertTrue(response.getReply().contains("503")),
                    () -> assertTrue(response.getReply().contains("High Demand"))
            );
        }

        @Test
        @DisplayName("Should handle 429 rate limit diagnostic message when quota is exhausted")
        void processConcern429DiagnosticMessage() {
            AiConcernServiceImpl service = createServiceWithMockServer("key-429-test");

            mockServer.expect(times(6), requestTo(containsString(":generateContent")))
                    .andRespond(withTooManyRequests().contentType(MediaType.TEXT_PLAIN).body("Rate limit exceeded"));

            AiConcernResponse response = service.processConcern(new AiConcernRequest("Explain dialysis"));

            mockServer.verify();
            assertAll(
                    () -> assertTrue(response.getReply().contains("429")),
                    () -> assertTrue(response.getReply().contains("Quota Exceeded")),
                    () -> assertTrue(response.getReply().contains("Rate limit exceeded"))
            );
        }
    }

    @Nested
    @DisplayName("Diagnostics Tests")
    class DiagnosticsTests {

        @Test
        @DisplayName("Should report CONFIG_REQUIRED when key is missing")
        void testDiagnosticsMissingKey() {
            Map<String, Object> diag = aiConcernService.runDiagnostics();
            assertAll(
                    () -> assertEquals(false, diag.get("apiKeyConfigured")),
                    () -> assertEquals("CONFIG_REQUIRED", diag.get("status"))
            );
        }

        @Test
        @DisplayName("Should list available Gemini models when diagnostics call succeeds")
        void testDiagnosticsSuccess() {
            AiConcernServiceImpl service = createServiceWithMockServer("AIzaSyTestKey12345678");
            String modelsJson = """
                    {
                      "models": [
                        { "name": "models/gemini-3.8-flash" },
                        { "name": "models/gemini-3.5-flash-lite" }
                      ]
                    }
                    """;

            mockServer.expect(requestTo("https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyTestKey12345678"))
                    .andExpect(method(HttpMethod.GET))
                    .andRespond(withSuccess(modelsJson, MediaType.APPLICATION_JSON));

            Map<String, Object> diag = service.runDiagnostics();

            mockServer.verify();
            assertAll(
                    () -> assertEquals(true, diag.get("apiKeyConfigured")),
                    () -> assertEquals("AIza...5678", diag.get("apiKeyMasked")),
                    () -> assertEquals("SUCCESS", diag.get("status")),
                    () -> assertEquals("SUCCESSFUL", diag.get("googleConnection")),
                    () -> assertEquals(2, diag.get("totalModelsFound"))
            );
        }

        @Test
        @DisplayName("Should report GOOGLE_API_ERROR when diagnostics endpoint returns HTTP 403")
        void testDiagnosticsHttpError() {
            AiConcernServiceImpl service = createServiceWithMockServer("shortkey");
            String errorBody = "{\"error\":{\"message\":\"Forbidden\"}}";

            mockServer.expect(requestTo("https://generativelanguage.googleapis.com/v1beta/models?key=shortkey"))
                    .andRespond(withStatus(HttpStatus.FORBIDDEN).contentType(MediaType.APPLICATION_JSON).body(errorBody));

            Map<String, Object> diag = service.runDiagnostics();

            mockServer.verify();
            assertAll(
                    () -> assertEquals("****", diag.get("apiKeyMasked")),
                    () -> assertEquals("GOOGLE_API_ERROR", diag.get("status")),
                    () -> assertEquals(403, diag.get("httpStatus")),
                    () -> assertNotNull(diag.get("googleResponseBody"))
            );
        }
    }
}
