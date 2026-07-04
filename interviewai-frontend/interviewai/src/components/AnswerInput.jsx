import { useCallback, useState } from 'react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition.js';
import { useAudioLevel } from '../hooks/useAudioLevel.js';
import Waveform from './Waveform.jsx';

export default function AnswerInput({ value, onChange, stream }) {
  const [mode, setMode] = useState('text'); // 'text' | 'voice'

  const appendFinalChunk = useCallback(
    (chunk) => {
      if (!chunk) return;
      onChange((prev) => (prev ? `${prev.trim()} ${chunk}` : chunk));
    },
    [onChange]
  );

  const { supported, isListening, interimText, error, start, stop } = useSpeechRecognition({
    onFinalChunk: appendFinalChunk,
  });

  const level = useAudioLevel(stream, isListening);

  const toggleListening = () => {
    if (isListening) stop();
    else start();
  };

  return (
    <div className="answer-input">
      <div className="answer-input__tabs">
        <button
          className={`answer-input__tab ${mode === 'voice' ? 'answer-input__tab--active' : ''}`}
          onClick={() => setMode('voice')}
        >
          🎙 Voice Recording
        </button>
        <button
          className={`answer-input__tab ${mode === 'text' ? 'answer-input__tab--active' : ''}`}
          onClick={() => { stop(); setMode('text'); }}
        >
          ⌨ Text Input
        </button>
      </div>

      {mode === 'text' && (
        <textarea
          className="answer-input__textarea"
          placeholder="Type your answer here..."
          value={value}
          onChange={(e) => onChange(() => e.target.value)}
        />
      )}

      {mode === 'voice' && (
        <div className="answer-input__voice">
          {!supported && (
            <p className="answer-input__unsupported">
              Voice input isn't supported in this browser. Try Chrome, or switch to Text Input.
            </p>
          )}

          {supported && (
            <>
              <Waveform level={level} active={isListening} />
              <button
                className={`answer-input__mic ${isListening ? 'answer-input__mic--live' : ''}`}
                onClick={toggleListening}
              >
                {isListening ? 'Stop listening' : 'Start speaking'}
              </button>
              <p className="answer-input__transcript">
                {value}
                {interimText && <span className="answer-input__interim"> {interimText}</span>}
                {!value && !interimText && (
                  <span className="answer-input__placeholder">Your transcribed answer will appear here...</span>
                )}
              </p>
              {error && <p className="answer-input__error">Mic error: {error}</p>}
            </>
          )}
        </div>
      )}
    </div>
  );
}
