package com.drpradeep.patientinteraction.controller;

import com.drpradeep.patientinteraction.dto.ApiResponse;
import com.drpradeep.patientinteraction.dto.PatientQueryDto;
import com.drpradeep.patientinteraction.dto.QuerySubmitRequest;
import com.drpradeep.patientinteraction.service.PatientQueryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/queries")
@Tag(name = "Patient Queries", description = "Endpoints for patients to submit and review their queries")
public class QueryController {

    private final PatientQueryService queryService;

    @Autowired
    public QueryController(PatientQueryService queryService) {
        this.queryService = queryService;
    }

    @PostMapping
    @Operation(summary = "Submit a new medical health query to Dr. Pradeep")
    public ResponseEntity<ApiResponse> submitQuery(@Valid @RequestBody QuerySubmitRequest request) {
        PatientQueryDto created = queryService.submitQuery(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Query submitted successfully. Dr. Pradeep will review and respond shortly.", created));
    }

    @GetMapping("/my")
    @Operation(summary = "Get all queries submitted by the logged-in patient")
    public ResponseEntity<ApiResponse> getMyQueries() {
        List<PatientQueryDto> list = queryService.getMyQueries();
        return ResponseEntity.ok(ApiResponse.ok("Queries fetched successfully", list));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get details of a specific query")
    public ResponseEntity<ApiResponse> getQueryById(@PathVariable Long id) {
        PatientQueryDto dto = queryService.getQueryById(id);
        return ResponseEntity.ok(ApiResponse.ok("Query details fetched", dto));
    }
}
