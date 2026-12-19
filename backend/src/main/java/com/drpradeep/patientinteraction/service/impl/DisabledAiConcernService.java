package com.drpradeep.patientinteraction.service.impl;

import com.drpradeep.patientinteraction.dto.AiConcernRequest;
import com.drpradeep.patientinteraction.dto.AiConcernResponse;
import com.drpradeep.patientinteraction.service.AiConcernService;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class DisabledAiConcernService implements AiConcernService {

    @Override
    public AiConcernResponse processConcern(AiConcernRequest request) {
        return new AiConcernResponse(
                "The AI Guidance Assistant is currently disabled in this environment. Please submit your concern directly to Dr. Pradeep V.R. through the Patient Portal.",
                "For medical emergencies, call Aster MIMS Kannur (+91 497 662 1000) or 108 immediately.",
                false,
                null,
                List.of("Submit a formal consultation query to Dr. Pradeep V.R.")
        );
    }

    @Override
    public Map<String, Object> runDiagnostics() {
        Map<String, Object> diag = new LinkedHashMap<>();
        diag.put("status", "DISABLED");
        diag.put("message", "AI service is disabled via app.ai.enabled=false");
        return diag;
    }
}
