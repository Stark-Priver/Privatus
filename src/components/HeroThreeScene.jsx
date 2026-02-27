/* ============================================
   HeroThreeScene — Three.js Wireframe Torus
   Lazy-loaded on desktop (1024px+) only.
   ============================================ */
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function WireframeTorus() {
  const meshRef = useRef();

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15;
      meshRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.8, 0.5, 128, 16]} />
        <meshBasicMaterial color="#00F5FF" wireframe opacity={0.12} transparent />
      </mesh>
    </Float>
  );
}

export default function HeroThreeScene() {
  return (
    <div
      style={{
        position: 'absolute',
        right: 0,
        top: '50%',
        transform: 'translateY(-50%)',
        width: '45%',
        height: '80%',
        zIndex: 1,
        pointerEvents: 'none',
      }}
    >
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.3} />
        <WireframeTorus />
      </Canvas>
    </div>
  );
}
