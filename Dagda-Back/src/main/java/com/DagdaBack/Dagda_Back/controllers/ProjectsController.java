package com.DagdaBack.Dagda_Back.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.DagdaBack.Dagda_Back.dto.request.ProjectsRequest;
import com.DagdaBack.Dagda_Back.dto.response.ProjectsResponse;
import com.DagdaBack.Dagda_Back.entities.Projects;
import com.DagdaBack.Dagda_Back.mappers.ProjectsMapper;
import com.DagdaBack.Dagda_Back.services.ProjectsService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectsController {
    
    private final ProjectsService projectsService;
    private final ProjectsMapper projectsMapper;
    
    /**
     * GET /api/projects
     * Obtener todos los proyectos
     */
    @GetMapping
    public ResponseEntity<List<ProjectsResponse>> getAllProjects() {
        List<ProjectsResponse> projects = projectsService.findAllProjects();
        return ResponseEntity.ok(projects);
    }
    
    /**
     * GET /api/projects/{id}
     * Obtener un proyecto por ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<ProjectsResponse> getProjectById(@PathVariable Long id) {
        ProjectsResponse project = projectsService.findProjectById(id);
        return ResponseEntity.ok(project);
    }
    
    /**
     * POST /api/projects
     * Crear un nuevo proyecto
     */
    @PostMapping
    public ResponseEntity<Projects> createProject(@Valid @RequestBody ProjectsRequest request) {
        Projects project = projectsMapper.toEntity(request);
        Projects savedProject = projectsService.save(project);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedProject);
    }
    
    /**
     * PUT /api/projects/{id}
     * Actualizar un proyecto existente
     */
    @PutMapping("/{id}")
    public ResponseEntity<Projects> updateProject(
            @PathVariable Long id,
            @Valid @RequestBody ProjectsRequest request) {
        
        Projects project = projectsService.findById(id);
        projectsMapper.updateEntity(project, request);
        Projects updatedProject = projectsService.save(project);
        return ResponseEntity.ok(updatedProject);
    }
    
    /**
     * DELETE /api/projects/{id}
     * Eliminar un proyecto
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        projectsService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
