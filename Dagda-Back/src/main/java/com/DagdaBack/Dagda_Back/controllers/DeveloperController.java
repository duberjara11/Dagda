package com.DagdaBack.Dagda_Back.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.DagdaBack.Dagda_Back.dto.request.DeveloperRequest;
import com.DagdaBack.Dagda_Back.dto.response.DeveloperResponse;
import com.DagdaBack.Dagda_Back.entities.Developer;
import com.DagdaBack.Dagda_Back.mappers.DeveloperMapper;
import com.DagdaBack.Dagda_Back.services.DeveloperService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/developers")
@RequiredArgsConstructor
public class DeveloperController {
    
    private final DeveloperService developerService;
    private final DeveloperMapper developerMapper;

    @GetMapping
    public ResponseEntity<List<DeveloperResponse>> getAllDevelopers() {
        List<DeveloperResponse> developers = developerService.findAllDevelopers();
        return ResponseEntity.ok(developers);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<DeveloperResponse> getDeveloperById(@PathVariable Long id) {
        DeveloperResponse developer = developerService.findDeveloperById(id);
        return ResponseEntity.ok(developer);
    }
    
    @PostMapping
    public ResponseEntity<Developer> createDeveloper(@Valid @RequestBody DeveloperRequest request) {
        Developer developer = developerMapper.toEntity(request);
        Developer savedDeveloper = developerService.save(developer);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedDeveloper);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Developer> updateDeveloper(
            @PathVariable Long id,
            @Valid @RequestBody DeveloperRequest request) {
        
        Developer developer = developerService.findById(id);
        developerMapper.updateEntity(developer, request);
        Developer updatedDeveloper = developerService.save(developer);
        return ResponseEntity.ok(updatedDeveloper);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDeveloper(@PathVariable Long id) {
        developerService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
