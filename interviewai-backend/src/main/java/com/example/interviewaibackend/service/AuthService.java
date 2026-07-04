package com.example.interviewaibackend.service;

import com.example.interviewaibackend.dto.auth.AuthResponse;
import com.example.interviewaibackend.dto.auth.LoginRequest;
import com.example.interviewaibackend.dto.auth.RegisterRequest;
import com.example.interviewaibackend.dto.auth.UserResponse;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);

    UserResponse getCurrentUser();

}
