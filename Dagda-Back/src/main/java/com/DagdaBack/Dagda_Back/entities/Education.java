package com.DagdaBack.Dagda_Back.entities;

import java.util.Set;
import java.util.HashSet;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "educations")
@Data
public class Education {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String institution;

    private String degree;

    private String fieldOfStudy;

    private String startDate;

    private String endDate;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "developer_id")
    private Developer developer;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "education_technologies",
        joinColumns = @JoinColumn(name = "education_id"),
        inverseJoinColumns = @JoinColumn(name = "technology_id"))
    private Set<Technologies> technologies = new HashSet<>();
}
