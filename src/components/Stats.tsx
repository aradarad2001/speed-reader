import { formatTime } from '../utils/textUtils';

interface StatsProps {
  wordsRead: number;
  totalWords: number;
  wpm: number;
  timeRemainingSeconds: number;
}

export function Stats({ wordsRead, totalWords, wpm, timeRemainingSeconds }: StatsProps) {
  return (
    <div className="stats">
      <div className="stat">
        <span className="stat-label">Words</span>
        <span className="stat-value">{wordsRead} / {totalWords}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Speed</span>
        <span className="stat-value">{wpm} WPM</span>
      </div>
      <div className="stat">
        <span className="stat-label">Remaining</span>
        <span className="stat-value">{formatTime(timeRemainingSeconds)}</span>
      </div>
    </div>
  );
}
