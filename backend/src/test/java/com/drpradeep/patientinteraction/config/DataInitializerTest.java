package com.drpradeep.patientinteraction.config;

import com.drpradeep.patientinteraction.entity.Role;
import com.drpradeep.patientinteraction.entity.User;
import com.drpradeep.patientinteraction.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DataInitializerTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private DataInitializer dataInitializer;

    @BeforeEach
    void setUp() {
        ReflectionTestUtils.setField(dataInitializer, "doctorName", "Dr. Pradeep V.R.");
        ReflectionTestUtils.setField(dataInitializer, "doctorMobile", "1111111111");
        ReflectionTestUtils.setField(dataInitializer, "doctorPassword", "password");
        ReflectionTestUtils.setField(dataInitializer, "doctorPlace", "Kannur");
        ReflectionTestUtils.setField(dataInitializer, "doctorAge", 48);
    }

    @Test
    @DisplayName("Should seed Doctor Admin when not already present in database")
    void seedsDoctorAdminWhenMissing() {
        when(userRepository.existsByMobileNumber("1111111111")).thenReturn(false);
        when(passwordEncoder.encode("password")).thenReturn("encoded-doc-pass");

        dataInitializer.run();

        ArgumentCaptor<User> captor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(captor.capture());

        User saved = captor.getValue();
        assertAll(
                () -> assertEquals("Dr. Pradeep V.R.", saved.getName()),
                () -> assertEquals("1111111111", saved.getMobileNumber()),
                () -> assertEquals("encoded-doc-pass", saved.getPassword()),
                () -> assertEquals(Role.ROLE_DOCTOR_ADMIN, saved.getRole()),
                () -> assertEquals("Kannur", saved.getPlace()),
                () -> assertEquals(48, saved.getAge()),
                () -> assertEquals("Male", saved.getGender())
        );
    }

    @Test
    @DisplayName("Should skip seeding when Doctor Admin already exists")
    void skipsSeedingWhenAlreadyPresent() {
        when(userRepository.existsByMobileNumber("1111111111")).thenReturn(true);

        dataInitializer.run();

        verify(userRepository, never()).save(any());
        verifyNoInteractions(passwordEncoder);
    }
}
