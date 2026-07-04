package com.example.interviewaibackend.dto;

import lombok.Data;

@Data
public class InterviewRequest {

    private String jobTitle;
    private String jobDescription;
    private Integer yearsOfExperience;
    private Integer numberOfQuestions;

}
