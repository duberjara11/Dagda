package com.DagdaBack.Dagda_Back.dto.request;

import java.util.List;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ExperienceRequest {
    
    @NotBlank(message = "Company is required")
    private String company;

    private String role;

    private String startDate;

    private String endDate;

    private String description;

    private List<Long> technologiesIds;

    private Long developerId;
}
