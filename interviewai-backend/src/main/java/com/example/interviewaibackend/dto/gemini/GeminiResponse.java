package com.example.interviewaibackend.dto.gemini;

import java.util.List;

public record GeminiResponse(List<Candidate> candidates) {
}
