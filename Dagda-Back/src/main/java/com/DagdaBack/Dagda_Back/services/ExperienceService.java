package com.DagdaBack.Dagda_Back.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.dto.response.ExperienceResponse;
import com.DagdaBack.Dagda_Back.entities.Experience;

@Service
public interface ExperienceService {

    // Métodos CRUD con entidades (para crear/actualizar)
    Experience save(Experience experience);
    Experience findById(Long id);
    void deleteById(Long id);
    
    // Métodos con DTOs Response (para consultar)
    List<ExperienceResponse> findAllExperiences();
    ExperienceResponse findExperienceById(Long id);
}
