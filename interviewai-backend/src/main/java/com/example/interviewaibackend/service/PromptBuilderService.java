package com.example.interviewaibackend.service;

import com.example.interviewaibackend.entity.Interview;

public interface PromptBuilderService {
    String buildEvaluationPrompt(Interview interview);
}
