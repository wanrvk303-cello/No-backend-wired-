"use client";

import { useState, useCallback, useRef } from "react";

interface UseIntervalOptions {
  immediate?: boolean;
}

export function useInterval(
  callback: () => void,
  delay: number | null,
  options: UseIntervalOptions = {}
) {
  const { immediate = false } = options;
  const savedCallback = useRef(callback);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const clear = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (delay !== null) {
      savedCallback.current = callback;
      intervalRef.current = setInterval(() => {
        savedCallback.current();
      }, delay);

      if (immediate) {
        savedCallback.current();
      }
    }
  }, [delay, immediate, callback]);

  const reset = useCallback(() => {
    clear();
    start();
  }, [clear, start]);

  return { start, clear, reset };
}
