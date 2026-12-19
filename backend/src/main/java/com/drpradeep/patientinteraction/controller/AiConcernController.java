package com.drpradeep.patientinteraction.controller;

import com.drpradeep.patientinteraction.dto.AiConcernRequest;
import com.drpradeep.patientinteraction.dto.AiConcernResponse;
import com.drpradeep.patientinteraction.dto.ApiResponse;
import com.drpradeep.patientinteraction.entity.User;
import com.drpradeep.patientinteraction.service.AiConcernService;
import com.drpradeep.patientinteraction.service.AiRateLimiter;
import com.drpradeep.patientinteraction.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.lang.Nullable;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@Tag(name = "Clear Your Concerns (AI)", description = "Endpoints for AI-powered patient nephrology guidance using Gemini")
public class AiConcernController {

    private static final Logger logger = LoggerFactory.getLogger(AiConcernController.class);

    private final AiConcernService aiConcernService;
    private final UserService userService;
    private final AiRateLimiter aiRateLimiter;

    public AiConcernController(AiConcernService aiConcernService, UserService userService) {
        this(aiConcernService, userService, null);
    }

    @Autowired
    public AiConcernController(AiConcernService aiConcernService,
                               UserService userService,
                               @Nullable AiRateLimiter aiRateLimiter) {
        this.aiConcernService = aiConcernService;
        this.userService = userService;
        this.aiRateLimiter = aiRateLimiter;
    }

    @GetMapping("/public/ai/diagnostics")
    @Operation(summary = "Diagnose Gemini API configuration and list available models from Google")
    public ResponseEntity<ApiResponse> getDiagnostics() {
        Map<String, Object> diagnostics = aiConcernService.runDiagnostics();
        return ResponseEntity.ok(ApiResponse.ok("Gemini API diagnostics completed", diagnostics));
    }

    @PostMapping("/public/ai/clear-concerns")
    @Operation(summary = "Ask a question to Clear Your Concerns (Public)")
    public ResponseEntity<ApiResponse> askPublicConcern(@Valid @RequestBody AiConcernRequest request,
                                                        HttpServletRequest httpRequest) {
        if (aiRateLimiter != null) {
            aiRateLimiter.checkAllowed(httpRequest != null ? httpRequest.getRemoteAddr() : "anonymous");
        }
        AiConcernResponse response = aiConcernService.processConcern(request);
        return ResponseEntity.ok(ApiResponse.ok("Guidance generated successfully", response));
    }

    @PostMapping("/queries/ai/clear-concerns")
    @Operation(summary = "Ask a question to Clear Your Concerns (Authenticated Patient with context)")
    public ResponseEntity<ApiResponse> askAuthenticatedConcern(@Valid @RequestBody AiConcernRequest request) {
        try {
            User currentUser = userService.getCurrentUser();
            if (currentUser != null) {
                if (request.getPatientAge() == null && currentUser.getAge() != null) {
                    request.setPatientAge(currentUser.getAge());
                }
                if (request.getPatientGender() == null && currentUser.getGender() != null) {
                    request.setPatientGender(currentUser.getGender());
                }
            }
        } catch (Exception ex) {
            logger.debug("Optional patient demographic context could not be resolved: {}", ex.getMessage());
        }

        AiConcernResponse response = aiConcernService.processConcern(request);
        return ResponseEntity.ok(ApiResponse.ok("Guidance generated successfully", response));
    }
}
