package com.drpradeep.patientinteraction.service.impl;

import com.drpradeep.patientinteraction.dto.AiChatMessageDto;
import com.drpradeep.patientinteraction.dto.AiConcernRequest;
import com.drpradeep.patientinteraction.dto.AiConcernResponse;
import com.drpradeep.patientinteraction.service.AiConcernService;
import com.drpradeep.patientinteraction.service.ClinicTelemetryService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnClass;
import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.ForkJoinPool;
import java.util.concurrent.TimeUnit;

@Service
@ConditionalOnClass(RestClient.class)
@ConditionalOnProperty(name = "app.ai.enabled", havingValue = "true", matchIfMissing = true)
public class AiConcernServiceImpl implements AiConcernService {

    private static final Logger logger = LoggerFactory.getLogger(AiConcernServiceImpl.class);

    private static final String DEFAULT_DISCLAIMER =
            "Disclaimer: This AI response provides general educational guidance and does not replace professional clinical evaluation by Dr. Pradeep V.R. " +
            "For personalized clinical review, submit an inquiry to Dr. Pradeep or visit Aster MIMS Kannur (+91 497 662 1000).";

    private static final String EMERGENCY_ALERT =
            "URGENT MEDICAL ALERT: Your symptoms may indicate an acute medical emergency requiring immediate attention. " +
            "Please call Aster MIMS Kannur Emergency (+91 497 662 1000), local ambulance (108), or visit the nearest hospital emergency department immediately.";

    private static final List<String> EMERGENCY_KEYWORDS = List.of(
            "chest pain", "cannot breathe", "can't breathe", "shortness of breath",
            "severe breathlessness", "unconscious", "passed out", "coughing blood",
            "no urine for 24 hours", "no urine for 2 days", "anuria", "severe confusion",
            "severe dizziness", "blue lips", "seizure", "convulsion"
    );

    @Value("${gemini.api.key:}")
    private String apiKey;

    @Value("${gemini.api.model:gemini-3.8-flash}")
    private String modelName;

    @Value("${gemini.api.url:https://generativelanguage.googleapis.com/v1beta/models}")
    private String baseUrl;

    private final RestClient restClient;
    private final ObjectMapper objectMapper;
    private final ExecutorService taskExecutor;
    private final ClinicTelemetryService telemetryService;

    @Autowired
    public AiConcernServiceImpl(ObjectMapper objectMapper,
                                @Qualifier("clinicTaskExecutor") ExecutorService taskExecutor,
                                ClinicTelemetryService telemetryService) {
        this(objectMapper, RestClient.builder().build(), taskExecutor, telemetryService);
    }

    public AiConcernServiceImpl(ObjectMapper objectMapper) {
        this(objectMapper, RestClient.builder().build(), ForkJoinPool.commonPool(),
                new ClinicTelemetryService(ForkJoinPool.commonPool()));
    }

    public AiConcernServiceImpl(ObjectMapper objectMapper, RestClient restClient) {
        this(objectMapper, restClient, ForkJoinPool.commonPool(),
                new ClinicTelemetryService(ForkJoinPool.commonPool()));
    }

    public AiConcernServiceImpl(ObjectMapper objectMapper,
                                RestClient restClient,
                                ExecutorService taskExecutor,
                                ClinicTelemetryService telemetryService) {
        this.restClient = restClient;
        this.objectMapper = objectMapper;
        this.taskExecutor = taskExecutor != null ? taskExecutor : ForkJoinPool.commonPool();
        this.telemetryService = telemetryService != null
                ? telemetryService
                : new ClinicTelemetryService(this.taskExecutor);
    }

    @Override
    public AiConcernResponse processConcern(AiConcernRequest request) {
        String prompt = request.getPrompt() != null ? request.getPrompt().trim() : "";
        boolean isEmergency = checkEmergency(prompt);

        List<String> suggestedFollowUps = buildSuggestedFollowUps(prompt);

        if (apiKey == null || apiKey.trim().isEmpty() || apiKey.trim().equals("YOUR_GEMINI_API_KEY")) {
            logger.warn("GEMINI_API_KEY is not configured in backend environment.");
            telemetryService.recordAiConcernEventAsync(isEmergency, false, "unconfigured");
            String keyMissingMessage = """
                    ⚠️ **AI Service Notice: Google Gemini API Key Missing**

                    Our AI Health Assistant is not functioning as expected because the **`GEMINI_API_KEY`** has not been configured in the backend environment.

                    **Technical Details (Backend):**
                    - **Root Cause:** Environment variable `GEMINI_API_KEY` is empty or missing in Spring Boot.
                    - **Configuration Needed:** Please set `GEMINI_API_KEY=your_key` in the IntelliJ IDEA Run Configuration or in `backend/src/main/resources/application.properties`.

                    > **For Patients:** You can submit your concern directly to **Dr. Pradeep V.R.** using the **Submit to Dr. Pradeep** button below or contact **Aster MIMS Kannur (+91 497 662 1000)** for immediate assistance.
                    """;
            return new AiConcernResponse(
                    keyMissingMessage,
                    DEFAULT_DISCLAIMER,
                    isEmergency,
                    isEmergency ? EMERGENCY_ALERT : null,
                    suggestedFollowUps
            );
        }

        try {
            String aiAnswer = callGeminiApi(prompt, request);
            telemetryService.recordAiConcernEventAsync(isEmergency, true, modelName);
            return new AiConcernResponse(
                    aiAnswer,
                    DEFAULT_DISCLAIMER,
                    isEmergency,
                    isEmergency ? EMERGENCY_ALERT : null,
                    suggestedFollowUps
            );
        } catch (Exception ex) {
            telemetryService.recordAiConcernEventAsync(isEmergency, false, modelName);
            String errorDetail = buildDetailedErrorMessage(ex);
            logger.error("Failed to query Gemini API. Returning diagnostic error response: {}", ex.getMessage());

            return new AiConcernResponse(
                    errorDetail,
                    DEFAULT_DISCLAIMER,
                    isEmergency,
                    isEmergency ? EMERGENCY_ALERT : null,
                    suggestedFollowUps
            );
        }
    }

    private String buildDetailedErrorMessage(Exception ex) {
        StringBuilder sb = new StringBuilder();
        sb.append("⚠️ **AI Assistant Service Notice: Backend Issue Encountered**\n\n");
        sb.append("We apologize, but our AI Health Assistant is currently unable to generate a response from Google Gemini.\n\n");
        sb.append("**Real Issue / Technical Diagnostics:**\n");

        if (ex instanceof org.springframework.web.client.HttpStatusCodeException httpEx) {
            int code = httpEx.getStatusCode().value();
            String responseBody = httpEx.getResponseBodyAsString();
            sb.append("- **HTTP Status Code:** `").append(code).append(" ").append(httpEx.getStatusCode()).append("`\n");

            if (code == 503) {
                sb.append("- **Root Cause:** **Google Gemini API Temporary High Demand (503 Service Unavailable)**\n");
                sb.append("- **Explanation:** Google's AI servers are momentarily experiencing high global traffic spikes on the free tier. This spike is temporary.\n");
                sb.append("- **Suggested Action:** Please wait a few moments and click **Ask AI** or tap a prompt again to retry.\n");
            } else if (code == 429) {
                sb.append("- **Root Cause:** **Rate Limit / Quota Exceeded (429 Too Many Requests)**\n");
                sb.append("- **Explanation:** The allowed request quota for this Gemini API key has been temporarily exhausted.\n");
                sb.append("- **Suggested Action:** Please wait 30–60 seconds before sending another query.\n");
            } else if (code == 404) {
                sb.append("- **Root Cause:** **Model Not Found (404)**\n");
                sb.append("- **Explanation:** The requested Gemini model is deprecated or unavailable.\n");
            } else if (code == 401 || code == 403) {
                sb.append("- **Root Cause:** **Authentication / Permission Error (").append(code).append(")**\n");
                sb.append("- **Explanation:** The configured `GEMINI_API_KEY` is invalid, expired, or lacks permission to access Gemini.\n");
            } else {
                sb.append("- **Root Cause:** Google API responded with error status ").append(code).append(".\n");
            }

            if (responseBody != null && !responseBody.isBlank()) {
                try {
                    JsonNode errorNode = objectMapper.readTree(responseBody).path("error");
                    if (!errorNode.isMissingNode()) {
                        String msg = errorNode.path("message").asText();
                        String status = errorNode.path("status").asText();
                        sb.append("- **Google Error Message:** `").append(msg).append("`\n");
                        sb.append("- **Google Error Status:** `").append(status).append("`\n");
                    } else {
                        sb.append("- **Google Raw Response:** `").append(responseBody.trim()).append("`\n");
                    }
                } catch (Exception ignored) {
                    sb.append("- **Google Raw Response:** `").append(responseBody.trim()).append("`\n");
                }
            }
        } else {
            sb.append("- **Underlying Error:** `").append(ex.getMessage()).append("`\n");
            sb.append("- **Explanation:** Failed to connect to the Google Generative AI gateway (possible network or connection timeout).\n");
        }

        sb.append("\n> **Direct Clinical Consultation:** You can submit your exact concern directly to **Dr. Pradeep V.R.** using the button below or contact **Aster MIMS Kannur (+91 497 662 1000)**.");
        return sb.toString();
    }


    @Override
    public Map<String, Object> runDiagnostics() {
        Map<String, Object> diag = new LinkedHashMap<>();
        boolean keyPresent = apiKey != null && !apiKey.trim().isEmpty() && !apiKey.trim().equals("YOUR_GEMINI_API_KEY");
        diag.put("apiKeyConfigured", keyPresent);
        if (keyPresent) {
            String clean = apiKey.trim();
            diag.put("apiKeyMasked", clean.length() > 8 ? clean.substring(0, 4) + "..." + clean.substring(clean.length() - 4) : "****");
            diag.put("apiKeyLength", clean.length());
        } else {
            diag.put("apiKeyMasked", "NOT_CONFIGURED (Set GEMINI_API_KEY in environment or application.properties)");
        }
        diag.put("configuredModel", modelName);
        diag.put("baseUrl", baseUrl);

        if (!keyPresent) {
            diag.put("status", "CONFIG_REQUIRED");
            diag.put("message", "GEMINI_API_KEY is missing or empty. In IntelliJ IDEA: Run -> Edit Configurations -> Environment variables -> GEMINI_API_KEY=your_key");
            diag.put("telemetry", telemetryService.getSnapshot());
            return diag;
        }

        CompletableFuture<Map<String, Object>> googleCheckFuture = CompletableFuture.supplyAsync(
                this::probeGoogleModels, taskExecutor
        );
        CompletableFuture<Map<String, Object>> telemetryFuture = CompletableFuture.supplyAsync(
                telemetryService::getSnapshot, taskExecutor
        );

        try {
            CompletableFuture.allOf(googleCheckFuture, telemetryFuture).get(10, TimeUnit.SECONDS);
            diag.putAll(googleCheckFuture.join());
            diag.put("telemetry", telemetryFuture.join());
        } catch (Exception ex) {
            if (ex instanceof InterruptedException) {
                Thread.currentThread().interrupt();
            }
            diag.put("status", "DIAGNOSTICS_TIMEOUT_OR_ERROR");
            diag.put("errorMessage", ex.getMessage());
            diag.put("telemetry", telemetryService.getSnapshot());
        }

        return diag;
    }

    private Map<String, Object> probeGoogleModels() {
        Map<String, Object> result = new LinkedHashMap<>();
        try {
            String listUrl = "https://generativelanguage.googleapis.com/v1beta/models?key=" + apiKey.trim();
            String responseJson = restClient.get()
                    .uri(listUrl)
                    .header("x-goog-api-key", apiKey.trim())
                    .retrieve()
                    .body(String.class);

            JsonNode root = objectMapper.readTree(responseJson);
            JsonNode modelsNode = root.path("models");
            List<String> availableModels = new ArrayList<>();
            if (modelsNode.isArray()) {
                for (JsonNode m : modelsNode) {
                    availableModels.add(m.path("name").asText());
                }
            }
            result.put("status", "SUCCESS");
            result.put("googleConnection", "SUCCESSFUL");
            result.put("totalModelsFound", availableModels.size());
            result.put("availableModels", availableModels);
        } catch (Exception ex) {
            result.put("status", "GOOGLE_API_ERROR");
            result.put("errorMessage", ex.getMessage());
            if (ex instanceof org.springframework.web.client.HttpStatusCodeException httpEx) {
                result.put("httpStatus", httpEx.getStatusCode().value());
                try {
                    result.put("googleResponseBody", objectMapper.readTree(httpEx.getResponseBodyAsString()));
                } catch (Exception ignored) {
                    result.put("googleResponseBody", httpEx.getResponseBodyAsString());
                }
            }
        }
        return result;
    }


    private boolean checkEmergency(String text) {
        if (text == null) return false;
        String lower = text.toLowerCase(Locale.ROOT);
        return EMERGENCY_KEYWORDS.stream().anyMatch(lower::contains);
    }

    private String callGeminiApi(String prompt, AiConcernRequest request) throws Exception {
        Map<String, Object> requestBody = new HashMap<>();

        // System Instruction
        String systemInstructionText = """
                You are the Nephrology Clinical Guidance Assistant for Dr. Pradeep V.R.'s Patient Interaction Platform.
                Dr. Pradeep V.R. is a Consultant Nephrologist (MBBS, MD General Medicine, DM Nephrology from Government Medical College Calicut) practicing at Aster MIMS Kannur, HNC Hospitals Mattannur, Tely Medical Centre Thalassery, and Prabha Poly Clinic Koothuparamba.
                
                Your objectives:
                1. Provide clear, empathetic, medically sound educational guidance regarding kidney conditions (CKD, Nephrotic Syndrome, Glomerulonephritis, Kidney Stones, Dialysis, Hypertension, Electrolytes).
                2. Explain lab reports (Serum Creatinine, eGFR, Blood Urea Nitrogen, Urine Protein/ACR) in simple terms.
                3. Offer evidence-based dietary pointers (e.g. Low Potassium, Low Sodium, Fluid restrictions) where relevant.
                4. NEVER prescribe specific drug dosages or tell patients to alter or stop their prescribed medications on their own.
                5. Emphasize that formal diagnosis and medication adjustments require consultation with Dr. Pradeep V.R.
                6. Use clean, formatted markdown (bullet points, clear paragraphs, bold terms) so patients can read comfortably.
                """;

        Map<String, Object> sysInstructionPart = Map.of("text", systemInstructionText);
        requestBody.put("system_instruction", Map.of("parts", List.of(sysInstructionPart)));

        // Multi-turn contents
        List<Map<String, Object>> contents = new ArrayList<>();

        if (request.getHistory() != null) {
            for (AiChatMessageDto msg : request.getHistory()) {
                if (msg.getContent() != null && !msg.getContent().trim().isEmpty()) {
                    String role = "user".equalsIgnoreCase(msg.getRole()) ? "user" : "model";
                    contents.add(Map.of(
                            "role", role,
                            "parts", List.of(Map.of("text", msg.getContent().trim()))
                    ));
                }
            }
        }

        // Current prompt enriched with optional patient demographics
        StringBuilder userPromptBuilder = new StringBuilder();
        if (request.getPatientAge() != null || request.getPatientGender() != null || request.getKnownCondition() != null) {
            userPromptBuilder.append("[Patient Context: ");
            if (request.getPatientAge() != null) userPromptBuilder.append("Age: ").append(request.getPatientAge()).append(" yrs, ");
            if (request.getPatientGender() != null) userPromptBuilder.append("Gender: ").append(request.getPatientGender()).append(", ");
            if (request.getKnownCondition() != null) userPromptBuilder.append("Condition: ").append(request.getKnownCondition()).append(", ");
            userPromptBuilder.append("]\n\n");
        }
        userPromptBuilder.append(prompt);

        contents.add(Map.of(
                "role", "user",
                "parts", List.of(Map.of("text", userPromptBuilder.toString()))
        ));

        requestBody.put("contents", contents);

        // Generation config
        requestBody.put("generationConfig", Map.of(
                "temperature", 0.35,
                "topP", 0.85,
                "maxOutputTokens", 1000
        ));

        String requestJson = objectMapper.writeValueAsString(requestBody);

        List<String> modelsToTry = new ArrayList<>();
        if (modelName != null && !modelName.trim().isEmpty()) {
            modelsToTry.add(modelName.trim());
        }
        for (String m : List.of("gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-3.8-pro")) {
            if (!modelsToTry.contains(m)) {
                modelsToTry.add(m);
            }
        }

        Exception lastException = null;
        for (String currentModel : modelsToTry) {
            int maxAttempts = 2;
            for (int attempt = 1; attempt <= maxAttempts; attempt++) {
                try {
                    String targetUrl = String.format("%s/%s:generateContent?key=%s", baseUrl, currentModel, apiKey.trim());
                    String responseJson = restClient.post()
                            .uri(targetUrl)
                            .header("x-goog-api-key", apiKey.trim())
                            .contentType(MediaType.APPLICATION_JSON)
                            .body(requestJson)
                            .retrieve()
                            .body(String.class);

                    JsonNode root = objectMapper.readTree(responseJson);
                    JsonNode candidates = root.path("candidates");
                    if (candidates.isArray() && !candidates.isEmpty()) {
                        JsonNode firstCandidate = candidates.get(0);
                        JsonNode parts = firstCandidate.path("content").path("parts");
                        if (parts.isArray() && !parts.isEmpty()) {
                            return parts.get(0).path("text").asText();
                        }
                    }
                } catch (Exception ex) {
                    lastException = ex;
                    boolean isTransient = false;
                    if (ex instanceof org.springframework.web.client.HttpStatusCodeException httpEx) {
                        int code = httpEx.getStatusCode().value();
                        isTransient = (code == 503 || code == 429);
                        logger.warn("Gemini model '{}' (attempt {}/{}) failed with Status {}: {}",
                                currentModel, attempt, maxAttempts, httpEx.getStatusCode(), httpEx.getResponseBodyAsString());
                    } else {
                        logger.warn("Gemini model '{}' (attempt {}/{}) failed: {}", currentModel, attempt, maxAttempts, ex.getMessage());
                    }

                    if (isTransient && attempt < maxAttempts) {
                        try {
                            Thread.sleep(1200);
                        } catch (InterruptedException ignored) {
                            Thread.currentThread().interrupt();
                        }
                    } else {
                        break; // try next candidate model
                    }
                }
            }
        }

        throw lastException != null ? lastException : new RuntimeException("Unexpected response structure from Gemini API");
    }

    private String generateFallbackReply(String prompt, AiConcernRequest request) {
        String lower = prompt.toLowerCase(Locale.ROOT);

        if (lower.contains("creatinine") || lower.contains("egfr") || lower.contains("urea") || lower.contains("kft")) {
            return """
                    ### Understanding Kidney Function & Serum Creatinine

                    **Serum Creatinine** is a key metabolic waste product produced by muscle activity. Healthy kidneys filter almost all creatinine out through urine.

                    - **Typical Reference Range:** 0.7 to 1.3 mg/dL for men, 0.6 to 1.1 mg/dL for women (exact ranges vary by laboratory).
                    - **Elevated Creatinine:** An increase indicates reduced kidney filtration capacity, which may arise from dehydration, certain medications, hypertension, diabetes, or Chronic Kidney Disease (CKD).
                    - **Next Steps:** An isolated elevated number should be verified alongside an **eGFR** (estimated Glomerular Filtration Rate) and a **routine urine protein test**.

                    > **Recommendation:** Please do not start or stop medications without consulting a nephrologist. You can submit your latest lab reports directly to **Dr. Pradeep V.R.** through the Patient Portal for an individualized review.
                    """;
        }

        if (lower.contains("potassium") || lower.contains("diet") || lower.contains("food") || lower.contains("eat")) {
            return """
                    ### Kidney-Friendly Dietary Guidelines

                    Managing dietary intake is essential for protecting kidney function and preventing electrolyte imbalances:

                    - **Potassium Management:** In advanced kidney disease, kidneys may struggle to eliminate potassium.
                      - *High-potassium foods to moderate:* Bananas, oranges, coconut water, tomatoes, potatoes, spinach.
                      - *Lower-potassium alternatives:* Apples, berries, cabbage, cucumbers, cauliflower.
                    - **Sodium (Salt) Restriction:** Keep salt intake low (< 2 to 3 grams daily) to prevent fluid overload and control blood pressure.
                    - **Protein Intake:** Avoid excessive animal protein or body-building protein supplements, as they increase kidney workload.

                    > **Recommendation:** Dietary requirements differ based on CKD stage and whether you are on dialysis. Submit your medical history to **Dr. Pradeep V.R.** for a personalized renal nutrition plan.
                    """;
        }

        if (lower.contains("swelling") || lower.contains("edema") || lower.contains("feet") || lower.contains("puffiness")) {
            return """
                    ### Swelling (Edema) & Kidney Health

                    Swelling in the feet, ankles, or around the eyes (especially morning puffiness) is a hallmark sign of fluid retention:

                    - **Common Causes:**
                      - Significant protein leakage in urine (Nephrotic syndrome or glomerulonephritis).
                      - Reduced sodium and water excretion in Chronic Kidney Disease.
                      - High blood pressure or heart/liver conditions.
                    - **Immediate Precautions:**
                      - Elevate legs when resting.
                      - Strictly reduce dietary salt (avoid pickles, papads, and processed snacks).
                      - Monitor daily body weight and 24-hour urine volume.

                    > **Important:** If swelling is accompanied by sudden shortness of breath or chest pain, seek immediate emergency care. Otherwise, consult **Dr. Pradeep V.R.** at Aster MIMS Kannur or submit an online query.
                    """;
        }

        if (lower.contains("dialysis") || lower.contains("fistula") || lower.contains("hemodialysis")) {
            return """
                    ### Dialysis Care & AV Fistula Guidelines

                    For patients undergoing Hemodialysis or Peritoneal Dialysis:

                    - **Arteriovenous (AV) Fistula Care:**
                      - Check daily for the "thrill" (vibration sensation) over the fistula.
                      - **Never** allow blood pressure measurements, blood draws, or tight clothing on the fistula arm.
                      - Keep the access site clean and report any redness, swelling, or absence of vibration immediately.
                    - **Inter-dialytic Weight Gain (IDWG):** Strictly adhere to your prescribed daily fluid restriction to prevent lung fluid accumulation between sessions.

                    > **Clinical Support:** Dr. Pradeep V.R. supervises advanced hemodialysis and vascular access monitoring at Aster MIMS Kannur. You may submit your dialysis questions directly for expert review.
                    """;
        }

        // Generic informative nephrology guidance
        return String.format("""
                ### Clinical Guidance on Your Query

                Thank you for reaching out regarding your health concern: **"%s"**.

                **Key Considerations from Nephrology Practice:**
                - Kidney-related symptoms often develop subtly and require correlation between clinical symptoms, blood pressure readings, and laboratory parameters (Serum Creatinine, eGFR, Urine Protein).
                - Maintaining adequate hydration (unless on a specific fluid restriction), controlling blood pressure (< 130/80 mmHg), and avoiding self-administered painkillers (NSAIDs like ibuprofen/diclofenac) are vital steps for kidney preservation.
                - Routine follow-ups ensure any underlying conditions are treated early to avoid disease progression.

                > **Next Step:** You can submit this exact concern along with your medical history to **Dr. Pradeep V.R.** via our **Patient Portal** for formal medical review and advice.
                """, prompt);
    }

    private List<String> buildSuggestedFollowUps(String prompt) {
        String lower = prompt.toLowerCase(Locale.ROOT);
        if (lower.contains("creatinine") || lower.contains("egfr")) {
            return List.of(
                    "What lifestyle changes help slow kidney disease progression?",
                    "What foods should I avoid with elevated creatinine?",
                    "How often should a kidney patient check their creatinine and eGFR?"
            );
        }
        if (lower.contains("potassium") || lower.contains("diet")) {
            return List.of(
                    "How much water should a kidney patient drink daily?",
                    "What are safe low-potassium fruits and vegetables?",
                    "Can kidney patients consume dairy products or nuts?"
            );
        }
        if (lower.contains("swelling") || lower.contains("edema")) {
            return List.of(
                    "Why do kidney patients experience morning facial puffiness?",
                    "What tests determine the cause of leg swelling?",
                    "How does dietary salt affect fluid retention in kidney disease?"
            );
        }
        return List.of(
                "What does serum creatinine indicate about kidney health?",
                "What dietary guidelines are recommended for kidney disease?",
                "What are the early warning signs of kidney damage?"
        );
    }
}
