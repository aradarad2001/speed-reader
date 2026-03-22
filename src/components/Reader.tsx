import { isHebrew } from '../utils/textUtils';

interface ReaderProps {
  chunk: string;
  isFinished: boolean;
}

export function Reader({ chunk, isFinished }: ReaderProps) {
  const rtl = isHebrew(chunk);

  return (
    <div className="reader" dir={rtl ? 'rtl' : 'ltr'}>
      <div className="reader-word">
        {isFinished ? (
          <span className="finished-text">Done!</span>
        ) : (
          chunk || '...'
        )}
      </div>
    </div>
  );
}
