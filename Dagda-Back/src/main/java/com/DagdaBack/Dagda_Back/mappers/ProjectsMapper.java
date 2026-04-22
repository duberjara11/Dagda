package com.DagdaBack.Dagda_Back.mappers;

import java.util.HashSet;
import java.util.Set;

import org.springframework.stereotype.Component;

import com.DagdaBack.Dagda_Back.dto.request.ProjectsRequest;
import com.DagdaBack.Dagda_Back.entities.Developer;
import com.DagdaBack.Dagda_Back.entities.Projects;
import com.DagdaBack.Dagda_Back.entities.Technologies;
import com.DagdaBack.Dagda_Back.repositories.DeveloperRepository;
import com.DagdaBack.Dagda_Back.repositories.TechnologiesRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class ProjectsMapper {
    
    private final DeveloperRepository developerRepository;
    private final TechnologiesRepository technologiesRepository;
    
    /**
     * Convierte ProjectsRequest a Projects Entity
     * Usado para CREAR un nuevo proyecto
     * 
     * @param request - Datos del cliente
     * @return Projects - Entidad lista para guardar en BD
     */
    public Projects toEntity(ProjectsRequest request) {
        Projects project = new Projects();
        
        // Mapear campos simples
        project.setName(request.getName());
        project.setDescription(request.getDescription());
        project.setStartDate(request.getStartDate());
        project.setEndDate(request.getEndDate());
        project.setStatus(request.getStatus());
        project.setFrontendTech(request.getFrontendTech());
        project.setBackendTech(request.getBackendTech());
        project.setGithubUrl(request.getGithubUrl());
        project.setLiveUrl(request.getLiveUrl());
        
        // Mapear relación ManyToOne con Developer
        if (request.getDeveloperId() != null) {
            Developer developer = developerRepository.findById(request.getDeveloperId())
                .orElseThrow(() -> new RuntimeException(
                    "Developer not found with id: " + request.getDeveloperId()));
            project.setDeveloper(developer);
        }
        
        // Mapear relación ManyToMany con Technologies
        if (request.getTechnologiesIds() != null && !request.getTechnologiesIds().isEmpty()) {
            Set<Technologies> technologies = new HashSet<>();
            for (Long techId : request.getTechnologiesIds()) {
                Technologies tech = technologiesRepository.findById(techId)
                    .orElseThrow(() -> new RuntimeException(
                        "Technology not found with id: " + techId));
                technologies.add(tech);
            }
            project.setTechnologies(technologies);
        }
        
        return project;
    }
    
    /**
     * Actualiza una entidad existente con los datos del Request
     * Usado para ACTUALIZAR un proyecto sin crear uno nuevo
     * 
     * @param project - Entidad existente
     * @param request - Nuevos datos del cliente
     */
    public void updateEntity(Projects project, ProjectsRequest request) {
        // Actualizar campos simples
        project.setName(request.getName());
        project.setDescription(request.getDescription());
        project.setStartDate(request.getStartDate());
        project.setEndDate(request.getEndDate());
        project.setStatus(request.getStatus());
        project.setFrontendTech(request.getFrontendTech());
        project.setBackendTech(request.getBackendTech());
        project.setGithubUrl(request.getGithubUrl());
        project.setLiveUrl(request.getLiveUrl());
        
        // Actualizar relación con Developer si cambió
        if (request.getDeveloperId() != null) {
            Developer developer = developerRepository.findById(request.getDeveloperId())
                .orElseThrow(() -> new RuntimeException(
                    "Developer not found with id: " + request.getDeveloperId()));
            project.setDeveloper(developer);
        }
        
        // Actualizar relación con Technologies (reemplazar el Set completo)
        if (request.getTechnologiesIds() != null) {
            Set<Technologies> technologies = new HashSet<>();
            for (Long techId : request.getTechnologiesIds()) {
                Technologies tech = technologiesRepository.findById(techId)
                    .orElseThrow(() -> new RuntimeException(
                        "Technology not found with id: " + techId));
                technologies.add(tech);
            }
            project.setTechnologies(technologies);
        }
    }
}
