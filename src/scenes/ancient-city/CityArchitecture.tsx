import React, { useMemo } from "react";
import { createRng, range } from "./prng";

/**
 * Helper to draw a curved Nagara-style temple shikhara with amalaka & kalasha finial.
 */
const ShikharaPath: React.FC<{
  x: number;
  baseY: number;
  w: number;
  h: number;
  fill: string;
  rim?: string;
  bands?: number;
}> = ({ x, baseY, w, h, fill, rim, bands = 5 }) => {
  const hw = w / 2;
  const topY = baseY - h;
  const d = [
    `M ${x - hw} ${baseY}`,
    `Q ${x - hw * 0.92} ${baseY - h * 0.52} ${x - hw * 0.3} ${topY + h * 0.14}`,
    `L ${x - hw * 0.16} ${topY + h * 0.08}`,
    `L ${x - hw * 0.18} ${topY + h * 0.045}`,
    `Q ${x} ${topY + h * 0.01} ${x + hw * 0.18} ${topY + h * 0.045}`,
    `L ${x + hw * 0.16} ${topY + h * 0.08}`,
    `L ${x + hw * 0.3} ${topY + h * 0.14}`,
    `Q ${x + hw * 0.92} ${baseY - h * 0.52} ${x + hw} ${baseY}`,
    `Z`,
  ].join(" ");

  const ribLines = Array.from({ length: bands }, (_, i) => {
    const t = (i + 1) / (bands + 1);
    const ry = baseY - h * (0.14 + t * 0.66);
    const rw = hw * (1 - t * 0.62);
    return (
      <line
        key={i}
        x1={x - rw}
        y1={ry}
        x2={x + rw}
        y2={ry}
        stroke={rim ?? "rgba(251,191,36,0.16)"}
        strokeWidth={1.5}
      />
    );
  });

  return (
    <g>
      <path d={d} fill={fill} />
      {/* Kalasha spire finial */}
      <line
        x1={x}
        y1={topY + h * 0.04}
        x2={x}
        y2={topY - h * 0.07}
        stroke={rim ?? fill}
        strokeWidth={Math.max(2, w * 0.025)}
        strokeLinecap="round"
      />
      <circle cx={x} cy={topY + h * 0.02} r={Math.max(2.5, w * 0.05)} fill={rim ?? fill} />
      <circle cx={x} cy={topY - h * 0.03} r={Math.max(1.8, w * 0.03)} fill={rim ?? fill} />
      {rim && ribLines}
    </g>
  );
};

/**
 * Helper to draw an ornate lotus-domed chhatri pavilion.
 */
const ChhatriPavilion: React.FC<{
  x: number;
  baseY: number;
  w: number;
  h: number;
  fill: string;
  glowColor?: string;
  rim?: string;
}> = ({ x, baseY, w, h, fill, glowColor, rim }) => {
  const hw = w / 2;
  const colTop = baseY - h * 0.42;
  const eaveY = colTop - h * 0.05;
  const domeBase = eaveY - h * 0.04;
  const domeTop = baseY - h;

  const pillars = [-0.72, -0.24, 0.24, 0.72].map((f, i) => (
    <rect
      key={i}
      x={x + f * hw - w * 0.045}
      y={colTop}
      width={Math.max(3, w * 0.09)}
      height={baseY - colTop}
      fill={fill}
    />
  ));

  return (
    <g>
      {/* Interior warm glow behind columns */}
      {glowColor && (
        <rect
          x={x - hw * 0.65}
          y={colTop + 2}
          width={hw * 1.3}
          height={baseY - colTop - 2}
          fill={glowColor}
          opacity={0.7}
        />
      )}
      {pillars}
      {/* Curved eave (chhajja) */}
      <path
        d={`M ${x - hw * 1.18} ${eaveY + 8} Q ${x} ${eaveY - 8} ${x + hw * 1.18} ${eaveY + 8} L ${x + hw * 0.96} ${colTop} L ${x - hw * 0.96} ${colTop} Z`}
        fill={fill}
      />
      {/* Onion / lotus dome */}
      <path
        d={`M ${x - hw * 0.78} ${domeBase} C ${x - hw * 0.96} ${domeBase - h * 0.34} ${x - hw * 0.28} ${domeTop + h * 0.14} ${x} ${domeTop + h * 0.05} C ${x + hw * 0.28} ${domeTop + h * 0.14} ${x + hw * 0.96} ${domeBase - h * 0.34} ${x + hw * 0.78} ${domeBase} Z`}
        fill={fill}
      />
      {/* Rim accent on left/right */}
      {rim && (
        <path
          d={`M ${x - hw * 0.78} ${domeBase} C ${x - hw * 0.96} ${domeBase - h * 0.34} ${x - hw * 0.28} ${domeTop + h * 0.14} ${x} ${domeTop + h * 0.05}`}
          fill="none"
          stroke={rim}
          strokeWidth={1.6}
          opacity={0.45}
        />
      )}
      {/* Spire finial */}
      <line
        x1={x}
        y1={domeTop + h * 0.06}
        x2={x}
        y2={domeTop - h * 0.12}
        stroke={rim ?? fill}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <circle cx={x} cy={domeTop + h * 0.01} r={Math.max(2, w * 0.045)} fill={rim ?? fill} />
    </g>
  );
};

/**
 * Helper to draw a grand tiered Dravidian-style gopuram tower.
 */
const GopuramTower: React.FC<{
  x: number;
  baseY: number;
  w: number;
  h: number;
  fill: string;
  rim?: string;
  tiers?: number;
}> = ({ x, baseY, w, h, fill, rim, tiers = 6 }) => {
  const els = [];
  for (let i = 0; i < tiers; i++) {
    const t0 = i / tiers;
    const t1 = (i + 1) / tiers;
    const tw = w * (1 - t0 * 0.62);
    const th = (h * 0.84) / tiers;
    const ty = baseY - t1 * h * 0.84;
    els.push(
      <g key={i}>
        <rect x={x - tw / 2} y={ty} width={tw} height={th + 1} fill={fill} />
        <rect
          x={x - tw / 2 - 4}
          y={ty}
          width={tw + 8}
          height={Math.max(3, th * 0.22)}
          fill={fill}
        />
        {rim && (
          <line
            x1={x - tw / 2 - 4}
            y1={ty}
            x2={x + tw / 2 + 4}
            y2={ty}
            stroke={rim}
            strokeWidth={1}
            opacity={0.28}
          />
        )}
      </g>,
    );
  }
  const topW = w * 0.34;
  const barrelY = baseY - h * 0.84;
  const barrelH = h * 0.16;
  return (
    <g>
      {els}
      {/* Barrel-vaulted sala crest */}
      <path
        d={`M ${x - topW * 0.62} ${barrelY} C ${x - topW * 0.62} ${barrelY - barrelH * 1.15} ${x + topW * 0.62} ${barrelY - barrelH * 1.15} ${x + topW * 0.62} ${barrelY} Z`}
        fill={fill}
      />
      {/* Row of kalasha finials along roof ridge */}
      {[-0.36, -0.18, 0, 0.18, 0.36].map((f, i) => (
        <line
          key={i}
          x1={x + f * topW}
          y1={barrelY - barrelH * 0.82}
          x2={x + f * topW}
          y2={barrelY - barrelH * 1.32}
          stroke={rim ?? fill}
          strokeWidth={1.6}
          opacity={0.7}
        />
      ))}
    </g>
  );
};

export const DistantHills: React.FC = () => (
  <svg
    viewBox="0 0 1920 1080"
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3B2940" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#1B192B" stopOpacity="1" />
      </linearGradient>
      <linearGradient id="hillNear" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2A1D31" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#151221" stopOpacity="1" />
      </linearGradient>
    </defs>
    {/* Far hazy ridge */}
    <path
      d="M-120,760 Q140,560 390,625 Q610,500 880,610 Q1160,515 1420,600 Q1680,500 2040,650 L2040,920 L-120,920 Z"
      fill="url(#hillFar)"
    />
    {/* Closer ridge */}
    <path
      d="M-120,790 Q180,650 480,695 Q760,605 1040,685 Q1340,605 1620,670 Q1850,625 2040,700 L2040,940 L-120,940 Z"
      fill="url(#hillNear)"
    />
  </svg>
);

export const FarTempleSkyline: React.FC = () => (
  <svg
    viewBox="0 0 1920 1080"
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <linearGradient id="farCityFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#321F2D" />
        <stop offset="100%" stopColor="#17111E" />
      </linearGradient>
    </defs>
    {/* Horizon citadel base wall */}
    <rect x="-80" y="648" width="2080" height="190" fill="url(#farCityFill)" />
    {/* Distant skyline silhouette clusters */}
    <GopuramTower x={180} baseY={655} w={110} h={175} fill="#2A1A28" rim="#F59E0B" tiers={5} />
    <ShikharaPath x={310} baseY={655} w={74} h={155} fill="#2A1A28" rim="#FBBF24" bands={4} />
    <ChhatriPavilion x={430} baseY={655} w={92} h={108} fill="#271926" rim="#F59E0B" />
    <ShikharaPath x={560} baseY={655} w={88} h={195} fill="#2E1D2B" rim="#F59E0B" bands={6} />
    <ShikharaPath x={655} baseY={655} w={56} h={125} fill="#261724" />
    {/* Grand central far temple mound framing the sun */}
    <ShikharaPath x={820} baseY={655} w={68} h={138} fill="#2D1C2A" rim="#FDE68A" />
    <ChhatriPavilion x={960} baseY={655} w={128} h={132} fill="#291A28" rim="#FDE68A" />
    <ShikharaPath x={1110} baseY={655} w={72} h={148} fill="#2D1C2A" rim="#FDE68A" />
    {/* East skyline cluster */}
    <GopuramTower x={1320} baseY={655} w={120} h={205} fill="#2C1B29" rim="#F59E0B" tiers={6} />
    <ShikharaPath x={1460} baseY={655} w={84} h={168} fill="#2A1A28" rim="#F59E0B" bands={5} />
    <ChhatriPavilion x={1595} baseY={655} w={96} h={112} fill="#271926" rim="#F59E0B" />
    <ShikharaPath x={1730} baseY={655} w={102} h={188} fill="#2E1D2B" rim="#F59E0B" bands={5} />
  </svg>
);

export const MidPalaceComplex: React.FC<{ frame: number }> = ({ frame }) => {
  const windows = useMemo(() => {
    const rng = createRng(108);
    const list: Array<{ x: number; y: number; w: number; h: number; phase: number; speed: number }> = [];
    // Left palace wing arched lamp windows
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 10; col++) {
        if (rng() > 0.22) {
          list.push({
            x: 80 + col * 52,
            y: 668 + row * 34,
            w: 14,
            h: 22,
            phase: range(rng, 0, Math.PI * 2),
            speed: range(rng, 0.08, 0.19),
          });
        }
      }
    }
    // Right palace wing arched lamp windows
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 10; col++) {
        if (rng() > 0.22) {
          list.push({
            x: 1320 + col * 52,
            y: 668 + row * 34,
            w: 14,
            h: 22,
            phase: range(rng, 0, Math.PI * 2),
            speed: range(rng, 0.08, 0.19),
          });
        }
      }
    }
    // Central terrace lamps
    for (let col = 0; col < 12; col++) {
      list.push({
        x: 680 + col * 48,
        y: 706,
        w: 11,
        h: 17,
        phase: range(rng, 0, Math.PI * 2),
        speed: range(rng, 0.09, 0.2),
      });
    }
    return list;
  }, []);

  return (
    <svg
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="palaceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D1422" />
          <stop offset="100%" stopColor="#0E0A12" />
        </linearGradient>
        <linearGradient id="lampGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Main terraced fortification base */}
      <rect x="-80" y="690" width="2080" height="125" fill="url(#palaceGrad)" />
      {/* Left palace block */}
      <rect x="20" y="636" width="590" height="72" fill="#1A121F" />
      <line x1="20" y1="636" x2="610" y2="636" stroke="#F59E0B" strokeWidth={1.6} opacity={0.35} />
      {/* Right palace block */}
      <rect x="1290" y="636" width="610" height="72" fill="#1A121F" />
      <line x1="1290" y1="636" x2="1900" y2="636" stroke="#F59E0B" strokeWidth={1.6} opacity={0.35} />

      {/* Left monumental temple & chhatri skyline */}
      <ChhatriPavilion x={115} baseY={638} w={94} h={104} fill="#1A121F" glowColor="#F59E0B" rim="#FBBF24" />
      <GopuramTower x={275} baseY={638} w={132} h={215} fill="#18111D" rim="#F59E0B" tiers={6} />
      <ShikharaPath x={430} baseY={638} w={92} h={172} fill="#1B1320" rim="#FBBF24" bands={5} />
      <ChhatriPavilion x={555} baseY={638} w={82} h={92} fill="#1A121F" glowColor="#F59E0B" rim="#FBBF24" />

      {/* Center low royal pavilion so glowing sun/moon reflects cleanly */}
      <ChhatriPavilion x={745} baseY={692} w={80} h={88} fill="#17101C" glowColor="#F59E0B" rim="#FDE68A" />
      <ChhatriPavilion x={1175} baseY={692} w={80} h={88} fill="#17101C" glowColor="#F59E0B" rim="#FDE68A" />

      {/* Right monumental temple & chhatri skyline */}
      <ChhatriPavilion x={1355} baseY={638} w={84} h={95} fill="#1A121F" glowColor="#F59E0B" rim="#FBBF24" />
      <ShikharaPath x={1490} baseY={638} w={96} h={184} fill="#1B1320" rim="#FBBF24" bands={5} />
      <GopuramTower x={1655} baseY={638} w={138} h={226} fill="#18111D" rim="#F59E0B" tiers={7} />
      <ChhatriPavilion x={1815} baseY={638} w={92} h={100} fill="#1A121F" glowColor="#F59E0B" rim="#FBBF24" />

      {/* Subtle golden temple flags fluttering gently */}
      {[275, 430, 1490, 1655].map((fx, i) => {
        const topY = i === 0 ? 406 : i === 1 ? 454 : i === 2 ? 442 : 394;
        const flutter = Math.sin(frame * 0.14 + i * 1.4) * 5;
        return (
          <path
            key={fx}
            d={`M ${fx} ${topY} Q ${fx + 14} ${topY + flutter} ${fx + 30} ${topY + 4 - flutter * 0.5} L ${fx} ${topY + 12} Z`}
            fill="#F59E0B"
            opacity={0.85}
          />
        );
      })}

      {/* Flickering arched palace lamp windows */}
      {windows.map((win, idx) => {
        const flicker = 0.62 + 0.38 * Math.sin(frame * win.speed + win.phase);
        const rx = win.w / 2;
        return (
          <path
            key={idx}
            d={`M ${win.x - rx} ${win.y + win.h} L ${win.x - rx} ${win.y + rx} A ${rx} ${rx} 0 0 1 ${win.x + rx} ${win.y + rx} L ${win.x + rx} ${win.y + win.h} Z`}
            fill="url(#lampGlow)"
            opacity={flicker}
          />
        );
      })}
    </svg>
  );
};

export const ForegroundGhats: React.FC<{ frame: number }> = ({ frame }) => {
  const torchPulse = 0.78 + 0.22 * Math.sin(frame * 0.24);
  const torchPulse2 = 0.78 + 0.22 * Math.sin(frame * 0.21 + 2.1);

  return (
    <svg
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="brazierGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="38%" stopColor="#F59E0B" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Left stepped stone ghat descending into river */}
      <path
        d="M-80,760 L260,760 L285,782 L315,782 L340,804 L370,804 L395,826 L425,826 L450,848 L-80,848 Z"
        fill="#0D0910"
      />
      {/* Subtle golden water-edge step highlights */}
      {[760, 782, 804, 826].map((sy, i) => (
        <line
          key={sy}
          x1={-80}
          y1={sy}
          x2={260 + i * 55}
          y2={sy}
          stroke="#F59E0B"
          strokeWidth={1.2}
          opacity={0.22}
        />
      ))}

      {/* Right stepped stone ghat descending into river */}
      <path
        d="M2000,760 L1660,760 L1635,782 L1605,782 L1580,804 L1550,804 L1525,826 L1495,826 L1470,848 L2000,848 Z"
        fill="#0D0910"
      />
      {[760, 782, 804, 826].map((sy, i) => (
        <line
          key={sy}
          x1={2000}
          y1={sy}
          x2={1660 - i * 55}
          y2={sy}
          stroke="#F59E0B"
          strokeWidth={1.2}
          opacity={0.22}
        />
      ))}

      {/* Left foreground chhatri & carved sandstone pillar */}
      <ChhatriPavilion x={92} baseY={760} w={138} h={168} fill="#09060C" glowColor="#F59E0B" rim="#FBBF24" />
      <rect x="234" y="692" width="18" height="72" fill="#0A070D" />
      <rect x="228" y="684" width="30" height="10" fill="#0A070D" />
      {/* Left brazier fire glow */}
      <circle cx={243} cy={674} r={46 * torchPulse} fill="url(#brazierGlow)" />
      <circle cx={243} cy={675} r={7} fill="#FEF9C3" opacity={torchPulse} />

      {/* Right foreground chhatri & carved sandstone pillar */}
      <ChhatriPavilion x={1828} baseY={760} w={138} h={168} fill="#09060C" glowColor="#F59E0B" rim="#FBBF24" />
      <rect x="1668" y="692" width="18" height="72" fill="#0A070D" />
      <rect x="1662" y="684" width="30" height="10" fill="#0A070D" />
      {/* Right brazier fire glow */}
      <circle cx={1677} cy={674} r={46 * torchPulse2} fill="url(#brazierGlow)" />
      <circle cx={1677} cy={675} r={7} fill="#FEF9C3" opacity={torchPulse2} />
    </svg>
  );
};
