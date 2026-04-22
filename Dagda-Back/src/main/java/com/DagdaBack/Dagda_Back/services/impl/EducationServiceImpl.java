package com.DagdaBack.Dagda_Back.services.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.dto.response.EducationResponse;
import com.DagdaBack.Dagda_Back.entities.Education;
import com.DagdaBack.Dagda_Back.repositories.EducationRepository;
import com.DagdaBack.Dagda_Back.services.EducationService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EducationServiceImpl implements EducationService {

    private final EducationRepository educationRepository;

    @Override
    public Education save(Education education) {
        return educationRepository.save(education);
    }

    @Override
    public Education findById(Long id) {
        return educationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Education not found with id: " + id));
    }

    @Override
    public void deleteById(Long id) {
        educationRepository.deleteById(id);
    }
    
    // Métodos con DTOs Response
    @Override
    public List<EducationResponse> findAllEducations() {
        return educationRepository.findAllBy();
    }
    
    @Override
    public EducationResponse findEducationById(Long id) {
        return educationRepository.findEducationById(id)
            .orElseThrow(() -> new RuntimeException("Education not found with id: " + id));
    }
}
