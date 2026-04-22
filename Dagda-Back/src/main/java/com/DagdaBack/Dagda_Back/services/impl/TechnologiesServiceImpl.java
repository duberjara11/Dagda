package com.DagdaBack.Dagda_Back.services.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.dto.response.TechnologiesResponse;
import com.DagdaBack.Dagda_Back.entities.Technologies;
import com.DagdaBack.Dagda_Back.repositories.TechnologiesRepository;
import com.DagdaBack.Dagda_Back.services.TechnologiesService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TechnologiesServiceImpl implements TechnologiesService {
    
    private final TechnologiesRepository technologiesRepository;

    @Override
    public Technologies save(Technologies technology) {
        return technologiesRepository.save(technology);
    }

    @Override
    public Technologies findById(Long id) {
        return technologiesRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Technologies not found with id: " + id));
    }

    @Override
    public void deleteById(Long id) {
        technologiesRepository.deleteById(id);
    }
    
    // Métodos con DTOs Response
    @Override
    public List<TechnologiesResponse> findAllTechnologies() {
        return technologiesRepository.findAllBy();
    }
    
    @Override
    public TechnologiesResponse findTechnologyById(Long id) {
        return technologiesRepository.findTechnologiesById(id)
            .orElseThrow(() -> new RuntimeException("Technology not found with id: " + id));
    }
}
