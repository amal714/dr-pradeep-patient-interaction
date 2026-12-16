package com.drpradeep.patientinteraction.service;

import com.drpradeep.patientinteraction.dto.AuthResponse;
import com.drpradeep.patientinteraction.dto.LoginRequest;
import com.drpradeep.patientinteraction.dto.RegisterRequest;
import com.drpradeep.patientinteraction.entity.Role;
import com.drpradeep.patientinteraction.entity.User;
import com.drpradeep.patientinteraction.exception.BadRequestException;
import com.drpradeep.patientinteraction.exception.DuplicateResourceException;
import com.drpradeep.patientinteraction.exception.ForbiddenException;
import com.drpradeep.patientinteraction.exception.ResourceNotFoundException;
import com.drpradeep.patientinteraction.repository.UserRepository;
import com.drpradeep.patientinteraction.security.JwtUtils;
import com.drpradeep.patientinteraction.security.UserDetailsImpl;
import com.drpradeep.patientinteraction.service.impl.UserServiceImpl;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceImplTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private JwtUtils jwtUtils;

    @InjectMocks
    private UserServiceImpl userService;

    @Captor
    private ArgumentCaptor<User> userCaptor;

    private RegisterRequest registerRequest;
    private User patientUser;

    @BeforeEach
    void setUp() {
        SecurityContextHolder.clearContext();

        registerRequest = new RegisterRequest();
        registerRequest.setName("  Anjali Menon  ");
        registerRequest.setMobileNumber(" 9876543210 ");
        registerRequest.setPassword("secret123");
        registerRequest.setConfirmPassword("secret123");
        registerRequest.setAge(34);
        registerRequest.setPlace("  Kannur  ");
        registerRequest.setGender(" Female ");

        patientUser = new User("Anjali Menon", "9876543210", "encodedPass", 34, "Kannur", "Female", Role.ROLE_PATIENT);
        patientUser.setId(10L);
    }

    @AfterEach
    void tearDown() {
        SecurityContextHolder.clearContext();
    }

    @Nested
    @DisplayName("registerPatient tests")
    class RegisterPatientTests {

        @Test
        @DisplayName("Should register patient, trim fields, encode password, authenticate, and return JWT")
        void registerPatientSuccess() {
            Authentication auth = mock(Authentication.class);
            when(userRepository.existsByMobileNumber("9876543210")).thenReturn(false);
            when(passwordEncoder.encode("secret123")).thenReturn("encodedPass");
            when(userRepository.save(any(User.class))).thenReturn(patientUser);
            when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class))).thenReturn(auth);
            when(jwtUtils.generateJwtToken(auth)).thenReturn("mock-jwt-token");

            AuthResponse response = userService.registerPatient(registerRequest);

            assertAll(
                    () -> assertEquals("mock-jwt-token", response.getToken()),
                    () -> assertEquals(10L, response.getId()),
                    () -> assertEquals("Anjali Menon", response.getName()),
                    () -> assertEquals("9876543210", response.getMobileNumber()),
                    () -> assertEquals(Role.ROLE_PATIENT, response.getRole()),
                    () -> assertEquals("Kannur", response.getPlace()),
                    () -> assertEquals("Female", response.getGender())
            );

            InOrder inOrder = inOrder(userRepository, passwordEncoder, authenticationManager, jwtUtils);
            inOrder.verify(userRepository).existsByMobileNumber("9876543210");
            inOrder.verify(passwordEncoder).encode("secret123");
            inOrder.verify(userRepository).save(userCaptor.capture());
            inOrder.verify(authenticationManager).authenticate(any(UsernamePasswordAuthenticationToken.class));
            inOrder.verify(jwtUtils).generateJwtToken(auth);

            User captured = userCaptor.getValue();
            assertAll(
                    () -> assertEquals("Anjali Menon", captured.getName()),
                    () -> assertEquals("9876543210", captured.getMobileNumber()),
                    () -> assertEquals("encodedPass", captured.getPassword()),
                    () -> assertEquals("Kannur", captured.getPlace()),
                    () -> assertEquals("Female", captured.getGender()),
                    () -> assertEquals(Role.ROLE_PATIENT, captured.getRole())
            );
            assertSame(auth, SecurityContextHolder.getContext().getAuthentication());
        }

        @Test
        @DisplayName("Should allow null gender during registration")
        void registerPatientWithNullGender() {
            registerRequest.setGender(null);
            Authentication auth = mock(Authentication.class);
            when(userRepository.existsByMobileNumber("9876543210")).thenReturn(false);
            when(passwordEncoder.encode("secret123")).thenReturn("encodedPass");
            when(userRepository.save(any(User.class))).thenReturn(patientUser);
            when(authenticationManager.authenticate(any())).thenReturn(auth);
            when(jwtUtils.generateJwtToken(auth)).thenReturn("jwt");

            userService.registerPatient(registerRequest);

            verify(userRepository).save(userCaptor.capture());
            assertNull(userCaptor.getValue().getGender());
        }

        @Test
        @DisplayName("Should throw BadRequestException when passwords do not match")
        void registerPatientPasswordMismatch() {
            registerRequest.setConfirmPassword("different");

            BadRequestException ex = assertThrows(BadRequestException.class,
                    () -> userService.registerPatient(registerRequest));
            assertEquals("Passwords do not match", ex.getMessage());

            verifyNoInteractions(userRepository, passwordEncoder, authenticationManager, jwtUtils);
        }

        @Test
        @DisplayName("Should throw DuplicateResourceException when mobile number already exists")
        void registerPatientDuplicateMobile() {
            when(userRepository.existsByMobileNumber("9876543210")).thenReturn(true);

            assertThrows(DuplicateResourceException.class,
                    () -> userService.registerPatient(registerRequest));

            verify(userRepository, never()).save(any());
            verifyNoInteractions(authenticationManager, jwtUtils);
        }
    }

    @Nested
    @DisplayName("login tests")
    class LoginTests {

        @Test
        @DisplayName("Should authenticate and return AuthResponse on valid credentials")
        void loginSuccess() {
            UserDetailsImpl principal = UserDetailsImpl.build(patientUser);
            Authentication auth = new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities());

            when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class))).thenReturn(auth);
            when(jwtUtils.generateJwtToken(auth)).thenReturn("jwt-login-token");
            when(userRepository.findById(10L)).thenReturn(Optional.of(patientUser));

            AuthResponse response = userService.login(new LoginRequest(" 9876543210 ", "secret123"));

            assertAll(
                    () -> assertEquals("jwt-login-token", response.getToken()),
                    () -> assertEquals(10L, response.getId()),
                    () -> assertEquals("Anjali Menon", response.getName()),
                    () -> assertEquals(Role.ROLE_PATIENT, response.getRole())
            );
            assertSame(auth, SecurityContextHolder.getContext().getAuthentication());
        }

        @Test
        @DisplayName("Should propagate BadCredentialsException when authentication fails")
        void loginInvalidCredentials() {
            when(authenticationManager.authenticate(any()))
                    .thenThrow(new BadCredentialsException("Bad credentials"));

            assertThrows(BadCredentialsException.class,
                    () -> userService.login(new LoginRequest("9876543210", "wrong")));
            verifyNoInteractions(jwtUtils, userRepository);
        }

        @Test
        @DisplayName("Should throw ResourceNotFoundException when authenticated user is missing in DB")
        void loginUserMissingInDatabase() {
            UserDetailsImpl principal = UserDetailsImpl.build(patientUser);
            Authentication auth = new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities());

            when(authenticationManager.authenticate(any())).thenReturn(auth);
            when(jwtUtils.generateJwtToken(auth)).thenReturn("jwt");
            when(userRepository.findById(10L)).thenReturn(Optional.empty());

            assertThrows(ResourceNotFoundException.class,
                    () -> userService.login(new LoginRequest("9876543210", "secret123")));
        }
    }

    @Nested
    @DisplayName("getCurrentUser tests")
    class GetCurrentUserTests {

        @Test
        @DisplayName("Should return current user when SecurityContext holds UserDetailsImpl")
        void getCurrentUserSuccess() {
            UserDetailsImpl principal = UserDetailsImpl.build(patientUser);
            SecurityContextHolder.getContext().setAuthentication(
                    new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities())
            );
            when(userRepository.findById(10L)).thenReturn(Optional.of(patientUser));

            User result = userService.getCurrentUser();
            assertEquals(10L, result.getId());
            assertEquals("Anjali Menon", result.getName());
        }

        @Test
        @DisplayName("Should throw BadRequestException when no authentication is present")
        void getCurrentUserNoAuth() {
            assertThrows(BadRequestException.class, () -> userService.getCurrentUser());
            verifyNoInteractions(userRepository);
        }

        @Test
        @DisplayName("Should throw BadRequestException when principal is anonymous string")
        void getCurrentUserAnonymousPrincipal() {
            SecurityContextHolder.getContext().setAuthentication(
                    new UsernamePasswordAuthenticationToken("anonymousUser", null)
            );
            assertThrows(BadRequestException.class, () -> userService.getCurrentUser());
        }

        @Test
        @DisplayName("Should throw ResourceNotFoundException when current user does not exist in DB")
        void getCurrentUserNotFoundInDb() {
            UserDetailsImpl principal = UserDetailsImpl.build(patientUser);
            SecurityContextHolder.getContext().setAuthentication(
                    new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities())
            );
            when(userRepository.findById(10L)).thenReturn(Optional.empty());

            assertThrows(ResourceNotFoundException.class, () -> userService.getCurrentUser());
        }
    }

    @Nested
    @DisplayName("resetPatientPassword tests")
    class ResetPasswordTests {

        @Test
        @DisplayName("Should encode and save new password for patient account")
        void resetPatientPasswordSuccess() {
            when(userRepository.findByMobileNumber("9876543210")).thenReturn(Optional.of(patientUser));
            when(passwordEncoder.encode("newPass123")).thenReturn("encodedNewPass");

            userService.resetPatientPassword("9876543210", "newPass123");

            assertEquals("encodedNewPass", patientUser.getPassword());
            verify(userRepository).save(patientUser);
        }

        @Test
        @DisplayName("Should throw ResourceNotFoundException when patient mobile does not exist")
        void resetPatientPasswordNotFound() {
            when(userRepository.findByMobileNumber("0000000000")).thenReturn(Optional.empty());

            assertThrows(ResourceNotFoundException.class,
                    () -> userService.resetPatientPassword("0000000000", "newPass123"));
            verify(userRepository, never()).save(any());
        }

        @Test
        @DisplayName("Should throw ForbiddenException when target account is ROLE_DOCTOR_ADMIN")
        void resetDoctorPasswordForbidden() {
            User doctor = new User("Dr. Pradeep", "1111111111", "pass", 48, "Kannur", "Male", Role.ROLE_DOCTOR_ADMIN);
            when(userRepository.findByMobileNumber("1111111111")).thenReturn(Optional.of(doctor));

            assertThrows(ForbiddenException.class,
                    () -> userService.resetPatientPassword("1111111111", "newPass123"));
            verify(userRepository, never()).save(any());
        }
    }
}
