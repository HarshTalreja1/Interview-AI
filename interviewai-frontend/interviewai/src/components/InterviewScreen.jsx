import { useEffect, useMemo, useState } from 'react';
import { useWebcam } from '../hooks/useWebcam.js';
import { submitAnswer } from '../api/client.js';
import WebcamPreview from './WebcamPreview.jsx';
import AnswerInput from './AnswerInput.jsx';
import './InterviewScreen.css';

export default function InterviewScreen({ session, config, onComplete, onExit }) {
  const { questions, sessionId } = session;
  const { status, attachVideo, requestAccess, stream } = useWebcam();

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // questionId -> { questionId, question, answerText, mode, saved }
  const [saving, setSaving] = useState(false);
  const [ending, setEnding] = useState(false);

  useEffect(() => {
    requestAccess().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const current = questions[index];

  const currentAnswerText = answers[current.id]?.answerText || '';

  const setCurrentAnswerText = (updater) => {
    setAnswers((prev) => {
      const prevText = prev[current.id]?.answerText || '';
      const nextText = typeof updater === 'function' ? updater(prevText) : updater;
      return {
        ...prev,
        [current.id]: {
          questionId: current.id,
          question: current.text,
          answerText: nextText,
          saved: false,
        },
      };
    });
  };

  const answeredCount = useMemo(
    () => questions.filter((q) => (answers[q.id]?.answerText || '').trim()).length,
    [questions, answers]
  );

  const handleSave = async () => {
    setSaving(true);
    try {
      await submitAnswer(sessionId, {
        questionId: current.id,
        answerText: currentAnswerText,
        mode: 'text',
      });
      setAnswers((prev) => ({
        ...prev,
        [current.id]: { ...prev[current.id], saved: true },
      }));
    } finally {
      setSaving(false);
    }
  };

  const goTo = (i) => setIndex(Math.max(0, Math.min(questions.length - 1, i)));

  const handleEnd = async () => {
    setEnding(true);
    // make sure the current answer is persisted before wrapping up
    if (currentAnswerText.trim() && !answers[current.id]?.saved) {
      await submitAnswer(sessionId, {
        questionId: current.id,
        answerText: currentAnswerText,
        mode: 'text',
      }).catch(() => {});
    }
    onComplete(answers);
  };

  return (
    <>
      <nav className="topnav interview-nav">
        <div className="topnav__brand">
          <span className="topnav__mark" aria-hidden="true" />
          InterviewAI
        </div>
        <button className="btn btn--ghost interview-nav__exit" onClick={onExit}>
          Exit interview
        </button>
      </nav>

      <main className="interview">
        <div className="interview__meta">
          <span className="mono interview__role">{config?.jobTitle || 'Interview'}</span>
          <span className="mono interview__progress">
            {answeredCount}/{questions.length} answered
          </span>
        </div>

        <div className="interview__layout">
          <section className="interview__question-panel">
            <div className="interview__tabs">
              {questions.map((q, i) => (
                <button
                  key={q.id}
                  className={`interview__tab ${i === index ? 'interview__tab--active' : ''} ${
                    (answers[q.id]?.answerText || '').trim() ? 'interview__tab--done' : ''
                  }`}
                  onClick={() => goTo(i)}
                >
                  Question #{i + 1}
                </button>
              ))}
            </div>

            <p className="interview__question-text">{current.text}</p>
            <span className="interview__speak" aria-hidden="true">🔊</span>

            <div className="interview__note">
              <span className="interview__note-icon">💡</span>
              <span>
                <strong>Note:</strong> Answer as you would in a real interview — a brief example
                usually strengthens your rating.
              </span>
            </div>
          </section>

          <section className="interview__side">
            <WebcamPreview attachVideo={attachVideo} status={status} />
            <AnswerInput value={currentAnswerText} onChange={setCurrentAnswerText} stream={stream} />
            <button className="btn btn--ghost interview__save" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : answers[current.id]?.saved ? 'Saved ✓' : 'Save Answer'}
            </button>
          </section>
        </div>

        <div className="interview__footer">
          <button
            className="btn btn--ghost"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
          >
            Previous Question
          </button>

          <div className="interview__footer-right">
            {index < questions.length - 1 && (
              <button className="btn btn--ghost" onClick={() => goTo(index + 1)}>
                Next Question
              </button>
            )}
            <button className="btn btn--danger-outline" onClick={handleEnd} disabled={ending}>
              {ending ? 'Wrapping up...' : 'End Interview'}
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
