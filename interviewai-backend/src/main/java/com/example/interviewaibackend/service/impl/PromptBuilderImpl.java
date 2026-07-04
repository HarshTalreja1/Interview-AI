package com.example.interviewaibackend.service.impl;

import com.example.interviewaibackend.entity.Interview;
import com.example.interviewaibackend.entity.Question;
import com.example.interviewaibackend.service.PromptBuilderService;
import org.springframework.stereotype.Service;

@Service
public class PromptBuilderImpl implements PromptBuilderService {
    @Override
    public String buildEvaluationPrompt(Interview interview) {
        StringBuilder sb = new StringBuilder();

        sb.append("""
            You are an expert technical interviewer.

            Evaluate every answer.

            Return ONLY valid JSON.
                Do not use markdown.
                
                Do not use ```json.
                
                Do not explain anything.
                
                Do not write introductory text.
                
                Do not omit any fields.
                
                Every question must have one result.
                
                overallRating must be the average of all ratings.

            JSON format Eg:

            {
              "overallRating":8.5,
              "results":[
                {
                  "questionId":1,
                  "question":"",
                  "rating":8,
                  "yourAnswer":"",
                  "correctAnswer":"",
                  "feedback":""
                }
              ]
            }

            """);

        for (Question question : interview.getQuestions()) {

            sb.append("\nQuestion ID: ")
                    .append(question.getId());

            sb.append("\nQuestion: ")
                    .append(question.getQuestionText());

            if (question.getAnswer() != null) {

                sb.append("\nCandidate Answer: ")
                        .append(question.getAnswer().getAnswerText());

            } else {

                sb.append("\nCandidate Answer: No Answer");

            }

            sb.append("\n\n");
        }

        return sb.toString();
    }
}
