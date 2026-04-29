package com.happyrays.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendReplyEmail(String toEmail, String message) {

        SimpleMailMessage mail = new SimpleMailMessage();
        mail.setFrom("fatimazaheen95@gmail.com"); // ✅ REQUIRED
        mail.setTo(toEmail);
        mail.setSubject("Reply from HappyRays");
        mail.setText(message);

        mailSender.send(mail);
    }
}