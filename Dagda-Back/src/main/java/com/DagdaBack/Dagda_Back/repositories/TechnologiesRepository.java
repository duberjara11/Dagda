package com.DagdaBack.Dagda_Back.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.DagdaBack.Dagda_Back.dto.response.TechnologiesResponse;
import com.DagdaBack.Dagda_Back.entities.Technologies;

@Repository
public interface TechnologiesRepository extends JpaRepository<Technologies, Long> {
    
    // Proyecciones que retornan solo los campos del DTO Response
    List<TechnologiesResponse> findAllBy();
    
    Optional<TechnologiesResponse> findTechnologiesById(Long id);
}
