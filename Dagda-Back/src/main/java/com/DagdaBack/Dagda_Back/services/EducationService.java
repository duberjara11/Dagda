package com.DagdaBack.Dagda_Back.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.dto.response.EducationResponse;
import com.DagdaBack.Dagda_Back.entities.Education;

@Service
public interface EducationService {

    // Métodos CRUD con entidades (para crear/actualizar)
    Education save(Education education);
    Education findById(Long id);
    void deleteById(Long id);
    
    // Métodos con DTOs Response (para consultar)
    List<EducationResponse> findAllEducations();
    EducationResponse findEducationById(Long id);
}
