// ---------------------------------------------------------------------------
// InterviewAI interview API client
//
// Every call the frontend makes about interviews goes through this file.

// backend contract:
//
//   POST   {base}/interviews
//     body: { jobTitle, jobDescription, yearsOfExperience, numberOfQuestions }
//     resp: { sessionId, questions: [{ id, text }] }
//
//   GET    {base}/interviews
//     resp: [{ id, jobTitle, jobDescription, yearsOfExperience,
//              numberOfQuestions, status, overallRating, createdAt }]
//
//   POST   {base}/interviews/:sessionId/answers
//     body: { questionId, answerText, mode }   // mode: "text" | "voice"
//     resp: { ok: true }
//
//   POST   {base}/interviews/:sessionId/complete
//     body: {}
//     resp: {
//       overallRating: number,
//       results: [{ questionId, question, rating, yourAnswer, correctAnswer }]
//     }
//
//   POST   {base}/interviews/:sessionId/retake
//     body: {}   // reuses the original session's job config
//     resp: { sessionId, questions: [{ id, text }] }
//
//   GET    {base}/interviews/:sessionId/feedback
//     resp: { overallRating, results: [...] }   // same shape as /complete
// ---------------------------------------------------------------------------

import { getToken, getSessionsForUser, getSession, upsertSession, uid } from './mockDb.js';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const MOCK_MODE = import.meta.env.VITE_MOCK_MODE !== 'false';

async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Request failed (${res.status}): ${text || res.statusText}`);
  }
  return res.json();
}

function mockDelay(ms = 700) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function mockUserId() {
  const token = getToken();
  return token ? token.replace('mock.', '') : 'anonymous';
}


export async function createInterview({ jobTitle, jobDescription, yearsOfExperience, numberOfQuestions }) {

  return request('/interviews', {
    method: 'POST',
    body: JSON.stringify({ jobTitle, jobDescription, yearsOfExperience, numberOfQuestions }),
  });
}

export async function listInterviews() {

  return request('/interviews');
}

export async function retakeInterview(sessionId) {

  return request(`/interviews/${sessionId}/retake`, { method: 'POST' });
}

export async function submitAnswer(sessionId, { questionId, answerText, mode }) {

  return request(`/interviews/${sessionId}/answers`, {
    method: 'POST',
    body: JSON.stringify({ questionId, answerText, mode }),
  });
}

export async function completeInterview(sessionId, answers) {

  return request(`/interviews/${sessionId}/complete`, { method: 'POST' });
}

export async function getFeedback(sessionId) {

  return request(`/interviews/${sessionId}/feedback`);
}
