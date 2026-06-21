"use client";

import { useState, useEffect, useCallback } from "react";

interface UseMediaQueryOptions {
  defaultState?: boolean;
}

export function useMediaQuery(
  query: string,
  options?: UseMediaQueryOptions
): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") {
      return options?.defaultState ?? false;
    }
    return window.matchMedia(query).matches;
  });

  const handleChange = useCallback((event: MediaQueryListEvent) => {
    setMatches(event.matches);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia(query);
    setMatches(mediaQuery.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [query, handleChange]);

  return matches;
}

// Convenience hooks
export function useIsMobile() {
  return !useMediaQuery("(min-width: 768px)");
}

export function useIsTablet() {
  return useMediaQuery("(min-width: 768px) and (max-width: 1024px)");
}

export function useIsDesktop() {
  return useMediaQuery("(min-width: 1024px)");
}
