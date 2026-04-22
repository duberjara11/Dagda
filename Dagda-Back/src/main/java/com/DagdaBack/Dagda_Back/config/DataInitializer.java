package com.DagdaBack.Dagda_Back.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.DagdaBack.Dagda_Back.entities.User;
import com.DagdaBack.Dagda_Back.repositories.UserRepository;
import com.DagdaBack.Dagda_Back.services.UserService;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final UserRepository userRepository;
    private final UserService userService;
    
    @Override
    public void run(String... args) throws Exception {
        
        // Crear usuario ADMIN si no existe
        if (!userRepository.existsByEmail("admin@dagda.com")) {
            User admin = new User();
            admin.setEmail("admin@dagda.com");
            admin.setPassword("admin123"); // Será encriptada por el servicio
            admin.setName("Administrador");
            admin.setRole(User.Role.ADMIN);
            
            userService.save(admin);
            System.out.println("✅ Usuario ADMIN creado: admin@dagda.com / admin123");
        }
    }
}
