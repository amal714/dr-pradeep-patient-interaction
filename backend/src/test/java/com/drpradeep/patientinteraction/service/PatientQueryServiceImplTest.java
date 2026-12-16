package com.drpradeep.patientinteraction.service;

import com.drpradeep.patientinteraction.dto.PatientQueryDto;
import com.drpradeep.patientinteraction.dto.QuerySubmitRequest;
import com.drpradeep.patientinteraction.entity.PatientQuery;
import com.drpradeep.patientinteraction.entity.QueryResponse;
import com.drpradeep.patientinteraction.entity.QueryStatus;
import com.drpradeep.patientinteraction.entity.Role;
import com.drpradeep.patientinteraction.entity.User;
import com.drpradeep.patientinteraction.exception.ForbiddenException;
import com.drpradeep.patientinteraction.exception.ResourceNotFoundException;
import com.drpradeep.patientinteraction.repository.PatientQueryRepository;
import com.drpradeep.patientinteraction.service.impl.PatientQueryServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PatientQueryServiceImplTest {

    @Mock
    private PatientQueryRepository queryRepository;

    @Mock
    private UserService userService;

    @InjectMocks
    private PatientQueryServiceImpl queryService;

    @Captor
    private ArgumentCaptor<PatientQuery> queryCaptor;

    private User patient;
    private User otherPatient;
    private User doctor;
    private PatientQuery sampleQuery;

    @BeforeEach
    void setUp() {
        patient = new User("Ravi", "9876500001", "pass", 45, "Kannur", "Male", Role.ROLE_PATIENT);
        patient.setId(1L);

        otherPatient = new User("Meera", "9876500002", "pass", 39, "Thalassery", "Female", Role.ROLE_PATIENT);
        otherPatient.setId(2L);

        doctor = new User("Dr. Pradeep V.R.", "1111111111", "pass", 48, "Kannur", "Male", Role.ROLE_DOCTOR_ADMIN);
        doctor.setId(99L);

        sampleQuery = new PatientQuery(patient, "Creatinine 1.8", "Persistent ankle swelling", "2 weeks", "Amlodipine");
        sampleQuery.setId(50L);
        sampleQuery.setCreatedAt(LocalDateTime.now());
        sampleQuery.setUpdatedAt(LocalDateTime.now());
    }

    @Nested
    @DisplayName("submitQuery tests")
    class SubmitQueryTests {

        @Test
        @DisplayName("Should trim and persist query for authenticated patient")
        void submitQuerySuccess() {
            QuerySubmitRequest request = new QuerySubmitRequest();
            request.setSubject("  Creatinine 1.8  ");
            request.setDescription("  Persistent ankle swelling  ");
            request.setSymptomsDuration(" 2 weeks ");
            request.setCurrentMedications(" Amlodipine ");

            when(userService.getCurrentUser()).thenReturn(patient);
            when(queryRepository.save(any(PatientQuery.class))).thenReturn(sampleQuery);

            PatientQueryDto result = queryService.submitQuery(request);

            verify(queryRepository).save(queryCaptor.capture());
            PatientQuery savedArg = queryCaptor.getValue();
            assertAll(
                    () -> assertEquals("Creatinine 1.8", savedArg.getSubject()),
                    () -> assertEquals("Persistent ankle swelling", savedArg.getDescription()),
                    () -> assertEquals("2 weeks", savedArg.getSymptomsDuration()),
                    () -> assertEquals("Amlodipine", savedArg.getCurrentMedications()),
                    () -> assertEquals(QueryStatus.PENDING, savedArg.getStatus()),
                    () -> assertEquals(50L, result.getId()),
                    () -> assertEquals("Ravi", result.getPatientName())
            );
        }

        @Test
        @DisplayName("Should handle null optional fields during submitQuery")
        void submitQueryNullOptionalFields() {
            QuerySubmitRequest request = new QuerySubmitRequest();
            request.setSubject("High BP");
            request.setDescription("Need consultation for uncontrolled BP");

            when(userService.getCurrentUser()).thenReturn(patient);
            when(queryRepository.save(any(PatientQuery.class))).thenReturn(sampleQuery);

            queryService.submitQuery(request);

            verify(queryRepository).save(queryCaptor.capture());
            assertNull(queryCaptor.getValue().getSymptomsDuration());
            assertNull(queryCaptor.getValue().getCurrentMedications());
        }

        @Test
        @DisplayName("Should throw ForbiddenException when doctor attempts to submit a patient query")
        void submitQueryDoctorForbidden() {
            QuerySubmitRequest request = new QuerySubmitRequest();
            request.setSubject("Test");
            request.setDescription("Description text");

            when(userService.getCurrentUser()).thenReturn(doctor);

            assertThrows(ForbiddenException.class, () -> queryService.submitQuery(request));
            verifyNoInteractions(queryRepository);
        }
    }

    @Test
    @DisplayName("Should return queries ordered by createdAt desc for current patient")
    void getMyQueriesSuccess() {
        when(userService.getCurrentUser()).thenReturn(patient);
        when(queryRepository.findByPatientOrderByCreatedAtDesc(patient)).thenReturn(List.of(sampleQuery));

        List<PatientQueryDto> list = queryService.getMyQueries();

        assertEquals(1, list.size());
        assertEquals("Creatinine 1.8", list.get(0).getSubject());
        verify(queryRepository).findByPatientOrderByCreatedAtDesc(patient);
    }

    @Nested
    @DisplayName("getQueryById tests")
    class GetQueryByIdTests {

        @Test
        @DisplayName("Should allow owner patient to view query")
        void getQueryByIdOwnerAllowed() {
            when(queryRepository.findById(50L)).thenReturn(Optional.of(sampleQuery));
            when(userService.getCurrentUser()).thenReturn(patient);

            PatientQueryDto dto = queryService.getQueryById(50L);
            assertEquals(50L, dto.getId());
            assertEquals(1L, dto.getPatientId());
        }

        @Test
        @DisplayName("Should allow doctor admin to view any patient query")
        void getQueryByIdDoctorAllowed() {
            when(queryRepository.findById(50L)).thenReturn(Optional.of(sampleQuery));
            when(userService.getCurrentUser()).thenReturn(doctor);

            PatientQueryDto dto = queryService.getQueryById(50L);
            assertEquals(50L, dto.getId());
        }

        @Test
        @DisplayName("Should throw ForbiddenException when another patient tries to view query")
        void getQueryByIdOtherPatientForbidden() {
            when(queryRepository.findById(50L)).thenReturn(Optional.of(sampleQuery));
            when(userService.getCurrentUser()).thenReturn(otherPatient);

            assertThrows(ForbiddenException.class, () -> queryService.getQueryById(50L));
        }

        @Test
        @DisplayName("Should throw ResourceNotFoundException when query id does not exist")
        void getQueryByIdNotFound() {
            when(queryRepository.findById(999L)).thenReturn(Optional.empty());

            assertThrows(ResourceNotFoundException.class, () -> queryService.getQueryById(999L));
            verifyNoInteractions(userService);
        }
    }

    @Test
    @DisplayName("mapToDto should safely map responses and null relations")
    void mapToDtoEdgeCases() {
        QueryResponse responseWithDoctor = new QueryResponse(sampleQuery, doctor, "Stay hydrated");
        responseWithDoctor.setId(100L);
        responseWithDoctor.setCreatedAt(LocalDateTime.now());

        QueryResponse responseWithoutDoctor = new QueryResponse(sampleQuery, null, "Follow up");
        responseWithoutDoctor.setId(101L);

        sampleQuery.setResponses(List.of(responseWithDoctor, responseWithoutDoctor));

        PatientQueryDto dto = queryService.mapToDto(sampleQuery);
        assertAll(
                () -> assertEquals(2, dto.getResponses().size()),
                () -> assertEquals("Dr. Pradeep V.R.", dto.getResponses().get(0).getDoctorName()),
                () -> assertEquals(99L, dto.getResponses().get(0).getDoctorId()),
                () -> assertNull(dto.getResponses().get(1).getDoctorId()),
                () -> assertEquals("Dr. Pradeep V.R.", dto.getResponses().get(1).getDoctorName())
        );

        PatientQuery bareQuery = new PatientQuery();
        bareQuery.setResponses(null);
        PatientQueryDto bareDto = queryService.mapToDto(bareQuery);
        assertNull(bareDto.getPatientId());
    }
}
