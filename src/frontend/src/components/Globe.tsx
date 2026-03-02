import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { Artist } from "../backend.d";

// ─── Constants ───────────────────────────────────────────────────────────────
const GLOBE_RADIUS = 2;
const MIN_SPIKE_LENGTH = 0.02;
const MAX_SPIKE_LENGTH = 0.5;
const YEAR_MIN = 1900;
const YEAR_MAX = 2050;

// Era color map (literal hex - used by Three.js Canvas, cannot use CSS vars)
function getEraColor(year: number): string {
  if (year < 1940) return "#1a4a8a";
  if (year < 1970) return "#0d9488";
  if (year < 1990) return "#d97706";
  if (year < 2020) return "#e11d48";
  return "#7c3aed";
}

function getEraColorHover(year: number): string {
  if (year < 1940) return "#4a8aff";
  if (year < 1970) return "#2dd4bf";
  if (year < 1990) return "#fbbf24";
  if (year < 2020) return "#f43f5e";
  return "#a855f7";
}

// ─── Lat/Lon to 3D Conversion ──────────────────────────────────────────────
function latLonTo3D(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

// ─── Spike Length ─────────────────────────────────────────────────────────
function getSpikeLength(birthYear: number): number {
  const normalized = (birthYear - YEAR_MIN) / (YEAR_MAX - YEAR_MIN);
  return MIN_SPIKE_LENGTH + normalized * (MAX_SPIKE_LENGTH - MIN_SPIKE_LENGTH);
}

// ─── Globe Sphere ─────────────────────────────────────────────────────────
function GlobeSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  const material = useMemo(
    () =>
      new THREE.MeshPhongMaterial({
        color: new THREE.Color("#0a1a3a"),
        emissive: new THREE.Color("#050d1f"),
        specular: new THREE.Color("#1e3a6e"),
        shininess: 60,
        transparent: true,
        opacity: 0.97,
      }),
    [],
  );

  return (
    <mesh ref={meshRef} receiveShadow>
      <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
      <primitive object={material} />
    </mesh>
  );
}

// ─── Atmosphere Glow ──────────────────────────────────────────────────────
function AtmosphereGlow() {
  const material = useMemo(
    () =>
      new THREE.MeshPhongMaterial({
        color: new THREE.Color("#1a4a8a"),
        emissive: new THREE.Color("#0d2860"),
        transparent: true,
        opacity: 0.12,
        side: THREE.BackSide,
      }),
    [],
  );

  return (
    <mesh>
      <sphereGeometry args={[GLOBE_RADIUS * 1.08, 32, 32]} />
      <primitive object={material} />
    </mesh>
  );
}

// ─── Grid Lines ───────────────────────────────────────────────────────────
function GlobeGrid() {
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const vertices: number[] = [];
    const r = GLOBE_RADIUS + 0.005;

    // Latitude lines (every 20 degrees)
    for (let lat = -80; lat <= 80; lat += 20) {
      const phi = (90 - lat) * (Math.PI / 180);
      const segments = 64;
      for (let i = 0; i < segments; i++) {
        const theta1 = (i / segments) * 2 * Math.PI;
        const theta2 = ((i + 1) / segments) * 2 * Math.PI;
        vertices.push(
          -r * Math.sin(phi) * Math.cos(theta1),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta1),
          -r * Math.sin(phi) * Math.cos(theta2),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta2),
        );
      }
    }

    // Longitude lines (every 30 degrees)
    for (let lon = 0; lon < 360; lon += 30) {
      const theta = ((lon + 180) * Math.PI) / 180;
      const segments = 64;
      for (let i = 0; i < segments; i++) {
        const phi1 = (i / segments) * Math.PI;
        const phi2 = ((i + 1) / segments) * Math.PI;
        vertices.push(
          -r * Math.sin(phi1) * Math.cos(theta),
          r * Math.cos(phi1),
          r * Math.sin(phi1) * Math.sin(theta),
          -r * Math.sin(phi2) * Math.cos(theta),
          r * Math.cos(phi2),
          r * Math.sin(phi2) * Math.sin(theta),
        );
      }
    }

    geo.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    return geo;
  }, []);

  const material = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: new THREE.Color("#1e3a6e"),
        transparent: true,
        opacity: 0.25,
      }),
    [],
  );

  return <lineSegments geometry={geometry} material={material} />;
}

// ─── Artist Spike ─────────────────────────────────────────────────────────
interface SpikeProps {
  artist: Artist;
  isHovered: boolean;
  onHover: (artist: Artist | null, position: THREE.Vector3 | null) => void;
}

function ArtistSpike({ artist, isHovered, onHover }: SpikeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const year = Number(artist.birthYear);
  const spikeLength = getSpikeLength(year);

  const baseColor = getEraColor(year);
  const hoverColor = getEraColorHover(year);

  const position = useMemo(
    () => latLonTo3D(artist.lat, artist.lon, GLOBE_RADIUS),
    [artist.lat, artist.lon],
  );

  // Direction pointing outward from center (unit vector from sphere surface)
  const direction = useMemo(() => position.clone().normalize(), [position]);

  // The spike tip position for tooltip placement
  const tipPosition = useMemo(
    () => direction.clone().multiplyScalar(GLOBE_RADIUS + spikeLength),
    [direction, spikeLength],
  );

  // Quaternion: default cylinder points up (Y), we need it to point outward
  const quaternion = useMemo(() => {
    const up = new THREE.Vector3(0, 1, 0);
    return new THREE.Quaternion().setFromUnitVectors(up, direction);
  }, [direction]);

  // Spike center position (halfway between surface and tip)
  const spikeCenter = useMemo(
    () => direction.clone().multiplyScalar(GLOBE_RADIUS + spikeLength / 2),
    [direction, spikeLength],
  );

  const material = useMemo(
    () =>
      new THREE.MeshPhongMaterial({
        color: new THREE.Color(isHovered ? hoverColor : baseColor),
        emissive: new THREE.Color(isHovered ? hoverColor : baseColor),
        emissiveIntensity: isHovered ? 1.2 : 0.5,
        transparent: true,
        opacity: isHovered ? 1.0 : 0.85,
        shininess: 80,
      }),
    [isHovered, baseColor, hoverColor],
  );

  useFrame(() => {
    if (meshRef.current) {
      const scale = isHovered ? 1 + 0.3 * Math.sin(Date.now() * 0.005) : 1;
      meshRef.current.scale.setScalar(isHovered ? scale : 1);
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={spikeCenter}
      quaternion={quaternion}
      material={material}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(artist, tipPosition);
      }}
      onPointerOut={() => {
        onHover(null, null);
      }}
    >
      <cylinderGeometry args={[0.006, 0.012, spikeLength, 6]} />
    </mesh>
  );
}

// ─── Star Field ───────────────────────────────────────────────────────────
function StarField() {
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const count = 3000;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 80 + Math.random() * 120;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      sizes[i] = Math.random() * 2 + 0.5;
    }

    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3),
    );
    geo.setAttribute("size", new THREE.Float32BufferAttribute(sizes, 1));
    return geo;
  }, []);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: new THREE.Color("#c8d8ff"),
        size: 0.15,
        transparent: true,
        opacity: 0.7,
        sizeAttenuation: true,
      }),
    [],
  );

  return <points geometry={geometry} material={material} />;
}

// ─── Auto-Rotate Globe Group ───────────────────────────────────────────────
interface GlobeGroupProps {
  artists: Artist[];
  hoveredArtist: Artist | null;
  onHover: (artist: Artist | null, position: THREE.Vector3 | null) => void;
  isUserInteracting: boolean;
}

function GlobeGroup({
  artists,
  hoveredArtist,
  onHover,
  isUserInteracting,
}: GlobeGroupProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (groupRef.current && !isUserInteracting) {
      groupRef.current.rotation.y += delta * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      <GlobeSphere />
      <AtmosphereGlow />
      <GlobeGrid />
      {artists.map((artist) => (
        <ArtistSpike
          key={String(artist.id)}
          artist={artist}
          isHovered={hoveredArtist?.id === artist.id}
          onHover={onHover}
        />
      ))}
    </group>
  );
}

// ─── Screen Position Helper ────────────────────────────────────────────────
interface ScreenPositionTrackerProps {
  worldPosition: THREE.Vector3 | null;
  onScreenPos: (pos: { x: number; y: number } | null) => void;
}

function ScreenPositionTracker({
  worldPosition,
  onScreenPos,
}: ScreenPositionTrackerProps) {
  const { camera, size } = useThree();

  useFrame(() => {
    if (!worldPosition) {
      onScreenPos(null);
      return;
    }

    const projected = worldPosition.clone().project(camera);
    const x = ((projected.x + 1) / 2) * size.width;
    const y = ((-projected.y + 1) / 2) * size.height;

    // Check if behind globe
    if (projected.z > 1) {
      onScreenPos(null);
    } else {
      onScreenPos({ x, y });
    }
  });

  return null;
}

// ─── Main Globe Scene ─────────────────────────────────────────────────────
interface GlobeSceneProps {
  artists: Artist[];
  isLoading: boolean;
}

export function GlobeScene({ artists, isLoading }: GlobeSceneProps) {
  const [hoveredArtist, setHoveredArtist] = useState<Artist | null>(null);
  const [hoveredPosition, setHoveredPosition] = useState<THREE.Vector3 | null>(
    null,
  );
  const [screenPos, setScreenPos] = useState<{ x: number; y: number } | null>(
    null,
  );
  const [isInteracting, setIsInteracting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleHover = useCallback(
    (artist: Artist | null, position: THREE.Vector3 | null) => {
      setHoveredArtist(artist);
      setHoveredPosition(position);
    },
    [],
  );

  const year = hoveredArtist ? Number(hoveredArtist.birthYear) : 0;
  const tooltipColor = hoveredArtist ? getEraColor(year) : "#fff";

  return (
    <div ref={containerRef} className="relative w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45, near: 0.1, far: 1000 }}
        style={{ background: "transparent" }}
        onPointerDown={() => setIsInteracting(true)}
        onPointerUp={() => setIsInteracting(false)}
        onPointerLeave={() => setIsInteracting(false)}
      >
        {/* Lighting */}
        <ambientLight intensity={0.35} color="#334466" />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.4}
          color="#7fb8ff"
          castShadow
        />
        <pointLight position={[-5, -3, -5]} intensity={0.5} color="#0d4a8a" />
        <pointLight position={[0, 8, 0]} intensity={0.3} color="#ffffff" />

        <StarField />

        {!isLoading && (
          <GlobeGroup
            artists={artists}
            hoveredArtist={hoveredArtist}
            onHover={handleHover}
            isUserInteracting={isInteracting}
          />
        )}

        {isLoading && (
          <group>
            <GlobeSphere />
            <AtmosphereGlow />
            <GlobeGrid />
          </group>
        )}

        <ScreenPositionTracker
          worldPosition={hoveredPosition}
          onScreenPos={setScreenPos}
        />

        <OrbitControls
          enablePan={false}
          minDistance={3}
          maxDistance={12}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.4}
          zoomSpeed={0.7}
          onStart={() => setIsInteracting(true)}
          onEnd={() => setTimeout(() => setIsInteracting(false), 300)}
        />
      </Canvas>

      {/* Tooltip overlay */}
      {hoveredArtist && screenPos && (
        <ArtistTooltip
          artist={hoveredArtist}
          screenPos={screenPos}
          accentColor={tooltipColor}
        />
      )}
    </div>
  );
}

// ─── Artist Tooltip ────────────────────────────────────────────────────────
interface ArtistTooltipProps {
  artist: Artist;
  screenPos: { x: number; y: number };
  accentColor: string;
}

function ArtistTooltip({ artist, screenPos, accentColor }: ArtistTooltipProps) {
  const year = Number(artist.birthYear);
  const eraLabel = getEraLabel(year);

  // Auto-reposition to stay in viewport
  const offsetX = screenPos.x > window.innerWidth * 0.7 ? -240 : 20;
  const offsetY = screenPos.y > window.innerHeight * 0.7 ? -140 : 10;

  return (
    <div
      className="absolute pointer-events-none z-50 animate-fade-in"
      style={{
        left: screenPos.x + offsetX,
        top: screenPos.y + offsetY,
        transform: "none",
      }}
    >
      <div
        className="rounded-lg overflow-hidden backdrop-blur-md"
        style={{
          background: "rgba(8, 14, 30, 0.92)",
          border: `1px solid ${accentColor}55`,
          boxShadow: `0 0 30px ${accentColor}30, 0 4px 24px rgba(0,0,0,0.5)`,
          minWidth: 200,
        }}
      >
        {/* Color accent top bar */}
        <div
          className="h-0.5 w-full"
          style={{
            background: `linear-gradient(90deg, ${accentColor}, transparent)`,
          }}
        />
        <div className="p-4">
          <div className="font-display text-white text-lg leading-tight mb-1">
            {artist.name}
          </div>
          <div className="flex items-center gap-2 mb-2.5">
            <span
              className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{
                background: `${accentColor}20`,
                color: accentColor,
                border: `1px solid ${accentColor}40`,
              }}
            >
              {artist.genre}
            </span>
            <span
              className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{
                background: "rgba(255,255,255,0.07)",
                color: "rgba(255,255,255,0.5)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {eraLabel}
            </span>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-white/60">
              <svg
                className="w-3 h-3 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-label="Location"
                role="img"
              >
                <title>Location</title>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>{artist.birthplace}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/60">
              <svg
                className="w-3 h-3 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-label="Calendar"
                role="img"
              >
                <title>Calendar</title>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>Born {year}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getEraLabel(year: number): string {
  if (year < 1940) return "Early 20th Century";
  if (year < 1970) return "Mid-Century";
  if (year < 1990) return "Late 20th Century";
  if (year < 2020) return "Contemporary";
  return "New Generation";
}
