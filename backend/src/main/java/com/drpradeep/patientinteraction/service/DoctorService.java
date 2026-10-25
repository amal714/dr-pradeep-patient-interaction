package com.drpradeep.patientinteraction.service;

import com.drpradeep.patientinteraction.dto.DoctorReplyRequest;
import com.drpradeep.patientinteraction.dto.DoctorStatsDto;
import com.drpradeep.patientinteraction.dto.PatientQueryDto;
import com.drpradeep.patientinteraction.dto.ResetPasswordRequest;
import com.drpradeep.patientinteraction.entity.QueryStatus;

import java.util.List;

public interface DoctorService {
    List<PatientQueryDto> getAllQueries(QueryStatus status);
    PatientQueryDto respondToQuery(Long queryId, DoctorReplyRequest request);
    DoctorStatsDto getStats();
    void resetPatientPassword(ResetPasswordRequest request);
}
