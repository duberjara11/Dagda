package com.DagdaBack.Dagda_Back.services.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.dto.response.ProjectsResponse;
import com.DagdaBack.Dagda_Back.entities.Projects;
import com.DagdaBack.Dagda_Back.repositories.ProjectsRepository;
import com.DagdaBack.Dagda_Back.services.ProjectsService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProjectsServiceImpl implements ProjectsService {
    
    private final ProjectsRepository projectsRepository;

    @Override
    public Projects save(Projects projects) {
        return projectsRepository.save(projects);
    }

    @Override
    public Projects findById(Long id) {
        return projectsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Projects not found with id: " + id));
    }

    @Override
    public void deleteById(Long id) {
        projectsRepository.deleteById(id);
    }
    
    // Métodos con DTOs Response
    @Override
    public List<ProjectsResponse> findAllProjects() {
        return projectsRepository.findAllBy();
    }
    
    @Override
    public ProjectsResponse findProjectById(Long id) {
        return projectsRepository.findProjectsById(id)
            .orElseThrow(() -> new RuntimeException("Project not found with id: " + id));
    }
}