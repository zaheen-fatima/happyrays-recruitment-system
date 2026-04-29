package com.happyrays.backend.service;

import com.twilio.Twilio;
import com.twilio.rest.api.v2010.account.Message;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class WhatsAppService {

    @Value("${twilio.account.sid}")
    private String sid;

    @Value("${twilio.auth.token}")
    private String token;

    @Value("${twilio.whatsapp.from}")
    private String from;

    @PostConstruct
    public void init() {
        Twilio.init(sid, token);
    }

    public void sendWhatsApp(String phone, String msg) {

        System.out.println("Sending WhatsApp to: " + phone);

        Message message = Message.creator(
                new com.twilio.type.PhoneNumber("whatsapp:+91" + phone),
                new com.twilio.type.PhoneNumber(from),
                msg
        ).create();

        System.out.println("Twilio SID: " + message.getSid());
    }}