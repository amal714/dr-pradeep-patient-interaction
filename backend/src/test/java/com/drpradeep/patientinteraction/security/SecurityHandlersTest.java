package com.drpradeep.patientinteraction.security;

import com.drpradeep.patientinteraction.entity.Role;
import com.drpradeep.patientinteraction.entity.User;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.InsufficientAuthenticationException;

import static org.junit.jupiter.api.Assertions.*;

class SecurityHandlersTest {

    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        objectMapper = new ObjectMapper();
        objectMapper.registerModule(new JavaTimeModule());
    }

    @Test
    @DisplayName("AuthEntryPointJwt should write structured 401 JSON ErrorResponse")
    void authEntryPointWritesUnauthorizedJson() throws Exception {
        AuthEntryPointJwt entryPoint = new AuthEntryPointJwt(objectMapper);
        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/api/queries/my");
        MockHttpServletResponse response = new MockHttpServletResponse();

        entryPoint.commence(request, response, new InsufficientAuthenticationException("Full authentication required"));

        assertEquals(401, response.getStatus());
        assertEquals("application/json", response.getContentType());

        JsonNode json = objectMapper.readTree(response.getContentAsString());
        assertAll(
                () -> assertFalse(json.get("success").asBoolean()),
                () -> assertEquals(401, json.get("status").asInt()),
                () -> assertEquals("Unauthorized", json.get("error").asText()),
                () -> assertEquals("/api/queries/my", json.get("path").asText())
        );
    }

    @Test
    @DisplayName("CustomAccessDeniedHandler should write structured 403 JSON ErrorResponse")
    void accessDeniedHandlerWritesForbiddenJson() throws Exception {
        CustomAccessDeniedHandler handler = new CustomAccessDeniedHandler(objectMapper);
        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/api/doctor/stats");
        MockHttpServletResponse response = new MockHttpServletResponse();

        handler.handle(request, response, new AccessDeniedException("Forbidden"));

        assertEquals(403, response.getStatus());
        assertEquals("application/json", response.getContentType());

        JsonNode json = objectMapper.readTree(response.getContentAsString());
        assertAll(
                () -> assertFalse(json.get("success").asBoolean()),
                () -> assertEquals(403, json.get("status").asInt()),
                () -> assertEquals("Forbidden", json.get("error").asText()),
                () -> assertEquals("/api/doctor/stats", json.get("path").asText())
        );
    }

    @Test
    @DisplayName("UserDetailsImpl equals and hashCode should compare by user id")
    void userDetailsEqualsAndHashCode() {
        User u1 = new User("A", "111", "p", 20, "K", "M", Role.ROLE_PATIENT);
        u1.setId(1L);
        User u2 = new User("B", "222", "p", 30, "K", "F", Role.ROLE_PATIENT);
        u2.setId(1L);
        User u3 = new User("C", "333", "p", 40, "K", "M", Role.ROLE_PATIENT);
        u3.setId(2L);

        UserDetailsImpl d1 = UserDetailsImpl.build(u1);
        UserDetailsImpl d2 = UserDetailsImpl.build(u2);
        UserDetailsImpl d3 = UserDetailsImpl.build(u3);

        assertEquals(d1, d1);
        assertEquals(d1, d2);
        assertEquals(d1.hashCode(), d2.hashCode());
        assertNotEquals(d1, d3);
        assertNotEquals(d1, null);
        assertNotEquals(d1, "other");
    }
}
