package com.example.interviewaibackend.controller;

import com.example.interviewaibackend.dto.*;
import com.example.interviewaibackend.entity.User;
import com.example.interviewaibackend.service.InterviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/interviews")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class InterviewController {

    private final InterviewService interviewService;

    @PostMapping
    public InterviewResponse createInterview(
            @RequestBody InterviewRequest request, Authentication authentication) {

        User user = (User) authentication.getPrincipal();
        return interviewService.createInterview(request,user);

    }

    @PostMapping("/{sessionId}/answers")
    public ResponseEntity<?> saveAnswer(
            @PathVariable String sessionId,
            @RequestBody AnswerRequest request) {

        interviewService.saveAnswer(sessionId, request);

        return ResponseEntity.ok(
                Map.of("ok", true)
        );
    }

    @PostMapping("/{sessionId}/complete")
    public FeedbackResponse completeInterview(
            @PathVariable String sessionId) {

        return interviewService.completeInterview(sessionId);
    }

    @GetMapping
    public List<InterviewSummaryDTO> getInterviews(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return interviewService.listInterviews(user);

    }

    @PostMapping("/{sessionId}/retake")
    public InterviewResponse retakeInterview(
            @PathVariable String sessionId,Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return interviewService.retakeInterview(sessionId,user);

    }

    @GetMapping("/{sessionId}/feedback")
    public FeedbackResponse getFeedback(
            @PathVariable String sessionId) {

        return interviewService.getFeedback(sessionId);

    }
}