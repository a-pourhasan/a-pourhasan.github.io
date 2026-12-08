import { useCallback, useEffect, useRef, useState } from 'react';

export function useGameTimer() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) return;
    if (startRef.current === null) {
      startRef.current = Date.now();
    }
    const id = window.setInterval(() => {
      if (startRef.current !== null) {
        setElapsedMs(Date.now() - startRef.current);
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [isRunning]);

  const startTimer = useCallback(() => {
    if (!isRunning && startRef.current === null) {
      startRef.current = Date.now();
      setIsRunning(true);
    }
  }, [isRunning]);

  const stopTimer = useCallback(() => {
    if (startRef.current !== null) {
      setElapsedMs(Date.now() - startRef.current);
    }
    setIsRunning(false);
  }, []);

  const resetTimer = useCallback(() => {
    startRef.current = null;
    setIsRunning(false);
    setElapsedMs(0);
  }, []);

  return { elapsedMs, isRunning, startTimer, stopTimer, resetTimer };
}
