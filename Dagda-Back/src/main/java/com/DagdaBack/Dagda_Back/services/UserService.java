package com.DagdaBack.Dagda_Back.services;

import org.springframework.stereotype.Service;

import com.DagdaBack.Dagda_Back.entities.User;

@Service
public interface UserService {
    
    User findByEmail(String email);
    
    User save(User user);
    
    boolean validatePassword(String rawPassword, String encodedPassword);
}
