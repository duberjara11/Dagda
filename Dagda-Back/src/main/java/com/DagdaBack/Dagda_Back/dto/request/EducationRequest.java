package com.DagdaBack.Dagda_Back.dto.request;

import java.util.List;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class EducationRequest {
    
    @NotBlank(message = "Institution is required")
    private String institution;

    private String degree;

    private String fieldOfStudy;

    private String startDate;

    private String endDate;

    private Long developerId;

    private List<Long> technologyIds;

}
