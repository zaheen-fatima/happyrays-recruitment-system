package com.happyrays.backend.controller;

import com.happyrays.backend.model.Contact;
import com.happyrays.backend.service.ContactService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactController {

    private final ContactService service;

    public ContactController(ContactService service) {
        this.service = service;
    }

    @PostMapping("/contact")
    public Map<String, String> handleContact(@RequestBody Contact contact) {
        String message = service.processContact(contact);
        return Map.of("status", message);
    }
    @GetMapping("/contact")
    public List<Contact> getContacts() {
        return service.getAllContacts();
    }

    // ✅ EMAIL API
    @PostMapping("/contact/email/{id}")
    public Contact sendEmail(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return service.sendEmailReply(id, body.get("reply"));
    }

    // ✅ WHATSAPP API
    @PostMapping("/contact/whatsapp/{id}")
    public Contact sendWhatsApp(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return service.sendWhatsAppReply(id, body.get("reply"));
    }

}