import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function CookieMesh({ loading = false }) {
  return (
    <group rotation={[0.5, 0.2, 0]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[loading ? 1.1 : 1.25, loading ? 1.12 : 1.28, loading ? 0.35 : 0.42, 32]} />
        <meshStandardMaterial color={new THREE.Color('#bca37f')} roughness={0.85} metalness={0.05} />
      </mesh>
      {Array.from({ length: 18 }).map((_, index) => {
        const angle = (index / 18) * Math.PI * 2;
        const radius = 0.42 + (index % 3) * 0.1;
        return (
          <mesh key={index} position={[Math.cos(angle) * radius, 0.18, Math.sin(angle) * radius]}>
            <sphereGeometry args={[0.06 + (index % 3) * 0.008, 10, 10]} />
            <meshStandardMaterial color={index % 2 ? '#4a2418' : '#2b160f'} roughness={1} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function Cookie3D({ loading = false }) {
  return (
    <Canvas camera={{ position: [0, 0.2, 4], fov: 36 }} dpr={[1, 1.25]}>
      <ambientLight intensity={1.7} />
      <directionalLight position={[5, 8, 4]} intensity={2.6} color="#fff2d8" />
      <directionalLight position={[-4, -2, 4]} intensity={0.7} color="#ead7bb" />
      <Float speed={0.8} rotationIntensity={0.35} floatIntensity={0.45}>
        <group rotation={[0.15, 0.7, 0]}>
          <CookieMesh loading={loading} />
        </group>
      </Float>
      <mesh position={[0, -1.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 8]} />
        <shadowMaterial transparent opacity={0.08} />
      </mesh>
    </Canvas>
  );
}
