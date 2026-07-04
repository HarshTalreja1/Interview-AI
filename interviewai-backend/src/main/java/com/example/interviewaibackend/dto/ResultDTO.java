package com.example.interviewaibackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ResultDTO {

    private Long questionId;
    private String question;
    private Integer rating;
    private String yourAnswer;
    private String correctAnswer;
    private String feedback;

}