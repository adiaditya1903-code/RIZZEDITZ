import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import { ArrowUpRight } from 'lucide-react';

function PlayButton3DMesh() {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.55;
      groupRef.current.rotation.x = Math.sin(t * 0.9) * 0.16;
    }
  });

  return (
    <Float speed={2} floatIntensity={0.45} rotationIntensity={0.2}>
      <group ref={groupRef}>
        <RoundedBox args={[1.6, 1.6, 0.28]} radius={0.32} smoothness={4}>
          <meshStandardMaterial color="#181a25" metalness={0.85} roughness={0.2} />
        </RoundedBox>
        <mesh position={[0.06, 0, 0.19]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.45, 0.65, 3]} />
          <meshStandardMaterial
            color="#ff4d2e"
            emissive="#ff4d2e"
            emissiveIntensity={0.95}
            metalness={0.3}
            roughness={0.2}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.35, 0.03, 16, 60]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

export default function TimelineDivider3D() {
  return (
    <section className="section" style={{ paddingTop: '1rem', paddingBottom: '2rem' }}>
      <div className="container">
        <div className="studio-3d-banner">
          <div className="studio-3d-banner-copy">
            <span className="section-eyebrow">Precision Pipeline</span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
                lineHeight: 1.1,
              }}
            >
              Every cut is timed to the frame.
            </h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '520px' }}>
              From raw LOG camera cards to graded masters, sound stems, and multi-aspect exports,
              rizzEdits delivers studio-ready timelines on schedule.
            </p>
            <div>
              <a href="#contact" className="btn-secondary">
                Start a Production
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="studio-3d-banner-canvas" aria-hidden="true">
            <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.4], fov: 42 }}>
              <Suspense fallback={null}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[4, 4, 4]} intensity={1.3} />
                <pointLight position={[-2, -2, 3]} intensity={12} color="#ff4d2e" />
                <PlayButton3DMesh />
              </Suspense>
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  );
}
