package com.DagdaBack.Dagda_Back.entities;

import java.util.HashSet;
import java.util.Set;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "projects")
@Data
public class Projects {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String description;

    private String startDate;

    private String endDate;

    private String status;

    private String frontendTech;

    private String backendTech;

    private String githubUrl;

    private String liveUrl;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "project_technologies",
        joinColumns = @JoinColumn(name = "project_id"),
        inverseJoinColumns = @JoinColumn(name = "technology_id"))
    private Set<Technologies> technologies = new HashSet<>();

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "developer_id")
    private Developer developer;


}
