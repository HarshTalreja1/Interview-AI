import { useEffect, useState } from 'react';
import AuthLayout from './AuthLayout.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { listInterviews } from '../api/client.js';
import './Dashboard.css';

export default function Dashboard({ onNavigate, onNewInterview, onRetake, onViewFeedback }) {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    listInterviews()
      .then((list) => { if (!cancelled) setSessions(list); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const firstName = user?.name?.split(' ')[0];
  const recent = sessions.slice(0, 3);

  return (
    <AuthLayout active="dashboard" onNavigate={onNavigate}>
      <main className="dash">
        <section className="dash__hero">
          <p className="dash__eyebrow mono">MOCK INTERVIEW, ON DEMAND</p>
          <h1 className="dash__headline">
            {firstName ? `Welcome back, ${firstName}.` : 'Rehearse the interview'}
            <br />
            {firstName ? 'Ready for another round of interview?' : 'before it happens.'}
          </h1>
          <p className="dash__sub">
            Tell us the role, the stack, and how many questions you want. InterviewAI builds a
            live mock interview, listens to your spoken or typed answers, and rates each one.
          </p>
          <button className="btn btn--primary dash__cta" onClick={onNewInterview}>
            <WaveIcon /> New Interview
          </button>
        </section>

        <section className="dash__sessions">
          <div className="dash__sessions-head">
            <h2>Recent sessions</h2>
            {sessions.length > 0 && (
              <button className="dash__viewall mono" onClick={() => onNavigate('history')}>
                View all ({sessions.length}) →
              </button>
            )}
          </div>

          {loading && <p className="dash__empty">Loading your sessions...</p>}

          {!loading && sessions.length === 0 && (
            <p className="dash__empty">
              You haven't taken an interview yet — start one above to see it here.
            </p>
          )}

          {!loading && recent.length > 0 && (
            <div className="dash__grid">
              {recent.map((s) => (
                <SessionCard
                  key={s.id}
                  session={s}
                  onRetake={() => onRetake(s.sessionId)}
                  onFeedback={() => onViewFeedback(s.sessionId)}
                />
              ))}

              <button className="session-card session-card--new" onClick={onNewInterview}>
                <span className="session-card--new__plus">+</span>
                Start a new interview
              </button>
            </div>
          )}
        </section>
      </main>
    </AuthLayout>
  );
}

function SessionCard({ session, onRetake, onFeedback }) {
  const date = new Date(session.createdAt).toLocaleDateString('en-GB', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  });
  const completed = session.status === 'completed';

  return (
    <article className="session-card">
      <div className="session-card__top">
        <h3>{session.jobTitle}</h3>
        {completed ? (
          <span className="session-card__rating mono">{session.overallRating?.toFixed(1)}/10</span>
        ) : (
          <span className="session-card__status mono">In progress</span>
        )}
      </div>
      <p className="session-card__stack mono">{session.jobDescription}</p>
      <div className="session-card__meta">
        <span>Experience: {session.yearsOfExperience} yr</span>
        <span>Created: {date}</span>
      </div>
      <div className="session-card__actions">
        <button className="btn btn--ghost" onClick={onFeedback} disabled={!completed}>
          Feedback
        </button>
        <button className="btn btn--primary" onClick={onRetake}>
          Start (New Questions)
        </button>
      </div>
    </article>
  );
}

function WaveIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1" y="6" width="2" height="4" rx="1" fill="currentColor" />
      <rect x="5" y="3" width="2" height="10" rx="1" fill="currentColor" />
      <rect x="9" y="0.5" width="2" height="15" rx="1" fill="currentColor" />
      <rect x="13" y="4" width="2" height="8" rx="1" fill="currentColor" />
    </svg>
  );
}
