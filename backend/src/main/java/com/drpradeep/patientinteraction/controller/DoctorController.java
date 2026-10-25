package com.drpradeep.patientinteraction.controller;

import com.drpradeep.patientinteraction.dto.*;
import com.drpradeep.patientinteraction.entity.QueryStatus;
import com.drpradeep.patientinteraction.service.DoctorService;
import com.drpradeep.patientinteraction.service.PatientQueryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctor")
@PreAuthorize("hasAuthority('ROLE_DOCTOR_ADMIN')")
@Tag(name = "Doctor Administration", description = "Endpoints for Dr. Pradeep to review and respond to patient queries")
public class DoctorController {

    private final DoctorService doctorService;
    private final PatientQueryService patientQueryService;

    @Autowired
    public DoctorController(DoctorService doctorService, PatientQueryService patientQueryService) {
        this.doctorService = doctorService;
        this.patientQueryService = patientQueryService;
    }

    @GetMapping("/queries")
    @Operation(summary = "Get all queries with optional status filter (PENDING, ANSWERED)")
    public ResponseEntity<ApiResponse> getAllQueries(@RequestParam(required = false) QueryStatus status) {
        List<PatientQueryDto> list = doctorService.getAllQueries(status);
        return ResponseEntity.ok(ApiResponse.ok("Queries fetched successfully", list));
    }

    @GetMapping("/queries/{id}")
    @Operation(summary = "Get detailed query with patient demographic info")
    public ResponseEntity<ApiResponse> getQueryDetail(@PathVariable Long id) {
        PatientQueryDto dto = patientQueryService.getQueryById(id);
        return ResponseEntity.ok(ApiResponse.ok("Query detail fetched", dto));
    }

    @PostMapping("/queries/{id}/respond")
    @Operation(summary = "Submit doctor's clinical response to a patient's query")
    public ResponseEntity<ApiResponse> respondToQuery(@PathVariable Long id, @Valid @RequestBody DoctorReplyRequest request) {
        PatientQueryDto updated = doctorService.respondToQuery(id, request);
        return ResponseEntity.ok(ApiResponse.ok("Response recorded and delivered to patient successfully", updated));
    }

    @GetMapping("/stats")
    @Operation(summary = "Get clinic metrics (total patients, pending queries, answered queries)")
    public ResponseEntity<ApiResponse> getStats() {
        DoctorStatsDto stats = doctorService.getStats();
        return ResponseEntity.ok(ApiResponse.ok("Stats fetched successfully", stats));
    }

    @PostMapping("/reset-patient-password")
    @Operation(summary = "Administrative password reset for patients who forgot password")
    public ResponseEntity<ApiResponse> resetPatientPassword(@Valid @RequestBody ResetPasswordRequest request) {
        doctorService.resetPatientPassword(request);
        return ResponseEntity.ok(ApiResponse.ok("Patient password successfully updated by Admin"));
    }
}
