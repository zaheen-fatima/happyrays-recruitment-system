package com.happyrays.backend.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "applications")
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String phone;

    private String qualification;
    private String referenceNumber;
    private String jobTitle;
    private String location;
    private String status = "Pending";
    private String resumePath;
}