import { useEffect, useState } from 'react';
import { useWebcam } from '../hooks/useWebcam.js';
import './ConsentScreen.css';

export default function ConsentScreen({ config, onGranted, onBack }) {
  const { status, error, requestAccess, attachVideo, stream } = useWebcam();
  const [acknowledged, setAcknowledged] = useState(false);

  useEffect(() => {
    if (status === 'granted' && stream) {
      const t = setTimeout(() => onGranted(), 550);
      return () => clearTimeout(t);
    }
  }, [status, stream, onGranted]);

  const handleAllow = () => {
    if (!acknowledged) return;
    requestAccess();
  };

  return (
    <main className="consent">
      <div className="consent__card">
        <span className="consent__badge mono">STEP 2 OF 3</span>
        <h1 className="consent__title">Enable your camera &amp; microphone</h1>
        <p className="consent__sub">
          InterviewAI uses your webcam so the interview feels real, and your microphone to
          transcribe spoken answers to text. Nothing is recorded without you starting the session.
        </p>

        <div className="consent__preview">
          {status === 'granted' ? (
            <video
              ref={attachVideo}
              autoPlay
              playsInline
              muted
              className="consent__video"
            />
          ) : (
            <CameraGlyph pulsing={status === 'requesting'} />
          )}
        </div>

        <ul className="consent__points">
          <li><CheckDot /> Used only for {config?.jobTitle || 'this'} interview session</li>
          <li><CheckDot /> Speech is converted to text locally in your browser where possible</li>
          <li><CheckDot /> You can revoke access anytime from your browser settings</li>
        </ul>

        <label className="consent__checkbox">
          <input
            type="checkbox"
            checked={acknowledged}
            onChange={(e) => setAcknowledged(e.target.checked)}
          />
          I understand and agree to enable my camera and microphone for this session.
        </label>

        {status === 'denied' && (
          <p className="consent__error">
            {error || 'Camera/microphone access was denied.'} Check your browser's site settings and try again.
          </p>
        )}

        <div className="consent__actions">
          <button className="btn btn--ghost" onClick={onBack}>Back</button>
          <button
            className="btn btn--primary"
            onClick={handleAllow}
            disabled={!acknowledged || status === 'requesting' || status === 'granted'}
          >
            {status === 'requesting' && 'Requesting access...'}
            {status === 'granted' && 'Access granted ✓'}
            {(status === 'idle' || status === 'denied') && 'Allow camera & microphone'}
          </button>
        </div>
      </div>
    </main>
  );
}

function CameraGlyph({ pulsing }) {
  return (
    <div className={`consent__glyph ${pulsing ? 'consent__glyph--pulsing' : ''}`}>
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="6" width="14" height="12" rx="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M16 10.5L21 8v8l-5-2.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function CheckDot() {
  return (
    <span className="consent__dot" aria-hidden="true">
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M2 5.2L4 7.2L8 2.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
