import { useRef, useMemo, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useMouseRef } from '../../context/MouseContext';

function getParticleCount() {
  if (typeof window === 'undefined') return 200;
  return window.innerWidth < 768 ? 50 : 200;
}

export default function HeroParticles() {
  const pointsRef = useRef();
  const mouseRef = useMouseRef();
  const [count] = useState(getParticleCount);

  const { positions, velocities, sizes, colors, opacities } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const opacities = new Float32Array(count);

    const gold = new THREE.Color('#c9a96e');
    const white = new THREE.Color('#ffffff');

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;

      velocities[i * 3] = (Math.random() - 0.5) * 0.002;
      velocities[i * 3 + 1] = 0.004 + Math.random() * 0.008;
      velocities[i * 3 + 2] = 0;

      sizes[i] = 0.008 + Math.random() * 0.04;

      const mix = Math.random();
      const c = gold.clone().lerp(white, mix);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      opacities[i] = 0.2 + Math.random() * 0.6;
    }

    return { positions, velocities, sizes, colors, opacities };
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const posArray = pointsRef.current.geometry.attributes.position.array;
    const mouse = mouseRef.current;
    const mouseWorldX = (mouse.nx - 0.5) * 14;
    const mouseWorldY = -(mouse.ny - 0.5) * 10;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      let px = posArray[i3];
      let py = posArray[i3 + 1];

      py += velocities[i3 + 1];
      px += velocities[i3] + Math.sin(state.clock.elapsedTime * 0.4 + i) * 0.001;

      const dx = px - mouseWorldX;
      const dy = py - mouseWorldY;
      const dist = Math.hypot(dx, dy);

      if (dist < 1.5 && dist > 0.01) {
        const force = (1.5 - dist) / 1.5;
        px += (dx / dist) * force * 0.08;
        py += (dy / dist) * force * 0.08;
      }

      if (py > 6) {
        py = -5;
        px = (Math.random() - 0.5) * 14;
      }

      posArray[i3] = px;
      posArray[i3 + 1] = py;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
