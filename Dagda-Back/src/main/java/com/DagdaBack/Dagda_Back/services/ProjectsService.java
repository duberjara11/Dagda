package com.DagdaBack.Dagda_Back.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.dto.response.ProjectsResponse;
import com.DagdaBack.Dagda_Back.entities.Projects;

@Service
public interface ProjectsService {
    
    // Métodos CRUD con entidades (para crear/actualizar)
    Projects save(Projects projects);
    Projects findById(Long id);
    void deleteById(Long id);
    
    // Métodos con DTOs Response (para consultar)
    List<ProjectsResponse> findAllProjects();
    ProjectsResponse findProjectById(Long id);
}
