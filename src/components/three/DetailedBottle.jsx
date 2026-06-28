import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const DEFAULT_POINTS = [
  [0, 0],
  [0.14, 0],
  [0.34, 0.08],
  [0.38, 0.35],
  [0.36, 0.75],
  [0.32, 1.05],
  [0.28, 1.18],
  [0.14, 1.22],
  [0.13, 1.32],
  [0.16, 1.38],
  [0.13, 1.42],
  [0, 1.42],
];

export default function DetailedBottle({
  color = '#c9a96e',
  liquidColor = '#ffd4a0',
  scale = 1,
  spinSpeed = 0,
  spinTrigger = 0,
  groupRef: externalRef,
}) {
  const internalRef = useRef();
  const groupRef = externalRef || internalRef;
  const liquidRef = useRef();
  const spinVelocity = useRef(0);
  const loadScale = useRef(3);
  const loadRotation = useRef(0);
  const loadDone = useRef(false);
  const loadTime = useRef(0);
  const prevSpinTrigger = useRef(0);

  const { bodyGeo, liquidGeo } = useMemo(() => {
    const vectors = DEFAULT_POINTS.map(([x, y]) => new THREE.Vector2(x, y));
    const bodyGeo = new THREE.LatheGeometry(vectors, 64);
    const liquidGeo = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0, 0.15),
        new THREE.Vector2(0.22, 0.15),
        new THREE.Vector2(0.28, 0.5),
        new THREE.Vector2(0.26, 0.95),
        new THREE.Vector2(0, 0.95),
      ],
      32
    );
    return { bodyGeo, liquidGeo };
  }, []);

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(color),
        roughness: 0.05,
        metalness: 0.9,
        transmission: 0.3,
        thickness: 0.5,
        iridescence: 1.0,
        iridescenceIOR: 1.8,
        reflectivity: 1.0,
        envMapIntensity: 3.0,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        transparent: true,
      }),
    [color]
  );

  const capMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#c9a96e',
        metalness: 1,
        roughness: 0.12,
        envMapIntensity: 2,
      }),
    []
  );

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    if (!loadDone.current) {
      loadTime.current += delta;
      const t = Math.min(loadTime.current / 2.8, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      loadScale.current = THREE.MathUtils.lerp(3, 1, eased);
      loadRotation.current = eased * Math.PI * 4;
      if (t >= 1) loadDone.current = true;
    }

    if (spinTrigger > prevSpinTrigger.current) {
      spinVelocity.current = Math.PI * 2 * 2;
      prevSpinTrigger.current = spinTrigger;
    }
    spinVelocity.current *= 0.95;
    group.rotation.y += (spinSpeed + spinVelocity.current) * delta;

    group.scale.setScalar(scale * loadScale.current);
    if (!loadDone.current) {
      group.rotation.y = loadRotation.current;
    }

    if (liquidRef.current) {
      liquidRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={bodyGeo} material={glassMaterial} castShadow receiveShadow />

      <mesh geometry={liquidGeo} position={[0, 0.15, 0]}>
        <shaderMaterial
          ref={liquidRef}
          transparent
          side={THREE.DoubleSide}
          uniforms={{
            uTime: { value: 0 },
            uColor: { value: new THREE.Color(liquidColor) },
          }}
          vertexShader={`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            uniform float uTime;
            uniform vec3 uColor;
            varying vec2 vUv;
            void main() {
              float wave = sin(vUv.y * 12.0 + uTime * 2.0) * 0.5 + 0.5;
              float shimmer = sin(vUv.x * 20.0 - uTime * 1.5) * 0.15 + 0.85;
              vec3 col = uColor * (0.7 + wave * 0.3) * shimmer;
              gl_FragColor = vec4(col, 0.75);
            }
          `}
        />
      </mesh>

      <mesh position={[0, 1.51, 0]} material={capMaterial}>
        <cylinderGeometry args={[0.13, 0.13, 0.18, 32]} />
      </mesh>

      <mesh position={[0, 1.62, 0]} material={capMaterial}>
        <sphereGeometry args={[0.05, 16, 16]} />
      </mesh>
    </group>
  );
}
