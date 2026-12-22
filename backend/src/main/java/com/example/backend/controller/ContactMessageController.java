package com.example.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.entity.ContactMessage;
import com.example.backend.repository.ContactMessageRepository;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactMessageController {

    private final ContactMessageRepository repository;

    public ContactMessageController(ContactMessageRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<ContactMessage> getAllMessage() {
        return repository.findAll();
    }

    @PostMapping
    public ContactMessage saveMessage(@RequestBody ContactMessage contact) {
        System.out.println("CONTACT POST CONTROLLER HIT");
        return repository.save(contact);
    }

    @DeleteMapping("/{id}")
    public String deleteMessage(@PathVariable Long id) {
        repository.deleteById(id);

        return "Contact message deleted successfully";
    }

}
