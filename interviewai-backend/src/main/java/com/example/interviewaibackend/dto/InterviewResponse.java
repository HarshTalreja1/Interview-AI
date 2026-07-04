package com.example.interviewaibackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
public class InterviewResponse {

    private String sessionId;
    private List<QuestionDTO> questions;

}
