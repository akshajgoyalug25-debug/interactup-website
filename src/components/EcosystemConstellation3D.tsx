"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ECOSYSTEMS } from "@/data/interactup";

const ACCENT_HEX: Record<string, string> = {
  lime: "#C6F36A",
  blue: "#5267FF",
  coral: "#FF815F",
};

function ConstellationNodes({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (idx: number) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    return ECOSYSTEMS.map((eco, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / ECOSYSTEMS.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.05;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);
      return {
        eco,
        position: [x, y, z] as [number, number, number],
        color: ACCENT_HEX[eco.accent],
      };
    });
  }, []);

  const linePositions = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i].position;
      const b = nodes[(i + 1) % nodes.length].position;
      const c = nodes[(i + 4) % nodes.length].position;
      pts.push(a[0], a[1], a[2], b[0], b[1], b[2]);
      pts.push(a[0], a[1], a[2], c[0], c[1], c[2]);
    }
    return new Float32Array(pts);
  }, [nodes]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core Sphere */}
      <mesh>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial
          color="#182338"
          wireframe
          emissive="#5267FF"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Connection Web */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#334669" transparent opacity={0.45} />
      </lineSegments>

      {/* 13 Ecosystem Nodes */}
      {nodes.map((node, idx) => {
        const isSelected = idx === activeIndex;
        return (
          <group key={node.eco.slug} position={node.position}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelect(idx);
              }}
              onPointerOver={() => {
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto";
              }}
            >
              <sphereGeometry args={[isSelected ? 0.18 : 0.12, 16, 16]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={isSelected ? 0.9 : 0.35}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function EcosystemConstellation3D() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeEco = ECOSYSTEMS[activeIndex];

  return (
    <div className="relative rounded-2xl border border-navy-border bg-navy-light/50 overflow-hidden">
      <div className="h-[340px] sm:h-[400px] w-full">
        <Canvas
          camera={{ position: [0, 0.3, 5.2], fov: 45 }}
          dpr={[1, 1.75]}
          aria-label="Interactive 3D constellation of InteractUp's 13 ecosystems"
        >
          <ambientLight intensity={0.7} />
          <pointLight position={[5, 5, 5]} intensity={1.2} color="#F6F5F0" />
          <pointLight position={[-5, -3, -4]} intensity={0.6} color="#5267FF" />
          <ConstellationNodes
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
          />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
          />
        </Canvas>
      </div>

      {/* Interactive Node Readout Bar */}
      <div className="border-t border-navy-border bg-navy/90 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="text-[11px] uppercase tracking-[0.14em] text-lime font-semibold">
            {activeEco.categoryLabel} &bull; {activeIndex + 1} / {ECOSYSTEMS.length}
          </div>
          <div className="font-display font-semibold text-sm text-ivory">
            {activeEco.name}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) =>
                prev === 0 ? ECOSYSTEMS.length - 1 : prev - 1
              )
            }
            className="px-2.5 py-1.5 rounded-md border border-navy-border text-xs text-ivory/80 hover:border-lime hover:text-lime transition-colors"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => (prev + 1) % ECOSYSTEMS.length)
            }
            className="px-2.5 py-1.5 rounded-md border border-navy-border text-xs text-ivory/80 hover:border-lime hover:text-lime transition-colors"
          >
            Next Node
          </button>
        </div>
      </div>
    </div>
  );
}
