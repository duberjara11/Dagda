package com.DagdaBack.Dagda_Back.mappers;

import java.util.HashSet;
import java.util.Set;

import org.springframework.stereotype.Component;

import com.DagdaBack.Dagda_Back.dto.request.EducationRequest;
import com.DagdaBack.Dagda_Back.entities.Developer;
import com.DagdaBack.Dagda_Back.entities.Education;
import com.DagdaBack.Dagda_Back.entities.Technologies;
import com.DagdaBack.Dagda_Back.repositories.DeveloperRepository;
import com.DagdaBack.Dagda_Back.repositories.TechnologiesRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class EducationMapper {
    
    private final DeveloperRepository developerRepository;
    private final TechnologiesRepository technologiesRepository;
    
    /**
     * Convierte EducationRequest a Education Entity
     * Usado para CREAR una nueva educación
     * 
     * @param request - Datos del cliente
     * @return Education - Entidad lista para guardar en BD
     */
    public Education toEntity(EducationRequest request) {
        Education education = new Education();
        
        // Mapear campos simples
        education.setInstitution(request.getInstitution());
        education.setDegree(request.getDegree());
        education.setFieldOfStudy(request.getFieldOfStudy());
        education.setStartDate(request.getStartDate());
        education.setEndDate(request.getEndDate());
        
        // Mapear relación ManyToOne con Developer
        if (request.getDeveloperId() != null) {
            Developer developer = developerRepository.findById(request.getDeveloperId())
                .orElseThrow(() -> new RuntimeException(
                    "Developer not found with id: " + request.getDeveloperId()));
            education.setDeveloper(developer);
        }
        
        // Mapear relación ManyToMany con Technologies
        if (request.getTechnologyIds() != null && !request.getTechnologyIds().isEmpty()) {
            Set<Technologies> technologies = new HashSet<>();
            for (Long techId : request.getTechnologyIds()) {
                Technologies tech = technologiesRepository.findById(techId)
                    .orElseThrow(() -> new RuntimeException(
                        "Technology not found with id: " + techId));
                technologies.add(tech);
            }
            education.setTechnologies(technologies);
        }
        
        return education;
    }
    
    /**
     * Actualiza una entidad existente con los datos del Request
     * Usado para ACTUALIZAR una educación sin crear una nueva
     * 
     * @param education - Entidad existente
     * @param request - Nuevos datos del cliente
     */
    public void updateEntity(Education education, EducationRequest request) {
        // Actualizar campos simples
        education.setInstitution(request.getInstitution());
        education.setDegree(request.getDegree());
        education.setFieldOfStudy(request.getFieldOfStudy());
        education.setStartDate(request.getStartDate());
        education.setEndDate(request.getEndDate());
        
        // Actualizar relación con Developer si cambió
        if (request.getDeveloperId() != null) {
            Developer developer = developerRepository.findById(request.getDeveloperId())
                .orElseThrow(() -> new RuntimeException(
                    "Developer not found with id: " + request.getDeveloperId()));
            education.setDeveloper(developer);
        }
        
        // Actualizar relación con Technologies
        if (request.getTechnologyIds() != null) {
            Set<Technologies> technologies = new HashSet<>();
            for (Long techId : request.getTechnologyIds()) {
                Technologies tech = technologiesRepository.findById(techId)
                    .orElseThrow(() -> new RuntimeException(
                        "Technology not found with id: " + techId));
                technologies.add(tech);
            }
            education.setTechnologies(technologies);
        }
    }
}
