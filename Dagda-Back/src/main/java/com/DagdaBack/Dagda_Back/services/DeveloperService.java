package com.DagdaBack.Dagda_Back.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.dto.response.DeveloperResponse;
import com.DagdaBack.Dagda_Back.entities.Developer;

@Service
public interface DeveloperService {
    
    // Métodos CRUD con entidades (para crear/actualizar)
    Developer save(Developer developer);
    Developer findById(Long id);
    void deleteById(Long id);
    
    // Métodos con DTOs Response (para consultar)
    List<DeveloperResponse> findAllDevelopers();
    DeveloperResponse findDeveloperById(Long id);
}
