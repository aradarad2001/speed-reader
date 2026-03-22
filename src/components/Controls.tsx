interface ControlsProps {
  isPlaying: boolean;
  wpm: number;
  chunkSize: number;
  onPlay: () => void;
  onPause: () => void;
  onRestart: () => void;
  onStop: () => void;
  onWpmChange: (wpm: number) => void;
  onChunkSizeChange: (size: number) => void;
}

export function Controls({
  isPlaying,
  wpm,
  chunkSize,
  onPlay,
  onPause,
  onRestart,
  onStop,
  onWpmChange,
  onChunkSizeChange,
}: ControlsProps) {
  return (
    <div className="controls">
      <div className="controls-buttons">
        {isPlaying ? (
          <button className="btn primary" onClick={onPause}>⏸ Pause</button>
        ) : (
          <button className="btn primary" onClick={onPlay}>▶ Play</button>
        )}
        <button className="btn secondary" onClick={onRestart}>↺ Restart</button>
        <button className="btn secondary" onClick={onStop}>✕ New Text</button>
      </div>

      <div className="controls-sliders">
        <div className="slider-group">
          <label>
            Speed: <strong>{wpm} WPM</strong>
          </label>
          <input
            type="range"
            min={50}
            max={1000}
            step={25}
            value={wpm}
            onChange={(e) => onWpmChange(Number(e.target.value))}
          />
        </div>

        <div className="chunk-group">
          <label>Words at a time:</label>
          <div className="chunk-buttons">
            {[1, 2, 3].map((size) => (
              <button
                key={size}
                className={`btn chunk-btn ${chunkSize === size ? 'active' : ''}`}
                onClick={() => onChunkSizeChange(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
