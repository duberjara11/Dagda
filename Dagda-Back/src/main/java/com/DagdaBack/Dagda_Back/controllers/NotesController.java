package com.DagdaBack.Dagda_Back.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.DagdaBack.Dagda_Back.dto.request.NotesRequest;
import com.DagdaBack.Dagda_Back.dto.response.NotesResponse;
import com.DagdaBack.Dagda_Back.entities.Notes;
import com.DagdaBack.Dagda_Back.mappers.NotesMapper;
import com.DagdaBack.Dagda_Back.services.NotesService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
public class NotesController {
    
    private final NotesService notesService;
    private final NotesMapper notesMapper;
    
    /**
     * GET /api/notes
     * Obtener todas las notas
     */
    @GetMapping
    public ResponseEntity<List<NotesResponse>> getAllNotes() {
        List<NotesResponse> notes = notesService.findAllNotes();
        return ResponseEntity.ok(notes);
    }
    
    /**
     * GET /api/notes/{id}
     * Obtener una nota por ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<NotesResponse> getNoteById(@PathVariable Long id) {
        NotesResponse note = notesService.findNoteById(id);
        return ResponseEntity.ok(note);
    }
    
    /**
     * POST /api/notes
     * Crear una nueva nota
     */
    @PostMapping
    public ResponseEntity<Notes> createNote(@Valid @RequestBody NotesRequest request) {
        Notes note = notesMapper.toEntity(request);
        Notes savedNote = notesService.save(note);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedNote);
    }
    
    /**
     * PUT /api/notes/{id}
     * Actualizar una nota existente
     */
    @PutMapping("/{id}")
    public ResponseEntity<Notes> updateNote(
            @PathVariable Long id,
            @Valid @RequestBody NotesRequest request) {
        
        Notes note = notesService.findById(id);
        notesMapper.updateEntity(note, request);
        Notes updatedNote = notesService.save(note);
        return ResponseEntity.ok(updatedNote);
    }
    
    /**
     * DELETE /api/notes/{id}
     * Eliminar una nota
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNote(@PathVariable Long id) {
        notesService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
