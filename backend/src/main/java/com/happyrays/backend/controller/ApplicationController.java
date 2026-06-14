package com.happyrays.backend.controller;

import com.happyrays.backend.model.Application;
import com.happyrays.backend.service.ApplicationService;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin("*")
public class ApplicationController {

    private final ApplicationService service;

    public ApplicationController(ApplicationService service) {
        this.service = service;
    }

    private final String uploadDir = "uploads/";

    // ================================
    // APPLY JOB (PUBLIC)
    // ================================
    @PostMapping
    public ResponseEntity<?> applyJob(
            @RequestParam("name") String name,
            @RequestParam("email") String email,
            @RequestParam("phone") String phone,
            @RequestParam("qualification") String qualification,
            @RequestParam("jobTitle") String jobTitle,
            @RequestParam("location") String location,
            @RequestParam("resume") MultipartFile file
    ) {

        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body("Resume file is required");
            }

            File dir = new File(uploadDir);
            if (!dir.exists()) {
                boolean created = dir.mkdirs();
                if (!created) {
                    return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                            .body("Could not create upload directory");
                }
            }

            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

            Path path = Paths.get(uploadDir, fileName);
            Files.write(path, file.getBytes());

            Application app = new Application();
            app.setName(name);
            app.setEmail(email);
            app.setPhone(phone);
            app.setQualification(qualification);
            app.setJobTitle(jobTitle);
            app.setLocation(location);
            app.setResumePath(fileName);
            app.setStatus("Pending");

            Application saved = service.submit(app);

            return ResponseEntity.ok(Map.of(
                    "message", "Application Submitted Successfully",
                    "referenceNumber", saved.getReferenceNumber()
            ));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Something went wrong while submitting application");
        }
    }

    // ================================
    // GET ALL APPLICATIONS (ADMIN)
    // ================================
    @GetMapping
    public ResponseEntity<?> getAll() {
        try {
            return ResponseEntity.ok(service.getAll());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error fetching applications");
        }
    }

    // ================================
    // UPDATE STATUS (ADMIN)
    // ================================
    @PutMapping("/status/{id}")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @RequestParam String status
    ) {
        try {
            Application updated = service.updateStatus(id, status);

            if (updated == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Application not found");
            }

            return ResponseEntity.ok(updated);

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error updating status");
        }
    }
    @GetMapping("/status-check/{ref}")
    public ResponseEntity<?> checkStatus(
            @PathVariable String ref
    ) {

        Application app =
                service.getByReferenceNumber(ref);

        if (app == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Reference Number Not Found");
        }

        return ResponseEntity.ok(app);
    }
    // ================================
    // DOWNLOAD RESUME
    // ================================
    @GetMapping("/download/{filename}")
    public ResponseEntity<?> download(@PathVariable String filename) {

        try {
            Path path = Paths.get(uploadDir).resolve(filename).normalize();
            Resource resource = new UrlResource(path.toUri());

            if (!resource.exists() || !resource.isReadable()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("File not found");
            }

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION,
                            "attachment; filename=\"" + resource.getFilename() + "\"")
                    .body(resource);

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error downloading file");
        }
    }
}