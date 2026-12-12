import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { createRng, range } from "./ancient-city/prng";

const { fontFamily: serifFont } = loadCormorant("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["500", "600"],
  subsets: ["latin"],
});

const BRICK_MAIN = "#B8553B";
const BRICK_DARK = "#8E3B2A";
const BRICK_TRIM = "#D9825A";
const GOLD = "#F6C85F";

/**
 * 3D corner votive stupa with stepped base, hemispherical dome, and brass spire.
 */
const VotiveStupa: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.6, 0.7, 1.6]} />
      <meshStandardMaterial color={BRICK_DARK} roughness={0.85} />
    </mesh>
    <mesh position={[0, 0.75, 0]} castShadow>
      <boxGeometry args={[1.76, 0.14, 1.76]} />
      <meshStandardMaterial color={BRICK_TRIM} roughness={0.78} />
    </mesh>
    <mesh position={[0, 1.15, 0]} castShadow>
      <cylinderGeometry args={[0.56, 0.68, 0.72, 24]} />
      <meshStandardMaterial color={BRICK_MAIN} roughness={0.82} />
    </mesh>
    <mesh position={[0, 1.5, 0]} castShadow>
      <sphereGeometry args={[0.56, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color={BRICK_TRIM} roughness={0.76} />
    </mesh>
    <mesh position={[0, 2.2, 0]}>
      <cylinderGeometry args={[0.04, 0.08, 0.45, 12]} />
      <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.25} />
    </mesh>
    <mesh position={[0, 2.42, 0]}>
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshStandardMaterial color="#FEF08A" metalness={0.7} roughness={0.2} emissive="#F59E0B" emissiveIntensity={0.4} />
    </mesh>
  </group>
);

/**
 * Grand 3D stepped red-brick Sariputta Stupa of Nalanda.
 */
const SariputtaStupa3D: React.FC = () => {
  const stepPositions = useMemo(() => Array.from({ length: 12 }, (_, i) => i), []);
  const nicheOffsets = [-3.2, -1.6, 1.6, 3.2];

  return (
    <group position={[0, 0, 0]}>
      {/* Tier 1: Monumental base plinth */}
      <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.4, 1.8, 9.4]} />
        <meshStandardMaterial color={BRICK_MAIN} roughness={0.86} />
      </mesh>
      <mesh position={[0, 1.88, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.75, 0.22, 9.75]} />
        <meshStandardMaterial color={BRICK_TRIM} roughness={0.78} />
      </mesh>

      {/* Recessed arched niches along front & sides */}
      {nicheOffsets.map((nx) => (
        <React.Fragment key={nx}>
          <mesh position={[nx, 0.8, 4.72]}>
            <boxGeometry args={[0.72, 1.15, 0.16]} />
            <meshStandardMaterial color="#4A1E17" roughness={0.95} />
          </mesh>
          <mesh position={[nx, 0.8, -4.72]}>
            <boxGeometry args={[0.72, 1.15, 0.16]} />
            <meshStandardMaterial color="#4A1E17" roughness={0.95} />
          </mesh>
          <mesh position={[4.72, 0.8, nx]}>
            <boxGeometry args={[0.16, 1.15, 0.72]} />
            <meshStandardMaterial color="#4A1E17" roughness={0.95} />
          </mesh>
          <mesh position={[-4.72, 0.8, nx]}>
            <boxGeometry args={[0.16, 1.15, 0.72]} />
            <meshStandardMaterial color="#4A1E17" roughness={0.95} />
          </mesh>
        </React.Fragment>
      ))}

      {/* 4 Corner Votive Stupas on Tier 1 */}
      <VotiveStupa position={[-3.7, 1.98, 3.7]} scale={0.95} />
      <VotiveStupa position={[3.7, 1.98, 3.7]} scale={0.95} />
      <VotiveStupa position={[-3.7, 1.98, -3.7]} scale={0.95} />
      <VotiveStupa position={[3.7, 1.98, -3.7]} scale={0.95} />

      {/* Tier 2 */}
      <mesh position={[0, 2.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 1.8, 6.4]} />
        <meshStandardMaterial color={BRICK_DARK} roughness={0.86} />
      </mesh>
      <mesh position={[0, 3.88, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.72, 0.22, 6.72]} />
        <meshStandardMaterial color={BRICK_TRIM} roughness={0.76} />
      </mesh>

      {/* Tier 3: Upper sanctum platform */}
      <mesh position={[0, 4.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.1, 1.5, 4.1]} />
        <meshStandardMaterial color={BRICK_MAIN} roughness={0.84} />
      </mesh>
      <mesh position={[0, 5.58, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.38, 0.2, 4.38]} />
        <meshStandardMaterial color={BRICK_TRIM} roughness={0.74} />
      </mesh>

      {/* Grand central stepped stairway on +Z face */}
      {stepPositions.map((i) => {
        const y = 0.24 + i * 0.44;
        const z = 7.4 - i * 0.44;
        return (
          <mesh key={i} position={[0, y / 2, z]} castShadow receiveShadow>
            <boxGeometry args={[2.3, y, 0.56]} />
            <meshStandardMaterial color={i % 2 === 0 ? BRICK_TRIM : BRICK_MAIN} roughness={0.82} />
          </mesh>
        );
      })}
      {/* Stairway balustrades */}
      <mesh position={[-1.25, 2.6, 5.1]} rotation={[Math.atan2(5.4, 5.4), 0, 0]} castShadow>
        <boxGeometry args={[0.28, 0.5, 7.2]} />
        <meshStandardMaterial color={BRICK_DARK} roughness={0.84} />
      </mesh>
      <mesh position={[1.25, 2.6, 5.1]} rotation={[Math.atan2(5.4, 5.4), 0, 0]} castShadow>
        <boxGeometry args={[0.28, 0.5, 7.2]} />
        <meshStandardMaterial color={BRICK_DARK} roughness={0.84} />
      </mesh>

      {/* Central hemispherical dome (anda) */}
      <mesh position={[0, 5.68, 0]} castShadow>
        <sphereGeometry args={[1.65, 36, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={BRICK_MAIN} roughness={0.75} />
      </mesh>
      {/* Harmika box */}
      <mesh position={[0, 7.42, 0]} castShadow>
        <boxGeometry args={[1.05, 0.42, 1.05]} />
        <meshStandardMaterial color={BRICK_TRIM} roughness={0.7} />
      </mesh>
      {/* Brass chattravali umbrella spire */}
      <mesh position={[0, 8.25, 0]}>
        <cylinderGeometry args={[0.06, 0.1, 1.35, 16]} />
        <meshStandardMaterial color={GOLD} metalness={0.88} roughness={0.22} />
      </mesh>
      {[8.05, 8.38, 8.68].map((hy, idx) => (
        <mesh key={hy} position={[0, hy, 0]}>
          <cylinderGeometry args={[0.58 - idx * 0.14, 0.62 - idx * 0.14, 0.08, 24]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.88}
            roughness={0.2}
            emissive="#F59E0B"
            emissiveIntensity={0.25}
          />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Flanking 3D monastic cloister (Vihara) with colonnade arches and warm interior glow.
 */
const MonasticVihara3D: React.FC<{ position: [number, number, number]; rotationY?: number }> = ({
  position,
  rotationY = 0,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Main masonry wing */}
    <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
      <boxGeometry args={[12.5, 2.9, 2.6]} />
      <meshStandardMaterial color={BRICK_DARK} roughness={0.88} />
    </mesh>
    {/* Cornice roof ledge */}
    <mesh position={[0, 3.0, 0]} castShadow receiveShadow>
      <boxGeometry args={[12.85, 0.24, 2.9]} />
      <meshStandardMaterial color={BRICK_TRIM} roughness={0.78} />
    </mesh>
    {/* Pillared verandah openings with glowing warm study lamps inside */}
    {[-4.8, -3.2, -1.6, 0, 1.6, 3.2, 4.8].map((px, i) => (
      <group key={px} position={[px, 0, 1.32]}>
        <mesh position={[0, 1.0, 0]}>
          <boxGeometry args={[1.05, 1.85, 0.22]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#F59E0B" : "#4A1E17"}
            emissive={i % 2 === 0 ? "#F59E0B" : "#000000"}
            emissiveIntensity={i % 2 === 0 ? 0.85 : 0}
            roughness={0.6}
          />
        </mesh>
        <mesh position={[-0.68, 1.1, 0.14]} castShadow>
          <cylinderGeometry args={[0.14, 0.17, 2.2, 12]} />
          <meshStandardMaterial color={BRICK_TRIM} roughness={0.82} />
        </mesh>
      </group>
    ))}
  </group>
);

/**
 * Stylized 3D Bodhi / banyan tree with organic clustered canopy.
 */
const Tree3D: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 1.2, 0]} castShadow>
      <cylinderGeometry args={[0.24, 0.38, 2.4, 12]} />
      <meshStandardMaterial color="#5C3A21" roughness={0.95} />
    </mesh>
    <mesh position={[0, 3.1, 0]} castShadow>
      <dodecahedronGeometry args={[1.65, 1]} />
      <meshStandardMaterial color="#2D6A43" roughness={0.9} />
    </mesh>
    <mesh position={[-1.0, 2.65, 0.45]} castShadow>
      <dodecahedronGeometry args={[1.15, 1]} />
      <meshStandardMaterial color="#3F8250" roughness={0.9} />
    </mesh>
    <mesh position={[1.05, 2.75, -0.35]} castShadow>
      <dodecahedronGeometry args={[1.2, 1]} />
      <meshStandardMaterial color="#235436" roughness={0.9} />
    </mesh>
    <mesh position={[0.2, 4.15, 0.25]} castShadow>
      <dodecahedronGeometry args={[1.0, 1]} />
      <meshStandardMaterial color="#76AB59" roughness={0.88} />
    </mesh>
  </group>
);

/**
 * Inner Three.js scene — 100% deterministic, driven solely by `useCurrentFrame()`.
 */
const NalandaScene3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Sweeping orbital crane camera revealing full stupa, stairs, viharas & lotus pond
  const angle = interpolate(progress, [0, 1], [-0.46, 0.42]);
  const radius = interpolate(progress, [0, 1], [27.5, 21.5]);
  const camX = Math.sin(angle) * radius;
  const camZ = Math.cos(angle) * radius;
  const camY = interpolate(progress, [0, 1], [6.2, 9.4]);

  // Deterministic floating golden firefly / pollen particles swirling around the stupa
  const motes = useMemo(() => {
    const rng = createRng(427);
    return Array.from({ length: 68 }, () => ({
      radius: range(rng, 4.8, 14.5),
      angle: range(rng, 0, Math.PI * 2),
      baseY: range(rng, 1.0, 9.0),
      speed: range(rng, 0.004, 0.012),
      bobFreq: range(rng, 0.04, 0.09),
      phase: range(rng, 0, Math.PI * 2),
      size: range(rng, 0.032, 0.068),
    }));
  }, []);

  // Floating lotus blooms on the foreground reflecting pond
  const lotuses = useMemo(
    () => [
      [-3.8, 10.6],
      [-2.1, 11.8],
      [-0.4, 10.4],
      [1.8, 11.4],
      [3.5, 10.8],
      [-5.2, 11.5],
      [5.1, 11.2],
    ],
    [],
  );

  return (
    <>
      {/* Warm golden sky backdrop & atmospheric fog */}
      <color attach="background" args={["#1A2742"]} />
      <fog attach="fog" args={["#2B334E", 24, 62]} />

      {/* Camera positioned deterministically each frame */}
      <CameraRig x={camX} y={camY} z={camZ} lookY={3.2} />

      {/* Studio-grade three-point golden-hour lighting */}
      <ambientLight intensity={0.42} color="#CFE3FF" />
      <hemisphereLight args={["#93C5FD", "#5C2F1E", 0.65]} />
      <directionalLight
        position={[14, 18, 10]}
        intensity={2.4}
        color="#FFE4B5"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight position={[-12, 8, -14]} intensity={0.95} color="#38BDF8" />
      <pointLight position={[0, 8.8, 0]} intensity={2.2} distance={18} color="#FBBF24" />

      {/* Glowing golden sun/moon orb behind the stupa */}
      <mesh position={[0, 7.2, -32]}>
        <sphereGeometry args={[4.4, 32, 32]} />
        <meshBasicMaterial color="#FDE68A" />
      </mesh>

      {/* Lush green monastic ground plateau */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color="#3B6342" roughness={0.96} />
      </mesh>

      {/* Sandstone ceremonial courtyard pathway leading to stupa stairs */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 6.2]} receiveShadow>
        <planeGeometry args={[3.4, 11.2]} />
        <meshStandardMaterial color="#D4A373" roughness={0.85} />
      </mesh>

      {/* Reflective foreground lotus pond */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 12.2]} receiveShadow>
        <planeGeometry args={[18, 6.2]} />
        <meshStandardMaterial
          color="#1E607A"
          metalness={0.72}
          roughness={0.18}
        />
      </mesh>
      {/* Stone pond curb */}
      <mesh position={[0, 0.14, 9.05]} receiveShadow castShadow>
        <boxGeometry args={[18.5, 0.28, 0.45]} />
        <meshStandardMaterial color="#C89B74" roughness={0.85} />
      </mesh>

      {/* 3D floating lily pads & pink lotus blooms */}
      {lotuses.map(([lx, lz], i) => {
        const bob = Math.sin(frame * 0.06 + i * 1.1) * 0.04;
        return (
          <group key={i} position={[lx, 0.06 + bob, lz]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.42, 16]} />
              <meshStandardMaterial color="#2D6A43" roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.1, 0]}>
              <dodecahedronGeometry args={[0.16, 0]} />
              <meshStandardMaterial color="#F4A4B8" roughness={0.5} emissive="#F472B6" emissiveIntensity={0.18} />
            </mesh>
          </group>
        );
      })}

      {/* Grand central 3D Sariputta Stupa */}
      <SariputtaStupa3D />

      {/* Symmetric flanking Monastic Viharas */}
      <MonasticVihara3D position={[-11.8, 0, -1.5]} rotationY={Math.PI / 2 - 0.18} />
      <MonasticVihara3D position={[11.8, 0, -1.5]} rotationY={-Math.PI / 2 + 0.18} />

      {/* Framing 3D Bodhi trees */}
      <Tree3D position={[-7.8, 0, 5.8]} scale={1.08} />
      <Tree3D position={[7.8, 0, 5.8]} scale={1.0} />
      <Tree3D position={[-9.5, 0, -8.5]} scale={1.32} />
      <Tree3D position={[9.5, 0, -8.5]} scale={1.26} />
      <Tree3D position={[-14.5, 0, 6.2]} scale={1.18} />
      <Tree3D position={[14.5, 0, 6.2]} scale={1.15} />

      {/* Deterministic swirling golden dust / firefly motes */}
      {motes.map((m, i) => {
        const a = m.angle + frame * m.speed;
        const x = Math.cos(a) * m.radius;
        const z = Math.sin(a) * m.radius;
        const y = m.baseY + Math.sin(frame * m.bobFreq + m.phase) * 0.45;
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[m.size, 8, 8]} />
            <meshBasicMaterial color="#FEF08A" />
          </mesh>
        );
      })}
    </>
  );
};

/**
 * Updates Three.js camera deterministically every frame (no useFrame()).
 */
const CameraRig: React.FC<{ x: number; y: number; z: number; lookY: number }> = ({
  x,
  y,
  z,
  lookY,
}) => {
  const { camera } = useThree();
  camera.position.set(x, y, z);
  camera.lookAt(0, lookY, 0);
  camera.updateProjectionMatrix();
  return null;
};

export const Nalanda3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 20, stiffness: 135, mass: 0.85 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0F17" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 40, near: 0.1, far: 120, position: [0, 6, 20] }}
      >
        <NalandaScene3D />
      </ThreeCanvas>

      {/* Subtle cinematic vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(11,15,23,0) 56%, rgba(11,15,23,0.62) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Crisp minimal HUD overlay */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 68,
          right: 68,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          transform: `translateY(${interpolate(titleSpring, [0, 1], [-24, 0])}px)`,
          opacity: interpolate(titleSpring, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
          pointerEvents: "none",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.28em",
              color: "#38BDF8",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            3D Procedural Orbit • c. 427 CE
          </div>
          <h1
            style={{
              margin: 0,
              fontFamily: serifFont,
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.0,
              color: "#FFFDF7",
              textShadow: "0 6px 24px rgba(11, 15, 23, 0.72)",
            }}
          >
            Nalanda University
          </h1>
        </div>

        <div
          style={{
            background: "rgba(11, 15, 23, 0.68)",
            border: "1px solid rgba(245, 158, 11, 0.42)",
            borderRadius: 6,
            padding: "10px 18px",
            fontFamily: bodyFont,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.18em",
            color: "#FDE68A",
            textTransform: "uppercase",
          }}
        >
          Three.js + R3F • 1080p 3D
        </div>
      </div>
    </AbsoluteFill>
  );
};
