package com.happyrays.backend.service;

import com.happyrays.backend.model.Application;
import com.happyrays.backend.repository.ApplicationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository repo;

    public ApplicationService(ApplicationRepository repo) {
        this.repo = repo;
    }

    public Application submit(Application app) {

        String ref =
                "HRY" + System.currentTimeMillis();

        app.setReferenceNumber(ref);

        return repo.save(app);
    }
    public Application getByReferenceNumber(String ref) {
        return repo.findByReferenceNumber(ref).orElse(null);
    }
    public List<Application> getAll() {
        return repo.findAll();
    }


    public Application updateStatus(Long id, String status) {
        return repo.findById(id).map(app -> {
            app.setStatus(status);
            return repo.save(app);
        }).orElse(null);
    }
}