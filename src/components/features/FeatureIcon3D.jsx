import { Suspense, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useSpring, animated } from '@react-spring/three';

function IconMesh({ type, hovered }) {
  const meshRef = useRef();

  const { scale } = useSpring({
    scale: hovered ? 1.5 : 1,
    config: { tension: 280, friction: 18 },
  });

  const material = useRef(
    new THREE.MeshPhysicalMaterial({
      color: '#c9a96e',
      roughness: 0.05,
      metalness: 0.9,
      transmission: 0.2,
      iridescence: 1.0,
      iridescenceIOR: 1.8,
      reflectivity: 1.0,
      envMapIntensity: 3.0,
      clearcoat: 1,
    })
  ).current;

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.8;
      meshRef.current.rotation.x += delta * 0.3;
    }
  });

  const geometry =
    type === 'sphere' ? (
      <sphereGeometry args={[0.45, 32, 32]} />
    ) : type === 'torus' ? (
      <torusGeometry args={[0.38, 0.12, 16, 48]} />
    ) : (
      <octahedronGeometry args={[0.42, 0]} />
    );

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.5}>
      <animated.mesh ref={meshRef} material={material} scale={scale}>
        {geometry}
      </animated.mesh>
    </Float>
  );
}

export default function FeatureIcon3D({ type, hovered }) {
  return (
    <Suspense fallback={null}>
      <IconMesh type={type} hovered={hovered} />
    </Suspense>
  );
}
