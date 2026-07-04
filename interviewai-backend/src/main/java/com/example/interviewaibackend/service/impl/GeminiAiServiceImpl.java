package com.example.interviewaibackend.service.impl;

import com.example.interviewaibackend.dto.FeedbackResponse;
import com.example.interviewaibackend.dto.InterviewRequest;
import com.example.interviewaibackend.dto.gemini.Content;
import com.example.interviewaibackend.dto.gemini.GeminiRequest;
import com.example.interviewaibackend.dto.gemini.GeminiResponse;
import com.example.interviewaibackend.dto.gemini.Part;
import com.example.interviewaibackend.entity.Interview;
import com.example.interviewaibackend.service.AiService;
import com.example.interviewaibackend.service.PromptBuilderService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

@Service
@RequiredArgsConstructor
public class GeminiAiServiceImpl implements AiService {

    @Value("${gemini.api.key}")
    String apiKey;

    private final RestClient restClient;
    @Override
    public String generateQuestions(InterviewRequest request) {
        String prompt = """
                Generate exactly %s interview questions.
                Job Title:
                %s
                
                Description:
                %s
                
                Experience:
                %s years
                Return ONLY a valid JSON array.
                
                Example:
                [
                  "Question 1",
                  "Question 2",
                  "Question 3",
                  "Question 4",
                  "Question 5"
                ]
                
                Do not include markdown, explanations, or code fences.
                """.formatted(request.getNumberOfQuestions(),
                            request.getJobTitle(),
                            request.getJobDescription(),
                            request.getYearsOfExperience());

        GeminiRequest aiRequest = new GeminiRequest(
                List.of(
                        new Content(
                                List.of(
                                        new Part(prompt)
                                )
                        )
                )
        );

        String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+apiKey;

        GeminiResponse response = restClient.post()
                .uri(url)
                .body(aiRequest)
                .retrieve()
                .body(GeminiResponse.class);

        System.out.println(response);

        String result = response.candidates()
                .getFirst()
                .content()
                .parts()
                .getFirst()//same as get(0)
                .text();

        return result;
    }

    @Override
    public FeedbackResponse evaluateInterview(Interview interview) {
        ObjectMapper objectMapper = new ObjectMapper();
        PromptBuilderService promptBuilderService = new PromptBuilderImpl();

        String prompt = promptBuilderService.buildEvaluationPrompt(interview);

        GeminiRequest aiRequest = new GeminiRequest(
                List.of(
                        new Content(
                                List.of(
                                        new Part(prompt)
                                )
                        )
                )
        );

        String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+apiKey;

        GeminiResponse response = restClient.post()
                .uri(url)
                .body(aiRequest)
                .retrieve()
                .body(GeminiResponse.class);

        System.out.println(response);

        String resultJson = response.candidates()
                .getFirst()
                .content()
                .parts()
                .getFirst()//same as get(0)
                .text();

        resultJson = resultJson.replace("```json", "")
                .replace("```", "")
                .trim();
        return objectMapper.readValue(resultJson, FeedbackResponse.class);
    }


}
