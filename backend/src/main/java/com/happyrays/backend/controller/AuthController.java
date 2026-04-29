package com.happyrays.backend.controller;

import com.happyrays.backend.model.User;
import com.happyrays.backend.service.UserService;
import com.happyrays.backend.util.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    private final UserService userService;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder encoder;

    public AuthController(UserService userService, JwtUtil jwtUtil, PasswordEncoder encoder) {
        this.userService = userService;
        this.jwtUtil = jwtUtil;
        this.encoder = encoder;
    }

    // =========================
    // REGISTER (IMPORTANT FIX)
    // =========================
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {

        // ALWAYS encode password
        user.setPassword(encoder.encode(user.getPassword()));

        if (user.getRole() == null || user.getRole().isBlank()) {
            user.setRole("USER");
        } else {
            user.setRole(user.getRole().trim().toUpperCase());
        }

        return ResponseEntity.ok(userService.register(user));
    }

    // =========================
    // LOGIN (FINAL FIX)
    // =========================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User req) {

        User user = userService.findByUsername(req.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // FIXED PASSWORD CHECK
        if (!encoder.matches(req.getPassword(), user.getPassword())) {
            return ResponseEntity.status(401)
                    .body(Map.of("message", "Invalid credentials"));
        }

        String role = (user.getRole() == null) ? "USER" : user.getRole().trim().toUpperCase();

        String token = jwtUtil.generateToken(user.getUsername(), role);

        return ResponseEntity.ok(Map.of(
                "token", token,
                "role", role
        ));
    }
}