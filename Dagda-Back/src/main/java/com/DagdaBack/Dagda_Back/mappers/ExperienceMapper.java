package com.DagdaBack.Dagda_Back.mappers;

import java.util.HashSet;
import java.util.Set;

import org.springframework.stereotype.Component;

import com.DagdaBack.Dagda_Back.dto.request.ExperienceRequest;
import com.DagdaBack.Dagda_Back.entities.Developer;
import com.DagdaBack.Dagda_Back.entities.Experience;
import com.DagdaBack.Dagda_Back.entities.Technologies;
import com.DagdaBack.Dagda_Back.repositories.DeveloperRepository;
import com.DagdaBack.Dagda_Back.repositories.TechnologiesRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class ExperienceMapper {
    
    private final DeveloperRepository developerRepository;
    private final TechnologiesRepository technologiesRepository;
    
    /**
     * Convierte ExperienceRequest a Experience Entity
     * Usado para CREAR una nueva experiencia
     * 
     * @param request - Datos del cliente
     * @return Experience - Entidad lista para guardar en BD
     */
    public Experience toEntity(ExperienceRequest request) {
        Experience experience = new Experience();
        
        // Mapear campos simples
        experience.setCompany(request.getCompany());
        experience.setRole(request.getRole());
        experience.setStartDate(request.getStartDate());
        experience.setEndDate(request.getEndDate());
        experience.setDescription(request.getDescription());
        
        // Mapear relación ManyToOne con Developer
        if (request.getDeveloperId() != null) {
            Developer developer = developerRepository.findById(request.getDeveloperId())
                .orElseThrow(() -> new RuntimeException(
                    "Developer not found with id: " + request.getDeveloperId()));
            experience.setDeveloper(developer);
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
            experience.setTechnologies(technologies);
        }
        
        return experience;
    }
    
    /**
     * Actualiza una entidad existente con los datos del Request
     * Usado para ACTUALIZAR una experiencia sin crear una nueva
     * 
     * @param experience - Entidad existente
     * @param request - Nuevos datos del cliente
     */
    public void updateEntity(Experience experience, ExperienceRequest request) {
        // Actualizar campos simples
        experience.setCompany(request.getCompany());
        experience.setRole(request.getRole());
        experience.setStartDate(request.getStartDate());
        experience.setEndDate(request.getEndDate());
        experience.setDescription(request.getDescription());
        
        // Actualizar relación con Developer si cambió
        if (request.getDeveloperId() != null) {
            Developer developer = developerRepository.findById(request.getDeveloperId())
                .orElseThrow(() -> new RuntimeException(
                    "Developer not found with id: " + request.getDeveloperId()));
            experience.setDeveloper(developer);
        }
        
        // Actualizar relación con Technologies
        if (request.getTechnologiesIds() != null) {
            Set<Technologies> technologies = new HashSet<>();
            for (Long techId : request.getTechnologiesIds()) {
                Technologies tech = technologiesRepository.findById(techId)
                    .orElseThrow(() -> new RuntimeException(
                        "Technology not found with id: " + techId));
                technologies.add(tech);
            }
            experience.setTechnologies(technologies);
        }
    }
}
