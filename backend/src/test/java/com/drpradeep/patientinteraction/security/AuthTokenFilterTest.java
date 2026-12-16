package com.drpradeep.patientinteraction.security;

import com.drpradeep.patientinteraction.entity.Role;
import com.drpradeep.patientinteraction.entity.User;
import jakarta.servlet.FilterChain;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.core.context.SecurityContextHolder;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthTokenFilterTest {

    @Mock
    private JwtUtils jwtUtils;

    @Mock
    private UserDetailsServiceImpl userDetailsService;

    @Mock
    private FilterChain filterChain;

    @InjectMocks
    private AuthTokenFilter authTokenFilter;

    private MockHttpServletRequest request;
    private MockHttpServletResponse response;

    @BeforeEach
    void setUp() {
        SecurityContextHolder.clearContext();
        request = new MockHttpServletRequest();
        response = new MockHttpServletResponse();
    }

    @AfterEach
    void tearDown() {
        SecurityContextHolder.clearContext();
    }

    @Test
    @DisplayName("Should authenticate request when valid Bearer token is provided")
    void validBearerTokenSetsAuthentication() throws Exception {
        User user = new User("Ravi", "9876543210", "pass", 40, "Kannur", "Male", Role.ROLE_PATIENT);
        user.setId(5L);
        UserDetailsImpl details = UserDetailsImpl.build(user);

        request.addHeader("Authorization", "Bearer valid-token");
        when(jwtUtils.validateJwtToken("valid-token")).thenReturn(true);
        when(jwtUtils.getMobileNumberFromJwtToken("valid-token")).thenReturn("9876543210");
        when(userDetailsService.loadUserByUsername("9876543210")).thenReturn(details);

        authTokenFilter.doFilterInternal(request, response, filterChain);

        assertNotNull(SecurityContextHolder.getContext().getAuthentication());
        assertEquals("9876543210", SecurityContextHolder.getContext().getAuthentication().getName());
        verify(filterChain).doFilter(request, response);
    }

    @Test
    @DisplayName("Should skip authentication when Authorization header is absent or not Bearer")
    void missingOrNonBearerHeaderContinuesFilterChain() throws Exception {
        request.addHeader("Authorization", "Basic abc123");

        authTokenFilter.doFilterInternal(request, response, filterChain);

        assertNull(SecurityContextHolder.getContext().getAuthentication());
        verifyNoInteractions(jwtUtils, userDetailsService);
        verify(filterChain).doFilter(request, response);
    }

    @Test
    @DisplayName("Should continue filter chain without setting auth when token is invalid")
    void invalidTokenDoesNotAuthenticate() throws Exception {
        request.addHeader("Authorization", "Bearer bad-token");
        when(jwtUtils.validateJwtToken("bad-token")).thenReturn(false);

        authTokenFilter.doFilterInternal(request, response, filterChain);

        assertNull(SecurityContextHolder.getContext().getAuthentication());
        verifyNoInteractions(userDetailsService);
        verify(filterChain).doFilter(request, response);
    }

    @Test
    @DisplayName("Should swallow unexpected auth lookup exceptions and continue filter chain")
    void exceptionDuringUserLookupContinuesFilterChain() throws Exception {
        request.addHeader("Authorization", "Bearer token");
        when(jwtUtils.validateJwtToken("token")).thenReturn(true);
        when(jwtUtils.getMobileNumberFromJwtToken("token")).thenReturn("9876543210");
        when(userDetailsService.loadUserByUsername("9876543210"))
                .thenThrow(new RuntimeException("DB unavailable"));

        assertDoesNotThrow(() -> authTokenFilter.doFilterInternal(request, response, filterChain));
        assertNull(SecurityContextHolder.getContext().getAuthentication());
        verify(filterChain).doFilter(request, response);
    }
}
