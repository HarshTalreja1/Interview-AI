package com.example.interviewaibackend.service.impl;

import com.example.interviewaibackend.dto.auth.AuthResponse;
import com.example.interviewaibackend.dto.auth.LoginRequest;
import com.example.interviewaibackend.dto.auth.RegisterRequest;
import com.example.interviewaibackend.dto.auth.UserResponse;
import com.example.interviewaibackend.entity.User;
import com.example.interviewaibackend.repository.UserRepository;
import com.example.interviewaibackend.security.JwtService;
import com.example.interviewaibackend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @Override
    public AuthResponse register(RegisterRequest request) {
        //check if email is already present
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .createdAt(LocalDateTime.now())
                .build();
        userRepository.save(user);

        UserResponse response = new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getCreatedAt()
        );

        String token = jwtService.generateToken(user.getEmail());
        return new AuthResponse(
                response,
                token
        );

    }

    @Override
    public AuthResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtService.generateToken(user.getEmail());

        UserResponse userResponse = new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getCreatedAt()
        );

        return new AuthResponse(userResponse, token);
    }

    @Override
    public UserResponse getCurrentUser() {
        return null;
    }
}
