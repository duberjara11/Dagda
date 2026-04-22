package com.DagdaBack.Dagda_Back.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TechnologiesRequest {

    @NotBlank(message = "Technology name is required")
    private String name;

    private Long developerId;

}
