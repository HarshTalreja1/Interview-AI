package com.example.interviewaibackend.dto;

import com.example.interviewaibackend.entity.InterviewStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterviewSummaryDTO {

    private String sessionId;

    private String jobTitle;

    private String jobDescription;

    private Integer yearsOfExperience;

    private Integer numberOfQuestions;

    private InterviewStatus status;

    private Double overallRating;

    private LocalDateTime createdAt;
}