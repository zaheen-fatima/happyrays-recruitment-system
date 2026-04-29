package com.happyrays.backend.service;

import com.happyrays.backend.model.Contact;
import com.happyrays.backend.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContactService {

    private final ContactRepository repo;

    @Autowired
    private EmailService emailService;

    @Autowired(required = false) // ✅ prevents crash if Twilio not configured
    private WhatsAppService whatsappService;

    public ContactService(ContactRepository repo) {
        this.repo = repo;
    }

    // ================= SAVE CONTACT =================
    public String processContact(Contact contact) {
        contact.setStatus("PENDING");
        repo.save(contact);
        return "Message saved successfully!";
    }

    // ================= GET ALL =================
    public List<Contact> getAllContacts() {
        return repo.findAll();
    }

    // ================= EMAIL ONLY =================
    public Contact sendEmailReply(Long id, String reply) {

        Contact contact = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Contact not found"));

        contact.setReply(reply);
        contact.setStatus("REPLIED");

        Contact updated = repo.save(contact);

        try {
            emailService.sendReplyEmail(contact.getEmail(), reply);
            System.out.println("Email sent to: " + contact.getEmail());
        } catch (Exception e) {
            System.out.println("Email failed: " + e.getMessage());
        }

        return updated;
    }

    // ================= WHATSAPP ONLY =================
    public Contact sendWhatsAppReply(Long id, String reply) {

        Contact contact = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Contact not found"));

        try {
            if (whatsappService != null &&
                    contact.getPhone() != null &&
                    !contact.getPhone().isEmpty()) {

                whatsappService.sendWhatsApp(contact.getPhone(), reply);
                System.out.println("WhatsApp sent to: " + contact.getPhone());
            } else {
                System.out.println("WhatsApp skipped (not configured)");
            }

        } catch (Exception e) {
            System.out.println("WhatsApp failed: " + e.getMessage());
        }

        return contact;
    }
}