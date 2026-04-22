package com.DagdaBack.Dagda_Back.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.DagdaBack.Dagda_Back.dto.response.NotesResponse;
import com.DagdaBack.Dagda_Back.entities.Notes;

@Repository
public interface NotesRepository extends JpaRepository <Notes, Long> {

    // Proyecciones que retornan solo los campos del DTO Response
    List<NotesResponse> findAllBy();
    
    Optional<NotesResponse> findNotesById(Long id);
}
