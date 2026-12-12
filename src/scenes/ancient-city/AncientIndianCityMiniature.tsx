import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { createRng, range } from "./prng";

const { fontFamily: displayFont } = loadSpaceGrotesk("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
});

/**
 * Handcrafted miniature sandstone/terracotta Nagara Shikhara.
 */
const MiniShikhara: React.FC<{
  x: number;
  baseY: number;
  w: number;
  h: number;
  body: string;
  shade: string;
  gold?: string;
}> = ({ x, baseY, w, h, body, shade, gold = "#FBBF24" }) => {
  const hw = w / 2;
  const topY = baseY - h;
  return (
    <g>
      {/* Left lit face */}
      <path
        d={`M ${x - hw} ${baseY} Q ${x - hw * 0.9} ${baseY - h * 0.55} ${x - hw * 0.25} ${topY + h * 0.14} L ${x} ${topY + h * 0.08} L ${x} ${baseY} Z`}
        fill={body}
      />
      {/* Right shaded face (gives crisp 3D toy/model volume) */}
      <path
        d={`M ${x + hw} ${baseY} Q ${x + hw * 0.9} ${baseY - h * 0.55} ${x + hw * 0.25} ${topY + h * 0.14} L ${x} ${topY + h * 0.08} L ${x} ${baseY} Z`}
        fill={shade}
      />
      {/* Carved horizontal tier bands */}
      {[0.24, 0.42, 0.58, 0.72].map((t) => {
        const ry = baseY - h * t;
        const rw = hw * (1 - t * 0.62);
        return (
          <line
            key={t}
            x1={x - rw}
            y1={ry}
            x2={x + rw}
            y2={ry}
            stroke="#FDE68A"
            strokeWidth={1.6}
            opacity={0.45}
          />
        );
      })}
      {/* Brass kalasha crown */}
      <ellipse cx={x} cy={topY + h * 0.1} rx={Math.max(6, w * 0.24)} ry={4.5} fill={gold} />
      <circle cx={x} cy={topY + h * 0.02} r={Math.max(3, w * 0.09)} fill="#FEF08A" />
      <line x1={x} y1={topY + h * 0.02} x2={x} y2={topY - h * 0.09} stroke={gold} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
};

/**
 * Handcrafted miniature Chhatri pavilion with glossy dome & warm micro-LED inside.
 */
const MiniChhatri: React.FC<{
  x: number;
  baseY: number;
  w: number;
  h: number;
  dome: string;
  shade: string;
  pillar: string;
}> = ({ x, baseY, w, h, dome, shade, pillar }) => {
  const hw = w / 2;
  const colTop = baseY - h * 0.4;
  const eaveY = colTop - 4;
  const domeTop = baseY - h;

  return (
    <g>
      {/* Micro-LED warm interior glow */}
      <rect
        x={x - hw * 0.6}
        y={colTop + 2}
        width={hw * 1.2}
        height={baseY - colTop - 2}
        fill="#FDE68A"
        opacity={0.85}
      />
      {/* Pillars */}
      {[-0.72, -0.24, 0.24, 0.72].map((f, i) => (
        <rect
          key={i}
          x={x + f * hw - 2.6}
          y={colTop}
          width={5.2}
          height={baseY - colTop}
          fill={i < 2 ? pillar : shade}
        />
      ))}
      {/* Overhanging chhajja eave */}
      <path
        d={`M ${x - hw * 1.18} ${eaveY + 6} Q ${x} ${eaveY - 5} ${x + hw * 1.18} ${eaveY + 6} L ${x + hw * 0.94} ${colTop} L ${x - hw * 0.94} ${colTop} Z`}
        fill={shade}
      />
      {/* Lit left dome */}
      <path
        d={`M ${x - hw * 0.76} ${eaveY} C ${x - hw * 0.92} ${eaveY - h * 0.36} ${x - hw * 0.25} ${domeTop + h * 0.14} ${x} ${domeTop + h * 0.06} L ${x} ${eaveY} Z`}
        fill={dome}
      />
      {/* Shaded right dome */}
      <path
        d={`M ${x + hw * 0.76} ${eaveY} C ${x + hw * 0.92} ${eaveY - h * 0.36} ${x + hw * 0.25} ${domeTop + h * 0.14} ${x} ${domeTop + h * 0.06} L ${x} ${eaveY} Z`}
        fill={shade}
      />
      {/* Brass finial */}
      <circle cx={x} cy={domeTop + h * 0.03} r={3.2} fill="#FBBF24" />
      <line x1={x} y1={domeTop + h * 0.03} x2={x} y2={domeTop - h * 0.08} stroke="#FEF08A" strokeWidth={1.8} />
    </g>
  );
};

/**
 * Handcrafted miniature Gopuram tower with two-tone sunlit/shaded sides.
 */
const MiniGopuram: React.FC<{
  x: number;
  baseY: number;
  w: number;
  h: number;
  body: string;
  shade: string;
  trim: string;
  tiers?: number;
}> = ({ x, baseY, w, h, body, shade, trim, tiers = 5 }) => {
  const els = [];
  for (let i = 0; i < tiers; i++) {
    const t0 = i / tiers;
    const t1 = (i + 1) / tiers;
    const tw = w * (1 - t0 * 0.6);
    const th = (h * 0.82) / tiers;
    const ty = baseY - t1 * h * 0.82;
    els.push(
      <g key={i}>
        <rect x={x - tw / 2} y={ty} width={tw / 2} height={th + 0.5} fill={body} />
        <rect x={x} y={ty} width={tw / 2} height={th + 0.5} fill={shade} />
        <rect x={x - tw / 2 - 3} y={ty} width={tw + 6} height={Math.max(4, th * 0.24)} fill={trim} />
      </g>,
    );
  }
  const topW = w * 0.34;
  const barrelY = baseY - h * 0.82;
  const barrelH = h * 0.16;
  return (
    <g>
      {els}
      <path
        d={`M ${x - topW * 0.6} ${barrelY} C ${x - topW * 0.6} ${barrelY - barrelH * 1.15} ${x + topW * 0.6} ${barrelY - barrelH * 1.15} ${x + topW * 0.6} ${barrelY} Z`}
        fill={trim}
      />
      {[-0.3, 0, 0.3].map((f) => (
        <circle key={f} cx={x + f * topW} cy={barrelY - barrelH * 0.95} r={2.6} fill="#FEF08A" />
      ))}
    </g>
  );
};

/**
 * Tiny handcrafted model-railway-style tree cluster.
 */
const MiniTree: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({
  x,
  y,
  s = 1,
  color = "#2D5A3E",
}) => (
  <g>
    <rect x={x - 2.5 * s} y={y - 12 * s} width={5 * s} height={12 * s} fill="#5C3A21" />
    <circle cx={x - 7 * s} cy={y - 14 * s} r={9 * s} fill={color} />
    <circle cx={x + 6 * s} cy={y - 13 * s} r={8.5 * s} fill="#234730" />
    <circle cx={x} cy={y - 20 * s} r={10.5 * s} fill="#3B724E" />
  </g>
);

export const AncientIndianCityMiniature: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Gentle macro camera dolly-in & slight lateral glide
  const camProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dollyScale = interpolate(camProgress, [0, 1], [1.0, 1.07]);
  const panX = interpolate(frame, [0, durationInFrames], [-16, 16]);

  // Subtle overhead studio light sweep
  const lightShift = interpolate(frame, [0, durationInFrames], [44, 56]);

  // Crisp spring-animated brass museum plaque & macro badge
  const plaqueSpring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 18, stiffness: 155, mass: 0.78 },
  });
  const badgeSpring = spring({
    frame: frame - 26,
    fps,
    config: { damping: 20, stiffness: 165, mass: 0.72 },
  });

  // Deterministic floating dust motes caught in the studio lamp beam
  const dust = useMemo(() => {
    const rng = createRng(2026);
    return Array.from({ length: 34 }, () => ({
      x: range(rng, 220, 1700),
      y: range(rng, 100, 820),
      r: range(rng, 1.4, 3.6),
      speedX: range(rng, -0.25, 0.35),
      speedY: range(rng, -0.35, -0.08),
      phase: range(rng, 0, Math.PI * 2),
    }));
  }, []);

  // Deterministic glowing fiber-optic micro-LED lamps & river diyas
  const windows = useMemo(() => {
    const rng = createRng(55);
    const list: Array<{ x: number; y: number; phase: number; speed: number }> = [];
    for (let i = 0; i < 9; i++) {
      list.push({ x: 318 + i * 44, y: 582, phase: range(rng, 0, 6.28), speed: range(rng, 0.08, 0.16) });
      list.push({ x: 1230 + i * 44, y: 582, phase: range(rng, 0, 6.28), speed: range(rng, 0.08, 0.16) });
    }
    for (let i = 0; i < 10; i++) {
      list.push({ x: 752 + i * 46, y: 604, phase: range(rng, 0, 6.28), speed: range(rng, 0.07, 0.14) });
    }
    return list;
  }, []);

  const resinRipples = useMemo(() => {
    const rng = createRng(88);
    return Array.from({ length: 18 }, (_, i) => ({
      x: range(rng, 790, 1130),
      y: 660 + i * 8.5,
      w: range(rng, 32, 92),
      speed: range(rng, 0.04, 0.09),
      phase: range(rng, 0, 6.28),
    }));
  }, []);

  const miniLanterns = useMemo(() => {
    const rng = createRng(314);
    return Array.from({ length: 14 }, () => ({
      x: range(rng, 340, 1580),
      y: range(rng, 250, 560),
      speedY: range(rng, 0.28, 0.68),
      drift: range(rng, 6, 16),
      phase: range(rng, 0, 6.28),
      s: range(rng, 0.7, 1.35),
    }));
  }, []);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#140F0D",
        overflow: "hidden",
      }}
    >
      {/* Warm museum / tabletop studio cyclorama backdrop */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 72% 62% at ${lightShift}% 24%, #4E3427 0%, #2B1D18 48%, #120D0B 100%)`,
        }}
      />

      {/* Overhead studio softbox light beam */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(ellipse 46% 32% at ${lightShift}% 54%, rgba(251, 191, 36, 0.16) 0%, rgba(245, 158, 11, 0.05) 55%, rgba(0, 0, 0, 0) 100%)`,
        }}
      />

      {/* Tabletop dark walnut surface */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 690,
          bottom: 0,
          background:
            "linear-gradient(180deg, #1E1510 0%, #160F0B 45%, #0D0907 100%)",
          borderTop: "1px solid rgba(251, 191, 36, 0.12)",
        }}
      />

      {/* Main miniature diorama stage with gentle macro dolly */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: `${dollyScale}`,
          translate: `${panX}px 0px`,
          transformOrigin: "50% 60%",
        }}
      >
        <svg
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="woodPlinthTop" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B2314" />
              <stop offset="50%" stopColor="#5C361E" />
              <stop offset="100%" stopColor="#2B180D" />
            </linearGradient>
            <linearGradient id="woodPlinthFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4A2B18" />
              <stop offset="45%" stopColor="#2E1A0E" />
              <stop offset="100%" stopColor="#1B0F08" />
            </linearGradient>
            <linearGradient id="resinWater" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0E7490" />
              <stop offset="55%" stopColor="#155E75" />
              <stop offset="100%" stopColor="#083344" />
            </linearGradient>
            <linearGradient id="resinEdge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#0E7490" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="earthCut" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A1623F" />
              <stop offset="40%" stopColor="#7C4429" />
              <stop offset="100%" stopColor="#4E2A1A" />
            </linearGradient>
            <radialGradient id="microLed" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF9C3" stopOpacity="1" />
              <stop offset="40%" stopColor="#F59E0B" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="brassPlaque" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="45%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
            <radialGradient id="sunCard" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="68%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
          </defs>

          {/* Soft tabletop contact shadow under the wooden diorama base */}
          <ellipse cx="960" cy="872" rx="740" ry="62" fill="#000000" opacity="0.62" />

          {/* Tiny painted backdrop moon/sun disc behind the miniature model */}
          <circle cx="960" cy="378" r="142" fill="url(#sunCard)" opacity="0.92" />
          <circle cx="960" cy="378" r="142" fill="none" stroke="#FDE68A" strokeWidth="2" opacity="0.5" />

          {/* Handcrafted curved carved wood plinth base */}
          {/* Top bevel edge */}
          <path
            d="M 210 676 L 260 632 L 1660 632 L 1710 676 L 1710 756 L 210 756 Z"
            fill="url(#woodPlinthTop)"
          />
          {/* Cross-section soil / sandstone terrace slab left */}
          <path d="M 248 644 L 748 644 L 748 756 L 248 756 Z" fill="url(#earthCut)" />
          {/* Cross-section soil / sandstone terrace slab right */}
          <path d="M 1172 644 L 1672 644 L 1672 756 L 1172 756 Z" fill="url(#earthCut)" />

          {/* Glossy translucent resin river slab center */}
          <path d="M 748 644 L 1172 644 L 1220 756 L 700 756 Z" fill="url(#resinWater)" />
          {/* Thick translucent blue resin front cutaway face */}
          <path d="M 700 756 L 1220 756 L 1220 796 L 700 796 Z" fill="url(#resinEdge)" />

          {/* Animated glossy resin water highlights */}
          {resinRipples.map((r, i) => {
            const shift = Math.sin(frame * r.speed + r.phase) * 14;
            return (
              <rect
                key={i}
                x={r.x + shift}
                y={r.y}
                width={r.w}
                height={3.2}
                rx={1.6}
                fill={i % 3 === 0 ? "#FEF08A" : "#BAE6FD"}
                opacity={i % 3 === 0 ? 0.55 : 0.42}
              />
            );
          })}

          {/* Lower wooden plinth molding skirt */}
          <rect x="200" y="796" width="1520" height="58" rx="8" fill="url(#woodPlinthFront)" />
          <line x1="208" y1="802" x2="1712" y2="802" stroke="#FBBF24" strokeWidth="1.5" opacity="0.28" />

          {/* Green moss/turf terrace strips along the top of the miniature slab */}
          <rect x="248" y="632" width="500" height="16" rx="4" fill="#3B6E4C" />
          <rect x="1172" y="632" width="500" height="16" rx="4" fill="#3B6E4C" />

          {/* Miniature terraced sandstone city walls */}
          <rect x="292" y="556" width="424" height="82" fill="#8C4B32" />
          <rect x="292" y="556" width="424" height="10" fill="#B86B43" />
          <rect x="716" y="582" width="488" height="58" fill="#7C3F2C" />
          <rect x="716" y="582" width="488" height="8" fill="#A85D3B" />
          <rect x="1204" y="556" width="424" height="82" fill="#8C4B32" />
          <rect x="1204" y="556" width="424" height="10" fill="#B86B43" />

          {/* Left miniature palace skyline */}
          <MiniChhatri x={338} baseY={556} w={74} h={84} dome="#D97706" shade="#92400E" pillar="#B86B43" />
          <MiniGopuram x={456} baseY={556} w={118} h={192} body="#B86B43" shade="#7C3F2C" trim="#D97706" tiers={5} />
          <MiniShikhara x={596} baseY={556} w={86} h={158} body="#C87B51" shade="#7C3F2C" />
          <MiniChhatri x={686} baseY={556} w={62} h={74} dome="#B86B43" shade="#6B3626" pillar="#A85D3B" />

          {/* Central grand temple pavilion framed against the moon disc */}
          <MiniShikhara x={852} baseY={582} w={68} h={124} body="#C87B51" shade="#7C3F2C" />
          <MiniChhatri x={960} baseY={582} w={116} h={122} dome="#D97706" shade="#92400E" pillar="#C87B51" />
          <MiniShikhara x={1068} baseY={582} w={68} h={124} body="#C87B51" shade="#7C3F2C" />

          {/* Right miniature palace skyline */}
          <MiniChhatri x={1234} baseY={556} w={62} h={74} dome="#B86B43" shade="#6B3626" pillar="#A85D3B" />
          <MiniShikhara x={1324} baseY={556} w={86} h={158} body="#C87B51" shade="#7C3F2C" />
          <MiniGopuram x={1464} baseY={556} w={118} h={192} body="#B86B43" shade="#7C3F2C" trim="#D97706" tiers={5} />
          <MiniChhatri x={1582} baseY={556} w={74} h={84} dome="#D97706" shade="#92400E" pillar="#B86B43" />

          {/* Handcrafted stepped river ghats flanking the resin river */}
          {[0, 1, 2, 3].map((step) => (
            <g key={step}>
              <rect
                x={680 + step * 16}
                y={640 + step * 18}
                width={68 - step * 8}
                height={18}
                fill={step % 2 === 0 ? "#A85D3B" : "#8C4B32"}
              />
              <rect
                x={1172 - step * 8}
                y={640 + step * 18}
                width={68 - step * 8}
                height={18}
                fill={step % 2 === 0 ? "#A85D3B" : "#8C4B32"}
              />
            </g>
          ))}

          {/* Tiny handcrafted trees tucked on the miniature terraces */}
          <MiniTree x={274} y={634} s={1.05} />
          <MiniTree x={306} y={638} s={0.82} />
          <MiniTree x={642} y={636} s={0.95} />
          <MiniTree x={1278} y={636} s={0.95} />
          <MiniTree x={1614} y={638} s={0.82} />
          <MiniTree x={1648} y={634} s={1.05} />

          {/* Glowing micro-LED arched temple windows */}
          {windows.map((w, i) => {
            const f = 0.72 + 0.28 * Math.sin(frame * w.speed + w.phase);
            return (
              <g key={i}>
                <circle cx={w.x} cy={w.y + 8} r={16} fill="url(#microLed)" opacity={f * 0.65} />
                <path
                  d={`M ${w.x - 6} ${w.y + 18} L ${w.x - 6} ${w.y + 6} A 6 6 0 0 1 ${w.x + 6} ${w.y + 6} L ${w.x + 6} ${w.y + 18} Z`}
                  fill="#FEF08A"
                  opacity={f}
                />
              </g>
            );
          })}

          {/* Tiny floating sky lanterns rising above the diorama */}
          {miniLanterns.map((l, i) => {
            const y = ((l.y - frame * l.speedY) % 340 + 340) % 340 + 210;
            const x = l.x + Math.sin(frame * 0.03 + l.phase) * l.drift;
            const fade = Math.min(1, (y - 210) / 50) * Math.min(1, (540 - y) / 60);
            return (
              <g key={i} opacity={Math.max(0, fade * 0.9)}>
                <circle cx={x} cy={y} r={14 * l.s} fill="url(#microLed)" />
                <rect
                  x={x - 3.5 * l.s}
                  y={y - 4.5 * l.s}
                  width={7 * l.s}
                  height={9 * l.s}
                  rx={2 * l.s}
                  fill="#FEF08A"
                />
              </g>
            );
          })}

          {/* Tiny floating dust motes in the warm overhead studio beam */}
          {dust.map((d, i) => {
            const x = d.x + frame * d.speedX + Math.sin(frame * 0.02 + d.phase) * 8;
            const y = ((d.y + frame * d.speedY) % 720 + 720) % 720 + 90;
            const op = 0.25 + 0.35 * Math.sin(frame * 0.05 + d.phase);
            return <circle key={i} cx={x} cy={y} r={d.r} fill="#FEF3C7" opacity={op} />;
          })}

          {/* Engraved brass museum plaque mounted on the front plinth */}
          <g
            transform={`translate(960, 825) scale(${interpolate(plaqueSpring, [0, 1], [0.88, 1])})`}
            opacity={interpolate(plaqueSpring, [0, 0.4], [0, 1], { extrapolateRight: "clamp" })}
          >
            <rect x="-240" y="-22" width="480" height="44" rx="5" fill="url(#brassPlaque)" />
            <rect x="-235" y="-17" width="470" height="34" rx="3" fill="none" stroke="#451A03" strokeWidth="1.2" opacity="0.6" />
            <circle cx="-222" cy="0" r="3" fill="#451A03" opacity="0.7" />
            <circle cx="222" cy="0" r="3" fill="#451A03" opacity="0.7" />
            <text
              x="0"
              y="6"
              textAnchor="middle"
              fill="#29150A"
              fontFamily={displayFont}
              fontSize="20"
              fontWeight="700"
              letterSpacing="0.18em"
            >
              PATALIPUTRA • c. 300 BCE
            </text>
          </g>
        </svg>
      </div>

      {/* Optical Tilt-Shift Macro Depth-of-Field Blur Bands (top & bottom bokeh) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 230,
          backdropFilter: "blur(9px)",
          WebkitBackdropFilter: "blur(9px)",
          maskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 175,
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          maskImage: "linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle warm vignette (below crisp HUD text) */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(18,13,11,0) 52%, rgba(12,8,6,0.68) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Crisp minimal top-left title & top-right macro scale badge */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 68,
          right: 68,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transform: `translateY(${interpolate(badgeSpring, [0, 1], [-28, 0])}px)`,
          opacity: interpolate(badgeSpring, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
          pointerEvents: "none",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.28em",
              color: "#F59E0B",
              textTransform: "uppercase",
            }}
          >
            Handcrafted Diorama
          </span>
          <span
            style={{
              fontFamily: displayFont,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: "#FFF7ED",
            }}
          >
            ANCIENT PATALIPUTRA
          </span>
        </div>

        <div
          style={{
            background: "rgba(18, 13, 11, 0.72)",
            border: "1px solid rgba(251, 191, 36, 0.38)",
            borderRadius: 6,
            padding: "10px 18px",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              backgroundColor: "#38BDF8",
              boxShadow: "0 0 10px #38BDF8",
            }}
          />
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: "#E2E8F0",
              textTransform: "uppercase",
            }}
          >
            Scale 1:500 • Tilt-Shift Macro
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
