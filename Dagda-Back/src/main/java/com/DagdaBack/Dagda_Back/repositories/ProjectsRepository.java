package com.DagdaBack.Dagda_Back.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.DagdaBack.Dagda_Back.dto.response.ProjectsResponse;
import com.DagdaBack.Dagda_Back.entities.Projects;

@Repository
public interface ProjectsRepository extends JpaRepository <Projects, Long> {

    // Proyecciones que retornan solo los campos del DTO Response
    List<ProjectsResponse> findAllBy();
    
    Optional<ProjectsResponse> findProjectsById(Long id);
}
