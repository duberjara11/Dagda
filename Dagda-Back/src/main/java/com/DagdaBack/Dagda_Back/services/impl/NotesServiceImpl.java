package com.DagdaBack.Dagda_Back.services.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.dto.response.NotesResponse;
import com.DagdaBack.Dagda_Back.entities.Notes;
import com.DagdaBack.Dagda_Back.repositories.NotesRepository;
import com.DagdaBack.Dagda_Back.services.NotesService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class NotesServiceImpl implements NotesService {
    
    private final NotesRepository notesRepository;

    @Override
    public Notes save(Notes notes) {
        return notesRepository.save(notes);
    }

    @Override
    public Notes findById(Long id) {
        return notesRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notes not found with id: " + id));
    }

    @Override
    public void deleteById(Long id) {
        notesRepository.deleteById(id);
    }
    
    // Métodos con DTOs Response
    @Override
    public List<NotesResponse> findAllNotes() {
        return notesRepository.findAllBy();
    }
    
    @Override
    public NotesResponse findNoteById(Long id) {
        return notesRepository.findNotesById(id)
            .orElseThrow(() -> new RuntimeException("Note not found with id: " + id));
    }
}
