package com.DagdaBack.Dagda_Back.services.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.dto.response.ExperienceResponse;
import com.DagdaBack.Dagda_Back.entities.Experience;
import com.DagdaBack.Dagda_Back.repositories.ExperienceRepository;
import com.DagdaBack.Dagda_Back.services.ExperienceService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ExperienceServiceImpl implements ExperienceService {
    
    private final ExperienceRepository experienceRepository;

    @Override
    public Experience save(Experience experience) {
        return experienceRepository.save(experience);
    } 

    @Override
    public Experience findById(Long id) {
        return experienceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Experience not found with id: " + id));
    }

    @Override
    public void deleteById(Long id) {
        experienceRepository.deleteById(id);
    }
    
    // Métodos con DTOs Response
    @Override
    public List<ExperienceResponse> findAllExperiences() {
        return experienceRepository.findAllBy();
    }
    
    @Override
    public ExperienceResponse findExperienceById(Long id) {
        return experienceRepository.findExperienceById(id)
            .orElseThrow(() -> new RuntimeException("Experience not found with id: " + id));
    }
}
