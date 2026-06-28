import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Stars } from '@react-three/drei';
import DetailedBottle from '../three/DetailedBottle';
import HeroParticles from './HeroParticles';

export default function HeroScene({ scrollProgressRef, bottleGroupRef }) {
  useFrame((state) => {
    const progress = scrollProgressRef?.current ?? 0;
    const bottle = bottleGroupRef?.current;

    if (bottle) {
      const targetX = progress * 2.2;
      const targetZ = progress * -0.5;
      const targetRotZ = progress * -0.52;

      bottle.position.x += (targetX - bottle.position.x) * 0.08;
      bottle.position.z += (targetZ - bottle.position.z) * 0.08;
      bottle.rotation.z += (targetRotZ - bottle.rotation.z) * 0.08;
    }

    state.camera.position.x += (progress * 0.5 - state.camera.position.x) * 0.05;
    state.camera.lookAt(progress * 1.2, 0.6, 0);
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 8, 5]} intensity={1.4} color="#f5e6d3" castShadow />
      <directionalLight position={[-4, 3, -3]} intensity={0.6} color="#c9a96e" />
      <spotLight position={[0, 5, 2]} intensity={0.8} angle={0.4} penumbra={1} color="#e8d5b5" />

      <group ref={bottleGroupRef} position={[0, -0.3, 0]}>
        <DetailedBottle scale={0.85} />
      </group>

      <HeroParticles />
      <Stars radius={100} depth={60} count={1200} factor={3} saturation={0} fade speed={0.3} />
      <Environment preset="studio" />
    </>
  );
}
