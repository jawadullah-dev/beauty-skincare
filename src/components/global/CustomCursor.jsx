import { useEffect, useRef, useState } from 'react';
import { useMouse } from '../../context/MouseContext';

export default function CustomCursor() {
  const { x, y, isTouch } = useMouse();
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const size = useRef(30);
  const targetSize = useRef(30);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouch) return;

    document.body.classList.add('custom-cursor-active');
    setVisible(true);

    const onEnter = () => {
      targetSize.current = 80;
    };
    const onLeave = () => {
      targetSize.current = 30;
    };

    const interactives = document.querySelectorAll(
      'a, button, [data-cursor="hover"], input, .flip-card, .product-card, .carousel-card'
    );
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      document.body.classList.remove('custom-cursor-active');
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, [isTouch]);

  useEffect(() => {
    if (isTouch) return;
    target.current = { x, y };
  }, [x, y, isTouch]);

  useEffect(() => {
    if (isTouch) return;

    let raf;
    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.12;
      pos.current.y += (target.current.y - pos.current.y) * 0.12;
      size.current += (targetSize.current - size.current) * 0.1;

      if (cursorRef.current) {
        const s = size.current;
        cursorRef.current.style.transform = `translate(${pos.current.x - s / 2}px, ${pos.current.y - s / 2}px)`;
        cursorRef.current.style.width = `${s}px`;
        cursorRef.current.style.height = `${s}px`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${pos.current.x - 20}px, ${pos.current.y - 20}px)`;
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [isTouch]);

  if (isTouch || !visible) return null;

  return (
    <>
      <div ref={ringRef} className="cursor-ring" />
      <div ref={cursorRef} className="cursor-dot" />
    </>
  );
}
