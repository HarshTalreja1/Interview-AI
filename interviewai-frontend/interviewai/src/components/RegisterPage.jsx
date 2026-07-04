import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import './AuthForm.css';

export default function RegisterPage({ onNavigate }) {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const isValid =
    form.name.trim() &&
    /\S+@\S+\.\S+/.test(form.email) &&
    form.password.length >= 6 &&
    form.password === form.confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    setError(null);
    if (!isValid) return;
    setSubmitting(true);
    try {
      await register({ name: form.name.trim(), email: form.email.trim(), password: form.password });
      onNavigate('dashboard');
    } catch (err) {
      setError(err.message || 'Could not create your account.');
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
        <h1 className="auth-card__title">Create your account</h1>
        <p className="auth-card__sub">Start practicing in under a minute.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="authfield">
            <span className="authfield__label">Full name</span>
            <input type="text" placeholder="Harsh Sharma" value={form.name} onChange={update('name')} />
            {touched && !form.name.trim() && <span className="authfield__error">Required</span>}
          </label>

          <label className="authfield">
            <span className="authfield__label">Email</span>
            <input type="email" placeholder="you@example.com" value={form.email} onChange={update('email')} />
            {touched && !/\S+@\S+\.\S+/.test(form.email) && (
              <span className="authfield__error">Enter a valid email</span>
            )}
          </label>

          <label className="authfield">
            <span className="authfield__label">Password</span>
            <input type="password" placeholder="At least 6 characters" value={form.password} onChange={update('password')} />
            {touched && form.password.length < 6 && (
              <span className="authfield__error">Minimum 6 characters</span>
            )}
          </label>

          <label className="authfield">
            <span className="authfield__label">Confirm password</span>
            <input type="password" placeholder="Repeat your password" value={form.confirmPassword} onChange={update('confirmPassword')} />
            {touched && form.password !== form.confirmPassword && (
              <span className="authfield__error">Passwords don't match</span>
            )}
          </label>

          {error && <p className="auth-form__error">{error}</p>}

          <button type="submit" className="btn btn--primary auth-form__submit" disabled={submitting}>
            {submitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="auth-card__switch">
          Already have an account?{' '}
          <button onClick={() => onNavigate('login')}>Log in</button>
        </p>
      </div>
    </div>
  );
}
