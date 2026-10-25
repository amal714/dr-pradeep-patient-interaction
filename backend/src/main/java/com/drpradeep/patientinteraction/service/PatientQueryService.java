package com.drpradeep.patientinteraction.service;

import com.drpradeep.patientinteraction.dto.PatientQueryDto;
import com.drpradeep.patientinteraction.dto.QuerySubmitRequest;
import com.drpradeep.patientinteraction.entity.PatientQuery;

import java.util.List;

public interface PatientQueryService {
    PatientQueryDto submitQuery(QuerySubmitRequest request);
    List<PatientQueryDto> getMyQueries();
    PatientQueryDto getQueryById(Long queryId);
    PatientQueryDto mapToDto(PatientQuery query);
}
