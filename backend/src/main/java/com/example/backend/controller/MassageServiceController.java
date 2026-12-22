package com.example.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.entity.MassageService;
import com.example.backend.repository.MassageServiceRepository;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/services")
public class MassageServiceController {

    public final MassageServiceRepository repository;

    public MassageServiceController(MassageServiceRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<MassageService> getAllService() {
        return repository.findAll();
    }

    @PostMapping
    public MassageService addService(@RequestBody MassageService service) {
        return repository.save(service);
    }

    @PutMapping("/{id}")
    public MassageService updateService(@PathVariable Long id, @RequestBody MassageService service) {
        service.setId(id);

        return repository.save(service);
    }

    @DeleteMapping("/{id}")
    public String deleteService(@PathVariable Long id) {
        repository.deleteById(id);

        return "Service deleted successfully!";
    }

}
