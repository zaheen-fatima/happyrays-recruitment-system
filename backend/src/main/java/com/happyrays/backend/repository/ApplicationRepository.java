package com.happyrays.backend.repository;

import com.happyrays.backend.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ApplicationRepository
        extends JpaRepository<Application, Long> {

    Optional<Application>
    findByReferenceNumber(String referenceNumber);
}