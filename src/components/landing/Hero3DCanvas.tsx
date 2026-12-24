import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface SceneProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

const ArchitecturalSculpture: React.FC<SceneProps> = ({ pointer, reducedMotion }) => {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // Elegant spline pathway connecting the idea prism to the structured UI planes
  const splineGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, -0.75, 0.3),
      new THREE.Vector3(-0.65, -0.1, 0.55),
      new THREE.Vector3(0.05, 0.55, 0.2),
      new THREE.Vector3(1.1, 0.85, -0.15),
    ]);
    return new THREE.TubeGeometry(curve, 48, 0.024, 10, false);
  }, []);

  const splineGeometrySecondary = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.15, 0.72, -0.2),
      new THREE.Vector3(-0.2, 0.15, 0.45),
      new THREE.Vector3(0.6, -0.45, 0.35),
      new THREE.Vector3(1.3, -0.7, 0.05),
    ]);
    return new THREE.TubeGeometry(curve, 48, 0.018, 10, false);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (rootRef.current) {
      const targetRotY = -0.35 + pointer.current.x * 0.24;
      const targetRotX = 0.22 + pointer.current.y * 0.14;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        reducedMotion ? 0.04 : 0.06
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        reducedMotion ? 0.04 : 0.06
      );
    }

    if (!reducedMotion) {
      if (coreRef.current) {
        coreRef.current.rotation.y += delta * 0.45;
        coreRef.current.rotation.z = Math.sin(t * 0.7) * 0.16;
      }
      if (wireRef.current) {
        wireRef.current.rotation.y -= delta * 0.28;
        wireRef.current.rotation.x += delta * 0.18;
      }
      if (ringRef.current) {
        ringRef.current.rotation.z += delta * 0.2;
      }
    }
  });

  return (
    <group ref={rootRef} rotation={[0.22, -0.35, 0]}>
      {/* Base porcelain drafting plate */}
      <RoundedBox args={[3.3, 0.1, 2.35]} radius={0.05} smoothness={4} position={[0, -0.95, 0]}>
        <meshStandardMaterial color="#FFFFFF" roughness={0.35} metalness={0.05} />
      </RoundedBox>

      {/* Architectural accent bar on base plate */}
      <RoundedBox args={[1.15, 0.13, 0.24]} radius={0.04} smoothness={3} position={[-0.82, -0.87, 0.72]}>
        <meshStandardMaterial color="#E8522E" roughness={0.28} metalness={0.08} />
      </RoundedBox>
      <RoundedBox args={[0.92, 0.13, 0.24]} radius={0.04} smoothness={3} position={[0.42, -0.87, 0.72]}>
        <meshStandardMaterial color="#2353E8" roughness={0.28} metalness={0.08} />
      </RoundedBox>

      {/* Mid floating interface plane (Layout & Components) */}
      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.06} floatIntensity={0.22}>
        <group position={[-0.35, -0.1, 0.28]}>
          <RoundedBox args={[2.35, 0.08, 1.55]} radius={0.04} smoothness={4}>
            <meshPhysicalMaterial
              color="#FBF9F5"
              roughness={0.2}
              metalness={0.04}
              transmission={0.28}
              thickness={0.4}
              transparent
              opacity={0.94}
            />
          </RoundedBox>
          {/* Modular UI blocks */}
          <RoundedBox args={[0.62, 0.09, 0.92]} radius={0.03} smoothness={3} position={[-0.68, 0.06, 0]}>
            <meshStandardMaterial color="#EFECE4" roughness={0.5} />
          </RoundedBox>
          <RoundedBox args={[1.22, 0.09, 0.42]} radius={0.03} smoothness={3} position={[0.38, 0.06, -0.25]}>
            <meshStandardMaterial color="#2353E8" roughness={0.32} metalness={0.1} />
          </RoundedBox>
          <RoundedBox args={[0.56, 0.09, 0.42]} radius={0.03} smoothness={3} position={[0.05, 0.06, 0.26]}>
            <meshStandardMaterial color="#12131A" roughness={0.45} />
          </RoundedBox>
          <RoundedBox args={[0.56, 0.09, 0.42]} radius={0.03} smoothness={3} position={[0.71, 0.06, 0.26]}>
            <meshStandardMaterial color="#0F8A64" roughness={0.38} />
          </RoundedBox>
        </group>
      </Float>

      {/* Upper floating live preview frame */}
      <Float speed={reducedMotion ? 0 : 2.1} rotationIntensity={0.08} floatIntensity={0.26}>
        <group position={[0.52, 0.72, -0.25]}>
          <RoundedBox args={[1.95, 0.07, 1.25]} radius={0.04} smoothness={4}>
            <meshStandardMaterial color="#FFFFFF" roughness={0.25} metalness={0.06} />
          </RoundedBox>
          <RoundedBox args={[1.62, 0.07, 0.22]} radius={0.03} smoothness={3} position={[0, 0.05, -0.36]}>
            <meshStandardMaterial color="#12131A" roughness={0.4} />
          </RoundedBox>
          <RoundedBox args={[0.72, 0.07, 0.48]} radius={0.03} smoothness={3} position={[-0.45, 0.05, 0.14]}>
            <meshStandardMaterial color="#E8522E" roughness={0.3} />
          </RoundedBox>
          <RoundedBox args={[0.78, 0.07, 0.48]} radius={0.03} smoothness={3} position={[0.42, 0.05, 0.14]}>
            <meshStandardMaterial color="#EFECE4" roughness={0.5} />
          </RoundedBox>
        </group>
      </Float>

      {/* Central Idea-to-Software Crystal Core */}
      <Float speed={reducedMotion ? 0 : 2.4} floatIntensity={0.35}>
        <group position={[-0.95, 0.78, 0.55]}>
          <mesh ref={coreRef}>
            <octahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial color="#E8522E" roughness={0.22} metalness={0.28} />
          </mesh>
          <mesh ref={wireRef} scale={1.38}>
            <icosahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial color="#2353E8" wireframe />
          </mesh>
          <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.3, 0]}>
            <torusGeometry args={[0.64, 0.014, 12, 64]} />
            <meshStandardMaterial color="#12131A" roughness={0.4} metalness={0.3} />
          </mesh>
        </group>
      </Float>

      {/* Connected Spline Pathways */}
      <mesh geometry={splineGeometry}>
        <meshStandardMaterial color="#2353E8" roughness={0.25} metalness={0.18} />
      </mesh>
      <mesh geometry={splineGeometrySecondary}>
        <meshStandardMaterial color="#E8522E" roughness={0.3} metalness={0.12} />
      </mesh>

      {/* Precision nodal beacons */}
      {[
        [-1.35, -0.75, 0.3, '#2353E8'],
        [1.1, 0.85, -0.15, '#2353E8'],
        [-1.15, 0.72, -0.2, '#E8522E'],
        [1.3, -0.7, 0.05, '#0F8A64'],
      ].map(([x, y, z, color], idx) => (
        <mesh key={idx} position={[x as number, y as number, z as number]}>
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshStandardMaterial color={color as string} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
};

interface Hero3DCanvasProps {
  inView: boolean;
  reducedMotion: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ inView, reducedMotion, pointer }) => {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={inView && !reducedMotion ? 'always' : 'demand'}
      camera={{ position: [0.3, 1.35, 5.1], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={1.15} color="#FFFDF9" />
      <directionalLight position={[5, 7, 5]} intensity={1.45} color="#FFFFFF" />
      <directionalLight position={[-5, 2, -4]} intensity={0.75} color="#D8E4FF" />
      <pointLight position={[2, -2, 3]} intensity={0.65} color="#FFD8CC" />
      <ArchitecturalSculpture pointer={pointer} reducedMotion={reducedMotion} />
    </Canvas>
  );
};

export default Hero3DCanvas;
