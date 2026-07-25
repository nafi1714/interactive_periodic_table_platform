import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';

// Central hook for everything that makes the app feel personal & persistent:
// favorites, per-element notes, explored/recently-viewed history.
// Everything lives in localStorage — no backend, as specified.
export function useLearnerData() {
  const [favorites, setFavorites] = useLocalStorage('favorites', []); // [atomicNumber]
  const [notes, setNotes] = useLocalStorage('notes', {}); // { [atomicNumber]: text }
  const [history, setHistory] = useLocalStorage('history', []); // [{number, ts}] most-recent-first
  const [quizScores, setQuizScores] = useLocalStorage('quizScores', []); // [{date, difficulty, score, total}]

  const toggleFavorite = useCallback(
    (atomicNumber) => {
      setFavorites((prev) =>
        prev.includes(atomicNumber) ? prev.filter((n) => n !== atomicNumber) : [...prev, atomicNumber]
      );
    },
    [setFavorites]
  );

  const isFavorite = useCallback((atomicNumber) => favorites.includes(atomicNumber), [favorites]);

  const setNote = useCallback(
    (atomicNumber, text) => {
      setNotes((prev) => {
        const next = { ...prev };
        if (text && text.trim()) {
          next[atomicNumber] = text;
        } else {
          delete next[atomicNumber];
        }
        return next;
      });
    },
    [setNotes]
  );

  const recordView = useCallback(
    (atomicNumber) => {
      setHistory((prev) => {
        const filtered = prev.filter((h) => h.number !== atomicNumber);
        return [{ number: atomicNumber, ts: Date.now() }, ...filtered].slice(0, 50);
      });
    },
    [setHistory]
  );

  const recordQuizScore = useCallback(
    (entry) => {
      setQuizScores((prev) => [entry, ...prev].slice(0, 50));
    },
    [setQuizScores]
  );

  const exploredCount = useMemo(() => new Set(history.map((h) => h.number)).size, [history]);

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    notes,
    setNote,
    history,
    recordView,
    exploredCount,
    quizScores,
    recordQuizScore,
  };
}
