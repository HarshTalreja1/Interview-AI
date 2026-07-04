import { useCallback, useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import LandingPage from './components/LandingPage.jsx';
import RegisterPage from './components/RegisterPage.jsx';
import LoginPage from './components/LoginPage.jsx';
import Dashboard from './components/Dashboard.jsx';
import InterviewHistory from './components/InterviewHistory.jsx';
import ProfilePage from './components/ProfilePage.jsx';
import SetupModal from './components/SetupModal.jsx';
import ConsentScreen from './components/ConsentScreen.jsx';
import InterviewScreen from './components/InterviewScreen.jsx';
import FeedbackScreen from './components/FeedbackScreen.jsx';
import { createInterview, completeInterview, retakeInterview, getFeedback } from './api/client.js';
import './styles/global.css';
import './App.css';

export default function App() {
  return (
    <AuthProvider>
      <Root />
    </AuthProvider>
  );
}

function Root() {
  const { user, initializing } = useAuth();

  if (initializing) {
    return (
      <div className="app-loading">
        <span className="spinner spinner--lg" aria-hidden="true" />
      </div>
    );
  }

  return user ? <ProtectedApp /> : <PublicApp />;
}

// -----------------------------------------------------------------------
// Public: landing / register / login
// -----------------------------------------------------------------------
function PublicApp() {
  const [screen, setScreen] = useState('landing'); // landing | register | login

  if (screen === 'register') return <RegisterPage onNavigate={setScreen} />;
  if (screen === 'login') return <LoginPage onNavigate={setScreen} />;
  return <LandingPage onNavigate={setScreen} />;
}

// -----------------------------------------------------------------------
// Protected: dashboard / history / profile / interview flow
// -----------------------------------------------------------------------
// screen: 'dashboard' | 'history' | 'profile' | 'consent' | 'interview' | 'feedback'
function ProtectedApp() {
  const [screen, setScreen] = useState('dashboard');
  const [setupOpen, setSetupOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState(null);

  const [config, setConfig] = useState(null);
  const [session, setSession] = useState(null); // { sessionId, questions }
  const [feedback, setFeedback] = useState(null);

  const openSetup = useCallback(() => {
    setGenError(null);
    setSetupOpen(true);
  }, []);

  const closeSetup = useCallback(() => setSetupOpen(false), []);

  const handleNavigate = useCallback((target) => {
    setSetupOpen(false);
    setScreen(target);
  }, []);

  const handleGenerate = useCallback(async (formConfig) => {
    setIsGenerating(true);
    setGenError(null);
    try {
      const result = await createInterview(formConfig);
      setConfig(formConfig);
      setSession(result);
      setSetupOpen(false);
      setScreen('consent');
    } catch (err) {
      setGenError(err.message || 'Something went wrong generating your interview.');
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const handleRetake = useCallback(async (sessionId) => {
    setGenError(null);
    setIsGenerating(true);
    try {
      const result = await retakeInterview(sessionId);
      setConfig({
        jobTitle: result.jobTitle,
        jobDescription: result.jobDescription,
        yearsOfExperience: result.yearsOfExperience,
        numberOfQuestions: result.numberOfQuestions,
      });
      setSession({ sessionId: result.sessionId, questions: result.questions });
      setScreen('consent');
    } catch (err) {
      setGenError(err.message || 'Could not start that interview again.');
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const handleViewFeedback = useCallback(async (sessionId) => {
    setScreen('feedback');
    setFeedback({ loading: true });
    try {
      const result = await getFeedback(sessionId);
      setFeedback({ loading: false, ...result });
    } catch (err) {
      setFeedback({ loading: false, error: err.message });
    }
  }, []);

  const handleConsentGranted = useCallback(() => setScreen('interview'), []);

  const handleInterviewComplete = useCallback(async (answers) => {
    setScreen('feedback');
    setFeedback({ loading: true });
    try {
      const result = await completeInterview(session.sessionId, answers);
      setFeedback({ loading: false, ...result });
    } catch (err) {
      setFeedback({ loading: false, error: err.message });
    }
  }, [session]);

  const handleExitInterview = useCallback(() => {
    setConfig(null);
    setSession(null);
    setScreen('dashboard');
  }, []);

  const handleRestart = useCallback(() => {
    setConfig(null);
    setSession(null);
    setFeedback(null);
    setScreen('dashboard');
    setSetupOpen(true);
  }, []);

  return (
    <div className="app-shell">
      {screen === 'dashboard' && (
        <Dashboard
          onNavigate={handleNavigate}
          onNewInterview={openSetup}
          onRetake={handleRetake}
          onViewFeedback={handleViewFeedback}
        />
      )}

      {screen === 'history' && (
        <InterviewHistory
          onNavigate={handleNavigate}
          onNewInterview={openSetup}
          onRetake={handleRetake}
          onViewFeedback={handleViewFeedback}
        />
      )}

      {screen === 'profile' && <ProfilePage onNavigate={handleNavigate} />}

      {screen === 'consent' && (
        <ConsentScreen config={config} onGranted={handleConsentGranted} onBack={() => setScreen('dashboard')} />
      )}

      {screen === 'interview' && session && (
        <InterviewScreen
          session={session}
          config={config}
          onComplete={handleInterviewComplete}
          onExit={handleExitInterview}
        />
      )}

      {screen === 'feedback' && (
        <FeedbackScreen feedback={feedback} onNavigate={handleNavigate} onRestart={handleRestart} />
      )}

      {genError && !setupOpen && !isGenerating && (
        <div className="retake-error" role="alert">
          <p>{genError}</p>
          <button onClick={() => setGenError(null)}>Dismiss</button>
        </div>
      )}

      {isGenerating && !setupOpen && (
        <div className="retake-overlay">
          <span className="spinner spinner--lg" aria-hidden="true" />
          <p>Regenerating your interview questions...</p>
        </div>
      )}

      {setupOpen && (
        <SetupModal
          onCancel={closeSetup}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
          error={genError}
        />
      )}
    </div>
  );
}
