import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import './AuthForm.css';

export default function LoginPage({ onNavigate }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const isValid = /\S+@\S+\.\S+/.test(form.email) && form.password.length > 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    setError(null);
    if (!isValid) return;
    setSubmitting(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
      onNavigate('dashboard');
    } catch (err) {
      setError(err.message || 'Could not log you in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <button className="auth-card__brand" onClick={() => onNavigate('landing')}>
          <span className="landing__mark" aria-hidden="true" /> InterviewAI
        </button>
        <h1 className="auth-card__title">Welcome back</h1>
        <p className="auth-card__sub">Log in to pick up where you left off.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="authfield">
            <span className="authfield__label">Email</span>
            <input type="email" placeholder="you@example.com" value={form.email} onChange={update('email')} />
            {touched && !/\S+@\S+\.\S+/.test(form.email) && (
              <span className="authfield__error">Enter a valid email</span>
            )}
          </label>

          <label className="authfield">
            <span className="authfield__label">Password</span>
            <input type="password" placeholder="Your password" value={form.password} onChange={update('password')} />
            {touched && form.password.length === 0 && <span className="authfield__error">Required</span>}
          </label>

          {error && <p className="auth-form__error">{error}</p>}

          <button type="submit" className="btn btn--primary auth-form__submit" disabled={submitting}>
            {submitting ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <p className="auth-card__switch">
          New to InterviewAI?{' '}
          <button onClick={() => onNavigate('register')}>Create an account</button>
        </p>
      </div>
    </div>
  );
}
