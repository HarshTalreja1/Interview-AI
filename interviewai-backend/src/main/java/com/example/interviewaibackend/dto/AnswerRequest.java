package com.example.interviewaibackend.dto;

import lombok.Data;

@Data
public class AnswerRequest {
    private Long questionId;
    private String answerText;
    private String mode;
}
