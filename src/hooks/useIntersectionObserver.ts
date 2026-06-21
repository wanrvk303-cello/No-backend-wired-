"use client";

import { useState, useCallback, useRef, useEffect } from "react";

interface UseIntersectionObserverOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
) {
  const { threshold = 0, rootMargin = "0px", triggerOnce = false } = options;
  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const callbackRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (ref.current) {
        // Cleanup previous observer
      }

      if (!node) return;

      ref.current = node;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (triggerOnce) {
              setHasTriggered(true);
              observer.unobserve(node);
            }
          } else {
            if (!triggerOnce) {
              setIsVisible(false);
            }
          }
        },
        { threshold, rootMargin }
      );

      observer.observe(node);

      return () => observer.disconnect();
    },
    [threshold, rootMargin, triggerOnce]
  );

  return { ref: callbackRef, isVisible: isVisible || hasTriggered };
}
