import { createContext, useContext, useRef, useCallback } from 'react';

const ScrollContext = createContext(null);

export function ScrollProvider({ children }) {
  const heroProgress = useRef(0);
  const loadComplete = useRef(false);
  const ritualStep = useRef(0);

  const setHeroProgress = useCallback((v) => {
    heroProgress.current = v;
  }, []);

  const setLoadComplete = useCallback((v) => {
    loadComplete.current = v;
  }, []);

  const setRitualStep = useCallback((v) => {
    ritualStep.current = v;
  }, []);

  const value = useRef({
    heroProgress,
    loadComplete,
    ritualStep,
    setHeroProgress,
    setLoadComplete,
    setRitualStep,
  });

  return <ScrollContext.Provider value={value.current}>{children}</ScrollContext.Provider>;
}

export function useScrollContext() {
  return useContext(ScrollContext);
}
