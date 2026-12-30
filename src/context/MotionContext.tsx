import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

interface MotionContextValue {
  globalPaused: boolean;
  setGlobalPaused: (value: boolean | ((prev: boolean) => boolean)) => void;
  reducedMotion: boolean;
  documentHidden: boolean;
  activeCount: number;
  totalCount: number;
  registerPlate: (id: string, active: boolean) => void;
  unregisterPlate: (id: string) => void;
}

const MotionContext = createContext<MotionContextValue | null>(null);

export function MotionProvider({ children }: { children: ReactNode }) {
  const [globalPaused, setGlobalPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [documentHidden, setDocumentHidden] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.hidden;
  });
  const [plateStates, setPlateStates] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibility = () => setDocumentHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const registerPlate = useCallback((id: string, active: boolean) => {
    setPlateStates((prev) => {
      if (prev[id] === active) return prev;
      return { ...prev, [id]: active };
    });
  }, []);

  const unregisterPlate = useCallback((id: string) => {
    setPlateStates((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const value = useMemo<MotionContextValue>(() => {
    const entries = Object.values(plateStates);
    const totalCount = entries.length;
    const rawActive = entries.filter(Boolean).length;
    const activeCount = globalPaused || reducedMotion || documentHidden ? 0 : rawActive;
    return {
      globalPaused,
      setGlobalPaused,
      reducedMotion,
      documentHidden,
      activeCount,
      totalCount,
      registerPlate,
      unregisterPlate,
    };
  }, [
    globalPaused,
    reducedMotion,
    documentHidden,
    plateStates,
    registerPlate,
    unregisterPlate,
  ]);

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotion() {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error('useMotion must be used inside MotionProvider');
  return ctx;
}
