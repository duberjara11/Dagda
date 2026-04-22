package com.DagdaBack.Dagda_Back.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeveloperRequest {
    
    @NotBlank(message = "Name is required")
    private String name;

    private String availability;

    @Email
    private String email;

    private String phone;

    private String linkedin;
    
    private String github;
    
    private String summary;
    
    private String city;
    
    private String country;
}
