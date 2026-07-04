package com.example.interviewaibackend.repository;

import com.example.interviewaibackend.entity.Answer;
import com.example.interviewaibackend.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AnswerRepository extends JpaRepository<Answer,Long> {
    Optional<Answer> findByQuestion(Question question);
}
