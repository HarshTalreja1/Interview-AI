import './LandingPage.css';

export default function LandingPage({ onNavigate }) {
  return (
    <div className="landing">
      <nav className="landing__nav">
        <div className="landing__brand">
          <span className="landing__mark" aria-hidden="true" />
          InterviewAI
        </div>
        <div className="landing__nav-actions">
          <button className="btn btn--ghost" onClick={() => onNavigate('login')}>Log in</button>
          <button className="btn btn--primary" onClick={() => onNavigate('register')}>Get started</button>
        </div>
      </nav>

      <main className="landing__hero">
        <p className="landing__eyebrow mono">MOCK INTERVIEW, ON DEMAND</p>
        <h1 className="landing__headline">
          Rehearse the interview<br />before it happens.
        </h1>
        <p className="landing__sub">
          Tell InterviewAI the role, the tech stack, and how many questions you want.
          It builds a live mock interview, listens to your spoken or typed answers through
          your webcam and mic, and scores every response — so the real thing feels familiar.
        </p>
        <div className="landing__cta-row">
          <button className="btn btn--primary landing__cta" onClick={() => onNavigate('register')}>
            Create free account
          </button>
          <button className="btn btn--ghost landing__cta" onClick={() => onNavigate('login')}>
            I already have an account
          </button>
        </div>

        <div className="landing__features">
          <Feature icon="🎯" title="Role-tuned questions" text="Questions generated for your exact job title, stack, and experience level." />
          <Feature icon="🎙" title="Speak or type" text="Answer out loud with live transcription, or type — whichever feels natural." />
          <Feature icon="📊" title="Scored feedback" text="Every answer gets a rating plus a model answer to compare against." />
        </div>
      </main>
    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="landing__feature">
      <span className="landing__feature-icon" aria-hidden="true">{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
