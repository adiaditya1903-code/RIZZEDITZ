import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Graceful fallback if WebGL context cannot be initialized
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function CinemaLensAssembly({ isMobile }) {
  const groupRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const coreRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetX = state.pointer.y * 0.28;
    const targetY = state.pointer.x * 0.42;

    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.06);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + Math.sin(t * 0.35) * 0.14,
        0.06
      );
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.28;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.45;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.55;
      coreRef.current.rotation.x = Math.sin(t * 0.8) * 0.22;
    }
  });

  return (
    <group ref={groupRef} position={isMobile ? [0, 0.35, -0.5] : [1.85, 0.15, 0]}>
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.45}>
        {/* Outer brushed titanium cinema barrel */}
        <mesh ref={outerRingRef} rotation={[0.18, 0.1, 0]}>
          <torusGeometry args={[1.38, 0.065, 24, 72]} />
          <meshStandardMaterial
            color="#2a2d3d"
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>

        {/* Inner cyan optical calibration ring */}
        <mesh ref={innerRingRef}>
          <torusGeometry args={[1.06, 0.032, 20, 64]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.65}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>

        {/* Aperture prism frame */}
        <mesh rotation={[0, 0, Math.PI / 6]}>
          <torusGeometry args={[0.76, 0.028, 6, 6]} />
          <meshStandardMaterial
            color="#f4f3ef"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>

        {/* Glowing Cinema Core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial
            color="#ff4d2e"
            emissive="#ff4d2e"
            emissiveIntensity={1.15}
            metalness={0.35}
            roughness={0.15}
          />
        </mesh>
      </Float>
    </group>
  );
}

function FloatingVideoFrames({ isMobile }) {
  const frames = useMemo(
    () =>
      isMobile
        ? [
            { pos: [-1.1, 1.35, -1.2], rot: [0.1, 0.35, -0.06], size: [1.15, 0.72, 0.04], accent: '#ff4d2e' },
            { pos: [1.15, -1.1, -1.1], rot: [-0.08, -0.35, 0.05], size: [1.05, 0.65, 0.04], accent: '#22d3ee' },
          ]
        : [
            { pos: [0.15, 1.52, -0.75], rot: [0.16, 0.32, -0.08], size: [1.35, 0.82, 0.05], accent: '#ff4d2e' },
            { pos: [3.45, 1.15, -1.15], rot: [0.12, -0.45, 0.06], size: [1.12, 0.7, 0.05], accent: '#22d3ee' },
            { pos: [3.55, -1.05, -0.65], rot: [-0.14, -0.38, -0.06], size: [1.26, 0.76, 0.05], accent: '#f59e0b' },
            { pos: [0.3, -1.3, -0.95], rot: [-0.1, 0.36, 0.05], size: [0.92, 1.24, 0.05], accent: '#ff4d2e' },
          ],
    [isMobile]
  );

  return (
    <group>
      {frames.map((frame, index) => (
        <Float
          key={index}
          speed={1.35 + index * 0.22}
          rotationIntensity={0.22}
          floatIntensity={0.55}
        >
          <group position={frame.pos} rotation={frame.rot}>
            <RoundedBox args={frame.size} radius={0.05} smoothness={3}>
              <meshStandardMaterial
                color="#12141d"
                metalness={0.65}
                roughness={0.28}
              />
            </RoundedBox>

            {/* Inner glowing screen surface */}
            <mesh position={[0, 0, frame.size[2] / 2 + 0.004]}>
              <planeGeometry args={[frame.size[0] * 0.88, frame.size[1] * 0.84]} />
              <meshStandardMaterial
                color="#090a10"
                emissive={frame.accent}
                emissiveIntensity={0.18}
                roughness={0.3}
              />
            </mesh>

            {/* Minimalist Play Triangle */}
            <mesh position={[0, 0, frame.size[2] / 2 + 0.012]} rotation={[0, 0, -Math.PI / 2]}>
              <circleGeometry args={[0.12, 3]} />
              <meshBasicMaterial color={frame.accent} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

function Timeline3DBar({ isMobile }) {
  const playheadRef = useRef(null);
  const trackGroupRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (playheadRef.current) {
      playheadRef.current.position.x = Math.sin(t * 0.65) * 1.45;
    }
    if (trackGroupRef.current) {
      trackGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        trackGroupRef.current.rotation.y,
        state.pointer.x * 0.16 - 0.18,
        0.05
      );
    }
  });

  const clips = [
    { x: -1.12, w: 0.72, color: '#ff4d2e' },
    { x: -0.25, w: 0.85, color: '#22d3ee' },
    { x: 0.65, w: 0.78, color: '#f59e0b' },
    { x: 1.32, w: 0.42, color: '#a855f7' },
  ];

  return (
    <group
      ref={trackGroupRef}
      position={isMobile ? [0, -1.65, -0.4] : [1.85, -1.72, 0.15]}
      rotation={[-0.22, -0.18, 0]}
    >
      {/* Base NLE Timeline Rail */}
      <RoundedBox args={[3.5, 0.24, 0.14]} radius={0.04} smoothness={2}>
        <meshStandardMaterial color="#151824" metalness={0.75} roughness={0.3} />
      </RoundedBox>

      {/* Colored Timeline Clips */}
      {clips.map((clip, idx) => (
        <RoundedBox
          key={idx}
          args={[clip.w, 0.11, 0.16]}
          radius={0.02}
          smoothness={2}
          position={[clip.x, 0, 0.02]}
        >
          <meshStandardMaterial
            color={clip.color}
            emissive={clip.color}
            emissiveIntensity={0.45}
            roughness={0.25}
          />
        </RoundedBox>
      ))}

      {/* Moving Glowing Playhead Needle */}
      <mesh ref={playheadRef} position={[0, 0.06, 0.11]}>
        <boxGeometry args={[0.04, 0.56, 0.05]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

export default function HeroScene3D() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateSize = () => setIsMobile(window.innerWidth < 768);
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const fallback = (
    <div
      style={{
        width: '100%',
        height: '100%',
        background:
          'radial-gradient(circle at 72% 45%, rgba(255, 77, 46, 0.22), transparent 48%), radial-gradient(circle at 30% 60%, rgba(34, 211, 238, 0.12), transparent 42%)',
      }}
    />
  );

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <Canvas
        dpr={[1, isMobile ? 1.25 : 1.6]}
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 5, 5]} intensity={1.35} color="#ffffff" />
          <pointLight position={[2.2, 1.2, 3.5]} intensity={18} color="#ff4d2e" distance={10} />
          <pointLight position={[-2.5, -1.5, 2.5]} intensity={10} color="#22d3ee" distance={10} />

          <CinemaLensAssembly isMobile={isMobile} />
          <FloatingVideoFrames isMobile={isMobile} />
          <Timeline3DBar isMobile={isMobile} />

          <Sparkles
            count={isMobile ? 22 : 44}
            scale={[9, 5, 4]}
            size={isMobile ? 1.5 : 2.1}
            speed={0.35}
            opacity={0.45}
            color="#ff7959"
          />
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  );
}
