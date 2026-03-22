import { useState } from 'react';
import { TextInput } from './components/TextInput';
import { Reader } from './components/Reader';
import { Controls } from './components/Controls';
import { ProgressBar } from './components/ProgressBar';
import { Stats } from './components/Stats';
import { useRSVP } from './hooks/useRSVP';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  const rsvp = useRSVP();

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      localStorage.setItem('darkMode', String(!prev));
      return !prev;
    });
  };

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <header>
        <h1>Speed Reader</h1>
        <button className="btn icon-btn" onClick={toggleDarkMode} title="Toggle dark mode">
          {darkMode ? '☀' : '☾'}
        </button>
      </header>

      <main>
        {!rsvp.isReading ? (
          <TextInput onStart={rsvp.startReading} />
        ) : (
          <div className="reading-view">
            <Reader chunk={rsvp.currentChunk} isFinished={rsvp.isFinished} />
            <ProgressBar
              progress={rsvp.progress}
              onSeek={rsvp.seekTo}
              totalChunks={rsvp.chunks.length}
            />
            <Stats
              wordsRead={rsvp.wordsRead}
              totalWords={rsvp.totalWords}
              wpm={rsvp.wpm}
              timeRemainingSeconds={rsvp.timeRemainingSeconds}
            />
            <Controls
              isPlaying={rsvp.isPlaying}
              wpm={rsvp.wpm}
              chunkSize={rsvp.chunkSize}
              onPlay={rsvp.play}
              onPause={rsvp.pause}
              onRestart={rsvp.restart}
              onStop={rsvp.stop}
              onWpmChange={rsvp.setWpm}
              onChunkSizeChange={rsvp.setChunkSize}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
