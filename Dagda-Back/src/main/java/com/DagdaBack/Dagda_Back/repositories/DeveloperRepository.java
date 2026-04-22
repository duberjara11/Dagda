package com.DagdaBack.Dagda_Back.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.DagdaBack.Dagda_Back.dto.response.DeveloperResponse;
import com.DagdaBack.Dagda_Back.entities.Developer;

@Repository
public interface DeveloperRepository extends JpaRepository<Developer, Long> {
    
    // Proyecciones que retornan solo los campos del DTO Response
    List<DeveloperResponse> findAllBy();
    
    Optional<DeveloperResponse> findDeveloperById(Long id);
}
