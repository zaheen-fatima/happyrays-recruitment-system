package com.happyrays.backend.controller;

import com.happyrays.backend.model.Job;
import com.happyrays.backend.service.JobService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:5173")
public class JobController {

    private final JobService service;

    public JobController(JobService service) {
        this.service = service;
    }

    @GetMapping
    public List<Job> getAll() {
        return service.getAllJobs();
    }

    @PostMapping
    public Job add(@Valid @RequestBody Job job) {
        return service.addJob(job);
    }

    @PutMapping("/{id}")
    public Job update(@PathVariable Long id, @Valid @RequestBody Job job) {
        return service.updateJob(id, job);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteJob(id);
    }

    @GetMapping("/type/{type}")
    public List<Job> byType(@PathVariable String type) {
        return service.getByType(type);
    }
}