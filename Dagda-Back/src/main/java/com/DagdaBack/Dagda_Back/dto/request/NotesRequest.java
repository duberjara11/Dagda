package com.DagdaBack.Dagda_Back.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class NotesRequest {
    
    @NotBlank(message = "Content is required")
    private String content;

    private String type;

    private Long projectId;

    private Long developerId;
}
