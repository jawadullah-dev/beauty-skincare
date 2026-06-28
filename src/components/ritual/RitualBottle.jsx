import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import DetailedBottle from '../three/DetailedBottle';

const POSITIONS = [
  [-1.5, 0],
  [-0.75, 0.2],
  [0, 0],
  [0.75, -0.1],
  [1.5, 0.1],
];

export default function RitualBottle({ stepProgressRef }) {
  const groupRef = useRef();

  useFrame(() => {
    const progress = stepProgressRef?.current ?? 0;
    const group = groupRef.current;
    if (!group) return;

    const scaled = progress * 5;
    const idx = Math.min(Math.floor(scaled), 4);
    const nextIdx = Math.min(idx + 1, 4);
    const t = scaled - idx;

    const [x1, y1] = POSITIONS[idx];
    const [x2, y2] = POSITIONS[nextIdx];

    group.position.x += (x1 + (x2 - x1) * t - group.position.x) * 0.08;
    group.position.y += (y1 + (y2 - y1) * t - group.position.y) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <DetailedBottle scale={0.65} spinSpeed={0.15} />
    </group>
  );
}
