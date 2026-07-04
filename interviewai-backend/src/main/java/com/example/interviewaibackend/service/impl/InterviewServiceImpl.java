package com.example.interviewaibackend.service.impl;

import com.example.interviewaibackend.dto.*;
import com.example.interviewaibackend.entity.*;
import com.example.interviewaibackend.repository.AnswerRepository;
import com.example.interviewaibackend.repository.InterviewRepository;
import com.example.interviewaibackend.repository.QuestionRepository;
import com.example.interviewaibackend.service.AiService;
import com.example.interviewaibackend.service.InterviewService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
public class InterviewServiceImpl implements InterviewService {

    private final InterviewRepository interviewRepository;
    private final AiService aiService;
    private final QuestionRepository questionRepository;
    private final AnswerRepository answerRepository;

    @Override
    public InterviewResponse createInterview(InterviewRequest request,User user) {

        String llmResponse = aiService.generateQuestions(request);

        ObjectMapper mapper = new ObjectMapper();

        List<String> generatedQuestions = mapper.readValue(
                llmResponse,
                new TypeReference<List<String>>() {}
        );
//        List<String> generatedQuestions = List.of(aiService.generateQuestions(request));
//        List<String> generatedQuestions = List.of(
//                "Explain Dependency Injection.",
//                "What is Spring Boot?",
//                "Difference between HashMap and HashTable?",
//                "What is REST API?",
//                "Explain JPA and Hibernate."
//        );

        String sessionId = UUID.randomUUID().toString();

        Interview interview = Interview.builder()
                .sessionId(sessionId)
                .jobTitle(request.getJobTitle())
                .jobDescription(request.getJobDescription())
                .yearsOfExperience(request.getYearsOfExperience())
                .numberOfQuestions(request.getNumberOfQuestions())
                .status(InterviewStatus.CREATED)
                .createdAt(LocalDateTime.now())
                .user(user)
                .build();

        List<Question> questions = new ArrayList<>();

//        List<QuestionDTO> responseQuestions = new ArrayList<>();

        int count = Math.min(request.getNumberOfQuestions(),
                generatedQuestions.size());

        for (int i = 0; i < count; i++) {

            Question question = Question.builder()
                    .questionText(generatedQuestions.get(i))
                    .questionNumber(i + 1)
                    .interview(interview)
                    .build();

            questions.add(question);

            //this approach will send the questionId as 1,2,..... but the database will have its own ID so it will be hard to later fetch questions, so first save the interview in database then fetch the id from there and return it.
//            responseQuestions.add(
//                    new QuestionDTO(
//                            String.valueOf(i + 1),
//                            generatedQuestions.get(i)
//                    )
//            );
        }

        interview.setQuestions(questions);

        Interview savedInterview = interviewRepository.save(interview);

        List<QuestionDTO> responseQuestions =
                savedInterview.getQuestions()
                        .stream()
                        .sorted(Comparator.comparing(Question::getQuestionNumber))
                        .map(q -> new QuestionDTO(
                                q.getId().toString(),
                                q.getQuestionText()
                        ))
                        .toList();

        return new InterviewResponse(sessionId, responseQuestions);

    }


    @Override
    @Transactional
    public void saveAnswer(String sessionId,
                           AnswerRequest request) {

        Interview interview = interviewRepository
                .findBySessionId(sessionId)
                .orElseThrow(() ->
                        new RuntimeException("Interview not found"));

        Question question = questionRepository
                .findById(request.getQuestionId())
                .orElseThrow(() ->
                        new RuntimeException("Question not found"));

        // Security check
        if (!question.getInterview().getId().equals(interview.getId())) {
            throw new RuntimeException("Question doesn't belong to this interview");
        }

        Answer answer = answerRepository
                .findByQuestion(question)
                .orElse(new Answer());

        answer.setQuestion(question);
        answer.setAnswerText(request.getAnswerText());
        answer.setMode(request.getMode());

        answerRepository.save(answer);

        interview.setStatus(InterviewStatus.IN_PROGRESS);

        interviewRepository.save(interview);
    }

    @Override
    @Transactional
    public FeedbackResponse completeInterview(String sessionId) {

        Interview interview = interviewRepository
                .findBySessionId(sessionId)
                .orElseThrow();

        FeedbackResponse response =
                aiService.evaluateInterview(interview);

        for(ResultDTO result : response.getResults()) {

            Question question = questionRepository
                    .findById(result.getQuestionId())
                    .orElseThrow();

            Answer answer = answerRepository
                    .findByQuestion(question)
                    .orElseThrow();

            answer.setRating(result.getRating());

            answer.setCorrectAnswer(result.getCorrectAnswer());

        }

        interview.setOverallRating(response.getOverallRating());

        interview.setStatus(InterviewStatus.COMPLETED);

        interviewRepository.save(interview);

        return response;
    }

    @Override
    public InterviewResponse retakeInterview(String sessionId,User user) {
        System.out.println("Session ID: " + sessionId);
        Interview oldInterview =
                interviewRepository.findBySessionId(sessionId)
                        .orElseThrow();

        InterviewRequest request =
                new InterviewRequest();

        request.setJobTitle(oldInterview.getJobTitle());

        request.setJobDescription(
                oldInterview.getJobDescription());

        request.setYearsOfExperience(
                oldInterview.getYearsOfExperience());

        request.setNumberOfQuestions(
                oldInterview.getNumberOfQuestions());

        return createInterview(request,user);
    }

    @Override
    public FeedbackResponse getFeedback(String sessionId) {

        Interview interview = interviewRepository
                .findBySessionId(sessionId)
                .orElseThrow();

        List<ResultDTO> results = new ArrayList<>();

        for (Question question : interview.getQuestions()) {

            Answer answer = question.getAnswer();

            results.add(
                    new ResultDTO(
                            question.getId(),
                            question.getQuestionText(),
                            answer.getRating(),
                            answer.getAnswerText(),
                            answer.getCorrectAnswer(),
                            answer.getFeedback()
                    )
            );
        }

        return new FeedbackResponse(
                interview.getOverallRating(),
                results
        );
    }

    @Override
    public List<InterviewSummaryDTO> listInterviews(User user) {
        return interviewRepository.findByUser(user)
                .stream()
                .map(i -> new InterviewSummaryDTO(
                        i.getSessionId(),
                        i.getJobTitle(),
                        i.getJobDescription(),
                        i.getYearsOfExperience(),
                        i.getNumberOfQuestions(),
                        i.getStatus(),
                        i.getOverallRating(),
                        i.getCreatedAt()
                ))
                .toList();
    }
}
