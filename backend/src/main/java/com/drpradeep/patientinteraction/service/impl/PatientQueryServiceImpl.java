package com.drpradeep.patientinteraction.service.impl;

import com.drpradeep.patientinteraction.config.RedisCacheConfig;
import com.drpradeep.patientinteraction.dto.PatientQueryDto;
import com.drpradeep.patientinteraction.dto.QueryResponseDto;
import com.drpradeep.patientinteraction.dto.QuerySubmitRequest;
import com.drpradeep.patientinteraction.entity.PatientQuery;
import com.drpradeep.patientinteraction.entity.Role;
import com.drpradeep.patientinteraction.entity.User;
import com.drpradeep.patientinteraction.exception.ForbiddenException;
import com.drpradeep.patientinteraction.exception.ResourceNotFoundException;
import com.drpradeep.patientinteraction.repository.PatientQueryRepository;
import com.drpradeep.patientinteraction.service.ClinicTelemetryService;
import com.drpradeep.patientinteraction.service.PatientQueryService;
import com.drpradeep.patientinteraction.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.cache.annotation.Caching;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PatientQueryServiceImpl implements PatientQueryService {

    private final PatientQueryRepository queryRepository;
    private final UserService userService;
    private ClinicTelemetryService telemetryService;

    @Autowired
    public PatientQueryServiceImpl(PatientQueryRepository queryRepository, UserService userService) {
        this.queryRepository = queryRepository;
        this.userService = userService;
    }

    @Autowired(required = false)
    public void setTelemetryService(ClinicTelemetryService telemetryService) {
        this.telemetryService = telemetryService;
    }

    @Override
    @Transactional
    @Caching(evict = {
        @CacheEvict(value = RedisCacheConfig.CACHE_PATIENT_QUERIES, allEntries = true),
        @CacheEvict(value = RedisCacheConfig.CACHE_DOCTOR_STATS, allEntries = true)
    })
    public PatientQueryDto submitQuery(QuerySubmitRequest request) {
        User currentUser = userService.getCurrentUser();
        if (currentUser.getRole() != Role.ROLE_PATIENT) {
            throw new ForbiddenException("Only registered patients can submit medical queries.");
        }

        PatientQuery query = new PatientQuery();
        query.setPatient(currentUser);
        query.setSubject(request.getSubject().trim());
        query.setDescription(request.getDescription().trim());
        query.setSymptomsDuration(request.getSymptomsDuration() != null ? request.getSymptomsDuration().trim() : null);
        query.setCurrentMedications(request.getCurrentMedications() != null ? request.getCurrentMedications().trim() : null);

        PatientQuery saved = queryRepository.save(query);
        if (telemetryService != null) {
            telemetryService.recordQuerySubmittedAsync(saved.getId(), currentUser.getName());
        }
        return mapToDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientQueryDto> getMyQueries() {
        User currentUser = userService.getCurrentUser();
        List<PatientQuery> queries = queryRepository.findByPatientOrderByCreatedAtDesc(currentUser);
        return queries.stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = RedisCacheConfig.CACHE_SINGLE_QUERY, key = "'query_' + #queryId")
    public PatientQueryDto getQueryById(Long queryId) {
        PatientQuery query = queryRepository.findById(queryId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient query not found with id: " + queryId));

        User currentUser = userService.getCurrentUser();
        // Allow if doctor admin or the owner patient
        if (currentUser.getRole() != Role.ROLE_DOCTOR_ADMIN && !query.getPatient().getId().equals(currentUser.getId())) {
            throw new ForbiddenException("You do not have permission to view this query.");
        }

        return mapToDto(query);
    }

    @Override
    public PatientQueryDto mapToDto(PatientQuery query) {
        PatientQueryDto dto = new PatientQueryDto();
        dto.setId(query.getId());
        dto.setSubject(query.getSubject());
        dto.setDescription(query.getDescription());
        dto.setSymptomsDuration(query.getSymptomsDuration());
        dto.setCurrentMedications(query.getCurrentMedications());
        dto.setStatus(query.getStatus());
        dto.setCreatedAt(query.getCreatedAt());
        dto.setUpdatedAt(query.getUpdatedAt());

        if (query.getPatient() != null) {
            dto.setPatientId(query.getPatient().getId());
            dto.setPatientName(query.getPatient().getName());
            dto.setPatientMobile(query.getPatient().getMobileNumber());
            dto.setPatientAge(query.getPatient().getAge());
            dto.setPatientPlace(query.getPatient().getPlace());
            dto.setPatientGender(query.getPatient().getGender());
        }

        if (query.getResponses() != null) {
            List<QueryResponseDto> responseDtos = query.getResponses().stream().map(r -> new QueryResponseDto(
                    r.getId(),
                    r.getDoctor() != null ? r.getDoctor().getId() : null,
                    r.getDoctor() != null ? r.getDoctor().getName() : "Dr. Pradeep V.R.",
                    r.getResponseMessage(),
                    r.getCreatedAt()
            )).collect(Collectors.toList());
            dto.setResponses(responseDtos);
        }

        return dto;
    }
}
