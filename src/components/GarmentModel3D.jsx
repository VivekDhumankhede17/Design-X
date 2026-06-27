import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { useRef, useMemo, Suspense } from 'react';
import * as THREE from 'three';

/* ---- T-Shirt 3D Model ---- */
function TShirtModel({ color = '#1a1a2e', autoRotate = true }) {
  const ref = useRef();
  const mat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness: 0.7,
    metalness: 0.05,
    side: THREE.DoubleSide,
  }), [color]);

  useFrame((_, delta) => {
    if (autoRotate && ref.current) ref.current.rotation.y += delta * 0.5;
  });

  return (
    <group ref={ref} scale={[1.3, 1.3, 1.3]}>
      {/* Torso */}
      <mesh material={mat} position={[0, 0, 0]}>
        <capsuleGeometry args={[0.35, 0.6, 8, 16]} />
      </mesh>
      {/* Left sleeve */}
      <mesh material={mat} position={[-0.5, 0.2, 0]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.13, 0.16, 0.3, 12]} />
      </mesh>
      {/* Right sleeve */}
      <mesh material={mat} position={[0.5, 0.2, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <cylinderGeometry args={[0.13, 0.16, 0.3, 12]} />
      </mesh>
      {/* Collar */}
      <mesh position={[0, 0.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.14, 0.025, 8, 24]} />
        <meshStandardMaterial color={new THREE.Color(color).multiplyScalar(0.7)} roughness={0.6} />
      </mesh>
    </group>
  );
}

/* ---- Shirt 3D Model (with collar + buttons) ---- */
function ShirtModel({ color = '#FFFFFF', autoRotate = true }) {
  const ref = useRef();
  const mat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness: 0.55,
    metalness: 0.05,
    side: THREE.DoubleSide,
  }), [color]);

  useFrame((_, delta) => {
    if (autoRotate && ref.current) ref.current.rotation.y += delta * 0.5;
  });

  return (
    <group ref={ref} scale={[1.3, 1.3, 1.3]}>
      {/* Torso */}
      <mesh material={mat} position={[0, 0, 0]}>
        <capsuleGeometry args={[0.33, 0.65, 8, 16]} />
      </mesh>
      {/* Long left sleeve */}
      <mesh material={mat} position={[-0.5, 0.15, 0]} rotation={[0, 0, Math.PI / 5]}>
        <cylinderGeometry args={[0.08, 0.13, 0.55, 12]} />
      </mesh>
      {/* Long right sleeve */}
      <mesh material={mat} position={[0.5, 0.15, 0]} rotation={[0, 0, -Math.PI / 5]}>
        <cylinderGeometry args={[0.08, 0.13, 0.55, 12]} />
      </mesh>
      {/* Collar - pointed */}
      <mesh position={[-0.1, 0.42, 0.12]} rotation={[0.5, 0.3, 0.2]}>
        <boxGeometry args={[0.15, 0.06, 0.12]} />
        <meshStandardMaterial color={new THREE.Color(color).multiplyScalar(0.95)} roughness={0.4} />
      </mesh>
      <mesh position={[0.1, 0.42, 0.12]} rotation={[0.5, -0.3, -0.2]}>
        <boxGeometry args={[0.15, 0.06, 0.12]} />
        <meshStandardMaterial color={new THREE.Color(color).multiplyScalar(0.95)} roughness={0.4} />
      </mesh>
      {/* Buttons */}
      {[0.25, 0.1, -0.05, -0.2].map((y, i) => (
        <mesh key={i} position={[0, y, 0.34]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial color="#e8e0d0" roughness={0.3} metalness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

/* ---- Sando / Tank Top 3D Model ---- */
function SandoModel({ color = '#333', autoRotate = true }) {
  const ref = useRef();
  const mat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness: 0.75,
    metalness: 0.02,
    side: THREE.DoubleSide,
  }), [color]);

  useFrame((_, delta) => {
    if (autoRotate && ref.current) ref.current.rotation.y += delta * 0.5;
  });

  return (
    <group ref={ref} scale={[1.3, 1.3, 1.3]}>
      {/* Torso - slim */}
      <mesh material={mat} position={[0, 0, 0]}>
        <capsuleGeometry args={[0.3, 0.65, 8, 16]} />
      </mesh>
      {/* Straps */}
      <mesh material={mat} position={[-0.18, 0.45, 0.02]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[0.08, 0.2, 0.04]} />
      </mesh>
      <mesh material={mat} position={[0.18, 0.45, 0.02]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.08, 0.2, 0.04]} />
      </mesh>
    </group>
  );
}

/* ---- Garment Viewer Component ---- */
function GarmentModel3D({
  type = 'tshirt',  // 'tshirt', 'shirt', 'sando'
  color = '#1a1a2e',
  autoRotate = true,
  height = 200,
  style = {},
}) {
  const Model = type === 'shirt' ? ShirtModel : type === 'sando' ? SandoModel : TShirtModel;

  return (
    <div style={{
      width: '100%',
      height: `${height}px`,
      borderRadius: '12px',
      overflow: 'hidden',
      background: 'radial-gradient(ellipse at center, #18181e 0%, #0e0e12 100%)',
      ...style,
    }}>
      <Canvas camera={{ position: [0, 0, 2.5], fov: 35 }} dpr={[1, 2]}>
        <color attach="background" args={['#111116']} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[2, 3, 2]} intensity={1.0} color="#fff5e6" />
        <directionalLight position={[-2, 2, -1]} intensity={0.3} color="#a0b4ff" />
        <pointLight position={[0, 0, -2]} intensity={0.5} color="#4466aa" />

        <Suspense fallback={null}>
          <Model color={color} autoRotate={autoRotate} />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate={false}
          target={[0, 0, 0]}
        />
      </Canvas>
    </div>
  );
}

export default GarmentModel3D;
export { TShirtModel, ShirtModel, SandoModel };
