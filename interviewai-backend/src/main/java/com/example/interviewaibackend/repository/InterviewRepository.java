package com.example.interviewaibackend.repository;

import com.example.interviewaibackend.entity.Interview;
import com.example.interviewaibackend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InterviewRepository extends JpaRepository<Interview,Long> {
    Optional<Interview> findBySessionId(String sessionId);

    List<Interview> findByUser(User user);
}
