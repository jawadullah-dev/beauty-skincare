import { Suspense, useRef, useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import ThreeErrorBoundary from './ThreeErrorBoundary';

function VisibilityInvalidator({ active }) {
  const { invalidate } = useThree();
  useEffect(() => {
    if (active) invalidate();
  }, [active, invalidate]);
  return null;
}

export default function LazyCanvas({
  children,
  className = '',
  alwaysOn = false,
  camera = { position: [0, 0.7, 3.2], fov: 40 },
}) {
  const containerRef = useRef(null);
  const [visible, setVisible] = useState(alwaysOn);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (alwaysOn) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [alwaysOn]);

  const active = alwaysOn || visible || hovered;

  return (
    <div
      ref={containerRef}
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <ThreeErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={camera}
          frameloop={active ? 'always' : 'demand'}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ background: 'transparent' }}
        >
          <Suspense fallback={null}>
            <VisibilityInvalidator active={active} />
            <ambientLight intensity={0.35} />
            <directionalLight position={[4, 6, 4]} intensity={1.2} color="#f5e6d3" />
            <directionalLight position={[-3, 2, -2]} intensity={0.5} color="#c9a96e" />
            <pointLight position={[0, 2, 2]} intensity={0.8} color="#e8d5b5" />
            <Environment preset="studio" />
            {children}
          </Suspense>
        </Canvas>
      </ThreeErrorBoundary>
    </div>
  );
}
