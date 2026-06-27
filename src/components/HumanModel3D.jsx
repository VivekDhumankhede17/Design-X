import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { useRef, useMemo, Suspense } from 'react';
import * as THREE from 'three';

/* ---- Skin Material ---- */
function useSkinMaterial() {
  return useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#c4956a'),
    roughness: 0.65,
    metalness: 0.02,
  }), []);
}

/* ---- Human Body Built from Primitives ---- */
function HumanBody({ measurements, clothColor, showCloth, autoRotate }) {
  const groupRef = useRef();
  const skin = useSkinMaterial();

  const scale = useMemo(() => {
    const h = (measurements?.height || 170) / 170;
    const c = (measurements?.chest || 40) / 40;
    const w = (measurements?.waist || 32) / 32;
    const s = (measurements?.shoulder || 18) / 18;
    return { h, c, w, s };
  }, [measurements]);

  const clothMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(clothColor || '#1a1a2e'),
    roughness: 0.7,
    metalness: 0.05,
    side: THREE.DoubleSide,
  }), [clothColor]);

  useFrame((state, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={groupRef} scale={[0.9, 0.9, 0.9]}>
      {/* HEAD */}
      <mesh position={[0, 2.05, 0]} material={skin}>
        <sphereGeometry args={[0.28, 32, 32]} />
      </mesh>
      {/* Ears */}
      <mesh position={[-0.28, 2.05, 0]} material={skin}>
        <sphereGeometry args={[0.06, 16, 16]} />
      </mesh>
      <mesh position={[0.28, 2.05, 0]} material={skin}>
        <sphereGeometry args={[0.06, 16, 16]} />
      </mesh>

      {/* NECK */}
      <mesh position={[0, 1.72, 0]} material={skin}>
        <cylinderGeometry args={[0.1, 0.12, 0.15, 16]} />
      </mesh>

      {/* TORSO - Upper */}
      <mesh position={[0, 1.35, 0]}>
        <capsuleGeometry args={[0.05, 0.55, 8, 16]} />
        <meshStandardMaterial color="#c4956a" roughness={0.65} metalness={0.02} />
      </mesh>
      {/* Torso main shape */}
      <mesh position={[0, 1.35, 0]} scale={[scale.c, 1, 0.7]}>
        <capsuleGeometry args={[0.32, 0.45, 8, 16]} />
        <meshStandardMaterial color="#c4956a" roughness={0.65} metalness={0.02} />
      </mesh>

      {/* T-SHIRT / CLOTH OVERLAY */}
      {showCloth && (
        <group>
          {/* Torso cloth */}
          <mesh position={[0, 1.35, 0]} scale={[scale.c * 1.04, 1.02, 0.74]}>
            <capsuleGeometry args={[0.34, 0.47, 8, 16]} />
            <primitive object={clothMat} attach="material" />
          </mesh>
          {/* Left sleeve */}
          <mesh position={[-0.52 * scale.s, 1.5, 0]} rotation={[0, 0, Math.PI / 6]}>
            <cylinderGeometry args={[0.12, 0.14, 0.28, 12]} />
            <primitive object={clothMat} attach="material" />
          </mesh>
          {/* Right sleeve */}
          <mesh position={[0.52 * scale.s, 1.5, 0]} rotation={[0, 0, -Math.PI / 6]}>
            <cylinderGeometry args={[0.12, 0.14, 0.28, 12]} />
            <primitive object={clothMat} attach="material" />
          </mesh>
          {/* Collar */}
          <mesh position={[0, 1.63, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.14, 0.025, 8, 24]} />
            <primitive object={clothMat} attach="material" />
          </mesh>
        </group>
      )}

      {/* SHOULDERS */}
      <mesh position={[-0.38 * scale.s, 1.55, 0]} material={skin}>
        <sphereGeometry args={[0.1, 16, 16]} />
      </mesh>
      <mesh position={[0.38 * scale.s, 1.55, 0]} material={skin}>
        <sphereGeometry args={[0.1, 16, 16]} />
      </mesh>

      {/* LEFT ARM */}
      <mesh position={[-0.5 * scale.s, 1.3, 0]} rotation={[0, 0, Math.PI / 12]}>
        <capsuleGeometry args={[0.07, 0.35, 8, 12]} />
        <meshStandardMaterial color="#c4956a" roughness={0.65} metalness={0.02} />
      </mesh>
      {/* Left forearm */}
      <mesh position={[-0.55 * scale.s, 0.9, 0]} rotation={[0, 0, Math.PI / 18]}>
        <capsuleGeometry args={[0.06, 0.35, 8, 12]} />
        <meshStandardMaterial color="#c4956a" roughness={0.65} metalness={0.02} />
      </mesh>
      {/* Left hand */}
      <mesh position={[-0.57 * scale.s, 0.65, 0]} material={skin}>
        <sphereGeometry args={[0.065, 12, 12]} />
      </mesh>

      {/* RIGHT ARM */}
      <mesh position={[0.5 * scale.s, 1.3, 0]} rotation={[0, 0, -Math.PI / 12]}>
        <capsuleGeometry args={[0.07, 0.35, 8, 12]} />
        <meshStandardMaterial color="#c4956a" roughness={0.65} metalness={0.02} />
      </mesh>
      {/* Right forearm */}
      <mesh position={[0.55 * scale.s, 0.9, 0]} rotation={[0, 0, -Math.PI / 18]}>
        <capsuleGeometry args={[0.06, 0.35, 8, 12]} />
        <meshStandardMaterial color="#c4956a" roughness={0.65} metalness={0.02} />
      </mesh>
      {/* Right hand */}
      <mesh position={[0.57 * scale.s, 0.65, 0]} material={skin}>
        <sphereGeometry args={[0.065, 12, 12]} />
      </mesh>

      {/* WAIST / HIPS */}
      <mesh position={[0, 0.88, 0]} scale={[scale.w * 0.95, 1, 0.65]}>
        <capsuleGeometry args={[0.28, 0.15, 8, 16]} />
        <meshStandardMaterial color="#c4956a" roughness={0.65} metalness={0.02} />
      </mesh>

      {/* LEFT LEG */}
      <mesh position={[-0.17, 0.48, 0]}>
        <capsuleGeometry args={[0.1, 0.42, 8, 12]} />
        <meshStandardMaterial color="#3a3548" roughness={0.8} metalness={0.05} />
      </mesh>
      <mesh position={[-0.17, -0.02, 0]}>
        <capsuleGeometry args={[0.08, 0.42, 8, 12]} />
        <meshStandardMaterial color="#3a3548" roughness={0.8} metalness={0.05} />
      </mesh>
      {/* Left shoe */}
      <mesh position={[-0.17, -0.32, 0.05]}>
        <boxGeometry args={[0.16, 0.08, 0.25]} />
        <meshStandardMaterial color="#2a2a2e" roughness={0.9} />
      </mesh>

      {/* RIGHT LEG */}
      <mesh position={[0.17, 0.48, 0]}>
        <capsuleGeometry args={[0.1, 0.42, 8, 12]} />
        <meshStandardMaterial color="#3a3548" roughness={0.8} metalness={0.05} />
      </mesh>
      <mesh position={[0.17, -0.02, 0]}>
        <capsuleGeometry args={[0.08, 0.42, 8, 12]} />
        <meshStandardMaterial color="#3a3548" roughness={0.8} metalness={0.05} />
      </mesh>
      {/* Right shoe */}
      <mesh position={[0.17, -0.32, 0.05]}>
        <boxGeometry args={[0.16, 0.08, 0.25]} />
        <meshStandardMaterial color="#2a2a2e" roughness={0.9} />
      </mesh>
    </group>
  );
}

/* ---- Floor Grid ---- */
function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.38, 0]} receiveShadow>
      <circleGeometry args={[2, 64]} />
      <meshStandardMaterial color="#1a1a1f" roughness={0.95} metalness={0.1} />
    </mesh>
  );
}

/* ---- Loading Fallback ---- */
function Loader() {
  return (
    <mesh>
      <boxGeometry args={[0.3, 0.3, 0.3]} />
      <meshStandardMaterial color="#d4a574" wireframe />
    </mesh>
  );
}

/* ---- Main Export ---- */
function HumanModel3D({
  measurements = {},
  clothColor = '#1a1a2e',
  showCloth = true,
  autoRotate = false,
  enableControls = true,
  height = 500,
  style = {},
}) {
  return (
    <div className="three-viewport" style={{ width: '100%', height: `${height}px`, borderRadius: '16px', overflow: 'hidden', background: 'radial-gradient(ellipse at center, #15151a 0%, #0a0a0b 100%)', ...style }}>
      <Canvas
        camera={{ position: [0, 1.2, 3.2], fov: 40 }}
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#0d0d12']} />
        <fog attach="fog" args={['#0d0d12', 5, 12]} />

        {/* Lighting */}
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 5, 3]} intensity={1.2} color="#fff5e6" castShadow />
        <directionalLight position={[-3, 3, -2]} intensity={0.4} color="#a0b4ff" />
        <pointLight position={[0, 3, 0]} intensity={0.3} color="#d4a574" />
        {/* Rim light */}
        <pointLight position={[0, 1.5, -2]} intensity={0.8} color="#4466aa" />

        <Suspense fallback={<Loader />}>
          <HumanBody
            measurements={measurements}
            clothColor={clothColor}
            showCloth={showCloth}
            autoRotate={autoRotate}
          />
          <Floor />
          <Environment preset="city" environmentIntensity={0.15} />
        </Suspense>

        {enableControls && (
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={1.5}
            maxDistance={6}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 1.5}
            target={[0, 1.0, 0]}
          />
        )}
      </Canvas>
    </div>
  );
}

export default HumanModel3D;
