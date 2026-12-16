package com.drpradeep.patientinteraction.service;

import com.drpradeep.patientinteraction.dto.AiConcernRequest;
import com.drpradeep.patientinteraction.dto.AiConcernResponse;

import java.util.Map;

public interface AiConcernService {
    AiConcernResponse processConcern(AiConcernRequest request);
    Map<String, Object> runDiagnostics();
}

