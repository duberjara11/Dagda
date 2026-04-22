package com.DagdaBack.Dagda_Back.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.dto.response.NotesResponse;
import com.DagdaBack.Dagda_Back.entities.Notes;

@Service
public interface NotesService {
    
    // Métodos CRUD con entidades (para crear/actualizar)
    Notes save(Notes notes);
    Notes findById(Long id);
    void deleteById(Long id);
    
    // Métodos con DTOs Response (para consultar)
    List<NotesResponse> findAllNotes();
    NotesResponse findNoteById(Long id);
}
