import { useMouse } from '../../context/MouseContext';

export default function MouseGlow() {
  const { nx, ny, isTouch } = useMouse();

  if (isTouch) return null;

  return (
    <div
      className="mouse-glow"
      style={{
        background: `radial-gradient(circle 400px at ${nx * 100}% ${ny * 100}%, rgba(201,169,110,0.12) 0%, transparent 70%)`,
      }}
    />
  );
}
