import { useState, useEffect, useCallback } from 'react';

const PREFIX = 'nucleus:';

export function useLocalStorage(key, initialValue) {
  const fullKey = PREFIX + key;

  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(fullKey);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(fullKey, JSON.stringify(value));
    } catch {
      // Storage full or unavailable — fail silently, app still works in-memory.
    }
  }, [fullKey, value]);

  const update = useCallback((next) => {
    setValue((prev) => (typeof next === 'function' ? next(prev) : next));
  }, []);

  return [value, update];
}
