package com.DagdaBack.Dagda_Back.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.DagdaBack.Dagda_Back.dto.response.ExperienceResponse;
import com.DagdaBack.Dagda_Back.entities.Experience;

@Repository
public interface ExperienceRepository extends JpaRepository<Experience, Long> {
    
    // Proyecciones que retornan solo los campos del DTO Response
    List<ExperienceResponse> findAllBy();
    
    Optional<ExperienceResponse> findExperienceById(Long id);
}
