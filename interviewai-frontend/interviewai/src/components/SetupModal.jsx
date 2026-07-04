import { useState } from 'react';
import './SetupModal.css';

const initial = {
  jobTitle: '',
  jobDescription: '',
  yearsOfExperience: 1,
  numberOfQuestions: 5,
};

export default function SetupModal({ onCancel, onGenerate, isGenerating, error }) {
  const [form, setForm] = useState(initial);
  const [touched, setTouched] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const isValid =
    form.jobTitle.trim() &&
    form.jobDescription.trim() &&
    form.yearsOfExperience !== '' &&
    Number(form.numberOfQuestions) > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!isValid || isGenerating) return;
    onGenerate(form);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="setup-title">
      <div className="modal">
        <button className="modal__close" onClick={onCancel} aria-label="Close">
          ×
        </button>
        <h2 id="setup-title" className="modal__title">Tell us about the role</h2>
        <p className="modal__sub">
          We'll generate questions tuned to this position, its tech stack, and your experience level.
        </p>

        <form onSubmit={handleSubmit} className="modal__form">
          <label className="field">
            <span className="field__label">Job role / position</span>
            <input
              type="text"
              placeholder="e.g. Full Stack Developer"
              value={form.jobTitle}
              onChange={update('jobTitle')}
            />
            {touched && !form.jobTitle.trim() && <span className="field__error">Required</span>}
          </label>

          <label className="field">
            <span className="field__label">Job description / tech stack</span>
            <textarea
              rows={3}
              placeholder="e.g. Java, Spring Boot, React, PostgreSQL"
              value={form.jobDescription}
              onChange={update('jobDescription')}
            />
            {touched && !form.jobDescription.trim() && <span className="field__error">Required</span>}
          </label>

          <div className="field-row">
            <label className="field">
              <span className="field__label">Years of experience</span>
              <input
                type="number"
                min="0"
                step="0.5"
                placeholder="1"
                value={form.yearsOfExperience}
                onChange={update('yearsOfExperience')}
              />
              {touched && form.yearsOfExperience === '' && (
                <span className="field__error">Required</span>
              )}
            </label>

            <label className="field">
              <span className="field__label">Number of questions</span>
              <input
                type="number"
                min="1"
                max="20"
                value={form.numberOfQuestions}
                onChange={update('numberOfQuestions')}
              />
            </label>
          </div>

          {touched && !isValid && !error && (
            <p className="modal__error">Please fill in the fields marked "Required" above.</p>
          )}
          {error && <p className="modal__error">{error}</p>}

          <div className="modal__actions">
            <button type="button" className="btn btn--ghost" onClick={onCancel} disabled={isGenerating}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary" disabled={isGenerating}>
              {isGenerating ? (
                <>
                  <span className="spinner" aria-hidden="true" /> Generating from AI...
                </>
              ) : (
                'Generate interview'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
