package com.drpradeep.patientinteraction.config;

import com.drpradeep.patientinteraction.entity.Role;
import com.drpradeep.patientinteraction.entity.User;
import com.drpradeep.patientinteraction.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnClass;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@ConditionalOnClass(PasswordEncoder.class)
@ConditionalOnProperty(name = "app.seed.doctor.enabled", havingValue = "true", matchIfMissing = true)
public class DataInitializer implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.seed.doctor.name:Dr. Pradeep V.R.}")
    private String doctorName;

    @Value("${app.seed.doctor.mobile:1111111111}")
    private String doctorMobile;

    @Value("${app.seed.doctor.password:password}")
    private String doctorPassword;

    @Value("${app.seed.doctor.place:Kannur}")
    private String doctorPlace;

    @Value("${app.seed.doctor.age:48}")
    private Integer doctorAge;

    @Autowired
    public DataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (!userRepository.existsByMobileNumber(doctorMobile)) {
            logger.info("Initializing Doctor Admin user: {} with mobile: {}", doctorName, doctorMobile);
            User doctor = new User();
            doctor.setName(doctorName);
            doctor.setMobileNumber(doctorMobile);
            doctor.setPassword(passwordEncoder.encode(doctorPassword));
            doctor.setRole(Role.ROLE_DOCTOR_ADMIN);
            doctor.setPlace(doctorPlace);
            doctor.setAge(doctorAge);
            doctor.setGender("Male");
            userRepository.save(doctor);
            logger.info("Doctor Admin user successfully initialized.");
        } else {
            logger.info("Doctor Admin user with mobile {} already exists.", doctorMobile);
        }
    }
}
