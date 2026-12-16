package com.drpradeep.patientinteraction.security;

import com.drpradeep.patientinteraction.entity.Role;
import com.drpradeep.patientinteraction.entity.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.*;

class JwtUtilsTest {

    private JwtUtils jwtUtils;
    private Authentication authentication;

    @BeforeEach
    void setUp() {
        jwtUtils = new JwtUtils();
        ReflectionTestUtils.setField(jwtUtils, "jwtSecret", "DrPradeepPatientInteractionSecureJwtSecretKeyMustBeAtLeast256BitsLong2026");
        ReflectionTestUtils.setField(jwtUtils, "jwtExpirationMs", 60000);

        User user = new User("Ravi", "9876543210", "pass", 40, "Kannur", "Male", Role.ROLE_PATIENT);
        user.setId(7L);
        UserDetailsImpl principal = UserDetailsImpl.build(user);
        authentication = new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities());
    }

    @Test
    @DisplayName("Should generate valid JWT token and extract mobile number subject")
    void generateAndValidateTokenSuccess() {
        String token = jwtUtils.generateJwtToken(authentication);

        assertAll(
                () -> assertNotNull(token),
                () -> assertFalse(token.isBlank()),
                () -> assertTrue(jwtUtils.validateJwtToken(token)),
                () -> assertEquals("9876543210", jwtUtils.getMobileNumberFromJwtToken(token))
        );
    }

    @Test
    @DisplayName("Should pad short secret keys (< 32 bytes) to 256 bits and work cleanly")
    void shortSecretKeyIsPaddedSafely() {
        ReflectionTestUtils.setField(jwtUtils, "jwtSecret", "short-secret");

        String token = jwtUtils.generateJwtToken(authentication);
        assertTrue(jwtUtils.validateJwtToken(token));
        assertEquals("9876543210", jwtUtils.getMobileNumberFromJwtToken(token));
    }

    @Test
    @DisplayName("Should reject expired JWT token")
    void expiredTokenReturnsFalse() {
        ReflectionTestUtils.setField(jwtUtils, "jwtExpirationMs", -1000);
        String expiredToken = jwtUtils.generateJwtToken(authentication);

        assertFalse(jwtUtils.validateJwtToken(expiredToken));
    }

    @ParameterizedTest
    @NullAndEmptySource
    @ValueSource(strings = {"not.a.jwt", "eyJhbGciOiJIUzI1NiJ9.invalid.sig", "   "})
    @DisplayName("Should return false for null, empty, or malformed JWT strings")
    void invalidTokensReturnFalse(String invalidToken) {
        assertFalse(jwtUtils.validateJwtToken(invalidToken));
    }
}
