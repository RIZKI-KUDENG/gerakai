import { useEffect, useRef, useState } from 'react';
import { useMotion } from '../context/MotionContext';

interface UseViewportActiveOptions {
  id: string;
  localPaused?: boolean;
  rootMargin?: string;
}

/**
 * Automatically pauses animations and 3D rendering when a plate scrolls off-screen,
 * is skipped by content-visibility: auto, or when the browser tab is hidden.
 */
export function useViewportActive<T extends HTMLElement = HTMLElement>({
  id,
  localPaused = false,
  rootMargin = '120px',
}: UseViewportActiveOptions) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(true);
  const [skipped, setSkipped] = useState(false);
  const { globalPaused, reducedMotion, documentHidden, registerPlate, unregisterPlate } =
    useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // 1. contentvisibilityautostatechange (when parent uses content-visibility: auto)
    const onAutoState = (ev: Event) => {
      const event = ev as Event & { skipped?: boolean };
      if (typeof event.skipped === 'boolean') {
        setSkipped(event.skipped);
      }
    };

    const deferredAncestor = el.closest('.section-deferred');
    if (deferredAncestor) {
      deferredAncestor.addEventListener('contentvisibilityautostatechange', onAutoState);
    }

    // 2. IntersectionObserver fallback & exact viewport visibility
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setInView(entry.isIntersecting);
          }
        },
        { rootMargin, threshold: 0.01 },
      );
      observer.observe(el);
    }

    return () => {
      if (deferredAncestor) {
        deferredAncestor.removeEventListener('contentvisibilityautostatechange', onAutoState);
      }
      observer?.disconnect();
    };
  }, [rootMargin]);

  const isVisible = inView && !skipped;
  const isRunning = isVisible && !localPaused && !globalPaused && !reducedMotion && !documentHidden;

  useEffect(() => {
    registerPlate(id, isRunning);
    return () => unregisterPlate(id);
  }, [id, isRunning, registerPlate, unregisterPlate]);

  return { containerRef: ref, isVisible, isRunning };
}
