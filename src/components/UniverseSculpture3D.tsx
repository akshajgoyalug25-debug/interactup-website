"use client";

import React, { useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function createSculpturalRibbon(
  pointsCount: number,
  radiusX: number,
  radiusY: number,
  radiusZ: number,
  phaseOffset: number,
  twist: number
): THREE.CatmullRomCurve3 {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < pointsCount; i++) {
    const t = (i / pointsCount) * Math.PI * 2;
    const x =
      radiusX * Math.sin(t + phaseOffset) +
      0.42 * Math.sin(2 * t - phaseOffset);
    const y =
      radiusY * Math.cos(t * twist + phaseOffset * 0.5) +
      0.35 * Math.sin(3 * t + phaseOffset);
    const z =
      radiusZ * Math.sin(2 * t + phaseOffset * 1.2) +
      0.38 * Math.cos(t - phaseOffset);
    pts.push(new THREE.Vector3(x, y, z));
  }
  return new THREE.CatmullRomCurve3(pts, true, "catmullrom", 0.5);
}

function InterconnectedSculpture({ isMobile }: { isMobile: boolean }) {
  const rigRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const tubularSegments = isMobile ? 110 : 200;
  const radialSegments = isMobile ? 16 : 28;

  const { ribbonA, ribbonB, ribbonC } = useMemo(() => {
    const curveA = createSculpturalRibbon(48, 1.75, 1.35, 1.1, 0, 1);
    const curveB = createSculpturalRibbon(48, 1.55, 1.65, 1.25, Math.PI * 0.66, 2);
    const curveC = createSculpturalRibbon(48, 1.95, 1.15, 0.95, Math.PI * 1.33, 1);
    return {
      ribbonA: curveA,
      ribbonB: curveB,
      ribbonC: curveC,
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!rigRef.current) return;

    // Calm, deliberate continuous drift + subtle inertial pointer response
    const targetRotY = pointer.x * 0.24;
    const targetRotX = -pointer.y * 0.16;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      rigRef.current.rotation.y + dt * 0.065 + (targetRotY - rigRef.current.rotation.y) * 0.015,
      0.85
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      targetRotX,
      dt * 1.8
    );
  });

  return (
    <group ref={rigRef} scale={isMobile ? 0.78 : 1.05} position={[0.15, 0, 0]}>
      {/* Ribbon 1: Brushed Warm Bronze */}
      <mesh castShadow receiveShadow>
        <tubeGeometry args={[ribbonA, tubularSegments, 0.13, radialSegments, true]} />
        <meshPhysicalMaterial
          color="#A58A68"
          metalness={0.86}
          roughness={0.24}
          clearcoat={0.45}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* Ribbon 2: Anodized Obsidian / Graphite */}
      <mesh castShadow receiveShadow>
        <tubeGeometry args={[ribbonB, tubularSegments, 0.16, radialSegments, true]} />
        <meshPhysicalMaterial
          color="#242321"
          metalness={0.92}
          roughness={0.22}
          clearcoat={0.65}
          clearcoatRoughness={0.18}
        />
      </mesh>

      {/* Ribbon 3: Translucent Smoked Warm Ivory Glass */}
      <mesh>
        <tubeGeometry args={[ribbonC, tubularSegments, 0.095, radialSegments, true]} />
        <meshPhysicalMaterial
          color="#E8E2D8"
          metalness={0.12}
          roughness={0.14}
          transparent
          opacity={0.34}
          clearcoat={0.85}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </group>
  );
}

function SculptureFallback() {
  return (
    <div
      className="w-full h-full flex items-center justify-center opacity-75"
      aria-hidden="true"
    >
      <svg viewBox="0 0 500 500" className="w-80 h-80 sm:w-[440px] sm:h-[440px]">
        <path
          d="M 110 250 C 110 110, 390 110, 390 250 C 390 390, 110 390, 110 250 Z"
          fill="none"
          stroke="#A58A68"
          strokeWidth="2.2"
          opacity="0.7"
        />
        <path
          d="M 160 120 C 310 120, 380 340, 210 380 C 90 400, 90 120, 160 120 Z"
          fill="none"
          stroke="#E8E2D8"
          strokeWidth="1.2"
          opacity="0.35"
        />
        <path
          d="M 350 140 C 420 260, 240 420, 130 300 C 60 210, 250 80, 350 140 Z"
          fill="none"
          stroke="#704B43"
          strokeWidth="1.8"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}

const emptySubscribe = () => () => {};

function getViewportSnapshot(): string {
  if (typeof window === "undefined") return "ssr";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "reduced";
  }
  try {
    const canvas = document.createElement("canvas");
    const hasGL = Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
    if (!hasGL) return "nogl";
    return window.innerWidth < 768 ? "mobile" : "desktop";
  } catch {
    return "nogl";
  }
}

export function UniverseSculpture3D() {
  const mode = useSyncExternalStore(
    emptySubscribe,
    getViewportSnapshot,
    () => "ssr"
  );

  if (mode !== "desktop" && mode !== "mobile") {
    return <SculptureFallback />;
  }

  return (
    <div
      className="w-full h-full"
      aria-label="Interconnected architectural 3D sculpture representing InteractUp"
    >
      <Canvas
        camera={{ position: [0, 0.15, 6.2], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.35} color="#242321" />
        {/* Warm Architectural Studio Lighting */}
        <directionalLight position={[6, 7, 5]} intensity={2.2} color="#E8E2D8" />
        <pointLight position={[-5, 2, 4]} intensity={1.8} color="#A58A68" />
        <pointLight position={[4, -5, -3]} intensity={1.2} color="#704B43" />
        <spotLight
          position={[0, 8, -4]}
          angle={0.45}
          penumbra={0.8}
          intensity={1.5}
          color="#E8E2D8"
        />
        <InterconnectedSculpture isMobile={mode === "mobile"} />
      </Canvas>
    </div>
  );
}
