package com.happyrays.backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(
            HttpSecurity http,
            JwtFilter jwtFilter
    ) throws Exception {

        http
                .csrf(csrf -> csrf.disable())

                .cors(cors -> {})

                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                .authorizeHttpRequests(auth -> auth

                        // =========================
                        // AUTH
                        // =========================
                        .requestMatchers(
                                "/api/auth/**"
                        ).permitAll()

                        // =========================
                        // PUBLIC JOBS
                        // =========================
                        .requestMatchers(
                                "/api/jobs",
                                "/api/jobs/**"
                        ).permitAll()

                        // =========================
                        // PUBLIC APPLICATIONS
                        // =========================
                        .requestMatchers(
                                "/api/applications",
                                "/api/applications/status-check/**",
                                "/api/applications/download/**"
                        ).permitAll()

                        // =========================
                        // ADMIN APPLICATION ACTIONS
                        // =========================
                        .requestMatchers(
                                "/api/applications/status/**"
                        ).authenticated()

                        // =========================
                        // CONTACT FORM (PUBLIC)
                        // =========================
                        .requestMatchers(
                                "/api/contact"
                        ).permitAll()

                        // =========================
                        // ADMIN CONTACT MANAGEMENT
                        // =========================
                        .requestMatchers(
                                "/api/contact/email/**",
                                "/api/contact/whatsapp/**"
                        ).authenticated()

                        // =========================
                        // EVERYTHING ELSE
                        // =========================
                        .anyRequest().authenticated()
                )

                .addFilterBefore(
                        jwtFilter,
                        UsernamePasswordAuthenticationFilter.class
                );

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}