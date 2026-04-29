package com.happyrays.backend.service;

import com.happyrays.backend.model.Job;
import com.happyrays.backend.repository.JobRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobService {

    private final JobRepository repo;

    public JobService(JobRepository repo) {
        this.repo = repo;
    }

    public Job addJob(Job job) {
        return repo.save(job); // 🔥 SAVED IN MYSQL
    }

    public List<Job> getAllJobs() {
        return repo.findAll();
    }

    public Job updateJob(Long id, Job updatedJob) {

        return repo.findById(id).map(job -> {
            job.setTitle(updatedJob.getTitle());
            job.setDescription(updatedJob.getDescription());
            job.setLocation(updatedJob.getLocation());
            job.setType(updatedJob.getType());
            return repo.save(job);
        }).orElse(null);
    }

    public void deleteJob(Long id) {
        repo.deleteById(id);
    }

    public List<Job> getByType(String type) {
        return repo.findByTypeIgnoreCase(type);
    }
}