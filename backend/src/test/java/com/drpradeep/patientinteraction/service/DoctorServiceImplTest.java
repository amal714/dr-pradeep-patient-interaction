package com.drpradeep.patientinteraction.service;

import com.drpradeep.patientinteraction.dto.DoctorReplyRequest;
import com.drpradeep.patientinteraction.dto.DoctorStatsDto;
import com.drpradeep.patientinteraction.dto.PatientQueryDto;
import com.drpradeep.patientinteraction.dto.ResetPasswordRequest;
import com.drpradeep.patientinteraction.entity.*;
import com.drpradeep.patientinteraction.exception.ForbiddenException;
import com.drpradeep.patientinteraction.exception.ResourceNotFoundException;
import com.drpradeep.patientinteraction.repository.PatientQueryRepository;
import com.drpradeep.patientinteraction.repository.QueryResponseRepository;
import com.drpradeep.patientinteraction.repository.UserRepository;
import com.drpradeep.patientinteraction.service.impl.DoctorServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.EnumSource;
import org.mockito.ArgumentCaptor;
import org.mockito.InOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DoctorServiceImplTest {

    @Mock
    private PatientQueryRepository queryRepository;

    @Mock
    private QueryResponseRepository responseRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private UserService userService;

    @Mock
    private PatientQueryService patientQueryService;

    @InjectMocks
    private DoctorServiceImpl doctorService;

    private User doctor;
    private User patient;
    private PatientQuery query;

    @BeforeEach
    void setUp() {
        doctor = new User("Dr. Pradeep V.R.", "1111111111", "pass", 48, "Kannur", "Male", Role.ROLE_DOCTOR_ADMIN);
        doctor.setId(1L);

        patient = new User("Suresh", "9876543210", "pass", 40, "Kannur", "Male", Role.ROLE_PATIENT);
        patient.setId(2L);

        query = new PatientQuery(patient, "Swelling", "Swelling in feet", "1 week", null);
        query.setId(25L);
    }

    @Nested
    @DisplayName("getAllQueries tests")
    class GetAllQueriesTests {

        @Test
        @DisplayName("Should fetch all queries when status is null")
        void getAllQueriesWithoutStatus() {
            PatientQueryDto dto = new PatientQueryDto();
            dto.setId(25L);

            when(queryRepository.findAllByOrderByCreatedAtDesc()).thenReturn(List.of(query));
            when(patientQueryService.mapToDto(query)).thenReturn(dto);

            List<PatientQueryDto> result = doctorService.getAllQueries(null);

            assertEquals(1, result.size());
            assertEquals(25L, result.get(0).getId());
            verify(queryRepository).findAllByOrderByCreatedAtDesc();
            verify(queryRepository, never()).findByStatusOrderByCreatedAtDesc(any());
        }

        @ParameterizedTest
        @EnumSource(QueryStatus.class)
        @DisplayName("Should filter queries by status when status is provided")
        void getAllQueriesWithStatus(QueryStatus status) {
            PatientQueryDto dto = new PatientQueryDto();
            dto.setStatus(status);

            when(queryRepository.findByStatusOrderByCreatedAtDesc(status)).thenReturn(List.of(query));
            when(patientQueryService.mapToDto(query)).thenReturn(dto);

            List<PatientQueryDto> result = doctorService.getAllQueries(status);

            assertEquals(1, result.size());
            verify(queryRepository).findByStatusOrderByCreatedAtDesc(status);
            verify(queryRepository, never()).findAllByOrderByCreatedAtDesc();
        }
    }

    @Nested
    @DisplayName("respondToQuery tests")
    class RespondToQueryTests {

        @Test
        @DisplayName("Should save trimmed response, mark query ANSWERED, and return mapped DTO")
        void respondToQuerySuccess() {
            DoctorReplyRequest request = new DoctorReplyRequest("  Please take UPCR test.  ");
            PatientQueryDto expectedDto = new PatientQueryDto();
            expectedDto.setId(25L);
            expectedDto.setStatus(QueryStatus.ANSWERED);

            when(userService.getCurrentUser()).thenReturn(doctor);
            when(queryRepository.findById(25L)).thenReturn(Optional.of(query));
            when(queryRepository.save(any(PatientQuery.class))).thenReturn(query);
            when(patientQueryService.mapToDto(query)).thenReturn(expectedDto);

            PatientQueryDto result = doctorService.respondToQuery(25L, request);

            assertEquals(QueryStatus.ANSWERED, result.getStatus());
            assertEquals(QueryStatus.ANSWERED, query.getStatus());
            assertEquals(1, query.getResponses().size());

            ArgumentCaptor<QueryResponse> respCaptor = ArgumentCaptor.forClass(QueryResponse.class);
            InOrder inOrder = inOrder(userService, queryRepository, responseRepository, patientQueryService);
            inOrder.verify(userService).getCurrentUser();
            inOrder.verify(queryRepository).findById(25L);
            inOrder.verify(responseRepository).save(respCaptor.capture());
            inOrder.verify(queryRepository).save(query);
            inOrder.verify(patientQueryService).mapToDto(query);

            assertEquals("Please take UPCR test.", respCaptor.getValue().getResponseMessage());
            assertEquals(doctor, respCaptor.getValue().getDoctor());
        }

        @Test
        @DisplayName("Should throw ForbiddenException when non-doctor tries to respond")
        void respondToQueryForbiddenForPatient() {
            when(userService.getCurrentUser()).thenReturn(patient);

            assertThrows(ForbiddenException.class,
                    () -> doctorService.respondToQuery(25L, new DoctorReplyRequest("Reply")));
            verifyNoInteractions(queryRepository, responseRepository);
        }

        @Test
        @DisplayName("Should throw ResourceNotFoundException when query does not exist")
        void respondToQueryNotFound() {
            when(userService.getCurrentUser()).thenReturn(doctor);
            when(queryRepository.findById(404L)).thenReturn(Optional.empty());

            assertThrows(ResourceNotFoundException.class,
                    () -> doctorService.respondToQuery(404L, new DoctorReplyRequest("Reply")));
            verifyNoInteractions(responseRepository);
        }
    }

    @Test
    @DisplayName("getStats should aggregate patient and query counts accurately")
    void getStatsSuccess() {
        when(userRepository.countByRole(Role.ROLE_PATIENT)).thenReturn(15L);
        when(queryRepository.countByStatus(QueryStatus.PENDING)).thenReturn(4L);
        when(queryRepository.countByStatus(QueryStatus.ANSWERED)).thenReturn(11L);

        DoctorStatsDto stats = doctorService.getStats();

        assertAll(
                () -> assertEquals(15L, stats.getTotalPatients()),
                () -> assertEquals(4L, stats.getPendingQueries()),
                () -> assertEquals(11L, stats.getAnsweredQueries()),
                () -> assertEquals(15L, stats.getTotalQueries())
        );
    }

    @Test
    @DisplayName("resetPatientPassword should delegate trimmed values to UserService")
    void resetPatientPasswordDelegates() {
        ResetPasswordRequest req = new ResetPasswordRequest(" 9876543210 ", " newSecret123 ");

        doctorService.resetPatientPassword(req);

        verify(userService).resetPatientPassword("9876543210", "newSecret123");
    }
}
