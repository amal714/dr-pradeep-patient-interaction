package com.drpradeep.patientinteraction.repository;

import com.drpradeep.patientinteraction.entity.PatientQuery;
import com.drpradeep.patientinteraction.entity.QueryResponse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QueryResponseRepository extends JpaRepository<QueryResponse, Long> {
    List<QueryResponse> findByQueryOrderByCreatedAtAsc(PatientQuery query);
}
