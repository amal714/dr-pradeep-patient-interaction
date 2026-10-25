package com.drpradeep.patientinteraction.repository;

import com.drpradeep.patientinteraction.entity.PatientQuery;
import com.drpradeep.patientinteraction.entity.QueryStatus;
import com.drpradeep.patientinteraction.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PatientQueryRepository extends JpaRepository<PatientQuery, Long> {
    List<PatientQuery> findByPatientOrderByCreatedAtDesc(User patient);
    List<PatientQuery> findAllByOrderByCreatedAtDesc();
    List<PatientQuery> findByStatusOrderByCreatedAtDesc(QueryStatus status);
    long countByStatus(QueryStatus status);
}
