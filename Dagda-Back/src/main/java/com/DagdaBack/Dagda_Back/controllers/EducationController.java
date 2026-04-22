package com.DagdaBack.Dagda_Back.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.DagdaBack.Dagda_Back.dto.request.EducationRequest;
import com.DagdaBack.Dagda_Back.dto.response.EducationResponse;
import com.DagdaBack.Dagda_Back.entities.Education;
import com.DagdaBack.Dagda_Back.mappers.EducationMapper;
import com.DagdaBack.Dagda_Back.services.EducationService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/educations")
@RequiredArgsConstructor
public class EducationController {
    
    private final EducationService educationService;
    private final EducationMapper educationMapper;
    
    /**
     * GET /api/educations
     * Obtener todas las educaciones
     */
    @GetMapping
    public ResponseEntity<List<EducationResponse>> getAllEducations() {
        List<EducationResponse> educations = educationService.findAllEducations();
        return ResponseEntity.ok(educations);
    }
    
    /**
     * GET /api/educations/{id}
     * Obtener una educación por ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<EducationResponse> getEducationById(@PathVariable Long id) {
        EducationResponse education = educationService.findEducationById(id);
        return ResponseEntity.ok(education);
    }
    
    /**
     * POST /api/educations
     * Crear una nueva educación
     */
    @PostMapping
    public ResponseEntity<Education> createEducation(@Valid @RequestBody EducationRequest request) {
        Education education = educationMapper.toEntity(request);
        Education savedEducation = educationService.save(education);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedEducation);
    }
    
    /**
     * PUT /api/educations/{id}
     * Actualizar una educación existente
     */
    @PutMapping("/{id}")
    public ResponseEntity<Education> updateEducation(
            @PathVariable Long id,
            @Valid @RequestBody EducationRequest request) {
        
        Education education = educationService.findById(id);
        educationMapper.updateEntity(education, request);
        Education updatedEducation = educationService.save(education);
        return ResponseEntity.ok(updatedEducation);
    }
    
    /**
     * DELETE /api/educations/{id}
     * Eliminar una educación
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEducation(@PathVariable Long id) {
        educationService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
