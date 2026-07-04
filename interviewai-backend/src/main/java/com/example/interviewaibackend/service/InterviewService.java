package com.example.interviewaibackend.service;

import com.example.interviewaibackend.dto.FeedbackResponse;
import com.example.interviewaibackend.dto.InterviewRequest;
import com.example.interviewaibackend.dto.InterviewResponse;
import com.example.interviewaibackend.dto.AnswerRequest;
import com.example.interviewaibackend.dto.InterviewSummaryDTO;
import com.example.interviewaibackend.entity.User;

import java.util.List;


public interface InterviewService {
    InterviewResponse createInterview(InterviewRequest request, User user);

    void saveAnswer(String sessionId, AnswerRequest request);

    FeedbackResponse completeInterview(String sessionId);

    InterviewResponse retakeInterview(String sessionId,User user);

    FeedbackResponse getFeedback(String sessionId);

    List<InterviewSummaryDTO> listInterviews(User user);
}
