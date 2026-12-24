"use client";

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection, MultiPolygon, Polygon, Position } from "geojson";
import worldLand from "world-atlas/land-110m.json";
import { type AtlasHub } from "@/data/interactup";

// Verified true geographic coordinates (lat, lng) for InteractUp India hubs only.
// No fabricated international markers are placed on the globe.
export const VERIFIED_HUB_GEO: Record<
  string,
  { lat: number; lng: number; isBroadIndicator?: boolean }
> = {
  "delhi-ncr": { lat: 28.6139, lng: 77.209 },
  mumbai: { lat: 19.076, lng: 72.8777 },
  bengaluru: { lat: 12.9716, lng: 77.5946 },
  pune: { lat: 18.5204, lng: 73.8567 },
  kolkata: { lat: 22.5726, lng: 88.3639 },
  "tier-2-3": { lat: 23.2599, lng: 77.4126, isBroadIndicator: true },
};

const GLOBE_RADIUS = 1.9;

function latLngToVector3(lat: number, lng: number, radius = GLOBE_RADIUS): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// Point-in-ring ray-casting algorithm for continent dot sampling
function pointInRing(lng: number, lat: number, ring: Position[]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lng < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-10) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function pointInPolygon(lng: number, lat: number, poly: Position[][]): boolean {
  if (!pointInRing(lng, lat, poly[0])) return false;
  for (let i = 1; i < poly.length; i++) {
    if (pointInRing(lng, lat, poly[i])) return false;
  }
  return true;
}

function buildContinentDots(stepDeg: number): Float32Array {
  const topo = worldLand as unknown as Topology<{ land: GeometryCollection }>;
  const land = feature(topo, topo.objects.land) as unknown as FeatureCollection<
    Polygon | MultiPolygon
  >;

  const polygons: { bbox: [number, number, number, number]; coords: Position[][] }[] = [];

  const pushPoly = (coords: Position[][]) => {
    const outer = coords[0];
    if (!outer || outer.length < 3) return;
    let minLng = Infinity;
    let maxLng = -Infinity;
    let minLat = Infinity;
    let maxLat = -Infinity;
    for (const pt of outer) {
      if (pt[0] < minLng) minLng = pt[0];
      if (pt[0] > maxLng) maxLng = pt[0];
      if (pt[1] < minLat) minLat = pt[1];
      if (pt[1] > maxLat) maxLat = pt[1];
    }
    polygons.push({ bbox: [minLng, minLat, maxLng, maxLat], coords });
  };

  for (const f of land.features) {
    if (f.geometry.type === "Polygon") {
      pushPoly(f.geometry.coordinates);
    } else if (f.geometry.type === "MultiPolygon") {
      for (const poly of f.geometry.coordinates) pushPoly(poly);
    }
  }

  const pts: number[] = [];
  for (let lat = -58; lat <= 82; lat += stepDeg) {
    const cosLat = Math.max(0.22, Math.cos((lat * Math.PI) / 180));
    const lngStep = stepDeg / cosLat;
    for (let lng = -180; lng < 180; lng += lngStep) {
      let onLand = false;
      for (let k = 0; k < polygons.length; k++) {
        const { bbox, coords } = polygons[k];
        if (lng < bbox[0] || lng > bbox[2] || lat < bbox[1] || lat > bbox[3]) {
          continue;
        }
        if (pointInPolygon(lng, lat, coords)) {
          onLand = true;
          break;
        }
      }
      if (onLand) {
        const v = latLngToVector3(lat, lng, GLOBE_RADIUS + 0.012);
        pts.push(v.x, v.y, v.z);
      }
    }
  }
  return new Float32Array(pts);
}

interface ArcData {
  key: string;
  curve: THREE.QuadraticBezierCurve3;
  geometry: THREE.BufferGeometry;
  material: THREE.LineBasicMaterial;
  line: THREE.Line;
  speed: number;
  offset: number;
}

function DottedGlobeScene({
  hubs,
  selectedId,
  onSelect,
  onHover,
  resetSignal,
  reducedMotion,
  isMobile,
}: {
  hubs: AtlasHub[];
  selectedId: string;
  onSelect: (id: string) => void;
  onHover: (hub: AtlasHub | null, pos?: { x: number; y: number }) => void;
  resetSignal: number;
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);
  const ringRefs = useRef<(THREE.Mesh | null)[]>([]);
  const isUserInteractingRef = useRef(false);
  const resumeAtRef = useRef(0);
  const isResettingRef = useRef(false);
  const { camera } = useThree();

  // Default camera faces India directly (approx 78°E, 21°N)
  const homeCameraPos = useMemo(() => latLngToVector3(21, 78, isMobile ? 5.9 : 5.15), [isMobile]);

  useEffect(() => {
    camera.position.copy(homeCameraPos);
    camera.lookAt(0, 0, 0);
  }, [camera, homeCameraPos]);

  useEffect(() => {
    if (resetSignal > 0) {
      isResettingRef.current = true;
    }
  }, [resetSignal]);

  // Build real dotted continents once
  const dotPositions = useMemo(
    () => buildContinentDots(isMobile ? 2.6 : 1.95),
    [isMobile]
  );

  // Subtle latitude parallels for editorial cartographic feel
  const graticuleLines = useMemo(() => {
    const pts: number[] = [];
    const r = GLOBE_RADIUS + 0.004;
    for (const lat of [-30, 0, 30, 60]) {
      for (let lng = -180; lng < 180; lng += 6) {
        const a = latLngToVector3(lat, lng, r);
        const b = latLngToVector3(lat, lng + 6, r);
        pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    }
    return new Float32Array(pts);
  }, []);

  // Build only verified domestic hubs that have geographic coordinates
  const geoHubs = useMemo(() => {
    return hubs
      .map((hub) => {
        const geo = VERIFIED_HUB_GEO[hub.id];
        if (!geo) return null;
        return {
          hub,
          geo,
          position: latLngToVector3(geo.lat, geo.lng, GLOBE_RADIUS + 0.025),
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [hubs]);

  // Curved connection arcs anchored at Delhi NCR to verified metro hubs
  const arcs: ArcData[] = useMemo(() => {
    const pairs: [string, string][] = [
      ["delhi-ncr", "mumbai"],
      ["delhi-ncr", "bengaluru"],
      ["delhi-ncr", "pune"],
      ["delhi-ncr", "kolkata"],
      ["mumbai", "bengaluru"],
    ];
    const result: ArcData[] = [];
    pairs.forEach(([fromId, toId], idx) => {
      const aGeo = VERIFIED_HUB_GEO[fromId];
      const bGeo = VERIFIED_HUB_GEO[toId];
      if (!aGeo || !bGeo) return;
      const start = latLngToVector3(aGeo.lat, aGeo.lng, GLOBE_RADIUS + 0.025);
      const end = latLngToVector3(bGeo.lat, bGeo.lng, GLOBE_RADIUS + 0.025);
      const dist = start.distanceTo(end);
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(GLOBE_RADIUS + 0.14 + dist * 0.24);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(48));
      const material = new THREE.LineBasicMaterial({
        color: "#a58a68",
        transparent: true,
        opacity: 0.55,
      });
      const line = new THREE.Line(geometry, material);
      result.push({
        key: `${fromId}-${toId}`,
        curve,
        geometry,
        material,
        line,
        speed: 0.22 + (idx % 3) * 0.05,
        offset: idx * 0.21,
      });
    });
    return result;
  }, []);

  useEffect(() => {
    return () => {
      arcs.forEach((a) => {
        a.geometry.dispose();
        a.material.dispose();
      });
    };
  }, [arcs]);

  // Atmospheric Fresnel rim shader (warm ivory, zero neon blue)
  const atmosphereMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        glowColor: { value: new THREE.Color("#e8e2d8") },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
          gl_FragColor = vec4(glowColor, max(0.0, intensity) * 0.24);
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
  }, []);

  useEffect(() => {
    return () => {
      atmosphereMaterial.dispose();
    };
  }, [atmosphereMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Smooth camera reset back to India
    if (isResettingRef.current) {
      camera.position.lerp(homeCameraPos, dt * 4.5);
      if (controlsRef.current) {
        controlsRef.current.target.lerp(new THREE.Vector3(0, 0, 0), dt * 4.5);
        controlsRef.current.update();
      }
      if (camera.position.distanceTo(homeCameraPos) < 0.04) {
        isResettingRef.current = false;
      }
    }

    // Pause auto-rotation while dragging and briefly after release
    if (controlsRef.current) {
      const canRotate =
        !reducedMotion &&
        !isUserInteractingRef.current &&
        !isResettingRef.current &&
        t > resumeAtRef.current;
      controlsRef.current.autoRotate = canRotate;
      controlsRef.current.update();
    }

    // Animate travelling light particles along verified connection arcs
    if (!reducedMotion) {
      arcs.forEach((arc, i) => {
        const mesh = pulseRefs.current[i];
        if (!mesh) return;
        const progress = (t * arc.speed + arc.offset) % 1;
        const pt = arc.curve.getPointAt(progress);
        mesh.position.copy(pt);
      });
    }

    // Gentle breathing pulse on selected hub ring
    geoHubs.forEach((item, i) => {
      const ring = ringRefs.current[i];
      if (!ring) return;
      const isSelected = item.hub.id === selectedId;
      if (isSelected && !reducedMotion) {
        const s = 1 + Math.sin(t * 2.4) * 0.16;
        ring.scale.set(s, s, 1);
      } else {
        ring.scale.set(1, 1, 1);
      }
    });
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#e8e2d8" />
      <directionalLight position={[6, 5, 6]} intensity={1.1} color="#f5f0e8" />
      <pointLight position={[-6, -3, -4]} intensity={0.55} color="#a58a68" />

      {/* Matte Charcoal Core Sphere */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
        <meshStandardMaterial
          color="#11100f"
          metalness={0.18}
          roughness={0.88}
        />
      </mesh>

      {/* Subtle Atmospheric Rim */}
      <mesh scale={1.14} material={atmosphereMaterial}>
        <sphereGeometry args={[GLOBE_RADIUS, 40, 40]} />
      </mesh>

      {/* Subtle Cartographic Latitude Hairlines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[graticuleLines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#e8e2d8" transparent opacity={0.055} />
      </lineSegments>

      {/* Real Dotted Earth Continents */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dotPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#d8d2c7"
          size={isMobile ? 0.026 : 0.021}
          sizeAttenuation
          transparent
          opacity={0.78}
        />
      </points>

      {/* Curved Connection Arcs + Travelling Particles */}
      {arcs.map((arc, i) => (
        <group key={arc.key}>
          <primitive object={arc.line} />
          {!reducedMotion && (
            <mesh
              ref={(el) => {
                pulseRefs.current[i] = el;
              }}
            >
              <sphereGeometry args={[0.022, 10, 10]} />
              <meshBasicMaterial color="#f5f0e8" />
            </mesh>
          )}
        </group>
      ))}

      {/* Verified Location Markers */}
      {geoHubs.map((item, i) => {
        const isSelected = item.hub.id === selectedId;
        const normal = item.position.clone().normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 0, 1),
          normal
        );

        return (
          <group key={item.hub.id} position={item.position} quaternion={quat}>
            {/* Invisible larger hit target for comfortable hover & touch */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelect(item.hub.id);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = "pointer";
                onHover(item.hub, { x: e.clientX, y: e.clientY });
              }}
              onPointerMove={(e) => {
                onHover(item.hub, { x: e.clientX, y: e.clientY });
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto";
                onHover(null);
              }}
            >
              <circleGeometry args={[0.14, 16]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>

            {/* Outer Editorial Ring */}
            <mesh
              ref={(el) => {
                ringRefs.current[i] = el;
              }}
            >
              <ringGeometry
                args={[isSelected ? 0.068 : 0.044, isSelected ? 0.088 : 0.056, 32]}
              />
              <meshBasicMaterial
                color={isSelected ? "#f5f0e8" : "#a58a68"}
                transparent
                opacity={isSelected ? 0.92 : 0.72}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Inner Pin Dot */}
            <mesh>
              <circleGeometry args={[isSelected ? 0.036 : 0.026, 20]} />
              <meshBasicMaterial
                color={isSelected ? "#f5f0e8" : "#d6c3a5"}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        );
      })}

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.55}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.32}
        minPolarAngle={0.45}
        maxPolarAngle={Math.PI - 0.45}
        onStart={() => {
          isUserInteractingRef.current = true;
          isResettingRef.current = false;
        }}
        onEnd={() => {
          isUserInteractingRef.current = false;
          resumeAtRef.current = performance.now() / 1000 + 2.4;
        }}
      />
    </>
  );
}

const emptySubscribe = () => () => {};

function getGlobeSnapshot(): string {
  if (typeof window === "undefined") return "ssr";
  try {
    const canvas = document.createElement("canvas");
    const hasGL = Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
    if (!hasGL) return "nogl";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.innerWidth < 768;
    return `${mobile ? "mobile" : "desktop"}-${reduced ? "reduced" : "motion"}`;
  } catch {
    return "nogl";
  }
}

export function AtlasGlobe3D({
  hubs,
  selectedId,
  onSelect,
  resetSignal = 0,
}: {
  hubs: AtlasHub[];
  selectedId: string;
  onSelect: (id: string) => void;
  resetSignal?: number;
}) {
  const snapshot = useSyncExternalStore(
    emptySubscribe,
    getGlobeSnapshot,
    () => "ssr"
  );
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hoverInfo, setHoverInfo] = useState<{
    hub: AtlasHub;
    x: number;
    y: number;
  } | null>(null);

  const handleHover = (hub: AtlasHub | null, pos?: { x: number; y: number }) => {
    if (!hub || !pos || !wrapRef.current) {
      setHoverInfo(null);
      return;
    }
    const rect = wrapRef.current.getBoundingClientRect();
    setHoverInfo({
      hub,
      x: Math.min(Math.max(12, pos.x - rect.left + 14), rect.width - 230),
      y: Math.max(12, pos.y - rect.top - 52),
    });
  };

  if (snapshot === "ssr" || snapshot === "nogl") {
    return (
      <div className="h-[420px] sm:h-[540px] lg:h-[620px] w-full flex items-center justify-center bg-[#0d0d0c] border border-[#323232]">
        <div className="text-center space-y-2 px-6">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-white/60">
            {snapshot === "nogl"
              ? "Interactive 3D globe unavailable on this device"
              : "Loading Dotted Globe..."}
          </div>
          <p className="text-xs text-white/40">
            Use the verified hub directory below to explore InteractUp&apos;s
            locations.
          </p>
        </div>
      </div>
    );
  }

  const isMobile = snapshot.startsWith("mobile");
  const reducedMotion = snapshot.endsWith("reduced");

  return (
    <div
      ref={wrapRef}
      className="relative h-[420px] sm:h-[540px] lg:h-[680px] w-full bg-[#0a0a0a] overflow-hidden touch-pan-y"
    >
      <Canvas
        camera={{ position: [0, 0.5, isMobile ? 5.9 : 5.15], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        aria-label="Interactive dotted 3D globe showing InteractUp's verified presence across India"
      >
        <DottedGlobeScene
          hubs={hubs}
          selectedId={selectedId}
          onSelect={onSelect}
          onHover={handleHover}
          resetSignal={resetSignal}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </Canvas>

      {/* Subtle Floating Hover Tooltip */}
      {hoverInfo && (
        <div
          className="pointer-events-none absolute z-20 w-[220px] bg-[#141413]/95 border border-[#525252] px-3.5 py-2.5 backdrop-blur-sm"
          style={{ left: hoverInfo.x, top: hoverInfo.y }}
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a58a68]">
            {hoverInfo.hub.region}
          </div>
          <div className="text-sm font-medium text-white leading-snug mt-0.5">
            {hoverInfo.hub.name}
          </div>
          <div className="font-mono text-[10px] text-white/50 mt-1">
            {hoverInfo.hub.latLngLabel}
          </div>
        </div>
      )}
    </div>
  );
}
