package com.drpradeep.patientinteraction.security;

import com.drpradeep.patientinteraction.entity.Role;
import com.drpradeep.patientinteraction.entity.User;
import com.drpradeep.patientinteraction.repository.UserRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UserDetailsServiceImplTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserDetailsServiceImpl userDetailsService;

    @Test
    @DisplayName("Should load UserDetailsImpl when mobile number exists")
    void loadUserByUsernameSuccess() {
        User user = new User("Lakshmi", "9847001122", "hashed", 50, "Kannur", "Female", Role.ROLE_PATIENT);
        user.setId(3L);
        when(userRepository.findByMobileNumber("9847001122")).thenReturn(Optional.of(user));

        UserDetails details = userDetailsService.loadUserByUsername("9847001122");

        assertInstanceOf(UserDetailsImpl.class, details);
        UserDetailsImpl impl = (UserDetailsImpl) details;
        assertAll(
                () -> assertEquals(3L, impl.getId()),
                () -> assertEquals("Lakshmi", impl.getName()),
                () -> assertEquals("9847001122", impl.getUsername()),
                () -> assertEquals("hashed", impl.getPassword()),
                () -> assertEquals(50, impl.getAge()),
                () -> assertEquals("Kannur", impl.getPlace()),
                () -> assertEquals("Female", impl.getGender()),
                () -> assertTrue(impl.isAccountNonExpired()),
                () -> assertTrue(impl.isAccountNonLocked()),
                () -> assertTrue(impl.isCredentialsNonExpired()),
                () -> assertTrue(impl.isEnabled()),
                () -> assertEquals("ROLE_PATIENT", impl.getAuthorities().iterator().next().getAuthority())
        );
    }

    @Test
    @DisplayName("Should throw UsernameNotFoundException when mobile number is missing")
    void loadUserByUsernameNotFound() {
        when(userRepository.findByMobileNumber("0000000000")).thenReturn(Optional.empty());

        assertThrows(UsernameNotFoundException.class,
                () -> userDetailsService.loadUserByUsername("0000000000"));
    }
}
