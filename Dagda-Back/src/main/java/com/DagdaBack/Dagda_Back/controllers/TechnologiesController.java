package com.DagdaBack.Dagda_Back.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.DagdaBack.Dagda_Back.dto.request.TechnologiesRequest;
import com.DagdaBack.Dagda_Back.dto.response.TechnologiesResponse;
import com.DagdaBack.Dagda_Back.entities.Technologies;
import com.DagdaBack.Dagda_Back.mappers.TechnologiesMapper;
import com.DagdaBack.Dagda_Back.services.TechnologiesService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/technologies")
@RequiredArgsConstructor
public class TechnologiesController {
    
    private final TechnologiesService technologiesService;
    private final TechnologiesMapper technologiesMapper;
    
    /**
     * GET /api/technologies
     * Obtener todas las tecnologías
     */
    @GetMapping
    public ResponseEntity<List<TechnologiesResponse>> getAllTechnologies() {
        List<TechnologiesResponse> technologies = technologiesService.findAllTechnologies();
        return ResponseEntity.ok(technologies);
    }
    
    /**
     * GET /api/technologies/{id}
     * Obtener una tecnología por ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<TechnologiesResponse> getTechnologyById(@PathVariable Long id) {
        TechnologiesResponse technology = technologiesService.findTechnologyById(id);
        return ResponseEntity.ok(technology);
    }
    
    /**
     * POST /api/technologies
     * Crear una nueva tecnología
     */
    @PostMapping
    public ResponseEntity<Technologies> createTechnology(@Valid @RequestBody TechnologiesRequest request) {
        Technologies technology = technologiesMapper.toEntity(request);
        Technologies savedTechnology = technologiesService.save(technology);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedTechnology);
    }
    
    /**
     * PUT /api/technologies/{id}
     * Actualizar una tecnología existente
     */
    @PutMapping("/{id}")
    public ResponseEntity<Technologies> updateTechnology(
            @PathVariable Long id,
            @Valid @RequestBody TechnologiesRequest request) {
        
        Technologies technology = technologiesService.findById(id);
        technologiesMapper.updateEntity(technology, request);
        Technologies updatedTechnology = technologiesService.save(technology);
        return ResponseEntity.ok(updatedTechnology);
    }
    
    /**
     * DELETE /api/technologies/{id}
     * Eliminar una tecnología
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTechnology(@PathVariable Long id) {
        technologiesService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
