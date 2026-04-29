package com.happyrays.backend.repository;

import com.happyrays.backend.model.Job;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {

    List<Job> findByTypeIgnoreCase(String type);}