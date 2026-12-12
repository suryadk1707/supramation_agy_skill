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

const { fontFamily: serifFont } = loadCormorant("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["500", "600"],
  subsets: ["latin"],
});

const HERO_COLOR = "#D97757";
const SILVER_WHITE = "#EBEBEB";
const SILVER_MID = "#8A8A8A";
const SILVER_DARK = "#262626";
const DEEP_BLACK = "#0A0A0A";

/**
 * Deterministic Three.js camera rig (no useFrame()).
 */
const CameraRig: React.FC<{
  pos: [number, number, number];
  look: [number, number, number];
  fov?: number;
}> = ({ pos, look, fov = 48 }) => {
  const { camera } = useThree();
  camera.position.set(pos[0], pos[1], pos[2]);
  if ("fov" in camera && typeof camera.fov === "number") {
    camera.fov = fov;
  }
  camera.lookAt(look[0], look[1], look[2]);
  camera.updateProjectionMatrix();
  return null;
};

/**
 * Period 1930s figure (head, fedora/cloche hat, tailored coat, articulated limbs).
 * Walks along a real route with stride phase synced directly to travel progress.
 */
const PeriodFigure: React.FC<{
  position: [number, number, number];
  rotationY: number;
  stride: number;
  coatColor: string;
  hatColor: string;
  isHero?: boolean;
}> = ({ position, rotationY, stride, coatColor, hatColor, isHero = false }) => {
  const legSwing = Math.sin(stride) * 0.42;
  const armSwing = -Math.sin(stride) * 0.34;
  const bob = Math.abs(Math.cos(stride)) * 0.04;

  return (
    <group position={[position[0], position[1] + bob, position[2]]} rotation={[0, rotationY, 0]}>
      {/* Head */}
      <mesh position={[0, 1.62, 0]} castShadow>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial color={isHero ? "#D8D8D8" : "#A6A6A6"} roughness={0.65} />
      </mesh>
      {/* 1930s Fedora Hat brim & crown */}
      <mesh position={[0, 1.72, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.29, 0.035, 24]} />
        <meshStandardMaterial color={hatColor} roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.81, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.16, 0.16, 20]} />
        <meshStandardMaterial color={hatColor} roughness={0.55} />
      </mesh>

      {/* Tailored 1930s overcoat torso */}
      <mesh position={[0, 1.12, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.34, 0.78, 16]} />
        <meshStandardMaterial color={coatColor} roughness={isHero ? 0.52 : 0.72} metalness={isHero ? 0.12 : 0.08} />
      </mesh>
      {/* Broad shoulders */}
      <mesh position={[0, 1.44, 0]} castShadow>
        <boxGeometry args={[0.54, 0.14, 0.28]} />
        <meshStandardMaterial color={coatColor} roughness={0.6} />
      </mesh>

      {/* Left Arm */}
      <group position={[-0.31, 1.38, 0]} rotation={[armSwing, 0, 0.08]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.055, 0.56, 12]} />
          <meshStandardMaterial color={coatColor} roughness={0.68} />
        </mesh>
      </group>
      {/* Right Arm */}
      <group position={[0.31, 1.38, 0]} rotation={[-armSwing, 0, -0.08]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.055, 0.56, 12]} />
          <meshStandardMaterial color={coatColor} roughness={0.68} />
        </mesh>
      </group>

      {/* Left Leg */}
      <group position={[-0.12, 0.74, 0]} rotation={[legSwing, 0, 0]}>
        <mesh position={[0, -0.36, 0]} castShadow>
          <cylinderGeometry args={[0.085, 0.065, 0.72, 12]} />
          <meshStandardMaterial color={DEEP_BLACK} roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.71, 0.06]}>
          <boxGeometry args={[0.11, 0.07, 0.24]} />
          <meshStandardMaterial color="#050505" roughness={0.35} />
        </mesh>
      </group>
      {/* Right Leg */}
      <group position={[0.12, 0.74, 0]} rotation={[-legSwing, 0, 0]}>
        <mesh position={[0, -0.36, 0]} castShadow>
          <cylinderGeometry args={[0.085, 0.065, 0.72, 12]} />
          <meshStandardMaterial color={DEEP_BLACK} roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.71, 0.06]}>
          <boxGeometry args={[0.11, 0.07, 0.24]} />
          <meshStandardMaterial color="#050505" roughness={0.35} />
        </mesh>
      </group>

      {/* Subtle hero spotlight aura on the floor right beneath the hero */}
      {isHero && (
        <mesh position={[0, 0.02 - bob, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.52, 0.66, 32]} />
          <meshBasicMaterial color={HERO_COLOR} transparent opacity={0.45} />
        </mesh>
      )}
    </group>
  );
};

/**
 * Art Deco fluted marble & chrome column with stepped plinth and capital.
 */
const ArtDecoColumn: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    {/* Black marble plinth */}
    <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.38, 0.9, 1.38]} />
      <meshStandardMaterial color="#141414" roughness={0.18} metalness={0.45} />
    </mesh>
    {/* Chrome trim collar */}
    <mesh position={[0, 0.95, 0]}>
      <boxGeometry args={[1.18, 0.14, 1.18]} />
      <meshStandardMaterial color={SILVER_WHITE} roughness={0.15} metalness={0.92} />
    </mesh>
    {/* Fluted shaft */}
    <mesh position={[0, 4.1, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.48, 0.56, 6.2, 16]} />
      <meshStandardMaterial color="#C8C8C8" roughness={0.28} metalness={0.25} />
    </mesh>
    {/* Stepped Art Deco chrome capital */}
    <mesh position={[0, 7.25, 0]}>
      <boxGeometry args={[1.14, 0.2, 1.14]} />
      <meshStandardMaterial color={SILVER_WHITE} roughness={0.15} metalness={0.9} />
    </mesh>
    <mesh position={[0, 7.5, 0]}>
      <boxGeometry args={[1.42, 0.28, 1.42]} />
      <meshStandardMaterial color="#202020" roughness={0.25} metalness={0.5} />
    </mesh>
    {/* Warm white Art Deco sconce mounted on inner face */}
    <mesh position={[position[0] < 0 ? 0.52 : -0.52, 4.4, 0]}>
      <boxGeometry args={[0.14, 1.1, 0.22]} />
      <meshBasicMaterial color="#FFFFFF" />
    </mesh>
  </group>
);

/**
 * Tiered Art Deco chrome & white-lamp chandelier suspended at center ceiling.
 */
const ArtDecoChandelier: React.FC = () => (
  <group position={[0, 6.7, -2]}>
    <mesh position={[0, 1.0, 0]}>
      <cylinderGeometry args={[0.08, 0.08, 1.6, 12]} />
      <meshStandardMaterial color={SILVER_WHITE} metalness={0.95} roughness={0.12} />
    </mesh>
    {[
      { y: 0.35, r: 2.3, h: 0.24 },
      { y: 0.0, r: 1.55, h: 0.24 },
      { y: -0.32, r: 0.9, h: 0.22 },
    ].map((tier, idx) => (
      <group key={idx} position={[0, tier.y, 0]}>
        <mesh>
          <cylinderGeometry args={[tier.r, tier.r * 0.92, tier.h, 32]} />
          <meshStandardMaterial color="#D8D8D8" metalness={0.92} roughness={0.16} />
        </mesh>
        <mesh position={[0, -0.06, 0]}>
          <torusGeometry args={[tier.r * 0.96, 0.065, 12, 36]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      </group>
    ))}
    {/* Soft translucent bloom halo right around chandelier */}
    <mesh position={[0, -0.1, 0]}>
      <sphereGeometry args={[2.1, 24, 24]} />
      <meshBasicMaterial color="#FFFFFF" transparent opacity={0.045} depthWrite={false} />
    </mesh>
  </group>
);

/**
 * Full 3D MGM Silver B&W Lobby scene (100% deterministic via useCurrentFrame()).
 */
const LobbyScene3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Signature shot choreography:
  // Shot 1 (0-135f): Eye-height wide symmetrical dolly into grand lobby
  // Shot 2 (135-225f): Low tracking angle gliding beside hero
  // Shot 3 (225-300f): High overhead shot on concentric floor rings, figures as chess pieces
  let camPos: [number, number, number];
  let camLook: [number, number, number];
  let fov = 50;

  if (frame < 135) {
    const t = interpolate(frame, [0, 135], [0, 1], {
      easing: Easing.bezier(0.25, 0.85, 0.35, 1),
    });
    camPos = [0, 2.05, interpolate(t, [0, 1], [15.5, 9.2])];
    camLook = [0, 3.05, -14];
    fov = 52;
  } else if (frame < 225) {
    const t = interpolate(frame, [135, 225], [0, 1], {
      easing: Easing.bezier(0.3, 0.8, 0.3, 1),
    });
    camPos = [
      interpolate(t, [0, 1], [-4.2, -3.4]),
      interpolate(t, [0, 1], [1.65, 2.15]),
      interpolate(t, [0, 1], [6.8, 0.5]),
    ];
    camLook = [0, 1.55, interpolate(t, [0, 1], [-2.5, -6.5])];
    fov = 46;
  } else {
    const t = interpolate(frame, [225, durationInFrames], [0, 1], {
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    camPos = [0.01, interpolate(t, [0, 1], [11.8, 13.5]), interpolate(t, [0, 1], [1.2, -0.5])];
    camLook = [0, 0, -2.0];
    fov = 56;
  }

  const isOverhead = frame >= 225;

  // Glossy black-and-white marble checkerboard floor tiles
  const tiles = useMemo(() => {
    const arr: Array<{ x: number; z: number; white: boolean }> = [];
    for (let ix = -5; ix <= 5; ix++) {
      for (let iz = -8; iz <= 8; iz++) {
        arr.push({
          x: ix * 2.0,
          z: iz * 2.0,
          white: (ix + iz) % 2 === 0,
        });
      }
    }
    return arr;
  }, []);

  // Column row coordinates
  const columnRows = [-10, -5, 0, 5, 10];

  // Real route progress for all 5 period figures (NO walking in place!)
  const p = interpolate(frame, [0, durationInFrames], [0, 1]);
  const heroZ = interpolate(p, [0, 1], [8.5, -5.2]);

  return (
    <>
      <color attach="background" args={[DEEP_BLACK]} />
      <fog attach="fog" args={[DEEP_BLACK, 18, 38]} />
      <CameraRig pos={camPos} look={camLook} fov={fov} />

      {/* 1930s William Daniels studio silver lighting: deep blacks, bright shafts */}
      <ambientLight intensity={0.2} color="#FFFFFF" />
      <directionalLight
        position={[9, 14, 4]}
        intensity={2.4}
        color="#FFFFFF"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[0, 6.2, -2]} intensity={3.2} distance={22} color="#FFFFFF" />
      <pointLight position={[0, 4.2, -13]} intensity={2.4} distance={14} color="#F2F2F2" />
      <directionalLight position={[-10, 6, 8]} intensity={0.45} color="#DCDCDC" />

      {/* Glossy B&W Checkerboard Marble Floor */}
      {tiles.map((t, i) => (
        <mesh
          key={i}
          position={[t.x, 0, t.z]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[1.98, 1.98]} />
          <meshStandardMaterial
            color={t.white ? "#E2E2E2" : "#0D0D0D"}
            roughness={t.white ? 0.16 : 0.12}
            metalness={0.55}
          />
        </mesh>
      ))}

      {/* Concentric Art Deco brass/chrome rings inlaid into center floor (hero overhead shot!) */}
      {[1.6, 2.8, 4.0].map((r, i) => (
        <mesh key={r} position={[0, 0.015, -2]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r, r + 0.14, 64]} />
          <meshStandardMaterial
            color={i === 0 ? "#F5F5F5" : "#A0A0A0"}
            metalness={0.95}
            roughness={0.14}
          />
        </mesh>
      ))}

      {/* Coffered Art Deco Ceiling with stepped chrome beams (cut away in overhead chess-piece shot) */}
      {!isOverhead && (
        <>
          <mesh position={[0, 8.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[24, 36]} />
            <meshStandardMaterial color="#181818" roughness={0.65} />
          </mesh>
          {columnRows.map((rz) => (
            <mesh key={`beam-${rz}`} position={[0, 7.65, rz]}>
              <boxGeometry args={[22, 0.38, 0.9]} />
              <meshStandardMaterial color="#2D2D2D" roughness={0.35} metalness={0.65} />
            </mesh>
          ))}
        </>
      )}

      {/* Side marble walls */}
      <mesh position={[-9.8, 4.0, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[36, 8.2]} />
        <meshStandardMaterial color="#161616" roughness={0.45} metalness={0.3} />
      </mesh>
      <mesh position={[9.8, 4.0, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[36, 8.2]} />
        <meshStandardMaterial color="#161616" roughness={0.45} metalness={0.3} />
      </mesh>

      {/* Grand Symmetrical Art Deco Back Wall & Sunburst Arched Portal */}
      <mesh position={[0, 4.0, -15.5]} receiveShadow>
        <planeGeometry args={[22, 8.5]} />
        <meshStandardMaterial color="#1A1A1A" roughness={0.4} metalness={0.35} />
      </mesh>
      {/* Glowing portal arch */}
      <mesh position={[0, 2.5, -15.2]}>
        <boxGeometry args={[4.4, 5.0, 0.2]} />
        <meshBasicMaterial color="#EBEBEB" />
      </mesh>
      {/* Stepped chrome frame around portal */}
      {[5.1, 5.9, 6.7].map((w, i) => (
        <mesh key={w} position={[0, 2.5 + i * 0.35, -15.25 - i * 0.08]}>
          <boxGeometry args={[w, 5.2 + i * 0.65, 0.14]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#888888" : "#222222"} metalness={0.85} roughness={0.22} />
        </mesh>
      ))}

      {/* Fluted Art Deco Columns marching symmetrically into depth */}
      {columnRows.map((cz) => (
        <React.Fragment key={cz}>
          <ArtDecoColumn position={[-5.8, 0, cz]} />
          <ArtDecoColumn position={[5.8, 0, cz]} />
        </React.Fragment>
      ))}

      {/* Tiered Art Deco Chandelier (cut away during overhead ring shot) */}
      {!isOverhead && <ArtDecoChandelier />}

      {/* Dramatic Diagonal Silver Light Shaft from one high clerestory source */}
      <mesh position={[2.8, 4.6, -1.5]} rotation={[0, 0, 0.48]}>
        <coneGeometry args={[4.2, 13.5, 24, 1, true]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.07} depthWrite={false} />
      </mesh>

      {/* Hero figure in selective color (#D97757) walking center aisle toward portal */}
      <PeriodFigure
        position={[0, 0, heroZ]}
        rotationY={Math.PI}
        stride={frame * 0.22}
        coatColor={HERO_COLOR}
        hatColor="#1A1A1A"
        isHero
      />

      {/* 4 B&W supporting period figures walking real floor routes */}
      <PeriodFigure
        position={[-3.2, 0, interpolate(p, [0, 1], [-8.2, 6.4])]}
        rotationY={0}
        stride={frame * 0.19 + 0.8}
        coatColor={SILVER_DARK}
        hatColor="#0E0E0E"
      />
      <PeriodFigure
        position={[3.4, 0, interpolate(p, [0, 1], [6.2, -7.8])]}
        rotationY={Math.PI}
        stride={frame * 0.2 + 2.1}
        coatColor={SILVER_MID}
        hatColor="#141414"
      />
      <PeriodFigure
        position={[interpolate(p, [0, 1], [-4.5, 4.2]), 0, -4.4]}
        rotationY={Math.PI / 2}
        stride={frame * 0.18 + 1.4}
        coatColor="#404040"
        hatColor="#0A0A0A"
      />
      <PeriodFigure
        position={[interpolate(p, [0, 1], [4.4, -4.0]), 0, 1.8]}
        rotationY={-Math.PI / 2}
        stride={frame * 0.21 + 3.2}
        coatColor="#B0B0B0"
        hatColor="#181818"
      />
    </>
  );
};

export const MGMSilverLobby: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - 16,
    fps,
    config: { damping: 22, stiffness: 135, mass: 0.9 },
  });

  // Deterministic film grain seed changing gently every frame (~±3% subtle silver grain)
  const grainSeed = (frame % 24) + 1;

  return (
    <AbsoluteFill style={{ backgroundColor: DEEP_BLACK }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 50, near: 0.1, far: 80, position: [0, 2.05, 15.5] }}
      >
        <LobbyScene3D />
      </ThreeCanvas>

      {/* Subtle 1930s silver gelatin film grain (±3% opacity) */}
      <svg
        viewBox="0 0 1920 1080"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.055,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      >
        <filter id="silverGrain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
            seed={grainSeed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#silverGrain)" />
      </svg>

      {/* Classic deep-black silver halation vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 48%, rgba(0,0,0,0.68) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Crisp Art Deco chrome title overlay */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 68,
          right: 68,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          transform: `translateY(${interpolate(titleSpring, [0, 1], [-22, 0])}px)`,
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
              letterSpacing: "0.34em",
              color: "#CFCFCF",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            Studio Silver • 1934
          </div>
          <h1
            style={{
              margin: 0,
              fontFamily: serifFont,
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "0.1em",
              color: "#F5F5F5",
              textShadow: "0 4px 18px rgba(0,0,0,0.85)",
            }}
          >
            THE GRAND LOBBY
          </h1>
        </div>

        <div
          style={{
            border: "1px solid rgba(255,255,255,0.35)",
            background: "rgba(10,10,10,0.68)",
            padding: "10px 18px",
            fontFamily: bodyFont,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "0.24em",
            color: "#EAEAEA",
            textTransform: "uppercase",
          }}
        >
          MGM Silver B&amp;W • 3D
        </div>
      </div>
    </AbsoluteFill>
  );
};
