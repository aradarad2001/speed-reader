import { useState, useCallback, useRef, useEffect } from 'react';
import { splitIntoWords, chunkWords } from '../utils/textUtils';

export interface RSVPState {
  chunks: string[];
  currentIndex: number;
  isPlaying: boolean;
  wpm: number;
  chunkSize: number;
  totalWords: number;
}

export function useRSVP() {
  const [text, setText] = useState('');
  const [chunks, setChunks] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wpm, setWpm] = useState(300);
  const [chunkSize, setChunkSize] = useState(1);
  const [isReading, setIsReading] = useState(false);
  const timerRef = useRef<number | null>(null);
  const currentIndexRef = useRef(0);
  const chunksRef = useRef<string[]>([]);

  // Keep refs in sync
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    chunksRef.current = chunks;
  }, [chunks]);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startReading = useCallback((inputText: string) => {
    const words = splitIntoWords(inputText);
    if (words.length === 0) return;
    const newChunks = chunkWords(words, chunkSize);
    setChunks(newChunks);
    chunksRef.current = newChunks;
    setCurrentIndex(0);
    currentIndexRef.current = 0;
    setText(inputText);
    setIsReading(true);
    setIsPlaying(true);
  }, [chunkSize]);

  const play = useCallback(() => {
    if (chunksRef.current.length === 0) return;
    if (currentIndexRef.current >= chunksRef.current.length) {
      setCurrentIndex(0);
      currentIndexRef.current = 0;
    }
    setIsPlaying(true);
  }, []);

  const pause = useCallback(() => {
    setIsPlaying(false);
    clearTimer();
  }, [clearTimer]);

  const restart = useCallback(() => {
    clearTimer();
    setCurrentIndex(0);
    currentIndexRef.current = 0;
    setIsPlaying(true);
  }, [clearTimer]);

  const stop = useCallback(() => {
    clearTimer();
    setIsPlaying(false);
    setIsReading(false);
    setCurrentIndex(0);
    currentIndexRef.current = 0;
    setChunks([]);
    chunksRef.current = [];
    setText('');
  }, [clearTimer]);

  const seekTo = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, chunksRef.current.length - 1));
    setCurrentIndex(clamped);
    currentIndexRef.current = clamped;
  }, []);

  // Timer effect
  useEffect(() => {
    clearTimer();
    if (!isPlaying || chunks.length === 0) return;

    const intervalMs = (60 / wpm) * chunkSize * 1000;

    timerRef.current = window.setInterval(() => {
      const nextIndex = currentIndexRef.current + 1;
      if (nextIndex >= chunksRef.current.length) {
        clearTimer();
        setIsPlaying(false);
        setCurrentIndex(chunksRef.current.length - 1);
        return;
      }
      currentIndexRef.current = nextIndex;
      setCurrentIndex(nextIndex);
    }, intervalMs);

    return clearTimer;
  }, [isPlaying, wpm, chunkSize, chunks.length, clearTimer]);

  // Rechunk when chunkSize changes during reading
  useEffect(() => {
    if (!isReading || !text) return;
    const words = splitIntoWords(text);
    const newChunks = chunkWords(words, chunkSize);
    setChunks(newChunks);
    chunksRef.current = newChunks;
    const newIndex = Math.min(currentIndexRef.current, newChunks.length - 1);
    setCurrentIndex(newIndex);
    currentIndexRef.current = newIndex;
  }, [chunkSize, isReading, text]);

  const totalWords = splitIntoWords(text).length;
  const wordsRead = Math.min(currentIndex * chunkSize + chunkSize, totalWords);
  const progress = chunks.length > 0 ? (currentIndex + 1) / chunks.length : 0;
  const wordsRemaining = Math.max(0, totalWords - wordsRead);
  const timeRemainingSeconds = wpm > 0 ? (wordsRemaining / wpm) * 60 : 0;
  const currentChunk = chunks[currentIndex] || '';
  const isFinished = !isPlaying && currentIndex >= chunks.length - 1 && chunks.length > 0;

  return {
    // State
    currentChunk,
    currentIndex,
    isPlaying,
    isReading,
    isFinished,
    wpm,
    chunkSize,
    totalWords,
    wordsRead,
    wordsRemaining,
    progress,
    timeRemainingSeconds,
    chunks,
    // Actions
    startReading,
    play,
    pause,
    restart,
    stop,
    seekTo,
    setWpm,
    setChunkSize,
  };
}
