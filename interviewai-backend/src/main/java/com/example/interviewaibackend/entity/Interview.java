package com.example.interviewaibackend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Interview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique=true)
    private String sessionId;

    private String jobTitle;

    @Column(columnDefinition = "text")
    private String jobDescription;

    private Integer yearsOfExperience;

    private Integer numberOfQuestions;

    private Double overallRating;

    @Enumerated(EnumType.STRING)
    private InterviewStatus status;

    private LocalDateTime createdAt;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @OneToMany(mappedBy = "interview",
                cascade = CascadeType.ALL,
                orphanRemoval = true)
    private List<Question> questions;
}
