package com.DagdaBack.Dagda_Back.dto.request;

import java.util.List;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ProjectsRequest {
    
    @NotBlank(message = "Project name is required")
    private String name;

    private String description;

    private String startDate;

    private String endDate;

    private String status;

    private String frontendTech;

    private String backendTech;

    private String githubUrl;

    private String liveUrl;

    private List<Long> technologiesIds;

    private Long developerId;
    
}
