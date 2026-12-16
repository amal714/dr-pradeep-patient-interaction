package com.drpradeep.patientinteraction.service;

import com.drpradeep.patientinteraction.dto.CenterInfoDto;
import com.drpradeep.patientinteraction.dto.DoctorInfoResponse;
import com.drpradeep.patientinteraction.service.impl.PublicInfoServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class PublicInfoServiceImplTest {

    private PublicInfoServiceImpl publicInfoService;

    @BeforeEach
    void setUp() {
        publicInfoService = new PublicInfoServiceImpl();
    }

    @Test
    @DisplayName("Should return complete doctor credentials and all four practice centers")
    void getDoctorInfoReturnsCompleteProfile() {
        DoctorInfoResponse info = publicInfoService.getDoctorInfo();

        assertAll(
                () -> assertNotNull(info),
                () -> assertEquals("Dr. Pradeep V.R.", info.getName()),
                () -> assertEquals("Consultant Nephrologist", info.getTitle()),
                () -> assertEquals("Nephrology & Renal Medicine", info.getSpecialty()),
                () -> assertEquals(3, info.getDegrees().size()),
                () -> assertEquals(7, info.getAreasOfExpertise().size()),
                () -> assertEquals(4, info.getCenters().size()),
                () -> assertTrue(info.getEducationSummary().contains("Government Medical College Calicut")),
                () -> assertNotNull(info.getBio()),
                () -> assertTrue(info.getFacebookUrl().contains("facebook.com"))
        );

        CenterInfoDto primaryCenter = info.getCenters().get(0);
        assertAll(
                () -> assertEquals("Aster MIMS Kannur", primaryCenter.getName()),
                () -> assertEquals("PRIMARY CENTRE", primaryCenter.getTag()),
                () -> assertFalse(primaryCenter.getPhoneNumbers().isEmpty())
        );
    }
}
