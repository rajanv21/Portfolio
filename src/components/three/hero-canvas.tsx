"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MousePosition {
  x: number;
  y: number;
}

function CameraRig({ mouse }: { mouse: MousePosition }) {
  useFrame((state) => {
    const targetX = mouse.x * 0.55;
    const targetY = -mouse.y * 0.4;
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      0.04,
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      0.04,
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function Particles({
  count = 2800,
  mouse,
  size = 0.022,
  spread = 18,
  color = "#a78bfa",
  opacity = 0.65,
  speed = 1,
}: {
  count?: number;
  mouse: MousePosition;
  size?: number;
  spread?: number;
  color?: string;
  opacity?: number;
  speed?: number;
}) {
  const mesh = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
    }
    return positions;
  }, [count, spread]);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime * speed;
    mesh.current.rotation.x = t * 0.015 + mouse.y * 0.15;
    mesh.current.rotation.y = t * 0.025 + mouse.x * 0.15;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function WireSphere({ mouse }: { mouse: MousePosition }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    mesh.current.rotation.x = t * 0.08 + mouse.y * 0.2;
    mesh.current.rotation.y = t * 0.12 + mouse.x * 0.2;
    mesh.current.position.x = mouse.x * 0.2;
    mesh.current.position.y = mouse.y * 0.15;
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.1, 2]} />
      <meshStandardMaterial
        color="#6366f1"
        wireframe
        transparent
        opacity={0.18}
      />
    </mesh>
  );
}

function TorusKnot({ mouse }: { mouse: MousePosition }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    mesh.current.rotation.x = t * 0.1 + mouse.y * 0.3;
    mesh.current.rotation.y = t * 0.14 + mouse.x * 0.3;
  });

  return (
    <mesh ref={mesh} scale={0.65}>
      <torusKnotGeometry args={[0.7, 0.18, 128, 32]} />
      <meshStandardMaterial
        color="#c084fc"
        wireframe
        transparent
        opacity={0.32}
      />
    </mesh>
  );
}

function InnerGlow() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.z = state.clock.elapsedTime * 0.04;
  });

  return (
    <>
      <mesh ref={mesh} position={[0, 0, -1]}>
        <ringGeometry args={[1.6, 2.6, 96]} />
        <meshBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.07}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0, -0.5]}>
        <ringGeometry args={[2.8, 2.85, 96]} />
        <meshBasicMaterial
          color="#60a5fa"
          transparent
          opacity={0.04}
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
}

interface HeroCanvasProps {
  mouse: MousePosition;
}

export function HeroCanvas({ mouse }: HeroCanvasProps) {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <CameraRig mouse={mouse} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#a78bfa" />
        <pointLight position={[-8, -4, 6]} intensity={0.4} color="#60a5fa" />
        <pointLight position={[0, -6, 4]} intensity={0.25} color="#e879f9" />
        <pointLight position={[0, 8, 2]} intensity={0.15} color="#ffffff" />
        <Particles mouse={mouse} />
        <Particles
          mouse={mouse}
          count={800}
          size={0.012}
          spread={22}
          color="#60a5fa"
          opacity={0.4}
          speed={1.4}
        />
        <WireSphere mouse={mouse} />
        <TorusKnot mouse={mouse} />
        <InnerGlow />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/40 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,transparent_0%,var(--background)_100%)]" />
    </div>
  );
}
