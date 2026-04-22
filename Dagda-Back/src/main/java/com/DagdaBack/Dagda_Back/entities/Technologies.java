package com.DagdaBack.Dagda_Back.entities;

import java.util.HashSet;
import java.util.Set;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "technologies")
@Data
public class Technologies {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    // SI SE NECESITA EXPANDIR LA LOGICA DE LAS TECNOLOGIAS PARA OTROS USUARIOS, QUITAR LA RELACION CON DEVELOPER
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "developer_id")
    private Developer developer;

    @ManyToMany(fetch = FetchType.LAZY, mappedBy = "technologies")
    private Set<Projects> projects = new HashSet<>();

    @ManyToMany(fetch = FetchType.LAZY, mappedBy = "technologies")
    private Set<Experience> experience = new HashSet<>();

    @ManyToMany(fetch = FetchType.LAZY, mappedBy = "technologies")
    private Set<Education> education = new HashSet<>();



}
