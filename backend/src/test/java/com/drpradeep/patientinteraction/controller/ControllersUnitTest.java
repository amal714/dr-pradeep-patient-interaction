package com.drpradeep.patientinteraction.controller;

import com.drpradeep.patientinteraction.dto.*;
import com.drpradeep.patientinteraction.entity.QueryStatus;
import com.drpradeep.patientinteraction.entity.Role;
import com.drpradeep.patientinteraction.entity.User;
import com.drpradeep.patientinteraction.exception.GlobalExceptionHandler;
import com.drpradeep.patientinteraction.service.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@ExtendWith(MockitoExtension.class)
class ControllersUnitTest {

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Mock
    private UserService userService;
    @Mock
    private PublicInfoService publicInfoService;
    @Mock
    private PatientQueryService patientQueryService;
    @Mock
    private DoctorService doctorService;
    @Mock
    private AiConcernService aiConcernService;

    private MockMvc buildMockMvc(Object controller) {
        return MockMvcBuilders.standaloneSetup(controller)
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();
    }

    @Nested
    @DisplayName("AuthController unit tests")
    class AuthControllerTests {
        private MockMvc mockMvc;

        @BeforeEach
        void setUp() {
            mockMvc = buildMockMvc(new AuthController(userService));
        }

        @Test
        @DisplayName("POST /api/auth/register returns 201 Created")
        void registerSuccess() throws Exception {
            RegisterRequest req = new RegisterRequest();
            req.setName("Arun");
            req.setMobileNumber("9876543210");
            req.setPassword("pass123");
            req.setConfirmPassword("pass123");
            req.setAge(30);
            req.setPlace("Kannur");

            AuthResponse resp = new AuthResponse("jwt", 1L, "Arun", "9876543210", Role.ROLE_PATIENT, 30, "Kannur", null);
            when(userService.registerPatient(any())).thenReturn(resp);

            mockMvc.perform(post("/api/auth/register")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.success").value(true))
                    .andExpect(jsonPath("$.data.token").value("jwt"));
        }

        @Test
        @DisplayName("POST /api/auth/login returns 200 OK")
        void loginSuccess() throws Exception {
            AuthResponse resp = new AuthResponse("jwt-login", 1L, "Arun", "9876543210", Role.ROLE_PATIENT, 30, "Kannur", "Male");
            when(userService.login(any())).thenReturn(resp);

            mockMvc.perform(post("/api/auth/login")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(new LoginRequest("9876543210", "pass123"))))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data.token").value("jwt-login"));
        }
    }

    @Nested
    @DisplayName("PublicController unit tests")
    class PublicControllerTests {
        @Test
        @DisplayName("GET /api/public/doctor-info returns doctor profile")
        void getDoctorInfo() throws Exception {
            MockMvc mockMvc = buildMockMvc(new PublicController(publicInfoService));
            DoctorInfoResponse info = new DoctorInfoResponse();
            info.setName("Dr. Pradeep V.R.");
            when(publicInfoService.getDoctorInfo()).thenReturn(info);

            mockMvc.perform(get("/api/public/doctor-info"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.success").value(true))
                    .andExpect(jsonPath("$.data.name").value("Dr. Pradeep V.R."));
        }
    }

    @Nested
    @DisplayName("QueryController unit tests")
    class QueryControllerTests {
        private MockMvc mockMvc;

        @BeforeEach
        void setUp() {
            mockMvc = buildMockMvc(new QueryController(patientQueryService));
        }

        @Test
        @DisplayName("POST /api/queries submits query and returns 201")
        void submitQuery() throws Exception {
            QuerySubmitRequest req = new QuerySubmitRequest();
            req.setSubject("High Creatinine");
            req.setDescription("My serum creatinine is 1.9 mg/dL since last week.");

            PatientQueryDto dto = new PatientQueryDto();
            dto.setId(12L);
            dto.setStatus(QueryStatus.PENDING);
            when(patientQueryService.submitQuery(any())).thenReturn(dto);

            mockMvc.perform(post("/api/queries")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(req)))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.data.id").value(12));
        }

        @Test
        @DisplayName("GET /api/queries/my and /api/queries/{id} return patient queries")
        void getMyQueriesAndById() throws Exception {
            PatientQueryDto dto = new PatientQueryDto();
            dto.setId(12L);
            when(patientQueryService.getMyQueries()).thenReturn(List.of(dto));
            when(patientQueryService.getQueryById(12L)).thenReturn(dto);

            mockMvc.perform(get("/api/queries/my"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data[0].id").value(12));

            mockMvc.perform(get("/api/queries/12"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data.id").value(12));
        }
    }

    @Nested
    @DisplayName("DoctorController unit tests")
    class DoctorControllerTests {
        private MockMvc mockMvc;

        @BeforeEach
        void setUp() {
            mockMvc = buildMockMvc(new DoctorController(doctorService, patientQueryService));
        }

        @Test
        @DisplayName("GET /api/doctor/queries, /{id}, /stats, POST /respond and /reset-patient-password")
        void doctorEndpointsWork() throws Exception {
            PatientQueryDto dto = new PatientQueryDto();
            dto.setId(1L);
            dto.setStatus(QueryStatus.ANSWERED);

            when(doctorService.getAllQueries(QueryStatus.PENDING)).thenReturn(List.of(dto));
            when(patientQueryService.getQueryById(1L)).thenReturn(dto);
            when(doctorService.respondToQuery(eq(1L), any())).thenReturn(dto);
            when(doctorService.getStats()).thenReturn(new DoctorStatsDto(5, 2, 3, 5));

            mockMvc.perform(get("/api/doctor/queries").param("status", "PENDING"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data[0].id").value(1));

            mockMvc.perform(get("/api/doctor/queries/1"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data.id").value(1));

            mockMvc.perform(post("/api/doctor/queries/1/respond")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(new DoctorReplyRequest("Continue medication"))))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data.status").value("ANSWERED"));

            mockMvc.perform(get("/api/doctor/stats"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data.totalPatients").value(5));

            mockMvc.perform(post("/api/doctor/reset-patient-password")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(new ResetPasswordRequest("9876543210", "newpass123"))))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.success").value(true));

            verify(doctorService).resetPatientPassword(any(ResetPasswordRequest.class));
        }
    }

    @Nested
    @DisplayName("AiConcernController unit tests")
    class AiConcernControllerTests {
        private MockMvc mockMvc;

        @BeforeEach
        void setUp() {
            mockMvc = buildMockMvc(new AiConcernController(aiConcernService, userService));
        }

        @Test
        @DisplayName("GET /api/public/ai/diagnostics and POST /api/public/ai/clear-concerns")
        void publicAiEndpoints() throws Exception {
            when(aiConcernService.runDiagnostics()).thenReturn(Map.of("status", "SUCCESS"));
            when(aiConcernService.processConcern(any())).thenReturn(
                    new AiConcernResponse("AI guidance", "Disclaimer", false, null, List.of("Follow-up"))
            );

            mockMvc.perform(get("/api/public/ai/diagnostics"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data.status").value("SUCCESS"));

            mockMvc.perform(post("/api/public/ai/clear-concerns")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(new AiConcernRequest("What is eGFR?"))))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data.reply").value("AI guidance"));
        }

        @Test
        @DisplayName("POST /api/queries/ai/clear-concerns enriches missing age and gender from current user")
        void authenticatedAiConcernEnrichesDemographics() throws Exception {
            User current = new User("Meera", "9876543210", "pass", 45, "Kannur", "Female", Role.ROLE_PATIENT);
            when(userService.getCurrentUser()).thenReturn(current);
            when(aiConcernService.processConcern(any())).thenReturn(
                    new AiConcernResponse("Tailored guidance", "Disclaimer", false, null, List.of())
            );

            mockMvc.perform(post("/api/queries/ai/clear-concerns")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(new AiConcernRequest("Explain low sodium diet"))))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data.reply").value("Tailored guidance"));

            ArgumentCaptor<AiConcernRequest> captor = ArgumentCaptor.forClass(AiConcernRequest.class);
            verify(aiConcernService).processConcern(captor.capture());
            assertEquals(45, captor.getValue().getPatientAge());
            assertEquals("Female", captor.getValue().getPatientGender());
        }

        @Test
        @DisplayName("POST /api/queries/ai/clear-concerns still proceeds if current user lookup fails")
        void authenticatedAiConcernProceedsWhenUserLookupFails() throws Exception {
            when(userService.getCurrentUser()).thenThrow(new RuntimeException("Session unavailable"));
            when(aiConcernService.processConcern(any())).thenReturn(
                    new AiConcernResponse("Fallback guidance", "Disclaimer", false, null, List.of())
            );

            mockMvc.perform(post("/api/queries/ai/clear-concerns")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(new AiConcernRequest("Explain creatinine"))))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data.reply").value("Fallback guidance"));
        }
    }
}
