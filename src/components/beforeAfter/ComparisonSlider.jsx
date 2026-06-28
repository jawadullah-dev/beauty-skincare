import { useState, useRef, useCallback, useEffect } from 'react';
import gsap from 'gsap';

function TrailParticle({ x, y, id }) {
  return (
    <div
      key={id}
      className="trail-particle"
      style={{ left: x, top: y }}
    />
  );
}

export default function ComparisonSlider() {
  const [position, setPosition] = useState(50);
  const [trail, setTrail] = useState([]);
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const trailId = useRef(0);

  const updatePosition = useCallback((clientX) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setPosition(pct);

    if (isDragging.current) {
      const id = trailId.current++;
      setTrail((prev) => [...prev.slice(-12), { id, x: pct, y: 50 }]);
    }
  }, []);

  useEffect(() => {
    if (trail.length === 0) return;
    const timer = setTimeout(() => setTrail((prev) => prev.slice(1)), 80);
    return () => clearTimeout(timer);
  }, [trail]);

  const handleMouseDown = () => {
    isDragging.current = true;
  };
  const handleMouseUp = () => {
    isDragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      className="comparison-slider relative mx-auto aspect-[16/10] max-w-4xl cursor-col-resize select-none overflow-hidden rounded-2xl border border-border"
      onMouseMove={(e) => isDragging.current && updatePosition(e.clientX)}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
      onTouchMove={(e) => isDragging.current && updatePosition(e.touches[0].clientX)}
    >
      {/* After */}
      <div className="absolute inset-0 skin-after">
        <div className="skin-texture" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="skin-glow-highlight" />
        </div>
        <p className="absolute bottom-6 right-6 font-body text-[10px] uppercase tracking-widest text-rose-gold/60">
          After — Radiant Glow
        </p>
      </div>

      {/* Before */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <div className="skin-before h-full w-full">
          <div className="skin-texture skin-texture--dull" />
        </div>
        <p className="absolute bottom-6 left-6 font-body text-[10px] uppercase tracking-widest text-cream/30">
          Before — Dull Skin
        </p>
      </div>

      {/* Trail particles */}
      {trail.map((p) => (
        <TrailParticle key={p.id} x={`${p.x}%`} y={`${p.y}%`} id={p.id} />
      ))}

      {/* Divider */}
      <div
        className="absolute top-0 bottom-0 z-10"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        <div className="h-full w-px bg-rose-gold/60" />
        <div
          className="slider-handle absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
        >
          <div className="slider-handle__ring" />
          <div className="slider-handle__core" />
        </div>
      </div>

      <span className="absolute left-4 top-4 z-20 rounded-full bg-black/60 px-3 py-1 font-body text-[10px] uppercase tracking-widest text-cream/50 backdrop-blur-sm">
        Before
      </span>
      <span className="absolute right-4 top-4 z-20 rounded-full bg-black/60 px-3 py-1 font-body text-[10px] uppercase tracking-widest text-rose-gold backdrop-blur-sm">
        After
      </span>
    </div>
  );
}
