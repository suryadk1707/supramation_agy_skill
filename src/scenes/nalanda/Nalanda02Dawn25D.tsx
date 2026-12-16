import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { createRng, range } from "../ancient-city/prng";
import { BirdFlock } from "../ancient-city/Atmosphere";
import { DistantHills } from "../ancient-city/CityArchitecture";

/**
 * Hand-painted cumulus cloud drifting slowly right (GhibliCloud).
 */
export const GhibliCloud: React.FC<{
  x: number;
  y: number;
  scale?: number;
  seed: number;
  opacity?: number;
}> = ({ x, y, scale = 1, seed, opacity = 0.94 }) => {
  const puffs = useMemo(() => {
    const rng = createRng(seed);
    return Array.from({ length: 11 }, (_, i) => {
      const t = i / 10;
      const arc = Math.sin(t * Math.PI);
      return {
        cx: -210 + t * 420 + range(rng, -22, 22),
        cy: 35 - arc * range(rng, 52, 112),
        r: range(rng, 44, 86) * (0.65 + arc * 0.5),
      };
    });
  }, [seed]);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* Warm dusky lavender-amber underside shadow */}
      {puffs.map((p, i) => (
        <circle key={`s${i}`} cx={p.cx + 4} cy={p.cy + 18} r={p.r * 0.98} fill="#9C8798" opacity={0.78} />
      ))}
      <rect x="-215" y="18" width="430" height="42" rx="21" fill="#9C8798" opacity={0.72} />
      {/* Warm apricot-peach midtone */}
      {puffs.map((p, i) => (
        <circle key={`m${i}`} cx={p.cx} cy={p.cy + 6} r={p.r * 0.95} fill="#F9C992" />
      ))}
      {/* Sunlit cream-ivory crown */}
      {puffs.map((p, i) => (
        <circle key={`h${i}`} cx={p.cx - 8} cy={p.cy - 8} r={p.r * 0.78} fill="#FEF3C7" />
      ))}
    </g>
  );
};

/**
 * Hand-painted swaying Bodhi / Sal tree silhouette (PaintedTree).
 */
export const PaintedTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  phase: number;
  tint?: "deep" | "mid" | "silhouette";
}> = ({ x, y, scale = 1, frame, phase, tint = "mid" }) => {
  const t = frame / 30;
  const sway = (Math.sin(1.05 * t + phase) + 0.38 * Math.sin(2.4 * t + 1.9 * phase)) * 1.6;

  const palette =
    tint === "silhouette"
      ? { trunk: "#1C1A20", dark: "#172022", mid: "#23332E", light: "#3C533D", rim: "#F5C471" }
      : tint === "deep"
        ? { trunk: "#32241F", dark: "#1F352B", mid: "#2D4E38", light: "#4F7848", rim: "#F7D388" }
        : { trunk: "#4B3022", dark: "#284631", mid: "#3D6A42", light: "#6F9B52", rim: "#FDE68A" };

  return (
    <g transform={`translate(${x}, ${y}) skewX(${sway}) scale(${scale})`}>
      <path d="M -10 0 Q -6 -52 -15 -98 L 11 -98 Q 6 -52 12 0 Z" fill={palette.trunk} />
      <path d="M -4 -50 L -32 -88 L -23 -93 L 0 -60 Z" fill={palette.trunk} />
      <path d="M 4 -54 L 35 -88 L 28 -95 L 0 -64 Z" fill={palette.trunk} />
      <ellipse cx="-28" cy="-106" rx="48" ry="34" fill={palette.dark} />
      <ellipse cx="30" cy="-102" rx="46" ry="32" fill={palette.dark} />
      <ellipse cx="0" cy="-130" rx="58" ry="44" fill={palette.mid} />
      <ellipse cx="-20" cy="-120" rx="36" ry="26" fill={palette.mid} />
      <ellipse cx="20" cy="-140" rx="34" ry="24" fill={palette.light} />
      <ellipse cx="-10" cy="-152" rx="30" ry="19" fill={palette.light} opacity={0.9} />
      <ellipse cx="-16" cy="-156" rx="22" ry="10" fill={palette.rim} opacity={0.45} />
    </g>
  );
};

/**
 * Weathered, moss-covered ancient red-brick Sariputta Stupa of Nalanda.
 */
export const SariputtaStupa: React.FC<{ x: number; baseY: number; scale?: number }> = ({
  x,
  baseY,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${baseY}) scale(${scale})`}>
    {/* Grounded soft shadow */}
    <ellipse cx="6" cy="5" rx="236" ry="18" fill="#1C241E" opacity={0.42} />

    {/* Tier 1: Wide terraced red-brick plinth */}
    <rect x="-200" y="-68" width="400" height="68" fill="#A94A34" />
    <rect x="0" y="-68" width="200" height="68" fill="#783024" />
    <rect x="-206" y="-74" width="412" height="10" fill="#CE6D4C" />
    {/* Weathered brick course hints */}
    {[-52, -36, -20].map((by) => (
      <line key={by} x1="-198" y1={by} x2="198" y2={by} stroke="#5F231A" strokeWidth={1.3} opacity={0.38} />
    ))}

    {/* Arched niches across Tier 1 */}
    {[-160, -120, -80, 80, 120, 160].map((nx) => (
      <path
        key={nx}
        d={`M ${nx - 11} -10 L ${nx - 11} -40 A 11 11 0 0 1 ${nx + 11} -40 L ${nx + 11} -10 Z`}
        fill={nx < 0 ? "#5F261D" : "#401914"}
      />
    ))}

    {/* Tier 2: Stepped brick terrace */}
    <rect x="-148" y="-138" width="296" height="66" fill="#B6553B" />
    <rect x="0" y="-138" width="148" height="66" fill="#823527" />
    <rect x="-154" y="-144" width="308" height="9" fill="#D97C56" />
    {[-120, -102, -86].map((by) => (
      <line key={by} x1="-145" y1={by} x2="145" y2={by} stroke="#5F231A" strokeWidth={1.2} opacity={0.35} />
    ))}

    {/* Niches Tier 2 */}
    {[-110, -70, 70, 110].map((nx) => (
      <path
        key={nx}
        d={`M ${nx - 9} -84 L ${nx - 9} -112 A 9 9 0 0 1 ${nx + 9} -112 L ${nx + 9} -84 Z`}
        fill={nx < 0 ? "#5E261E" : "#3E1914"}
      />
    ))}

    {/* Tier 3: Upper shrine platform */}
    <rect x="-98" y="-204" width="196" height="62" fill="#BF5E43" />
    <rect x="0" y="-204" width="98" height="62" fill="#883829" />
    <rect x="-104" y="-210" width="208" height="9" fill="#E38B62" />

    {/* Grand central brick stairway */}
    <polygon points="-46,-204 46,-204 72,0 -72,0" fill="#C46547" />
    {Array.from({ length: 14 }, (_, i) => {
      const t = i / 13;
      const sy = -196 + t * 190;
      const sw = 42 + t * 26;
      return (
        <line
          key={i}
          x1={-sw}
          y1={sy}
          x2={sw}
          y2={sy}
          stroke={i % 2 === 0 ? "#6C2B20" : "#E59D73"}
          strokeWidth={2.2}
          opacity={0.78}
        />
      );
    })}
    <polygon points="-50,-204 -40,-204 -64,0 -78,0" fill="#8F3C2B" />
    <polygon points="50,-204 40,-204 64,0 78,0" fill="#5D251C" />

    {/* Top sanctum dome (anda) */}
    <path d="M -56 -210 C -58 -266 -28 -292 0 -292 C 28 -292 58 -266 56 -210 Z" fill="#C16044" />
    <path d="M 0 -292 C 28 -292 58 -266 56 -210 L 0 -210 Z" fill="#843526" />
    {/* Warm sunrise rim light on left contour */}
    <path
      d="M -54 -214 C -54 -262 -26 -288 0 -288"
      fill="none"
      stroke="#FEF3C7"
      strokeWidth={3.5}
      opacity={0.68}
    />
    {/* Harmika & brass umbrella spire */}
    <rect x="-18" y="-306" width="36" height="16" fill="#D9815A" />
    <line x1="0" y1="-306" x2="0" y2="-338" stroke="#F6C86E" strokeWidth={3.5} strokeLinecap="round" />
    <ellipse cx="0" cy="-326" rx="18" ry="4.5" fill="#FEF3C7" />
    <ellipse cx="0" cy="-334" rx="11" ry="3.2" fill="#FEF3C7" />

    {/* Flanking corner votive stupas */}
    {[-168, 168].map((vx) => (
      <g key={vx} transform={`translate(${vx}, -74)`}>
        <rect x="-24" y="-22" width="48" height="22" fill={vx < 0 ? "#B45339" : "#7F3426"} />
        <path
          d="M -20 -22 C -22 -48 -10 -62 0 -62 C 10 -62 22 -48 20 -22 Z"
          fill={vx < 0 ? "#C96A4A" : "#8E3C2B"}
        />
        <circle cx="0" cy="-65" r="4" fill="#FEF3C7" />
      </g>
    ))}

    {/* Lush emerald moss caps & creeping vines for weathered ancient feel */}
    <path d="M -204 -74 Q -172 -84 -144 -74 Q -122 -82 -98 -74 L -98 -68 L -204 -68 Z" fill="#466B3B" opacity={0.88} />
    <path d="M 102 -74 Q 134 -83 166 -73 Q 186 -79 205 -74 L 205 -67 L 102 -67 Z" fill="#2F4E2B" opacity={0.86} />
    <path d="M -150 -144 Q -118 -154 -84 -144 Q -68 -149 -52 -144 L -52 -136 L -150 -136 Z" fill="#4F7741" opacity={0.88} />
    <path d="M 60 -144 Q 95 -153 130 -144 L 130 -137 L 60 -137 Z" fill="#32512D" opacity={0.85} />
    <path d="M -98 -210 Q -76 -220 -54 -210 L -54 -202 L -98 -202 Z" fill="#5A8346" opacity={0.86} />
    {/* Moss draped across dome shoulder */}
    <path d="M -46 -246 Q -28 -254 -14 -240 Q -6 -232 -2 -210 L -46 -210 Z" fill="#4B723D" opacity={0.55} />
    {/* Hanging vines */}
    <path d="M -182 -68 Q -188 -42 -178 -18" fill="none" stroke="#3F6634" strokeWidth={3.2} strokeLinecap="round" opacity={0.82} />
    <path d="M -132 -136 Q -128 -114 -135 -96" fill="none" stroke="#4D753E" strokeWidth={2.6} strokeLinecap="round" opacity={0.8} />
    <path d="M 122 -136 Q 127 -112 119 -90" fill="none" stroke="#2D4A29" strokeWidth={2.8} strokeLinecap="round" opacity={0.78} />
    <path d="M 176 -68 Q 182 -44 174 -20" fill="none" stroke="#2E4C29" strokeWidth={3.0} strokeLinecap="round" opacity={0.8} />
    {/* Moss clumps at plinth base */}
    <ellipse cx="-165" cy="-2" rx="34" ry="9" fill="#3D5E33" opacity={0.75} />
    <ellipse cx="148" cy="-2" rx="42" ry="10" fill="#2A4426" opacity={0.78} />
  </g>
);

/**
 * Rolling MorningMist ribbons driven horizontally.
 */
export const MorningMist: React.FC<{ opacity?: number; top?: string; speed?: number }> = ({
  opacity = 0.28,
  top = "52%",
  speed = 1,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const driftA = interpolate(frame, [0, durationInFrames], [-140 * speed, 150 * speed]);
  const driftB = interpolate(frame, [0, durationInFrames], [120 * speed, -110 * speed]);
  const breathe = 0.88 + 0.12 * Math.sin(frame * 0.025);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: "-18%",
          right: "-18%",
          top,
          height: "30%",
          transform: `translateX(${driftA}px)`,
          opacity: opacity * breathe,
          background:
            "radial-gradient(ellipse 52% 40% at 28% 58%, rgba(254,243,199,0.72) 0%, rgba(254,243,199,0) 72%), radial-gradient(ellipse 48% 38% at 72% 52%, rgba(255,235,205,0.62) 0%, rgba(255,235,205,0) 74%)",
          filter: "blur(20px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "-18%",
          right: "-18%",
          top: `calc(${top} + 10%)`,
          height: "28%",
          transform: `translateX(${driftB}px)`,
          opacity: opacity * 0.78 * (2 - breathe),
          background:
            "radial-gradient(ellipse 56% 38% at 50% 60%, rgba(255,244,214,0.62) 0%, rgba(255,244,214,0) 74%)",
          filter: "blur(24px)",
        }}
      />
    </div>
  );
};

/**
 * Volumetric DawnSunbeams breaking softly from the sunrise horizon.
 */
export const DawnSunbeams: React.FC = () => {
  const frame = useCurrentFrame();
  const pulseA = 0.14 + 0.05 * Math.sin(frame * 0.022);
  const pulseB = 0.1 + 0.04 * Math.sin(frame * 0.017 + 1.4);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        mixBlendMode: "screen",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "-6%",
          top: "-18%",
          width: "68%",
          height: "115%",
          transform: "rotate(-26deg)",
          transformOrigin: "26% 18%",
          opacity: pulseA,
          background:
            "linear-gradient(180deg, rgba(254,243,199,0.92) 0%, rgba(245,158,11,0.34) 52%, rgba(245,158,11,0) 86%)",
          filter: "blur(26px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "20%",
          top: "-14%",
          width: "40%",
          height: "105%",
          transform: "rotate(-16deg)",
          transformOrigin: "30% 10%",
          opacity: pulseB,
          background:
            "linear-gradient(180deg, rgba(254,243,199,0.85) 0%, rgba(251,191,36,0.28) 54%, rgba(251,191,36,0) 88%)",
          filter: "blur(30px)",
        }}
      />
    </div>
  );
};

/**
 * Deterministic floating GoldenDustParticles.
 */
export const GoldenDustParticles: React.FC<{
  count: number;
  seed: number;
  opacity?: number;
}> = ({ count, seed, opacity = 0.42 }) => {
  const frame = useCurrentFrame();

  const particles = useMemo(() => {
    const rng = createRng(seed);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: range(rng, 0, 1920),
      y: range(rng, 0, 1080),
      r: range(rng, 1.5, 4.4),
      vx: range(rng, 0.2, 0.62),
      vy: range(rng, -0.58, -0.15),
      swayAmp: range(rng, 6, 22),
      swayFreq: range(rng, 0.012, 0.028),
      phase: range(rng, 0, Math.PI * 2),
      twinkleSpeed: range(rng, 0.03, 0.075),
      hue: rng() > 0.4 ? "#FEF3C7" : "#F59E0B",
    }));
  }, [count, seed]);

  return (
    <svg
      viewBox="0 0 1920 1080"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        mixBlendMode: "screen",
        opacity,
      }}
    >
      <defs>
        <radialGradient id="gd25d-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity="1" />
          <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>
      {particles.map((p) => {
        const rawX = p.x + frame * p.vx + Math.sin(frame * p.swayFreq + p.phase) * p.swayAmp;
        const rawY = p.y + frame * p.vy;
        const cx = ((rawX % 1920) + 1920) % 1920;
        const cy = ((rawY % 1080) + 1080) % 1080;
        const twinkle =
          0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * p.twinkleSpeed + p.phase));

        return (
          <g key={p.id} opacity={twinkle}>
            <circle cx={cx} cy={cy} r={p.r * 3.1} fill="url(#gd25d-glow)" />
            <circle cx={cx} cy={cy} r={p.r * 0.72} fill={p.hue} />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Foreground Bezier grass blades swaying in travelling wind waves.
 */
const WindGrassField: React.FC<{ frame: number }> = ({ frame }) => {
  const blades = useMemo(() => {
    const rng = createRng(9081);
    return Array.from({ length: 185 }, (_, i) => {
      const baseX = (i / 184) * 2040 - 60 + range(rng, -10, 10);
      const height = range(rng, 58, 175);
      const width = range(rng, 3.2, 7.6);
      const baseY = 1088 + range(rng, -12, 16);
      const lean = range(rng, -16, 18);
      const layer = rng();
      const color =
        layer < 0.38 ? "#1B2A22" : layer < 0.72 ? "#283E2B" : "#3F5F35";
      const highlight = layer > 0.78;
      return { id: i, baseX, baseY, height, width, lean, color, highlight, phase: range(rng, 0, Math.PI * 2) };
    });
  }, []);

  const t = frame / 30;

  return (
    <svg
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", overflow: "visible" }}
    >
      {/* Grounded foreground meadow ridge */}
      <path
        d="M -240 1030 Q 460 990 960 1018 Q 1480 982 2160 1026 L 2160 1160 L -240 1160 Z"
        fill="#1E2C22"
      />
      {blades.map((b) => {
        // Travelling wind wave across X + gentle secondary ripple
        const gust =
          Math.sin(t * 2.1 - b.baseX * 0.0085 + b.phase * 0.2) * 26 +
          Math.sin(t * 3.7 - b.baseX * 0.017) * 9;
        const tipX = b.baseX + b.lean + gust;
        const tipY = b.baseY - b.height;
        const ctrlX = b.baseX + (b.lean + gust) * 0.38;
        const ctrlY = b.baseY - b.height * 0.56;

        return (
          <path
            key={b.id}
            d={`M ${b.baseX - b.width * 0.5} ${b.baseY} Q ${ctrlX - b.width * 0.25} ${ctrlY} ${tipX} ${tipY} Q ${ctrlX + b.width * 0.25} ${ctrlY} ${b.baseX + b.width * 0.5} ${b.baseY} Z`}
            fill={b.highlight ? "#6E8744" : b.color}
            opacity={b.highlight ? 0.92 : 0.96}
          />
        );
      })}
    </svg>
  );
};

export const Nalanda02Dawn25D: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Gentle 2.5D multi-plane camera dolly (pan + subtle push-in)
  const camProgress = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pan = interpolate(camProgress, [0, 1], [-26, 26]);
  const baseScale = interpolate(camProgress, [0, 1], [1.0, 1.06]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1E293B", overflow: "hidden" }}>
      {/* Plane 1: Sunrise Sky Gradient (#1E293B -> #F59E0B -> #FEF3C7) */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #1E293B 0%, #3B3E54 24%, #8E5247 46%, #F59E0B 72%, #FEF3C7 100%)",
        }}
      />

      {/* Soft sunrise solar disc and atmospheric bloom */}
      <AbsoluteFill
        style={{
          transform: `translateX(${pan * 0.08}px) scale(${1 + (baseScale - 1) * 0.2})`,
          background:
            "radial-gradient(circle 420px at 34% 62%, rgba(254,243,199,0.92) 0%, rgba(245,158,11,0.48) 38%, rgba(245,158,11,0) 76%)",
          pointerEvents: "none",
        }}
      />

      {/* Plane 2: Drifting GhibliCloud layer (moving slowly right) */}
      <AbsoluteFill style={{ transform: `translateX(${pan * 0.14}px)` }}>
        <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
          <GhibliCloud x={240 + frame * 0.42} y={245} scale={0.95} seed={101} opacity={0.84} />
          <GhibliCloud x={960 + frame * 0.28} y={195} scale={1.12} seed={202} opacity={0.78} />
          <GhibliCloud x={1560 + frame * 0.36} y={310} scale={0.88} seed={303} opacity={0.86} />
        </svg>
      </AbsoluteFill>

      {/* Plane 3: Flying BirdFlock across the open dawn sky */}
      <AbsoluteFill style={{ transform: `translateX(${pan * 0.2}px) translateY(-195px)` }}>
        <BirdFlock frame={frame} />
      </AbsoluteFill>

      {/* Plane 4: Reusable DistantHills tinted into warm dawn haze */}
      <AbsoluteFill
        style={{
          transform: `translateX(${pan * 0.28}px) scale(${1.06 + (baseScale - 1) * 0.35})`,
          transformOrigin: "50% 70%",
        }}
      >
        <DistantHills />
        {/* Warm golden horizon atmospheric veil over distant hills */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(245,158,11,0) 42%, rgba(245,158,11,0.22) 66%, rgba(254,243,199,0.28) 100%)",
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />
      </AbsoluteFill>

      {/* Plane 5: Midground MorningMist drifting horizontally behind monument */}
      <MorningMist opacity={0.32} top="48%" speed={0.85} />

      {/* Plane 6: Rolling valley ground + weathered moss-covered SariputtaStupa + PaintedTree */}
      <AbsoluteFill
        style={{
          transform: `translateX(${pan * 0.62}px) scale(${1.06 + (baseScale - 1) * 0.72})`,
          transformOrigin: "48% 68%",
        }}
      >
        <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          {/* Midground valley meadow */}
          <path
            d="M -120 790 Q 420 726 980 758 Q 1480 718 2040 778 L 2040 1120 L -120 1120 Z"
            fill="#324731"
          />
          <path
            d="M -120 826 Q 480 772 1020 806 Q 1520 762 2040 822 L 2040 1120 L -120 1120 Z"
            fill="#273A28"
          />
          {/* Sunlit grassy clearing around the stupa */}
          <ellipse cx="940" cy="836" rx="640" ry="74" fill="#466037" opacity={0.46} />

          {/* Background sal tree silhouettes behind the stupa */}
          <PaintedTree x={420} y={782} scale={1.08} frame={frame} phase={0.4} tint="deep" />
          <PaintedTree x={535} y={794} scale={0.88} frame={frame} phase={1.8} tint="mid" />
          <PaintedTree x={1350} y={786} scale={1.02} frame={frame} phase={2.6} tint="deep" />
          <PaintedTree x={1495} y={802} scale={1.16} frame={frame} phase={0.9} tint="mid" />

          {/* Hero weathered moss-covered SariputtaStupa */}
          <SariputtaStupa x={945} baseY={826} scale={1.28} />
        </svg>
      </AbsoluteFill>

      {/* Plane 7: Low MorningMist ribbon sweeping across courtyard */}
      <MorningMist opacity={0.25} top="64%" speed={1.18} />

      {/* Plane 8: Framing PaintedTree silhouettes (parallax 0.92x) */}
      <AbsoluteFill
        style={{
          transform: `translateX(${pan * 0.92}px) scale(${1 + (baseScale - 1) * 0.9})`,
          transformOrigin: "50% 80%",
          pointerEvents: "none",
        }}
      >
        <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
          <PaintedTree x={135} y={965} scale={2.15} frame={frame} phase={0.2} tint="silhouette" />
          <PaintedTree x={1805} y={978} scale={2.25} frame={frame} phase={1.5} tint="silhouette" />
        </svg>
      </AbsoluteFill>

      {/* Volumetric DawnSunbeams */}
      <DawnSunbeams />

      {/* Plane 9: Foreground Bezier grass blades swaying in wind waves (parallax 1.25x, overscanned via scale) */}
      <AbsoluteFill
        style={{
          transform: `translateX(${pan * 1.25}px) scale(${baseScale * 1.08})`,
          transformOrigin: "50% 100%",
          pointerEvents: "none",
        }}
      >
        <WindGrassField frame={frame} />
      </AbsoluteFill>

      {/* Floating GoldenDustParticles */}
      <GoldenDustParticles count={110} seed={2048} opacity={0.44} />

      {/* Lemo-Opuscar Gouache Paper Grain Overlay */}
      <svg
        viewBox="0 0 1920 1080"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          mixBlendMode: "overlay",
          opacity: 0.08,
        }}
      >
        <filter id="gouache-paper">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" seed="17" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1920" height="1080" filter="url(#gouache-paper)" />
      </svg>
    </AbsoluteFill>
  );
};
