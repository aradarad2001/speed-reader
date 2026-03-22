interface ProgressBarProps {
  progress: number;
  onSeek: (index: number) => void;
  totalChunks: number;
}

export function ProgressBar({ progress, onSeek, totalChunks }: ProgressBarProps) {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = x / rect.width;
    const index = Math.floor(percent * totalChunks);
    onSeek(index);
  };

  return (
    <div className="progress-bar" onClick={handleClick}>
      <div
        className="progress-fill"
        style={{ width: `${Math.min(progress * 100, 100)}%` }}
      />
    </div>
  );
}
