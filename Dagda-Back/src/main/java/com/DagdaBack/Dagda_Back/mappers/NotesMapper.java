package com.DagdaBack.Dagda_Back.mappers;

import java.sql.Date;

import org.springframework.stereotype.Component;

import com.DagdaBack.Dagda_Back.dto.request.NotesRequest;
import com.DagdaBack.Dagda_Back.entities.Developer;
import com.DagdaBack.Dagda_Back.entities.Notes;
import com.DagdaBack.Dagda_Back.entities.Projects;
import com.DagdaBack.Dagda_Back.repositories.DeveloperRepository;
import com.DagdaBack.Dagda_Back.repositories.ProjectsRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class NotesMapper {
    
    private final DeveloperRepository developerRepository;
    private final ProjectsRepository projectsRepository;
    
    /**
     * Convierte NotesRequest a Notes Entity
     * Usado para CREAR una nueva nota
     * 
     * @param request - Datos del cliente
     * @return Notes - Entidad lista para guardar en BD
     */
    public Notes toEntity(NotesRequest request) {
        Notes note = new Notes();
        
        // Mapear campos simples
        note.setContent(request.getContent());
        note.setType(request.getType());
        
        // Fecha de creación se genera automáticamente
        note.setCreatedAt(new Date(System.currentTimeMillis()));
        
        // Mapear relación con Proyecto (opcional)
        if (request.getProjectId() != null) {
            Projects project = projectsRepository.findById(request.getProjectId())
                .orElseThrow(() -> new RuntimeException(
                    "Project not found with id: " + request.getProjectId()));
            note.setProject(project);
        }
        
        // Mapear relación ManyToOne con Developer
        if (request.getDeveloperId() != null) {
            Developer developer = developerRepository.findById(request.getDeveloperId())
                .orElseThrow(() -> new RuntimeException(
                    "Developer not found with id: " + request.getDeveloperId()));
            note.setDeveloper(developer);
        }
        
        return note;
    }
    
    /**
     * Actualiza una entidad existente con los datos del Request
     * Usado para ACTUALIZAR una nota sin crear una nueva
     * 
     * @param note - Entidad existente
     * @param request - Nuevos datos del cliente
     */
    public void updateEntity(Notes note, NotesRequest request) {
        // Actualizar solo el contenido
        note.setContent(request.getContent());
        if (request.getType() != null) {
            note.setType(request.getType());
        }
        if (request.getProjectId() != null) {
            Projects project = projectsRepository.findById(request.getProjectId())
                .orElseThrow(() -> new RuntimeException(
                    "Project not found with id: " + request.getProjectId()));
            note.setProject(project);
        }
        
        // La fecha de creación NO se actualiza
        // La relación con Developer generalmente NO se actualiza después de crear
        
        // Solo actualizar developer si viene en el request
        if (request.getDeveloperId() != null) {
            Developer developer = developerRepository.findById(request.getDeveloperId())
                .orElseThrow(() -> new RuntimeException(
                    "Developer not found with id: " + request.getDeveloperId()));
            note.setDeveloper(developer);
        }
    }
}
