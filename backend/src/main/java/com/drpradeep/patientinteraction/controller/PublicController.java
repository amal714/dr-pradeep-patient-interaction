package com.drpradeep.patientinteraction.controller;

import com.drpradeep.patientinteraction.dto.ApiResponse;
import com.drpradeep.patientinteraction.dto.DoctorInfoResponse;
import com.drpradeep.patientinteraction.service.PublicInfoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public")
@Tag(name = "Public Information", description = "Public information about Dr. Pradeep V.R., credentials, and consultation centers")
public class PublicController {

    private final PublicInfoService publicInfoService;

    @Autowired
    public PublicController(PublicInfoService publicInfoService) {
        this.publicInfoService = publicInfoService;
    }

    @GetMapping("/doctor-info")
    @Operation(summary = "Get Dr. Pradeep V.R. credentials, bio, and practice locations")
    public ResponseEntity<ApiResponse> getDoctorInfo() {
        DoctorInfoResponse info = publicInfoService.getDoctorInfo();
        return ResponseEntity.ok(ApiResponse.ok("Doctor info fetched successfully", info));
    }
}
