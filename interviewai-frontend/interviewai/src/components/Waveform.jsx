import './Waveform.css';

const BAR_COUNT = 24;

export default function Waveform({ level = 0, active = false }) {
  return (
    <div className={`waveform ${active ? 'waveform--active' : ''}`} aria-hidden="true">
      {Array.from({ length: BAR_COUNT }).map((_, i) => {
        const mid = BAR_COUNT / 2;
        const dist = Math.abs(i - mid) / mid; // 0 at center, 1 at edges
        const falloff = 1 - dist * 0.7;
        const height = active ? Math.max(4, level * 46 * falloff * (0.6 + Math.random() * 0.6)) : 4;
        return (
          <span
            key={i}
            className="waveform__bar"
            style={{ height: `${height}px` }}
          />
        );
      })}
    </div>
  );
}
