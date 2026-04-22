package com.DagdaBack.Dagda_Back.services.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.dto.response.DeveloperResponse;
import com.DagdaBack.Dagda_Back.entities.Developer;
import com.DagdaBack.Dagda_Back.repositories.DeveloperRepository;
import com.DagdaBack.Dagda_Back.services.DeveloperService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DeveloperServiceImpl implements DeveloperService {
    private final DeveloperRepository developerRepository;

    @Override
    public Developer save(Developer developer){
        return developerRepository.save(developer);
    }

    @Override
    public Developer findById(Long id){
        return developerRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Developer not found with id: " + id));
    }

    @Override
    public void deleteById(Long id){
        developerRepository.deleteById(id);
    }
    
    // Métodos con DTOs Response
    @Override
    public List<DeveloperResponse> findAllDevelopers() {
        return developerRepository.findAllBy();
    }
    
    @Override
    public DeveloperResponse findDeveloperById(Long id) {
        return developerRepository.findDeveloperById(id)
            .orElseThrow(() -> new RuntimeException("Developer not found with id: " + id));
    }
}
