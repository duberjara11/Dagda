package com.DagdaBack.Dagda_Back.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.DagdaBack.Dagda_Back.dto.response.EducationResponse;
import com.DagdaBack.Dagda_Back.entities.Education;

@Repository
public interface EducationRepository extends JpaRepository<Education, Long> {
    
    // Proyecciones que retornan solo los campos del DTO Response
    List<EducationResponse> findAllBy();
    
    Optional<EducationResponse> findEducationById(Long id);
}


