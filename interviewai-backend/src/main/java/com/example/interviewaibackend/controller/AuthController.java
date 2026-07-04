package com.example.interviewaibackend.controller;

import com.example.interviewaibackend.dto.auth.AuthResponse;
import com.example.interviewaibackend.dto.auth.LoginRequest;
import com.example.interviewaibackend.dto.auth.RegisterRequest;
import com.example.interviewaibackend.dto.auth.UserResponse;
import com.example.interviewaibackend.entity.User;
import com.example.interviewaibackend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public AuthResponse register(
            @RequestBody RegisterRequest request) {

        return authService.register(request);

    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    public Map<String, UserResponse> me(Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        UserResponse response = new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getCreatedAt()
        );

        return Map.of("user", response);
    }

    @PostMapping("/logout")
    public Map<String, Boolean> logout() {  //frontend deletes the token from localStorage. : localStorage.removeItem("token");
        return Map.of("ok", true);
    }
}
