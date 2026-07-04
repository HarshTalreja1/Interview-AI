import { useState } from 'react';
import AuthLayout from './AuthLayout.jsx';
import './FeedbackScreen.css';

export default function FeedbackScreen({ feedback, onNavigate, onRestart }) {
  const [openId, setOpenId] = useState(null);

  return (
    <AuthLayout active="dashboard" onNavigate={onNavigate}>
      <main className="feedback">
        {feedback?.loading && (
          <div className="feedback__loading">
            <span className="spinner spinner--lg" aria-hidden="true" />
            <p>Scoring your answers...</p>
          </div>
        )}

        {feedback?.error && (
          <div className="feedback__error">
            <p>Couldn't load your feedback: {feedback.error}</p>
            <button className="btn btn--primary" onClick={onRestart}>Back to dashboard</button>
          </div>
        )}

        {!feedback?.loading && !feedback?.error && feedback && (
          <>
            <div className="feedback__banner">
              <p className="feedback__congrats">🎉 Congratulations!</p>
              <p className="feedback__sub">Here's your interview feedback</p>
              <div className="feedback__overall">
                Overall Interview Rating: <strong>{feedback.overallRating?.toFixed(1)}/10</strong>
              </div>
              <p className="feedback__hint">Click on each question below to view your answer and detailed feedback.</p>
            </div>

            <div className="feedback__list">
              {feedback.results?.map((r, i) => {
                const open = openId === r.questionId;
                return (
                  <div key={r.questionId} className="feedback__item">
                    <button
                      className="feedback__item-head"
                      onClick={() => setOpenId(open ? null : r.questionId)}
                    >
                      <span className="feedback__qbadge mono">Q{i + 1}</span>
                      <span className="feedback__qtext">{r.question}</span>
                      <span className={`feedback__chevron ${open ? 'feedback__chevron--open' : ''}`}>⌄</span>
                    </button>

                    {open && (
                      <div className="feedback__item-body">
                        <div className="feedback__block feedback__block--rating">
                          <span className="feedback__block-label">Rating</span>
                          <span className="mono">{r.rating}/10</span>
                        </div>
                        <div className="feedback__block feedback__block--your">
                          <span className="feedback__block-label">Your Answer</span>
                          <p>{r.yourAnswer}</p>
                        </div>
                        <div className="feedback__block feedback__block--correct">
                          <span className="feedback__block-label">Correct Answer</span>
                          <p>{r.correctAnswer}</p>
                        </div>

                        <div className="feedback__block feedback__block--your">
                          <span className="feedback__block-label">Feedback</span>
                          <p>{r.feedback}</p>
                        </div>

                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="feedback__actions">
              <button className="btn btn--ghost" onClick={() => onNavigate('dashboard')}>
                Back to dashboard
              </button>
              <button className="btn btn--primary" onClick={onRestart}>
                Start a new interview
              </button>
            </div>
          </>
        )}
      </main>
    </AuthLayout>
  );
}
