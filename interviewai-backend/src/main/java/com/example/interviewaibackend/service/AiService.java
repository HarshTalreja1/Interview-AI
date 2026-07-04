package com.example.interviewaibackend.service;

import com.example.interviewaibackend.dto.FeedbackResponse;
import com.example.interviewaibackend.dto.InterviewRequest;
import com.example.interviewaibackend.entity.Interview;

public interface AiService {
    String generateQuestions(InterviewRequest request);

    FeedbackResponse evaluateInterview(Interview interview);
}
