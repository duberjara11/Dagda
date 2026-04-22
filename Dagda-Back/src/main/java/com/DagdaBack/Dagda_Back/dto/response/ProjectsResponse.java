package com.DagdaBack.Dagda_Back.dto.response;

public interface ProjectsResponse {

    Long getId();
    Long getDeveloperId();
    String getName();
    String getDescription();
    String getStartDate();
    String getEndDate();
    String getStatus();
    String getFrontendTech();
    String getBackendTech();
    String getGithubUrl();
    String getLiveUrl();

}
