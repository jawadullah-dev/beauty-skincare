import { createContext, useContext, useEffect, useRef, useState } from 'react';

const MouseContext = createContext({
  x: 0,
  y: 0,
  nx: 0.5,
  ny: 0.5,
  isTouch: false,
});

export function MouseProvider({ children }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0, nx: 0.5, ny: 0.5, isTouch: false });

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) {
      setMouse((m) => ({ ...m, isTouch: true }));
      return;
    }

    const onMove = (e) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
        nx: e.clientX / window.innerWidth,
        ny: e.clientY / window.innerHeight,
        isTouch: false,
      });
    };

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return <MouseContext.Provider value={mouse}>{children}</MouseContext.Provider>;
}

export function useMouse() {
  return useContext(MouseContext);
}

export function useMouseRef() {
  const mouse = useMouse();
  const ref = useRef(mouse);
  ref.current = mouse;
  return ref;
}
