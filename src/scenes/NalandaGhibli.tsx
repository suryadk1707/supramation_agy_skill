import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { createRng, range } from "./ancient-city/prng";

const { fontFamily: serifFont } = loadCormorant("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

/**
 * Towering Studio Ghibli-style painterly cumulonimbus cloud.
 */
const GhibliCloud: React.FC<{
  x: number;
  y: number;
  scale?: number;
  seed: number;
}> = ({ x, y, scale = 1, seed }) => {
  const puffs = useMemo(() => {
    const rng = createRng(seed);
    return Array.from({ length: 11 }, (_, i) => {
      const t = i / 10;
      const arc = Math.sin(t * Math.PI);
      return {
        cx: -210 + t * 420 + range(rng, -22, 22),
        cy: 35 - arc * range(rng, 55, 115),
        r: range(rng, 44, 88) * (0.65 + arc * 0.5),
      };
    });
  }, [seed]);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Cool lavender-blue cloud shadow base (soft cumulus flat underside) */}
      {puffs.map((p, i) => (
        <circle key={`s${i}`} cx={p.cx + 4} cy={p.cy + 18} r={p.r * 0.98} fill="#8FAAC8" opacity={0.92} />
      ))}
      <rect x="-220" y="18" width="440" height="44" rx="22" fill="#8FAAC8" opacity={0.9} />
      {/* Warm apricot-peach midtone */}
      {puffs.map((p, i) => (
        <circle key={`m${i}`} cx={p.cx} cy={p.cy + 6} r={p.r * 0.95} fill="#F7E1C8" />
      ))}
      {/* Creamy sunlit ivory crown */}
      {puffs.map((p, i) => (
        <circle key={`h${i}`} cx={p.cx - 8} cy={p.cy - 8} r={p.r * 0.78} fill="#FFFDF7" />
      ))}
    </g>
  );
};

/**
 * Hand-painted swaying Bodhi / Banyan tree cluster (gentle Ghibli breeze).
 */
const PaintedTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  phase: number;
  tint?: "deep" | "mid" | "bright";
}> = ({ x, y, scale = 1, frame, phase, tint = "mid" }) => {
  const t = frame / 30;
  const sway = (Math.sin(1.15 * t + phase) + 0.4 * Math.sin(2.7 * t + 2 * phase)) * 1.4;

  const palette =
    tint === "deep"
      ? { dark: "#1F4432", mid: "#2F6644", light: "#5C985A" }
      : tint === "bright"
        ? { dark: "#2F5E38", mid: "#4E8D49", light: "#A3C866" }
        : { dark: "#275037", mid: "#3D7847", light: "#7EB05C" };

  return (
    <g transform={`translate(${x}, ${y}) skewX(${sway}) scale(${scale})`}>
      {/* Trunk with gentle branching */}
      <path d="M -9 0 Q -6 -48 -14 -92 L 10 -92 Q 5 -48 11 0 Z" fill="#5A3927" />
      <path d="M -4 -48 L -28 -84 L -20 -88 L 0 -58 Z" fill="#4E3121" />
      <path d="M 4 -52 L 32 -86 L 26 -92 L 0 -62 Z" fill="#6A4530" />
      {/* Layered painterly leaf canopy */}
      <ellipse cx="-24" cy="-102" rx="46" ry="34" fill={palette.dark} />
      <ellipse cx="26" cy="-100" rx="44" ry="32" fill={palette.dark} />
      <ellipse cx="0" cy="-126" rx="56" ry="42" fill={palette.mid} />
      <ellipse cx="-18" cy="-118" rx="34" ry="26" fill={palette.mid} />
      <ellipse cx="18" cy="-136" rx="32" ry="24" fill={palette.light} />
      <ellipse cx="-10" cy="-148" rx="28" ry="18" fill={palette.light} opacity={0.92} />
      {/* Dappled sunlit rim */}
      <ellipse cx="8" cy="-152" rx="18" ry="10" fill="#DCE99C" opacity={0.62} />
    </g>
  );
};

/**
 * Iconic ancient Nalanda University red-brick Sariputta Stupa.
 */
const SariputtaStupa: React.FC<{ x: number; baseY: number; scale?: number }> = ({
  x,
  baseY,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${baseY}) scale(${scale})`}>
    {/* Grounded shadow */}
    <ellipse cx="0" cy="4" rx="225" ry="16" fill="#2B3D2C" opacity={0.28} />

    {/* Tier 1: Wide terraced red-brick plinth */}
    <rect x="-200" y="-68" width="400" height="68" fill="#B55239" />
    <rect x="0" y="-68" width="200" height="68" fill="#8D3B2A" />
    <rect x="-206" y="-74" width="412" height="10" fill="#D47452" />

    {/* Carved arched niches across Tier 1 */}
    {[-160, -120, -80, 80, 120, 160].map((nx) => (
      <path
        key={nx}
        d={`M ${nx - 11} -10 L ${nx - 11} -40 A 11 11 0 0 1 ${nx + 11} -40 L ${nx + 11} -10 Z`}
        fill={nx < 0 ? "#6D2E23" : "#4E2019"}
      />
    ))}

    {/* Tier 2: Stepped brick terrace */}
    <rect x="-148" y="-138" width="296" height="66" fill="#BD593E" />
    <rect x="0" y="-138" width="148" height="66" fill="#923E2D" />
    <rect x="-154" y="-144" width="308" height="9" fill="#DA7D59" />

    {/* Niches Tier 2 */}
    {[-110, -70, 70, 110].map((nx) => (
      <path
        key={nx}
        d={`M ${nx - 9} -84 L ${nx - 9} -112 A 9 9 0 0 1 ${nx + 9} -112 L ${nx + 9} -84 Z`}
        fill={nx < 0 ? "#6D2E23" : "#4E2019"}
      />
    ))}

    {/* Tier 3: Upper shrine platform */}
    <rect x="-98" y="-204" width="196" height="62" fill="#C66245" />
    <rect x="0" y="-204" width="98" height="62" fill="#98422F" />
    <rect x="-104" y="-210" width="208" height="9" fill="#E08962" />

    {/* Grand central brick stairway descending to courtyard */}
    <polygon points="-46,-204 46,-204 72,0 -72,0" fill="#CE6D4E" />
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
          stroke={i % 2 === 0 ? "#7E3326" : "#E59870"}
          strokeWidth={2.2}
          opacity={0.75}
        />
      );
    })}
    {/* Stairway side balustrades */}
    <polygon points="-50,-204 -40,-204 -64,0 -78,0" fill="#9C4330" />
    <polygon points="50,-204 40,-204 64,0 78,0" fill="#6E2E22" />

    {/* Top sanctum dome (anda) & harmika */}
    <path
      d="M -56 -210 C -58 -266 -28 -292 0 -292 C 28 -292 58 -266 56 -210 Z"
      fill="#C96548"
    />
    <path d="M 0 -292 C 28 -292 58 -266 56 -210 L 0 -210 Z" fill="#96402E" />
    {/* Warm sunlit rim on dome */}
    <path
      d="M -54 -214 C -54 -262 -26 -288 0 -288"
      fill="none"
      stroke="#F3B88E"
      strokeWidth={3.5}
      opacity={0.65}
    />
    {/* Harmika & brass umbrella spire */}
    <rect x="-18" y="-306" width="36" height="16" fill="#E08962" />
    <line x1="0" y1="-306" x2="0" y2="-338" stroke="#F6C86E" strokeWidth={3.5} strokeLinecap="round" />
    <ellipse cx="0" cy="-326" rx="18" ry="4.5" fill="#FDE68A" />
    <ellipse cx="0" cy="-334" rx="11" ry="3.2" fill="#FDE68A" />

    {/* Flanking corner votive stupas */}
    {[-168, 168].map((vx) => (
      <g key={vx} transform={`translate(${vx}, -74)`}>
        <rect x="-24" y="-22" width="48" height="22" fill={vx < 0 ? "#BD593E" : "#8F3C2B"} />
        <path
          d="M -20 -22 C -22 -48 -10 -62 0 -62 C 10 -62 22 -48 20 -22 Z"
          fill={vx < 0 ? "#D17150" : "#9E4632"}
        />
        <circle cx="0" cy="-65" r="4" fill="#FDE68A" />
      </g>
    ))}
  </g>
);

/**
 * Long arched red-brick monastic cloister (Vihara) flanking the courtyard.
 */
const MonasticVihara: React.FC<{ x: number; baseY: number; w: number; h: number }> = ({
  x,
  baseY,
  w,
  h,
}) => {
  const arches = Math.floor((w - 36) / 56);
  return (
    <g transform={`translate(${x}, ${baseY})`}>
      <rect x="0" y={-h} width={w} height={h} fill="#AE4E36" />
      <rect x="0" y={-h} width={w} height="12" fill="#DC835D" />
      <rect x="0" y={-h + 12} width={w} height="5" fill="#823526" />
      {/* Second story parapet niches */}
      {Array.from({ length: Math.max(1, arches - 1) }, (_, i) => {
        const ax = 42 + i * 56;
        return (
          <rect
            key={`u${i}`}
            x={ax - 12}
            y={-h + 26}
            width={24}
            height={22}
            rx={10}
            fill="#5C251C"
            opacity={0.8}
          />
        );
      })}
      {/* Deep shadowed arched verandah */}
      {Array.from({ length: arches }, (_, i) => {
        const ax = 28 + i * 56;
        return (
          <path
            key={i}
            d={`M ${ax - 18} 0 L ${ax - 18} -42 A 18 18 0 0 1 ${ax + 18} -42 L ${ax + 18} 0 Z`}
            fill="#4B1F19"
          />
        );
      })}
      {/* Tiny warm interior lamp glow inside select arches */}
      {Array.from({ length: arches }, (_, i) =>
        i % 3 === 1 ? (
          <circle key={`l${i}`} cx={28 + i * 56} cy={-26} r={7} fill="#FDE68A" opacity={0.55} />
        ) : null,
      )}
    </g>
  );
};

/**
 * Small saffron-robed scholar silhouette ("small hero in a vast sunlit painted world").
 */
const ScholarFigure: React.FC<{ x: number; y: number; scale?: number; step: number }> = ({
  x,
  y,
  scale = 1,
  step,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Contact shadow on brick path */}
    <ellipse cx="2" cy="2" rx="11" ry="3.5" fill="#3B241A" opacity={0.3} />
    {/* Saffron/ochre monastic robe */}
    <path
      d={`M -7 0 Q -8 -16 -5 -30 L 6 -30 Q 9 -16 7 0 L ${2 + step * 2} 0 L 0 -10 L ${-2 - step * 2} 0 Z`}
      fill="#D96B27"
    />
    {/* Draped shoulder cloth highlight */}
    <path d="M -5 -28 L 5 -26 L 3 -14 L -6 -18 Z" fill="#F29F4B" />
    {/* Head */}
    <circle cx="0" cy="-35" r="5" fill="#5E3A2A" />
    {/* Palm-leaf manuscript scroll tucked in arm */}
    <rect x="4" y="-22" width="11" height="4" rx="1" fill="#F5E6C4" transform="rotate(-12 4 -22)" />
  </g>
);

export const NalandaGhibli: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Smooth multiplane push-in camera
  const cam = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cloudDrift = interpolate(frame, [0, durationInFrames], [-35, 35]);

  // Crisp spring title choreography
  const titleSpring = spring({
    frame: frame - 14,
    fps,
    config: { damping: 20, stiffness: 120, mass: 0.9 },
  });
  const captionSpring = spring({
    frame: frame - 32,
    fps,
    config: { damping: 22, stiffness: 130, mass: 0.85 },
  });

  // Deterministic floating lotus blooms & golden sunlight pollen motes
  const lotuses = useMemo(
    () => [
      { x: 460, y: 920, s: 1.05, phase: 0.3 },
      { x: 640, y: 965, s: 0.88, phase: 1.4 },
      { x: 820, y: 905, s: 0.72, phase: 2.2 },
      { x: 1120, y: 912, s: 0.78, phase: 0.8 },
      { x: 1310, y: 970, s: 1.1, phase: 1.9 },
      { x: 1500, y: 928, s: 0.9, phase: 2.8 },
    ],
    [],
  );

  const pollen = useMemo(() => {
    const rng = createRng(427);
    return Array.from({ length: 32 }, () => ({
      x: range(rng, 100, 1820),
      y: range(rng, 240, 880),
      r: range(rng, 1.5, 3.8),
      vx: range(rng, 0.25, 0.8),
      vy: range(rng, -0.3, -0.05),
      phase: range(rng, 0, Math.PI * 2),
    }));
  }, []);

  const scholarWalk = interpolate(frame, [0, durationInFrames], [0, 56]);
  const scholarStep = Math.sin(frame * 0.14);

  return (
    <AbsoluteFill style={{ backgroundColor: "#EBF3F5", overflow: "hidden" }}>
      {/* Layer 0: Lush sunlit Studio Ghibli cerulean-to-cream watercolor sky */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #3D89C9 0%, #6FB3DE 32%, #AED6E6 56%, #F6E5C9 76%, #FCECD4 100%)",
        }}
      />

      {/* Soft warm sunlight wash in upper-left sky */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 48% 42% at 24% 26%, rgba(255, 250, 224, 0.78) 0%, rgba(253, 224, 155, 0.24) 48%, rgba(255,255,255,0) 74%)",
        }}
      />

      {/* Layer 1: Billowing painterly clouds drifting gently */}
      <div style={{ position: "absolute", inset: 0, translate: `${cloudDrift * 0.4}px 0px` }}>
        <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
          <GhibliCloud x={310} y={365} scale={1.12} seed={11} />
          <GhibliCloud x={1590} y={345} scale={1.18} seed={22} />
          <GhibliCloud x={960} y={445} scale={1.28} seed={33} />
        </svg>
      </div>

      {/* Layer 2: Distant misty blue-sage hills */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: `${1 + cam * 0.04}`,
          translate: `${cloudDrift * 0.15}px ${interpolate(cam, [0, 1], [6, -2])}px`,
        }}
      >
        <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
          <path
            d="M-80,720 Q220,570 540,640 Q880,545 1240,630 Q1580,555 2000,660 L2000,820 L-80,820 Z"
            fill="#8BB0A8"
            opacity={0.62}
          />
          <path
            d="M-80,730 Q320,625 680,678 Q1040,605 1420,670 Q1720,618 2000,695 L2000,830 L-80,830 Z"
            fill="#6C997B"
            opacity={0.78}
          />
        </svg>
      </div>

      {/* Layer 3: Midground Nalanda University red-brick campus & trees */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: `${1 + cam * 0.08}`,
          translate: `0px ${interpolate(cam, [0, 1], [10, -6])}px`,
          transformOrigin: "50% 68%",
        }}
      >
        <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
          {/* Sunlit grassy courtyard plateau */}
          <path d="M-80,724 Q960,702 2000,724 L2000,880 L-80,880 Z" fill="#6F9F58" />
          <path d="M-80,742 Q960,724 2000,742 L2000,880 L-80,880 Z" fill="#5D8C4C" />

          {/* Background lush Bodhi/Banyan trees framing the stupa */}
          <PaintedTree x={210} y={732} scale={1.15} frame={frame} phase={0.4} tint="deep" />
          <PaintedTree x={640} y={728} scale={0.95} frame={frame} phase={1.7} tint="mid" />
          <PaintedTree x={1285} y={728} scale={1.0} frame={frame} phase={2.5} tint="mid" />
          <PaintedTree x={1705} y={732} scale={1.2} frame={frame} phase={0.9} tint="deep" />

          {/* Flanking red-brick Monastic Viharas (cloisters) */}
          <MonasticVihara x={80} baseY={736} w={480} h={132} />
          <MonasticVihara x={1360} baseY={736} w={480} h={132} />

          {/* Grand central Sariputta Stupa */}
          <SariputtaStupa x={960} baseY={740} scale={1.08} />

          {/* Red-brick courtyard walkway leading from foreground pond to the stupa stairs */}
          <polygon points="845,740 1075,740 1185,840 735,840" fill="#D59A72" opacity={0.92} />
          <polygon points="875,740 1045,740 1140,840 780,840" fill="#E3B38E" opacity={0.68} />

          {/* Small saffron-robed scholars walking along the sunlit path */}
          <ScholarFigure x={922 + scholarWalk * 0.14} y={796 - scholarWalk * 0.32} scale={0.92} step={scholarStep} />
          <ScholarFigure x={998 - scholarWalk * 0.08} y={814 - scholarWalk * 0.25} scale={0.98} step={-scholarStep} />

          {/* Foreground framing trees left & right */}
          <PaintedTree x={92} y={818} scale={1.38} frame={frame} phase={1.1} tint="bright" />
          <PaintedTree x={1828} y={818} scale={1.42} frame={frame} phase={2.2} tint="bright" />
        </svg>
      </div>

      {/* Layer 4: Peaceful foreground lotus pond reflecting sky & stupa */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 822,
          bottom: 0,
          background:
            "linear-gradient(180deg, #74ADC2 0%, #4E8CA6 38%, #2E647F 100%)",
          borderTop: "4px solid #C89B74",
        }}
      >
        <svg viewBox="0 0 1920 260" style={{ width: "100%", height: "100%" }}>
          {/* Soft warm reflected stupa silhouette in the water */}
          <ellipse cx="960" cy="40" rx="220" ry="70" fill="#E39A6C" opacity={0.28} />
          {/* Gentle animated sky ripples */}
          {Array.from({ length: 14 }, (_, i) => {
            const ry = 22 + i * 16;
            const shift = Math.sin(frame * 0.05 + i * 1.1) * 22;
            const rw = 160 + (i % 4) * 90;
            return (
              <rect
                key={i}
                x={960 - rw / 2 + shift}
                y={ry}
                width={rw}
                height={3}
                rx={2}
                fill="#FFFDF5"
                opacity={0.24 - i * 0.01}
              />
            );
          })}
          {/* Floating emerald lily pads & pink lotus flowers */}
          {lotuses.map((l, i) => {
            const bob = Math.sin(frame * 0.06 + l.phase) * 3;
            const ly = l.y - 822 + bob;
            return (
              <g key={i} transform={`translate(${l.x}, ${ly}) scale(${l.s})`}>
                <ellipse cx="0" cy="6" rx="28" ry="9" fill="#3F7848" />
                <ellipse cx="-18" cy="10" rx="16" ry="5.5" fill="#2E5F38" />
                {/* Pink lotus petals */}
                <ellipse cx="-8" cy="-2" rx="7" ry="11" fill="#F29DB0" transform="rotate(-24 -8 -2)" />
                <ellipse cx="8" cy="-2" rx="7" ry="11" fill="#F29DB0" transform="rotate(24 8 -2)" />
                <ellipse cx="0" cy="-5" rx="7" ry="12" fill="#FCD5DC" />
                <circle cx="0" cy="-2" r="3.5" fill="#FDE047" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Golden pollen / sunlit motes drifting gently in the breeze */}
      <svg
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
      >
        {pollen.map((p, i) => {
          const x = ((p.x + frame * p.vx) % 1920 + 1920) % 1920;
          const y = ((p.y + frame * p.vy + Math.sin(frame * 0.04 + p.phase) * 14) % 900 + 900) % 900;
          const op = 0.28 + 0.42 * (0.5 + 0.5 * Math.sin(frame * 0.08 + p.phase));
          return <circle key={i} cx={x} cy={y} r={p.r} fill="#FFF7CC" opacity={op} />;
        })}
      </svg>

      {/* Subtle warm watercolor paper grain & light sunlit vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(255,252,240,0) 56%, rgba(84,60,44,0.28) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Elegant Ghibli-style serif title sitting cleanly in open sky */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            overflow: "hidden",
            marginBottom: 4,
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontFamily: bodyFont,
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: "0.34em",
              textTransform: "uppercase",
              color: "#FFF8E7",
              textShadow: "0 2px 10px rgba(24, 58, 92, 0.55)",
              transform: `translateY(${interpolate(titleSpring, [0, 1], [28, 0])}px)`,
            }}
          >
            Ancient Seat of Learning • c. 427 CE
          </span>
        </div>

        <div style={{ overflow: "hidden" }}>
          <h1
            style={{
              margin: 0,
              fontFamily: serifFont,
              fontSize: 102,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "0.08em",
              color: "#FFFDF7",
              textShadow: "0 4px 24px rgba(22, 54, 86, 0.45)",
              transform: `translateY(${interpolate(titleSpring, [0, 1], [110, 0])}px)`,
            }}
          >
            Nalanda University
          </h1>
        </div>

        {/* Hairline saffron brushstroke divider */}
        <div
          style={{
            marginTop: 14,
            height: 2.5,
            width: interpolate(captionSpring, [0, 1], [0, 240]),
            background:
              "linear-gradient(90deg, rgba(217,107,39,0) 0%, #D96B27 50%, rgba(217,107,39,0) 100%)",
          }}
        />
      </div>

      {/* Quiet journal-style subtitle on the pond edge (no heavy dark box) */}
      <div
        style={{
          position: "absolute",
          bottom: 42,
          left: 0,
          right: 0,
          textAlign: "center",
          transform: `translateY(${interpolate(captionSpring, [0, 1], [28, 0])}px)`,
          opacity: interpolate(captionSpring, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: serifFont,
            fontSize: 30,
            fontWeight: 600,
            fontStyle: "italic",
            letterSpacing: "0.04em",
            color: "#FFFDF5",
            textShadow: "0 2px 14px rgba(18, 40, 56, 0.72)",
          }}
        >
          Ten thousand scholars beneath the morning clouds of Bihar
        </span>
      </div>
    </AbsoluteFill>
  );
};
