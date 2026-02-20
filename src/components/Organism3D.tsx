import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { Organism, Stage } from '../types';

interface OrganismMeshProps {
  organism: Organism;
}

function OrganismMesh({ organism }: OrganismMeshProps) {
  const meshRef = useRef<THREE.Group>(null!);
  
  const { bodySize, distort, speed, color } = useMemo(() => {
    let baseSize = 1;
    let baseDistort = 0.3;
    let baseSpeed = 1;
    let baseColor = organism.colorScheme;

    switch (organism.stage) {
      case Stage.SPORE:
        baseSize = 0.8;
        baseDistort = 0.2;
        break;
      case Stage.PARASITE:
        baseSize = 1.2;
        baseDistort = 0.4;
        baseSpeed = 1.5;
        break;
      case Stage.SYMBIOTE:
        baseSize = 1.5;
        baseDistort = 0.5;
        baseSpeed = 2;
        break;
      case Stage.APEX:
        baseSize = 2;
        baseDistort = 0.6;
        baseSpeed = 3;
        baseColor = '#ffd700'; // Gold for Apex
        break;
    }

    // Adjust based on traits
    baseDistort += (organism.traits.virulence / 200);
    baseSpeed += (organism.traits.metabolism / 100);

    return { bodySize: baseSize, distort: baseDistort, speed: baseSpeed, color: baseColor };
  }, [organism]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.rotation.z += 0.005;
    }
  });

  return (
    <group ref={meshRef}>
      <Float speed={speed} rotationIntensity={1} floatIntensity={1}>
        <Sphere args={[bodySize, 64, 64]}>
          <MeshDistortMaterial
            color={color}
            speed={speed}
            distort={distort}
            radius={bodySize}
            emissive={color}
            emissiveIntensity={organism.health / 100}
            metalness={0.8}
            roughness={0.2}
          />
        </Sphere>
        
        {/* Inner core */}
        <Sphere args={[bodySize * 0.5, 32, 32]}>
          <MeshWobbleMaterial
            color="#ffffff"
            speed={speed * 2}
            factor={0.5}
            emissive="#ffffff"
            emissiveIntensity={2}
          />
        </Sphere>

        {/* Tendrils/Orbs based on virulence */}
        {Array.from({ length: Math.floor(organism.traits.virulence / 20) }).map((_, i) => (
          <mesh key={i} position={[
            Math.sin(i * 2) * bodySize * 1.5,
            Math.cos(i * 2) * bodySize * 1.5,
            Math.sin(i * 3) * bodySize * 1.5
          ]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

export function Organism3D({ organism }: { organism: Organism }) {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} color={organism.colorScheme} intensity={0.5} />
        <spotLight position={[0, 5, 0]} intensity={1.5} penumbra={1} />
        <OrganismMesh organism={organism} />
      </Canvas>
    </div>
  );
}
