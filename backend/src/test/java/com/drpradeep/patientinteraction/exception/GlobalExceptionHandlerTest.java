package com.drpradeep.patientinteraction.exception;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.ConstraintViolationException;
import jakarta.validation.Path;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.LockedException;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.util.Set;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class GlobalExceptionHandlerTest {

    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders
                .standaloneSetup(new DummyController())
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();
    }

    @Test
    @DisplayName("Should return 404 Not Found for ResourceNotFoundException")
    void handleResourceNotFound() throws Exception {
        mockMvc.perform(get("/test/not-found"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.error").value("Not Found"))
                .andExpect(jsonPath("$.message").value("Query not found"))
                .andExpect(jsonPath("$.path").value("/test/not-found"))
                .andExpect(jsonPath("$.timestamp").exists());
    }

    @Test
    @DisplayName("Should return 400 Bad Request for BadRequestException")
    void handleBadRequest() throws Exception {
        mockMvc.perform(get("/test/bad-request"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.message").value("Invalid state"));
    }

    @Test
    @DisplayName("Should return 409 Conflict for DuplicateResourceException")
    void handleDuplicateResource() throws Exception {
        mockMvc.perform(get("/test/duplicate"))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.status").value(409))
                .andExpect(jsonPath("$.message").value("Already exists"));
    }

    @Test
    @DisplayName("Should return 403 Forbidden for ForbiddenException and AccessDeniedException")
    void handleForbiddenAndAccessDenied() throws Exception {
        mockMvc.perform(get("/test/forbidden"))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.status").value(403))
                .andExpect(jsonPath("$.message").value("Access restricted"));

        mockMvc.perform(get("/test/access-denied"))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.status").value(403))
                .andExpect(jsonPath("$.message").value("You do not have permission to perform this action"));
    }

    @Test
    @DisplayName("Should return 401 Unauthorized for BadCredentialsException")
    void handleBadCredentials() throws Exception {
        mockMvc.perform(get("/test/bad-credentials"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401))
                .andExpect(jsonPath("$.message").value("Invalid mobile number or password"));
    }

    @Test
    @DisplayName("Should return 400 with field validationErrors map for MethodArgumentNotValidException")
    void handleValidationErrors() throws Exception {
        mockMvc.perform(post("/test/validate")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.validationErrors.name").value("Name is required"));
    }

    @Test
    @DisplayName("Should return 400 for malformed JSON body")
    void handleMalformedJson() throws Exception {
        mockMvc.perform(post("/test/validate")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{invalid-json"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.message").value("Malformed or unreadable JSON request body"));
    }

    @Test
    @DisplayName("Should return 400 for type mismatch and missing parameter")
    void handleTypeMismatchAndMissingParam() throws Exception {
        mockMvc.perform(get("/test/items/not-a-number"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));

        mockMvc.perform(get("/test/search"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.message").value("Required request parameter 'query' is missing"));
    }

    @Test
    @DisplayName("Should return 405 Method Not Allowed and 415 Unsupported Media Type")
    void handleMethodNotAllowedAndUnsupportedMediaType() throws Exception {
        mockMvc.perform(post("/test/not-found"))
                .andExpect(status().isMethodNotAllowed())
                .andExpect(jsonPath("$.status").value(405));

        mockMvc.perform(post("/test/validate")
                        .contentType(MediaType.TEXT_PLAIN)
                        .content("hello"))
                .andExpect(status().isUnsupportedMediaType())
                .andExpect(jsonPath("$.status").value(415));
    }

    @Test
    @DisplayName("Should return 409 Conflict for DataIntegrityViolationException")
    void handleDataIntegrityViolation() throws Exception {
        mockMvc.perform(get("/test/db-conflict"))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409));
    }

    @Test
    @DisplayName("Should return 500 without leaking internal exception details")
    void handleGenericException() throws Exception {
        mockMvc.perform(get("/test/boom"))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.status").value(500))
                .andExpect(jsonPath("$.message").value("An unexpected internal error occurred. Please try again later."));
    }

    @Test
    @DisplayName("Should return 401 for AuthenticationException, 404 for NoResourceFoundException, and 400 for ConstraintViolationException")
    void handleAuthNoResourceAndConstraintViolation() throws Exception {
        mockMvc.perform(get("/test/auth-error"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401))
                .andExpect(jsonPath("$.message").value("Authentication failed"));

        mockMvc.perform(get("/test/no-resource"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message").value("The requested endpoint does not exist"));

        mockMvc.perform(get("/test/constraint"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.validationErrors.mobile").value("Must be 10 digits"));
    }

    @RestController
    @RequestMapping("/test")
    static class DummyController {
        @GetMapping("/not-found")
        public void notFound() {
            throw new ResourceNotFoundException("Query not found");
        }

        @GetMapping("/bad-request")
        public void badRequest() {
            throw new BadRequestException("Invalid state");
        }

        @GetMapping("/duplicate")
        public void duplicate() {
            throw new DuplicateResourceException("Already exists");
        }

        @GetMapping("/forbidden")
        public void forbidden() {
            throw new ForbiddenException("Access restricted");
        }

        @GetMapping("/access-denied")
        public void accessDenied() {
            throw new AccessDeniedException("Denied");
        }

        @GetMapping("/bad-credentials")
        public void badCredentials() {
            throw new BadCredentialsException("Bad credentials");
        }

        @PostMapping("/validate")
        public void validate(@Valid @RequestBody DummyPayload payload) {
        }

        @GetMapping("/items/{id}")
        public void item(@PathVariable Long id) {
        }

        @GetMapping("/search")
        public void search(@RequestParam String query) {
        }

        @GetMapping("/db-conflict")
        public void dbConflict() {
            throw new DataIntegrityViolationException("Duplicate key SQL detail");
        }

        @GetMapping("/boom")
        public void boom() {
            throw new IllegalStateException("Sensitive internal stack detail");
        }

        @GetMapping("/auth-error")
        public void authError() {
            throw new LockedException("Account locked");
        }

        @GetMapping("/no-resource")
        public void noResource() throws NoResourceFoundException {
            throw new NoResourceFoundException(HttpMethod.GET, "/test/no-resource");
        }

        @GetMapping("/constraint")
        @SuppressWarnings("unchecked")
        public void constraint() {
            ConstraintViolation<Object> violation = Mockito.mock(ConstraintViolation.class);
            Path path = Mockito.mock(Path.class);
            Mockito.when(path.toString()).thenReturn("mobile");
            Mockito.when(violation.getPropertyPath()).thenReturn(path);
            Mockito.when(violation.getMessage()).thenReturn("Must be 10 digits");
            throw new ConstraintViolationException(Set.of(violation));
        }
    }

    static class DummyPayload {
        @NotBlank(message = "Name is required")
        private String name;

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }
    }
}
