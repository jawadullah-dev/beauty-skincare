import { useRef, useEffect } from 'react';
import { useMouse } from '../../context/MouseContext';

export default function MagneticButton({ children, className = '', as: Tag = 'button', ...props }) {
  const ref = useRef(null);
  const { x, y, isTouch } = useMouse();

  useEffect(() => {
    if (isTouch) return;
    const el = ref.current;
    if (!el) return;

    const onMove = () => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < 80) {
        const strength = (1 - dist / 80) * 0.35;
        el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
      } else {
        el.style.transform = 'translate(0, 0)';
      }
    };

    onMove();
  }, [x, y, isTouch]);

  return (
    <Tag ref={ref} className={`magnetic-btn ${className}`} data-cursor="hover" {...props}>
      {children}
    </Tag>
  );
}
