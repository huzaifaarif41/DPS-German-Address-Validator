import { useState, useCallback } from 'react';

export function useDebounce() {
  const [timer, setTimer] = useState(null);

  const debounce = useCallback((callback, delay) => {
    if (timer) clearTimeout(timer);
    setTimer(setTimeout(callback, delay));
  }, [timer]);

  return debounce;
}