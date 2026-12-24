import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface SkyShaderProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

const SkyCloudPlane: React.FC<SkyShaderProps> = ({ pointer, reducedMotion }) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  useFrame((state) => {
    if (!materialRef.current) return;
    if (!reducedMotion) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime() * 0.14;
    }
    materialRef.current.uniforms.uPointer.value.lerp(
      new THREE.Vector2(pointer.current.x * 0.035, pointer.current.y * 0.02),
      0.05
    );
  });

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  // Unique ElvorynAi Atelier Sky: deep indigo-cobalt zenith -> sunlit cerulean -> warm peach-cream horizon -> #F7F5F0 alabaster
  const fragmentShader = `
    uniform float uTime;
    uniform vec2 uPointer;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p *= 2.02;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = vUv + uPointer;

      vec3 skyZenith = vec3(0.115, 0.295, 0.885);
      vec3 skyMid = vec3(0.275, 0.565, 0.965);
      vec3 skyWarmHorizon = vec3(0.955, 0.905, 0.885);
      vec3 alabaster = vec3(0.9686, 0.9608, 0.9412);

      float vertical = clamp(uv.y, 0.0, 1.0);
      vec3 sky = mix(skyWarmHorizon, skyMid, smoothstep(0.15, 0.56, vertical));
      sky = mix(sky, skyZenith, smoothstep(0.54, 1.0, vertical));

      // Subtle warm golden sunlight glow near horizon center
      float sunDist = length((uv - vec2(0.5, 0.28)) * vec2(0.9, 1.6));
      float sunGlow = exp(-sunDist * 2.7) * 0.28;
      sky += vec3(1.0, 0.84, 0.72) * sunGlow;

      // Drifting sunlit cumulus clouds
      vec2 cloudUv = vec2(uv.x * 2.6 + uTime * 0.32, uv.y * 2.0 - uTime * 0.06);
      float n1 = fbm(cloudUv);
      float n2 = fbm(cloudUv * 1.85 + vec2(3.7, -1.5));
      float cloudDensity = mix(n1, n2, 0.45);

      float cloudBand = smoothstep(0.76, 0.16, vertical);
      float cloudAlpha = smoothstep(0.35, 0.74, cloudDensity + cloudBand * 0.36) * cloudBand;

      vec3 cloudColor = mix(vec3(0.96, 0.96, 0.98), vec3(1.0, 0.985, 0.97), smoothstep(0.35, 0.75, cloudDensity));
      vec3 col = mix(sky, cloudColor, cloudAlpha * 0.9);

      // Seamless fade into the #F7F5F0 alabaster section below
      float bottomFade = smoothstep(0.0, 0.17, vertical);
      col = mix(alabaster, col, bottomFade);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  return (
    <mesh position={[0, 0, -2]} scale={[14, 9, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        depthWrite={false}
      />
    </mesh>
  );
};

/* Subtle peripheral 3D glass prism & architectural frames framing the wide sky */
const PeripheralPrisms: React.FC<SkyShaderProps> = ({ pointer, reducedMotion }) => {
  const leftGroupRef = useRef<THREE.Group>(null);
  const rightGroupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const px = pointer.current.x;
    const py = pointer.current.y;

    if (leftGroupRef.current) {
      leftGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        leftGroupRef.current.rotation.y,
        0.38 + px * 0.18,
        0.04
      );
      leftGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        leftGroupRef.current.rotation.x,
        0.15 + py * 0.12,
        0.04
      );
      leftGroupRef.current.rotation.z += delta * 0.06;
    }

    if (rightGroupRef.current) {
      rightGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rightGroupRef.current.rotation.y,
        -0.42 + px * 0.2,
        0.04
      );
      rightGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rightGroupRef.current.rotation.x,
        -0.12 + py * 0.12,
        0.04
      );
      rightGroupRef.current.rotation.z -= delta * 0.05;
    }
  });

  return (
    <group>
      {/* Left architectural crystal & orbital frame */}
      <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.28}>
        <group ref={leftGroupRef} position={[-4.5, 0.5, 0.4]}>
          <mesh>
            <octahedronGeometry args={[0.52, 0]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              roughness={0.14}
              metalness={0.05}
              transmission={0.62}
              thickness={0.8}
              transparent
              opacity={0.78}
            />
          </mesh>
          <mesh scale={1.36}>
            <icosahedronGeometry args={[0.52, 0]} />
            <meshStandardMaterial color="#FFFFFF" wireframe transparent opacity={0.35} />
          </mesh>
        </group>
      </Float>

      {/* Right layered glass UI plane */}
      <Float speed={reducedMotion ? 0 : 1.7} floatIntensity={0.24}>
        <group ref={rightGroupRef} position={[4.55, 0.3, 0.3]}>
          <RoundedBox args={[1.25, 0.85, 0.06]} radius={0.05} smoothness={4}>
            <meshPhysicalMaterial
              color="#FFFFFF"
              roughness={0.18}
              metalness={0.04}
              transmission={0.55}
              thickness={0.5}
              transparent
              opacity={0.68}
            />
          </RoundedBox>
          <RoundedBox args={[0.72, 0.12, 0.07]} radius={0.03} smoothness={3} position={[-0.14, 0.18, 0.04]}>
            <meshStandardMaterial color="#E8522E" roughness={0.3} />
          </RoundedBox>
          <RoundedBox args={[0.92, 0.24, 0.07]} radius={0.03} smoothness={3} position={[0, -0.14, 0.04]}>
            <meshStandardMaterial color="#2353E8" roughness={0.3} transparent opacity={0.85} />
          </RoundedBox>
        </group>
      </Float>
    </group>
  );
};

interface HeroSkyCanvasProps {
  inView: boolean;
  reducedMotion: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

const HeroSkyCanvas: React.FC<HeroSkyCanvasProps> = ({
  inView,
  reducedMotion,
  pointer,
}) => {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={inView && !reducedMotion ? 'always' : 'demand'}
      camera={{ position: [0, 0, 5.2], fov: 45 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={1.2} color="#FFFDF9" />
      <directionalLight position={[4, 6, 5]} intensity={1.3} color="#FFFFFF" />
      <directionalLight position={[-4, -2, 3]} intensity={0.7} color="#FFD8C4" />
      <SkyCloudPlane pointer={pointer} reducedMotion={reducedMotion} />
      <PeripheralPrisms pointer={pointer} reducedMotion={reducedMotion} />
    </Canvas>
  );
};

export default HeroSkyCanvas;
