package com.DagdaBack.Dagda_Back.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.DagdaBack.Dagda_Back.dto.request.LoginRequest;
import com.DagdaBack.Dagda_Back.dto.response.LoginResponse;
import com.DagdaBack.Dagda_Back.entities.User;
import com.DagdaBack.Dagda_Back.security.JwtTokenProvider;
import com.DagdaBack.Dagda_Back.services.UserService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    
    private final UserService userService;
    private final JwtTokenProvider tokenProvider;
    
    /**
     * POST /api/auth/login
     * Inicio de sesión - retorna JWT token
     */
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        
        // Buscar usuario por email
        User user = userService.findByEmail(request.getEmail());
        
        // Validar contraseña
        if (!userService.validatePassword(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        
        // Generar token JWT
        String token = tokenProvider.generateToken(user.getEmail(), user.getRole().name());
        
        // Crear respuesta
        LoginResponse response = new LoginResponse(
            token,
            user.getEmail(),
            user.getName(),
            user.getRole().name()
        );
        
        return ResponseEntity.ok(response);
    }
}
