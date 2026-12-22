package com.example.backend.controller;



import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.security.JwtUtil;

@RestController
public class AuthController {

    private final JwtUtil jwtUtil;

    public AuthController(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Value("${admin.username}")
    private String adminUsername;

    @Value("${admin.password}")
    private String adminPassword;

    @PostMapping("/api/auth/login")
    public String login(@RequestParam String username,
            @RequestParam String password) {

        if (username.equals(adminUsername) && password.equals(adminPassword)) {
            return jwtUtil.createToken(username);
        }

        throw new RuntimeException("Invalid username or password");
    }

}
