package com.drpradeep.patientinteraction.service.impl;

import com.drpradeep.patientinteraction.config.RedisCacheConfig;
import com.drpradeep.patientinteraction.dto.DoctorReplyRequest;
import com.drpradeep.patientinteraction.dto.DoctorStatsDto;
import com.drpradeep.patientinteraction.dto.PatientQueryDto;
import com.drpradeep.patientinteraction.dto.ResetPasswordRequest;
import com.drpradeep.patientinteraction.entity.PatientQuery;
import com.drpradeep.patientinteraction.entity.QueryResponse;
import com.drpradeep.patientinteraction.entity.QueryStatus;
import com.drpradeep.patientinteraction.entity.Role;
import com.drpradeep.patientinteraction.entity.User;
import com.drpradeep.patientinteraction.exception.ForbiddenException;
import com.drpradeep.patientinteraction.exception.ResourceNotFoundException;
import com.drpradeep.patientinteraction.repository.PatientQueryRepository;
import com.drpradeep.patientinteraction.repository.QueryResponseRepository;
import com.drpradeep.patientinteraction.repository.UserRepository;
import com.drpradeep.patientinteraction.service.ClinicTelemetryService;
import com.drpradeep.patientinteraction.service.DoctorService;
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
public class DoctorServiceImpl implements DoctorService {

    private final PatientQueryRepository queryRepository;
    private final QueryResponseRepository responseRepository;
    private final UserRepository userRepository;
    private final UserService userService;
    private final PatientQueryService patientQueryService;
    private ClinicTelemetryService telemetryService;

    @Autowired
    public DoctorServiceImpl(PatientQueryRepository queryRepository,
                             QueryResponseRepository responseRepository,
                             UserRepository userRepository,
                             UserService userService,
                             PatientQueryService patientQueryService) {
        this.queryRepository = queryRepository;
        this.responseRepository = responseRepository;
        this.userRepository = userRepository;
        this.userService = userService;
        this.patientQueryService = patientQueryService;
    }

    @Autowired(required = false)
    public void setTelemetryService(ClinicTelemetryService telemetryService) {
        this.telemetryService = telemetryService;
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientQueryDto> getAllQueries(QueryStatus status) {
        List<PatientQuery> queries;
        if (status != null) {
            queries = queryRepository.findByStatusOrderByCreatedAtDesc(status);
        } else {
            queries = queryRepository.findAllByOrderByCreatedAtDesc();
        }
        return queries.stream().map(patientQueryService::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional
    @Caching(evict = {
        @CacheEvict(value = RedisCacheConfig.CACHE_DOCTOR_STATS, allEntries = true),
        @CacheEvict(value = RedisCacheConfig.CACHE_PATIENT_QUERIES, allEntries = true),
        @CacheEvict(value = RedisCacheConfig.CACHE_SINGLE_QUERY, allEntries = true)
    })
    public PatientQueryDto respondToQuery(Long queryId, DoctorReplyRequest request) {
        User doctor = userService.getCurrentUser();
        if (doctor.getRole() != Role.ROLE_DOCTOR_ADMIN) {
            throw new ForbiddenException("Only Doctor Administrator can respond to patient queries.");
        }

        PatientQuery query = queryRepository.findById(queryId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient query not found with id: " + queryId));

        QueryResponse response = new QueryResponse();
        response.setQuery(query);
        response.setDoctor(doctor);
        response.setResponseMessage(request.getResponseMessage().trim());

        responseRepository.save(response);

        // Update status of query to ANSWERED
        query.setStatus(QueryStatus.ANSWERED);
        query.getResponses().add(response);
        PatientQuery updated = queryRepository.save(query);
        if (telemetryService != null) {
            telemetryService.recordDoctorResponseAsync(updated.getId(), doctor.getName());
        }

        return patientQueryService.mapToDto(updated);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = RedisCacheConfig.CACHE_DOCTOR_STATS, key = "'overview_stats'")
    public DoctorStatsDto getStats() {
        long totalPatients = userRepository.countByRole(Role.ROLE_PATIENT);
        long pending = queryRepository.countByStatus(QueryStatus.PENDING);
        long answered = queryRepository.countByStatus(QueryStatus.ANSWERED);
        long totalQueries = pending + answered;

        return new DoctorStatsDto(totalPatients, pending, answered, totalQueries);
    }

    @Override
    @Transactional
    public void resetPatientPassword(ResetPasswordRequest request) {
        userService.resetPatientPassword(request.getPatientMobile().trim(), request.getNewPassword().trim());
    }
}
