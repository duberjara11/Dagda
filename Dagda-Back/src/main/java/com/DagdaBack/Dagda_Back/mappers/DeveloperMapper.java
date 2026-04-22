package com.DagdaBack.Dagda_Back.mappers;

import org.springframework.stereotype.Component;

import com.DagdaBack.Dagda_Back.dto.request.DeveloperRequest;
import com.DagdaBack.Dagda_Back.entities.Developer;

@Component
public class DeveloperMapper {
    
    /**
     * Convierte DeveloperRequest a Developer Entity
     * Usado para CREAR un nuevo developer
     * 
     * @param request - Datos del cliente
     * @return Developer - Entidad lista para guardar en BD
     */
    public Developer toEntity(DeveloperRequest request) {
        Developer developer = new Developer();
        
        developer.setName(request.getName());
        developer.setAvailability(request.getAvailability());
        developer.setEmail(request.getEmail());
        developer.setPhone(request.getPhone());
        developer.setLinkedin(request.getLinkedin());
        developer.setGithub(request.getGithub());
        developer.setSummary(request.getSummary());
        developer.setCity(request.getCity());
        developer.setCountry(request.getCountry());
        
        return developer;
    }
    
    /**
     * Actualiza una entidad existente con los datos del Request
     * Usado para ACTUALIZAR un developer sin crear uno nuevo
     * 
     * @param developer - Entidad existente
     * @param request - Nuevos datos del cliente
     */
    public void updateEntity(Developer developer, DeveloperRequest request) {
        developer.setName(request.getName());
        developer.setAvailability(request.getAvailability());
        developer.setEmail(request.getEmail());
        developer.setPhone(request.getPhone());
        developer.setLinkedin(request.getLinkedin());
        developer.setGithub(request.getGithub());
        developer.setSummary(request.getSummary());
        developer.setCity(request.getCity());
        developer.setCountry(request.getCountry());
    }
}
