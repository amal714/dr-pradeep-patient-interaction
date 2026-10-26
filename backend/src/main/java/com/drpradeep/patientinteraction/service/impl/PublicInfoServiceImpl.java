package com.drpradeep.patientinteraction.service.impl;

import com.drpradeep.patientinteraction.config.RedisCacheConfig;
import com.drpradeep.patientinteraction.dto.CenterInfoDto;
import com.drpradeep.patientinteraction.dto.DoctorInfoResponse;
import com.drpradeep.patientinteraction.service.PublicInfoService;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

@Service
public class PublicInfoServiceImpl implements PublicInfoService {

    @Override
    @Cacheable(value = RedisCacheConfig.CACHE_DOCTOR_INFO, key = "'public_doctor_profile'")
    public DoctorInfoResponse getDoctorInfo() {
        List<String> degrees = Arrays.asList(
                "MBBS - Govt Medical College Calicut",
                "MD (General Medicine) - Govt Medical College Calicut",
                "DM (Nephrology) - Govt Medical College Calicut"
        );

        String educationSummary = "Completed all 3 degrees (MBBS, MD General Medicine, DM Nephrology) at Government Medical College Calicut, demonstrating rigorous clinical training and academic excellence at premier government institutions.";

        String bio = "Dr. Pradeep V.R. is a renowned Consultant Nephrologist dedicated to providing compassionate, evidence-based kidney care. With comprehensive training from Government Medical College Calicut, he specializes in managing complex renal diseases, acute kidney injury, chronic kidney disease (CKD), glomerular disorders, hypertension, and dialysis management.";

        List<String> areasOfExpertise = Arrays.asList(
                "Chronic Kidney Disease (CKD) Management",
                "Hemodialysis & Peritoneal Dialysis Care",
                "Glomerular Diseases & Nephrotic Syndrome",
                "Critical Care & Intensive Care Nephrology",
                "Diabetic Nephropathy & Renal Nutrition",
                "Refractory Hypertension & Electrolyte Imbalances",
                "Kidney Biopsy & Vascular Access Planning"
        );

        List<CenterInfoDto> centers = Arrays.asList(
                new CenterInfoDto(
                        "Aster MIMS Kannur",
                        "PRIMARY CENTRE",
                        "Chala East, Kannur, Kerala - 670621",
                        Arrays.asList("+91 497 662 1000", "+91 497 282 5555"),
                        "info.mimsknr@asterhospital.com",
                        "https://www.asterhospitals.in/doctors/aster-mims-kannur/dr-pradeep-v-r",
                        "https://www.asterhospitals.in/doctors/aster-mims-kannur/dr-pradeep-v-r",
                        "Aster MIMS Kannur Chala East",
                        "Daily OPD Consultations & Dialysis Rounds"
                ),
                new CenterInfoDto(
                        "HNC Hospitals",
                        "ONCE OR TWICE A WEEK",
                        "Mattannur / Kuthuparamba Road, Kannur District, Kerala",
                        Arrays.asList("+91 490 247 0000", "+91 490 247 1111"),
                        "info@hnchospitals.com",
                        "https://hnchospitals.com/doctors/dr-pradeep-v-r/",
                        "https://hnchospitals.com/doctors/dr-pradeep-v-r/",
                        "HNC Hospitals Mattannur Kannur",
                        "Visiting Consultations (Once or Twice a Week)"
                ),
                new CenterInfoDto(
                        "Tely Medical Centre Ltd",
                        "CLINIC CENTRE",
                        "Thiruvangad, Thalassery - 670103, Kannur District, Kerala",
                        Arrays.asList("+91 490 2342658", "+91 490 2341944", "+91 490 2328900"),
                        "telymedltd@yahoo.com",
                        "http://www.telymedicalcentre.in",
                        "http://www.telymedicalcentre.in",
                        "Tely Medical Centre Ltd Thiruvangad Thalassery",
                        "Specialist Outpatient Consultations by Appointment"
                ),
                new CenterInfoDto(
                        "Prabha Poly Clinic",
                        "CLINIC CENTRE",
                        "Thalassery Mysore Road, Koothuparamba, Kerala - 670643",
                        Collections.singletonList("+91 490 236 1234"),
                        "prabhapolyclinic@gmail.com",
                        null,
                        null,
                        "Prabha Poly Clinic Koothuparamba",
                        "Evening Consultations by Prior Booking"
                )
        );

        return new DoctorInfoResponse(
                "Dr. Pradeep V.R.",
                "Consultant Nephrologist",
                "Nephrology & Renal Medicine",
                degrees,
                educationSummary,
                bio,
                areasOfExpertise,
                centers,
                "https://www.facebook.com/pradeep.vr.77/"
        );
    }
}
