export default function WebcamPreview({ attachVideo, status }) {
  return (
    <div className="webcam-preview">
      {status === 'granted' ? (
        <video ref={attachVideo} autoPlay playsInline muted className="webcam-preview__video" />
      ) : (
        <div className="webcam-preview__fallback">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="6" width="14" height="12" rx="3" stroke="currentColor" strokeWidth="1.6" />
            <path d="M16 10.5L21 8v8l-5-2.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </div>
      )}
      <span className="webcam-preview__live mono">● LIVE</span>
    </div>
  );
}
