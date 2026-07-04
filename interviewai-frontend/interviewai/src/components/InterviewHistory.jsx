import { useEffect, useState } from 'react';
import AuthLayout from './AuthLayout.jsx';
import { listInterviews } from '../api/client.js';
import './InterviewHistory.css';

export default function InterviewHistory({ onNavigate, onNewInterview, onRetake, onViewFeedback }) {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    listInterviews()
      .then(setSessions)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AuthLayout active="history" onNavigate={onNavigate}>
      <main className="history">
        <div className="history__head">
          <div>
            <h1>Interview history</h1>
            <p>Every session you've taken, with its rating and a way to try it again.</p>
          </div>
          <button className="btn btn--primary" onClick={onNewInterview}>New Interview</button>
        </div>

        {loading && <p className="history__empty">Loading...</p>}
        {error && <p className="history__empty">Couldn't load your history: {error}</p>}

        {!loading && !error && sessions.length === 0 && (
          <p className="history__empty">
            No interviews yet. Start your first one to see it listed here.
          </p>
        )}

        {!loading && sessions.length > 0 && (
          <div className="history__list">
            {sessions.map((s) => (
              <HistoryRow
                key={s.id}
                session={s}
                onRetake={() => onRetake(s.sessionId)}
                onFeedback={() => onViewFeedback(s.sessionId)}
              />
            ))}
          </div>
        )}
      </main>
    </AuthLayout>
  );
}

function HistoryRow({ session, onRetake, onFeedback }) {
  const completed = session.status === 'completed';
  const date = new Date(session.createdAt).toLocaleDateString('en-GB', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  });

  return (
    <article className="history-row">
      <div className="history-row__main">
        <h3>{session.jobTitle}</h3>
        <p className="mono history-row__stack">{session.jobDescription}</p>
        <div className="history-row__meta">
          <span>{session.numberOfQuestions} questions</span>
          <span>{session.yearsOfExperience} yr experience</span>
          <span>{date}</span>
        </div>
      </div>

      <div className="history-row__rating">
        {completed ? (
          <span className="history-row__rating-value mono">{session.overallRating?.toFixed(1)}/10</span>
        ) : (
          <span className="history-row__status mono">In progress</span>
        )}
      </div>

      <div className="history-row__actions">
        <button className="btn btn--ghost" onClick={onFeedback} disabled={!completed}>
          Previous feedback
        </button>
        <button className="btn btn--primary" onClick={onRetake}>
          Start that interview again
        </button>
      </div>
    </article>
  );
}
