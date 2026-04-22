package com.DagdaBack.Dagda_Back.mappers;

import org.springframework.stereotype.Component;

import com.DagdaBack.Dagda_Back.dto.request.TechnologiesRequest;
import com.DagdaBack.Dagda_Back.entities.Developer;
import com.DagdaBack.Dagda_Back.entities.Technologies;
import com.DagdaBack.Dagda_Back.repositories.DeveloperRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class TechnologiesMapper {
    
    private final DeveloperRepository developerRepository;
    
    /**
     * Convierte TechnologiesRequest a Technologies Entity
     * Usado para CREAR una nueva tecnología
     * 
     * @param request - Datos del cliente
     * @return Technologies - Entidad lista para guardar en BD
     */
    public Technologies toEntity(TechnologiesRequest request) {
        Technologies technology = new Technologies();
        
        // Mapear campos simples
        technology.setName(request.getName());
        
        // Mapear relación con Developer
        if (request.getDeveloperId() != null) {
            Developer developer = developerRepository.findById(request.getDeveloperId())
                .orElseThrow(() -> new RuntimeException(
                    "Developer not found with id: " + request.getDeveloperId()));
            technology.setDeveloper(developer);
        }
        
        return technology;
    }
    
    /**
     * Actualiza una entidad existente con los datos del Request
     * Usado para ACTUALIZAR una tecnología sin crear una nueva
     * 
     * @param technology - Entidad existente
     * @param request - Nuevos datos del cliente
     */
    public void updateEntity(Technologies technology, TechnologiesRequest request) {
        // Actualizar campos simples
        technology.setName(request.getName());
        
        // Actualizar relación con Developer si cambió
        if (request.getDeveloperId() != null) {
            Developer developer = developerRepository.findById(request.getDeveloperId())
                .orElseThrow(() -> new RuntimeException(
                    "Developer not found with id: " + request.getDeveloperId()));
            technology.setDeveloper(developer);
        }
    }
}
