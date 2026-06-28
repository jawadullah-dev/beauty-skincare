import { useState } from 'react';
import DetailedBottle from '../three/DetailedBottle';
import LazyCanvas from '../three/LazyCanvas';

const COLOR_MAP = {
  '#c9a96e': { liquid: '#ffd4a0' },
  '#b8a0d4': { liquid: '#e8d5ff' },
  '#7ec8a4': { liquid: '#d4ffe8' },
};

export default function ProductBottleCanvas({ color, spinTrigger }) {
  const { liquid } = COLOR_MAP[color] || COLOR_MAP['#c9a96e'];

  return (
    <LazyCanvas className="h-48 w-full" camera={{ position: [0, 0.6, 2.8], fov: 38 }}>
      <DetailedBottle color={color} liquidColor={liquid} scale={0.7} spinTrigger={spinTrigger} />
    </LazyCanvas>
  );
}

export function useProductSpin() {
  const [spinTrigger, setSpinTrigger] = useState(0);
  const triggerSpin = () => setSpinTrigger((n) => n + 1);
  return { spinTrigger, triggerSpin };
}
