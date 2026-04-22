package com.DagdaBack.Dagda_Back.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.dto.response.TechnologiesResponse;
import com.DagdaBack.Dagda_Back.entities.Technologies;

@Service
public interface TechnologiesService {
    
    // Métodos CRUD con entidades (para crear/actualizar)
    Technologies save(Technologies technologies);
    Technologies findById(Long id);
    void deleteById(Long id);
    
    // Métodos con DTOs Response (para consultar)
    List<TechnologiesResponse> findAllTechnologies();
    TechnologiesResponse findTechnologyById(Long id);
}
