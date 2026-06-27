import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Stage } from '@react-three/drei';
import * as THREE from 'three';
import { TShirtModel } from './GarmentModel3D';

/* ---- 3D Models ---- */

// Palette Model
export function Palette3D({ color = "#d4a574" }) {
  const ref = useRef();
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.8 }), [color]);
  
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.5;
  });

  return (
    <group ref={ref} scale={1.5} position={[0, -0.2, 0]} rotation={[0.4, 0, 0]}>
      <mesh material={mat}>
        <torusGeometry args={[0.5, 0.2, 16, 32, Math.PI * 1.8]} />
      </mesh>
      {/* Paint blobs */}
      {[
        { p: [-0.4, 0.4, 0.1], c: "#FF6B6B" },
        { p: [0, 0.5, 0.1], c: "#4ECDC4" },
        { p: [0.4, 0.4, 0.1], c: "#FFD93D" },
        { p: [0.5, 0, 0.1], c: "#6C5CE7" },
        { p: [-0.4, -0.1, 0.1], c: "#00B894" }
      ].map((blob, i) => (
        <mesh key={i} position={blob.p}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color={blob.c} roughness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

// Package Model
export function Package3D({ color = "#d4a574" }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.4;
  });

  return (
    <group ref={ref} scale={1.2}>
      {/* Box */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1, 0.8, 1]} />
        <meshStandardMaterial color={color} roughness={0.9} metalness={0.1} />
      </mesh>
      {/* Tape cross */}
      <mesh position={[0, 0.41, 0]}>
        <planeGeometry args={[1.02, 0.2]} />
        <meshStandardMaterial color="#f0e6d2" roughness={0.5} opacity={0.8} transparent />
      </mesh>
      <mesh position={[0, 0.41, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.02, 0.2]} />
        <meshStandardMaterial color="#f0e6d2" roughness={0.5} opacity={0.8} transparent />
      </mesh>
      {/* Tape on sides */}
      <mesh position={[0, 0, 0.51]} rotation={[0, 0, Math.PI / 2]}>
        <planeGeometry args={[0.82, 0.2]} />
        <meshStandardMaterial color="#f0e6d2" roughness={0.5} opacity={0.8} transparent />
      </mesh>
    </group>
  );
}

// Printer Model
export function Printer3D({ color = "#d4a574" }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.5;
  });

  return (
    <group ref={ref} scale={1.2}>
      {/* Main body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.4, 0.5, 0.8]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.6} />
      </mesh>
      {/* Paper tray */}
      <mesh position={[0, 0.4, -0.2]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[1, 0.6, 0.05]} />
        <meshStandardMaterial color="#222" roughness={0.8} />
      </mesh>
      {/* Output tray */}
      <mesh position={[0, -0.2, 0.5]} rotation={[-0.1, 0, 0]}>
        <boxGeometry args={[1, 0.05, 0.4]} />
        <meshStandardMaterial color="#333" roughness={0.8} />
      </mesh>
      {/* Paper sticking out */}
      <mesh position={[0, -0.15, 0.5]} rotation={[-0.1, 0, 0]}>
        <planeGeometry args={[0.8, 0.5]} />
        <meshStandardMaterial color="#fff" side={THREE.DoubleSide} />
      </mesh>
      {/* Light indicator */}
      <mesh position={[0.5, 0.26, 0.3]}>
        <circleGeometry args={[0.05, 16]} />
        <meshBasicMaterial color="#4ECDC4" />
      </mesh>
    </group>
  );
}

// Store Model
export function Store3D({ color = "#d4a574" }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.4;
  });

  return (
    <group ref={ref} scale={1.2} position={[0, -0.2, 0]}>
      {/* Building */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1.2, 0.8, 0.8]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      {/* Awning */}
      <mesh position={[0, 0.8, 0.4]} rotation={[0.4, 0, 0]}>
        <boxGeometry args={[1.3, 0.4, 0.05]} />
        <meshStandardMaterial color="#E84118" roughness={0.8} />
      </mesh>
      {/* Door */}
      <mesh position={[0, 0.25, 0.41]}>
        <planeGeometry args={[0.3, 0.5]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      {/* Window Left */}
      <mesh position={[-0.35, 0.4, 0.41]}>
        <planeGeometry args={[0.25, 0.25]} />
        <meshStandardMaterial color="#add8e6" metalness={0.8} roughness={0.1} />
      </mesh>
      {/* Window Right */}
      <mesh position={[0.35, 0.4, 0.41]}>
        <planeGeometry args={[0.25, 0.25]} />
        <meshStandardMaterial color="#add8e6" metalness={0.8} roughness={0.1} />
      </mesh>
    </group>
  );
}

// Star Model
export function Star3D({ color = "#d4a574" }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.8;
      ref.current.rotation.z = Math.sin(ref.current.rotation.y) * 0.1;
    }
  });

  const starShape = useMemo(() => {
    const shape = new THREE.Shape();
    const outerRadius = 0.8;
    const innerRadius = 0.35;
    const points = 5;
    
    for (let i = 0; i < points * 2; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = (i * Math.PI) / points;
      if (i === 0) shape.moveTo(Math.sin(angle) * radius, Math.cos(angle) * radius);
      else shape.lineTo(Math.sin(angle) * radius, Math.cos(angle) * radius);
    }
    shape.closePath();
    return shape;
  }, []);

  const extrudeSettings = { depth: 0.2, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.05, bevelThickness: 0.05 };

  return (
    <group ref={ref} position={[0, 0, -0.1]}>
      <mesh>
        <extrudeGeometry args={[starShape, extrudeSettings]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.2} emissive={color} emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
}

// 3D Shirt wrapper
export function Shirt3D({ color = "#d4a574" }) {
  return (
    <group position={[0, -0.2, 0]} scale={0.9}>
      <TShirtModel color={color} autoRotate={true} />
    </group>
  );
}

// Needle Model
export function Needle3D({ color = "#d4a574" }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.5;
  });

  return (
    <group ref={ref} scale={0.8} rotation={[0, 0, Math.PI / 4]}>
      {/* Needle Body */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.08, 0.15, 2, 16]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Needle Tip */}
      <mesh position={[0, -1.7, 0]}>
        <coneGeometry args={[0.15, 0.4, 16]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Needle Eye */}
      <mesh position={[0, 0.65, 0]}>
        <torusGeometry args={[0.15, 0.05, 16, 32]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

/* ---- Icon Canvas Wrapper ---- */
export function Icon3DCanvas({ children, size = 64 }) {
  return (
    <div style={{ width: size, height: size }}>
      <Canvas camera={{ position: [0, 0, 3.5], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <directionalLight position={[-5, -5, -5]} intensity={0.5} />
        <Suspense fallback={null}>
          <Environment preset="city" />
          {children}
        </Suspense>
      </Canvas>
    </div>
  );
}
