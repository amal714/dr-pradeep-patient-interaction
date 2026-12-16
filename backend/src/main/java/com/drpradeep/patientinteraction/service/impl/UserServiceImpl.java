package com.drpradeep.patientinteraction.service.impl;

import com.drpradeep.patientinteraction.config.RedisCacheConfig;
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
import com.drpradeep.patientinteraction.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;

    @Autowired
    public UserServiceImpl(UserRepository userRepository,
                           PasswordEncoder passwordEncoder,
                           AuthenticationManager authenticationManager,
                           JwtUtils jwtUtils) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtils = jwtUtils;
    }

    @Override
    @Transactional
    @CacheEvict(value = RedisCacheConfig.CACHE_DOCTOR_STATS, allEntries = true)
    public AuthResponse registerPatient(RegisterRequest request) {
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new BadRequestException("Passwords do not match");
        }

        if (userRepository.existsByMobileNumber(request.getMobileNumber().trim())) {
            throw new DuplicateResourceException("Mobile number is already registered. Please login instead.");
        }

        User user = new User();
        user.setName(request.getName().trim());
        user.setMobileNumber(request.getMobileNumber().trim());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setAge(request.getAge());
        user.setPlace(request.getPlace().trim());
        user.setGender(request.getGender() != null ? request.getGender().trim() : null);
        user.setRole(Role.ROLE_PATIENT);

        User saved = userRepository.save(user);

        // Authenticate immediately upon registration
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getMobileNumber().trim(), request.getPassword())
        );
        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        return new AuthResponse(
                jwt,
                saved.getId(),
                saved.getName(),
                saved.getMobileNumber(),
                saved.getRole(),
                saved.getAge(),
                saved.getPlace(),
                saved.getGender()
        );
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getMobileNumber().trim(), request.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userDetails.getId()));

        return new AuthResponse(
                jwt,
                user.getId(),
                user.getName(),
                user.getMobileNumber(),
                user.getRole(),
                user.getAge(),
                user.getPlace(),
                user.getGender()
        );
    }

    @Override
    @Transactional(readOnly = true)
    public User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !(authentication.getPrincipal() instanceof UserDetailsImpl)) {
            throw new BadRequestException("No authenticated user found in session");
        }
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userDetails.getId()));
    }

    @Override
    @Transactional
    public void resetPatientPassword(String mobileNumber, String newPassword) {
        User patient = userRepository.findByMobileNumber(mobileNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with mobile number: " + mobileNumber));

        if (patient.getRole() != Role.ROLE_PATIENT) {
            throw new ForbiddenException("Can only reset password for patient accounts");
        }

        patient.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(patient);
    }
}
