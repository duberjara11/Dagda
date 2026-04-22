package com.DagdaBack.Dagda_Back.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.DagdaBack.Dagda_Back.dto.request.ExperienceRequest;
import com.DagdaBack.Dagda_Back.dto.response.ExperienceResponse;
import com.DagdaBack.Dagda_Back.entities.Experience;
import com.DagdaBack.Dagda_Back.mappers.ExperienceMapper;
import com.DagdaBack.Dagda_Back.services.ExperienceService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/experiences")
@RequiredArgsConstructor
public class ExperienceController {
    
    private final ExperienceService experienceService;
    private final ExperienceMapper experienceMapper;
    
    /**
     * GET /api/experiences
     * Obtener todas las experiencias
     */
    @GetMapping
    public ResponseEntity<List<ExperienceResponse>> getAllExperiences() {
        List<ExperienceResponse> experiences = experienceService.findAllExperiences();
        return ResponseEntity.ok(experiences);
    }
    
    /**
     * GET /api/experiences/{id}
     * Obtener una experiencia por ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<ExperienceResponse> getExperienceById(@PathVariable Long id) {
        ExperienceResponse experience = experienceService.findExperienceById(id);
        return ResponseEntity.ok(experience);
    }
    
    /**
     * POST /api/experiences
     * Crear una nueva experiencia
     */
    @PostMapping
    public ResponseEntity<Experience> createExperience(@Valid @RequestBody ExperienceRequest request) {
        Experience experience = experienceMapper.toEntity(request);
        Experience savedExperience = experienceService.save(experience);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedExperience);
    }
    
    /**
     * PUT /api/experiences/{id}
     * Actualizar una experiencia existente
     */
    @PutMapping("/{id}")
    public ResponseEntity<Experience> updateExperience(
            @PathVariable Long id,
            @Valid @RequestBody ExperienceRequest request) {
        
        Experience experience = experienceService.findById(id);
        experienceMapper.updateEntity(experience, request);
        Experience updatedExperience = experienceService.save(experience);
        return ResponseEntity.ok(updatedExperience);
    }
    
    /**
     * DELETE /api/experiences/{id}
     * Eliminar una experiencia
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExperience(@PathVariable Long id) {
        experienceService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
