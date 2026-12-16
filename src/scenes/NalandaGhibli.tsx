import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { createRng, range } from "./ancient-city/prng";
import { BirdFlock } from "./ancient-city/Atmosphere";
import { DistantHills } from "./ancient-city/CityArchitecture";

/**
 * Shared SVG painterly filters (lemo-opuscar gouache brushwork + paper grain).
 */
const PainterlyFilterDefs: React.FC = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      {/* Softens mechanical SVG edges into hand-painted gouache brushwork */}
      <filter id="gouache-edge" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.035"
          numOctaves="3"
          seed="11"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="2.5"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>

      {/* Lighter brushwork ripple for clouds and distant mist */}
      <filter id="gouache-cloud" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.022"
          numOctaves="3"
          seed="29"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="4.2"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>

      {/* Cold-press watercolor paper grain */}
      <filter id="gouache-paper">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.72"
          numOctaves="3"
          seed="17"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>

      <radialGradient id="gd-mote-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FEF3C7" stopOpacity="1" />
        <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.58" />
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
      </radialGradient>
    </defs>
  </svg>
);

/**
 * Procedural brick mortar courses & staggered weathered brick color patches.
 */
const BrickCourses: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  seed: number;
  rowHeight?: number;
  brickOpacity?: number;
}> = ({ x, y, width, height, seed, rowHeight = 7, brickOpacity = 0.42 }) => {
  const details = useMemo(() => {
    const rng = createRng(seed);
    const rows = Math.max(1, Math.floor(height / rowHeight));
    const lines: number[] = [];
    const bricks: { bx: number; by: number; bw: number; bh: number; fill: string; op: number }[] = [];
    const tones = ["#5C2218", "#7A2F22", "#B8593E", "#C96E4B", "#4A1B14", "#8F3B2B"];

    for (let r = 0; r < rows; r++) {
      const ly = y + r * rowHeight;
      if (r > 0) lines.push(ly);
      const count = Math.max(2, Math.floor(width / 38));
      for (let b = 0; b < count; b++) {
        if (rng() > 0.56) {
          bricks.push({
            bx: x + range(rng, 0, Math.max(2, width - 22)),
            by: ly + 1,
            bw: range(rng, 10, 26),
            bh: Math.max(3, rowHeight - 2),
            fill: tones[Math.floor(rng() * tones.length)],
            op: range(rng, 0.16, brickOpacity),
          });
        }
      }
    }
    return { lines, bricks };
  }, [x, y, width, height, seed, rowHeight, brickOpacity]);

  return (
    <g pointerEvents="none">
      {details.bricks.map((b, i) => (
        <rect key={`b${i}`} x={b.bx} y={b.by} width={b.bw} height={b.bh} fill={b.fill} opacity={b.op} />
      ))}
      {details.lines.map((ly, i) => (
        <line
          key={`l${i}`}
          x1={x}
          y1={ly}
          x2={x + width}
          y2={ly}
          stroke="#431812"
          strokeWidth={0.9}
          opacity={0.28}
        />
      ))}
    </g>
  );
};

/**
 * Seeded organic green moss patches & hanging vine tendrils along brick cornices.
 */
const MossAndVines: React.FC<{
  x: number;
  y: number;
  width: number;
  seed: number;
  vineCount?: number;
  shade?: "lit" | "shadow";
}> = ({ x, y, width, seed, vineCount = 4, shade = "lit" }) => {
  const flora = useMemo(() => {
    const rng = createRng(seed);
    const clumps = Array.from({ length: Math.max(4, Math.floor(width / 36)) }, (_, i) => ({
      cx: x + range(rng, 6, Math.max(10, width - 6)),
      cy: y + range(rng, -2.5, 2.5),
      rx: range(rng, 12, 28),
      ry: range(rng, 4.5, 9.5),
      c:
        shade === "lit"
          ? i % 2 === 0
            ? "#4F7A40"
            : "#6E924B"
          : i % 2 === 0
            ? "#2A4628"
            : "#3A5D34",
      op: range(rng, 0.72, 0.94),
    }));
    const vines = Array.from({ length: vineCount }, () => {
      const vx = x + range(rng, 8, Math.max(12, width - 8));
      const len = range(rng, 16, 48);
      const bend = range(rng, -9, 9);
      return { vx, vy: y + 1, len, bend, stroke: shade === "lit" ? "#3E6633" : "#253D23" };
    });
    return { clumps, vines };
  }, [x, y, width, seed, vineCount, shade]);

  return (
    <g pointerEvents="none">
      {flora.clumps.map((c, i) => (
        <ellipse key={`m${i}`} cx={c.cx} cy={c.cy} rx={c.rx} ry={c.ry} fill={c.c} opacity={c.op} />
      ))}
      {flora.vines.map((v, i) => (
        <g key={`v${i}`}>
          <path
            d={`M ${v.vx} ${v.vy} Q ${v.vx + v.bend} ${v.vy + v.len * 0.55} ${v.vx - v.bend * 0.4} ${v.vy + v.len}`}
            fill="none"
            stroke={v.stroke}
            strokeWidth={2.2}
            strokeLinecap="round"
            opacity={0.85}
          />
          <circle cx={v.vx + v.bend * 0.45} cy={v.vy + v.len * 0.45} r={2.3} fill={v.stroke} opacity={0.9} />
          <circle cx={v.vx - v.bend * 0.2} cy={v.vy + v.len * 0.8} r={2.0} fill="#5C8644" opacity={0.85} />
        </g>
      ))}
    </g>
  );
};

/**
 * Multi-tiered conical chattravali umbrella finial (authentic Buddhist stupa crown, NO crossbar).
 */
const ChattravaliSpire: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Harmika molded pedestal */}
    <rect x="-12" y="-8" width="24" height="8" fill="#B6553B" />
    <rect x="-14" y="-11" width="28" height="3.5" fill="#D9815A" />
    {/* Conical stacked stone discs (chattravali) */}
    {[0, 1, 2, 3, 4, 5].map((tier) => {
      const w = 22 - tier * 3.1;
      const ty = -14 - tier * 5.2;
      return (
        <g key={tier}>
          <rect
            x={-w / 2}
            y={ty}
            width={w}
            height="3.4"
            rx="1.2"
            fill={tier % 2 === 0 ? "#8B3A2A" : "#C96D4B"}
          />
          <rect
            x={-w / 2}
            y={ty}
            width={w * 0.48}
            height="2.1"
            fill="#FDE68A"
            opacity={0.45}
          />
        </g>
      );
    })}
    {/* Tapered lotus bud finial */}
    <path d="M -3.2 -45 Q 0 -56 3.2 -45 Z" fill="#E39B62" />
    <circle cx="0" cy="-54" r="2.2" fill="#FEF3C7" opacity={0.85} />
  </g>
);

/**
 * Carved chaitya horseshoe-arch niche framed by miniature pilasters.
 */
const ChaityaNiche: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  lit?: boolean;
}> = ({ x, y, w, h, lit = true }) => {
  const hw = w / 2;
  const wallColor = lit ? "#B8553B" : "#7D3124";
  const pilasterColor = lit ? "#DC8159" : "#9E4632";
  const cavity = lit ? "#4E1F18" : "#30120E";
  return (
    <g>
      {/* Left & right miniature pilasters */}
      <rect x={x - hw - 3} y={y - h} width={3.2} height={h} fill={pilasterColor} />
      <rect x={x + hw - 0.2} y={y - h} width={3.2} height={h} fill={lit ? "#9E4632" : "#5D231A"} />
      {/* Pilaster capitals */}
      <rect x={x - hw - 4.2} y={y - h - 2.4} width={5.6} height={2.8} fill={pilasterColor} />
      <rect x={x + hw - 1.4} y={y - h - 2.4} width={5.6} height={2.8} fill={pilasterColor} />
      {/* Recessed chaitya horseshoe-arch cavity */}
      <path
        d={`M ${x - hw * 0.78} ${y} L ${x - hw * 0.78} ${y - h * 0.52} Q ${x - hw * 0.85} ${y - h * 0.88} ${x} ${y - h * 0.96} Q ${x + hw * 0.85} ${y - h * 0.88} ${x + hw * 0.78} ${y - h * 0.52} L ${x + hw * 0.78} ${y} Z`}
        fill={cavity}
      />
      {/* Subtle carved arch molding halo */}
      <path
        d={`M ${x - hw * 0.82} ${y - h * 0.52} Q ${x - hw * 0.9} ${y - h * 0.94} ${x} ${y - h * 1.02} Q ${x + hw * 0.9} ${y - h * 0.94} ${x + hw * 0.82} ${y - h * 0.52}`}
        fill="none"
        stroke={wallColor}
        strokeWidth={2.0}
      />
      {/* Subtle warm rim inside lit arch */}
      {lit && (
        <path
          d={`M ${x - hw * 0.72} ${y - h * 0.52} Q ${x - hw * 0.75} ${y - h * 0.8} ${x - 1} ${y - h * 0.9}`}
          fill="none"
          stroke="#E8A275"
          strokeWidth={1.1}
          opacity={0.48}
        />
      )}
    </g>
  );
};

/**
 * Corner panchayatana shrine tower (authentic square stepped Nalanda corner tower).
 */
const PanchayatanaTower: React.FC<{
  x: number;
  baseY: number;
  w: number;
  h: number;
  seed: number;
  lit?: boolean;
}> = ({ x, baseY, w, h, seed, lit = true }) => {
  const hw = w / 2;
  const body = lit ? "#B45238" : "#7F3325";
  const side = lit ? "#853628" : "#5B2219";
  const cornice = lit ? "#D87C55" : "#9E4733";
  return (
    <g transform={`translate(${x}, ${baseY})`}>
      {/* Plinth base */}
      <rect x={-hw - 4} y={-10} width={w + 8} height={10} fill={side} />
      <rect x={-hw - 5} y={-13} width={w + 10} height={4} fill={cornice} />
      {/* Main tower shaft */}
      <rect x={-hw} y={-h} width={w} height={h - 10} fill={body} />
      <rect x={0} y={-h} width={hw} height={h - 10} fill={side} />
      <BrickCourses x={-hw} y={-h} width={w} height={h - 10} seed={seed} rowHeight={6.5} />
      {/* Recessed chaitya niche */}
      <ChaityaNiche x={0} y={-18} w={w * 0.44} h={h * 0.42} lit={lit} />
      {/* Corbelled stepped brick superstructure */}
      {[0, 1, 2, 3].map((t) => {
        const tw = w + 6 - t * (w * 0.2);
        const ty = -h - t * 11;
        return (
          <g key={t}>
            <rect x={-tw / 2} y={ty - 10} width={tw} height={10} fill={t % 2 === 0 ? body : cornice} />
            <rect x={0} y={ty - 10} width={tw / 2} height={10} fill={side} opacity={0.62} />
            <rect x={-tw / 2 - 2} y={ty - 12} width={tw + 4} height={3} fill={cornice} />
          </g>
        );
      })}
      {/* Conical chattravali finial */}
      <ChattravaliSpire x={0} y={-h - 44} scale={0.78} />
      {/* Moss clinging to stepped roof */}
      <MossAndVines x={-hw} y={-h - 2} width={w} seed={seed + 41} vineCount={2} shade={lit ? "lit" : "shadow"} />
    </g>
  );
};

/**
 * Upgraded painterly Studio Ghibli cumulus cloud (golden-amber rims + warm cream + violet-slate shadow).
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
    const primary = Array.from({ length: 13 }, (_, i) => {
      const t = i / 12;
      const arc = Math.sin(t * Math.PI);
      const tower = Math.pow(Math.sin(t * Math.PI), 2.1);
      return {
        cx: -235 + t * 470 + range(rng, -24, 24),
        cy: 34 - arc * range(rng, 45, 92) - tower * range(rng, 10, 46),
        r: range(rng, 38, 86) * (0.62 + arc * 0.52),
      };
    });
    const wisps = Array.from({ length: 5 }, () => ({
      cx: range(rng, -210, 210),
      cy: range(rng, -55, 22),
      rx: range(rng, 36, 74),
      ry: range(rng, 12, 24),
    }));
    return { primary, wisps };
  }, [seed]);

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      opacity={opacity}
      filter="url(#gouache-cloud)"
    >
      {/* Cool violet-slate shadowed underside */}
      {puffs.primary.map((p, i) => (
        <circle key={`s1-${i}`} cx={p.cx + 8} cy={p.cy + 20} r={p.r * 0.96} fill="#475569" opacity={0.86} />
      ))}
      <rect x="-240" y="16" width="480" height="44" rx="22" fill="#475569" opacity={0.82} />
      {puffs.primary.map((p, i) => (
        <circle key={`s2-${i}`} cx={p.cx + 4} cy={p.cy + 12} r={p.r * 0.95} fill="#64748B" opacity={0.85} />
      ))}
      {/* Warm peach-apricot transition midtone */}
      {puffs.primary.map((p, i) => (
        <circle key={`m1-${i}`} cx={p.cx - 1} cy={p.cy + 3} r={p.r * 0.93} fill="#FDBA74" opacity={0.78} />
      ))}
      {/* Warm cream body */}
      {puffs.primary.map((p, i) => (
        <circle key={`b1-${i}`} cx={p.cx - 5} cy={p.cy - 4} r={p.r * 0.86} fill="#FFF4DF" />
      ))}
      {/* Sunlit golden-amber top rim highlights */}
      {puffs.primary.map((p, i) => (
        <circle key={`h1-${i}`} cx={p.cx - 8} cy={p.cy - 14} r={p.r * 0.44} fill="#FDE68A" opacity={0.82} />
      ))}
      {/* Warm cream body painted over lower highlight to leave crisp golden top rim */}
      {puffs.primary.map((p, i) => (
        <circle key={`b2-${i}`} cx={p.cx - 4} cy={p.cy - 2} r={p.r * 0.78} fill="#FFF4DF" opacity={0.94} />
      ))}
      {/* Soft peach-apricot mid-shadow */}
      {puffs.primary.map((p, i) => (
        <circle key={`m2-${i}`} cx={p.cx + 2} cy={p.cy + 10} r={p.r * 0.76} fill="#FDBA74" opacity={0.34} />
      ))}
      {/* Soft drifting cloud wisps */}
      {puffs.wisps.map((w, i) => (
        <ellipse key={`w-${i}`} cx={w.cx} cy={w.cy} rx={w.rx} ry={w.ry} fill="#FDE68A" opacity={0.28} />
      ))}
    </g>
  );
};

/**
 * Upgraded asymmetrical gnarled Banyan & Sal trees built from irregular leaf-brush clusters.
 */
export const PaintedTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  phase: number;
  seed?: number;
  variant?: "banyan" | "sal";
  tint?: "deep" | "mid" | "silhouette";
}> = ({ x, y, scale = 1, frame, phase, seed = 401, variant = "sal", tint = "mid" }) => {
  const t = frame / 30;
  const sway = (Math.sin(0.95 * t + phase) + 0.35 * Math.sin(2.2 * t + 1.7 * phase)) * 1.35;

  const palette =
    tint === "silhouette"
      ? { trunk: "#1C1718", root: "#130F10", dark: "#162121", mid: "#22342C", light: "#3C553D", rim: "#F5C26B" }
      : tint === "deep"
        ? { trunk: "#33221D", root: "#221612", dark: "#1D3428", mid: "#2E4F37", light: "#517A48", rim: "#F7D388" }
        : { trunk: "#462D20", root: "#2F1D14", dark: "#26442F", mid: "#3C6740", light: "#6E9A50", rim: "#FDE68A" };

  const foliage = useMemo(() => {
    const rng = createRng(seed);
    const count = variant === "banyan" ? 20 : 15;
    const spreadX = variant === "banyan" ? 105 : 62;
    const centerY = variant === "banyan" ? -128 : -148;
    const spreadY = variant === "banyan" ? 38 : 54;

    const clusters = Array.from({ length: count }, (_, i) => {
      const ang = range(rng, 0, Math.PI * 2);
      const rad = Math.pow(rng(), 0.72);
      const cx = Math.cos(ang) * spreadX * rad + range(rng, -14, 14);
      const cy = centerY + Math.sin(ang) * spreadY * rad + range(rng, -10, 12);
      const rx = range(rng, 22, variant === "banyan" ? 48 : 38);
      const ry = range(rng, 14, 30);
      const rot = range(rng, -24, 24);
      const layer = cy > centerY + 6 ? "dark" : i % 3 === 0 ? "light" : "mid";
      return { cx, cy, rx, ry, rot, layer };
    });

    const propRoots =
      variant === "banyan"
        ? Array.from({ length: 6 }, () => {
            const rx = range(rng, -68, 68);
            return { rx, sway: range(rng, -6, 6), w: range(rng, 2.2, 4.4) };
          })
        : [];

    return { clusters, propRoots };
  }, [seed, variant]);

  return (
    <g
      transform={`translate(${x}, ${y}) skewX(${sway}) scale(${scale})`}
      filter="url(#gouache-edge)"
    >
      {/* Banyan aerial prop roots */}
      {foliage.propRoots.map((pr, i) => (
        <path
          key={`pr-${i}`}
          d={`M ${pr.rx} -96 Q ${pr.rx + pr.sway} -48 ${pr.rx * 0.94} 2`}
          fill="none"
          stroke={palette.root}
          strokeWidth={pr.w}
          opacity={0.78}
        />
      ))}

      {/* Gnarled trunk & flaring buttress roots */}
      {variant === "banyan" ? (
        <g>
          <path
            d="M -42 6 Q -22 -14 -18 -56 Q -20 -88 -54 -116 L -38 -122 Q -8 -96 -6 -68 L 10 -68 Q 16 -96 52 -124 L 62 -114 Q 24 -84 22 -52 Q 24 -12 46 6 Q 12 -4 -2 4 Q -16 -6 -42 6 Z"
            fill={palette.trunk}
          />
          <path d="M -18 -56 Q -10 -86 -2 -116 L 12 -114 Q 6 -82 14 -50 Z" fill={palette.root} opacity={0.55} />
        </g>
      ) : (
        <g>
          <path
            d="M -22 4 Q -11 -16 -9 -78 Q -10 -116 -24 -146 L -12 -150 Q -2 -120 0 -92 L 8 -92 Q 16 -120 26 -144 L 34 -138 Q 14 -110 10 -78 Q 12 -18 24 4 Z"
            fill={palette.trunk}
          />
          <path d="M -9 -78 Q 0 -30 -4 2 L 6 2 Q 8 -32 6 -76 Z" fill={palette.root} opacity={0.45} />
        </g>
      )}

      {/* Layered irregular leaf-brush clusters */}
      {foliage.clusters
        .filter((c) => c.layer === "dark")
        .map((c, i) => (
          <ellipse
            key={`ld-${i}`}
            cx={c.cx}
            cy={c.cy}
            rx={c.rx}
            ry={c.ry}
            transform={`rotate(${c.rot} ${c.cx} ${c.cy})`}
            fill={palette.dark}
          />
        ))}
      {foliage.clusters
        .filter((c) => c.layer === "mid")
        .map((c, i) => (
          <ellipse
            key={`lm-${i}`}
            cx={c.cx}
            cy={c.cy}
            rx={c.rx}
            ry={c.ry}
            transform={`rotate(${c.rot} ${c.cx} ${c.cy})`}
            fill={palette.mid}
          />
        ))}
      {foliage.clusters
        .filter((c) => c.layer === "light")
        .map((c, i) => (
          <g key={`ll-${i}`}>
            <ellipse
              cx={c.cx}
              cy={c.cy}
              rx={c.rx * 0.92}
              ry={c.ry * 0.88}
              transform={`rotate(${c.rot} ${c.cx} ${c.cy})`}
              fill={palette.light}
            />
            {/* Dappled golden sunrise rim highlight */}
            <ellipse
              cx={c.cx - c.rx * 0.25}
              cy={c.cy - c.ry * 0.34}
              rx={c.rx * 0.45}
              ry={c.ry * 0.32}
              fill={palette.rim}
              opacity={0.34}
            />
          </g>
        ))}
    </g>
  );
};

/**
 * GreatStupaComplex — Authentic Nalanda Temple Site No. 3 (Sariputta Stupa).
 * Monumental stepped-terrace brick pyramid, 4 corner panchayatana towers,
 * rows of carved chaitya niches, pilasters, grand staircase & conical chattravali spires.
 */
export const GreatStupaComplex: React.FC<{
  x: number;
  baseY: number;
  scale?: number;
}> = ({ x, baseY, scale = 1 }) => (
  <g transform={`translate(${x}, ${baseY}) scale(${scale})`} filter="url(#gouache-edge)">
    {/* Soft grounded shadow */}
    <ellipse cx="14" cy="8" rx="315" ry="20" fill="#18211A" opacity={0.46} />

    {/* Back-upper corner panchayatana towers (drawn behind main sanctum) */}
    <PanchayatanaTower x={-124} baseY={-196} w={54} h={64} seed={501} lit={true} />
    <PanchayatanaTower x={124} baseY={-196} w={54} h={64} seed={502} lit={false} />

    {/* Tier 1: Wide battered stepped-terrace brick plinth */}
    <rect x="-270" y="-76" width="540" height="76" fill="#A64933" />
    <rect x="0" y="-76" width="270" height="76" fill="#752E22" />
    <BrickCourses x={-270} y={-76} width={540} height={76} seed={601} rowHeight={7.5} />
    {/* Stepped horizontal brick cornices */}
    <rect x="-276" y="-82" width="552" height="7" fill="#CE6D4C" />
    <rect x="-272" y="-87" width="544" height="5" fill="#8C3929" />
    {/* Tier 1 rhythmic chaitya horseshoe-arch niches */}
    {[-222, -184, -146, -108, 108, 146, 184, 222].map((nx) => (
      <ChaityaNiche key={`t1-${nx}`} x={nx} y={-14} w={20} h={42} lit={nx < 0} />
    ))}
    <MossAndVines x={-274} y={-84} width={220} seed={701} vineCount={5} shade="lit" />
    <MossAndVines x={60} y={-84} width={212} seed={702} vineCount={4} shade="shadow" />

    {/* Tier 2: Intermediate stepped terrace */}
    <rect x="-208" y="-148" width="416" height="62" fill="#B25138" />
    <rect x="0" y="-148" width="208" height="62" fill="#7E3225" />
    <BrickCourses x={-208} y={-148} width={416} height={62} seed={602} rowHeight={7} />
    <rect x="-214" y="-154" width="428" height="7" fill="#D97C56" />
    <rect x="-210" y="-159" width="420" height="5" fill="#8F3B2B" />
    {[-168, -132, -96, 96, 132, 168].map((nx) => (
      <ChaityaNiche key={`t2-${nx}`} x={nx} y={-96} w={18} h={36} lit={nx < 0} />
    ))}
    <MossAndVines x={-212} y={-156} width={170} seed={703} vineCount={4} shade="lit" />
    <MossAndVines x={54} y={-156} width={156} seed={704} vineCount={3} shade="shadow" />

    {/* Tier 3: Upper monastery shrine platform */}
    <rect x="-148" y="-212" width="296" height="54" fill="#BC5B40" />
    <rect x="0" y="-212" width="148" height="54" fill="#843527" />
    <BrickCourses x={-148} y={-212} width={296} height={54} seed={603} rowHeight={6.5} />
    <rect x="-154" y="-218" width="308" height="7" fill="#E0865E" />
    {[-114, -80, 80, 114].map((nx) => (
      <ChaityaNiche key={`t3-${nx}`} x={nx} y={-166} w={16} h={32} lit={nx < 0} />
    ))}

    {/* Central stepped pyramidal shrine sanctuary (authentic rectilinear brick tower, NO church dome) */}
    <g transform="translate(0, -218)">
      <rect x="-66" y="-68" width="132" height="68" fill="#BD5B40" />
      <rect x="0" y="-68" width="66" height="68" fill="#823426" />
      <BrickCourses x={-66} y={-68} width={132} height={68} seed={604} rowHeight={6} />
      {/* Three central carved chaitya sanctum niches */}
      <ChaityaNiche x={-36} y={-10} w={15} h={36} lit={true} />
      <ChaityaNiche x={0} y={-8} w={22} h={46} lit={true} />
      <ChaityaNiche x={36} y={-10} w={15} h={36} lit={false} />
      {/* Stepped corbelled brick pyramid courses */}
      {[0, 1, 2, 3, 4].map((tier) => {
        const tw = 144 - tier * 20;
        const ty = -68 - tier * 13;
        return (
          <g key={tier}>
            <rect x={-tw / 2} y={ty - 12} width={tw} height={12} fill={tier % 2 === 0 ? "#B45339" : "#D47854"} />
            <rect x={0} y={ty - 12} width={tw / 2} height={12} fill="#7B3023" opacity={0.62} />
            <rect x={-tw / 2 - 2} y={ty - 14} width={tw + 4} height={3} fill="#E69469" />
          </g>
        );
      })}
      {/* Warm sunlit rim on left pyramid profile */}
      <line x1="-68" y1="-68" x2="-30" y2="-134" stroke="#FEF3C7" strokeWidth={2.2} opacity={0.52} />
      {/* Multi-tiered conical chattravali umbrella spire */}
      <ChattravaliSpire x={0} y={-136} scale={1.12} />
      <MossAndVines x={-68} y={-70} width={136} seed={705} vineCount={4} shade="lit" />
    </g>

    {/* Grand central projecting staircase with stepped brick balustrades */}
    <g>
      <polygon points="-52,-214 52,-214 82,2 -82,2" fill="#C46547" />
      <polygon points="0,-214 52,-214 82,2 0,2" fill="#9E4532" opacity={0.42} />
      {Array.from({ length: 18 }, (_, i) => {
        const t = i / 17;
        const sy = -208 + t * 204;
        const sw = 46 + t * 32;
        return (
          <line
            key={i}
            x1={-sw}
            y1={sy}
            x2={sw}
            y2={sy}
            stroke={i % 2 === 0 ? "#63251B" : "#E59A70"}
            strokeWidth={2.4}
            opacity={0.78}
          />
        );
      })}
      {/* Heavy weathered brick balustrades flanking stairs */}
      <polygon points="-58,-214 -46,-214 -72,2 -90,2" fill="#8C3929" />
      <polygon points="58,-214 46,-214 72,2 90,2" fill="#59221A" />
      <line x1="-58" y1="-214" x2="-90" y2="2" stroke="#E08B62" strokeWidth={2.2} opacity={0.65} />
    </g>

    {/* Front-lower corner panchayatana towers */}
    <PanchayatanaTower x={-232} baseY={-76} w={62} h={78} seed={503} lit={true} />
    <PanchayatanaTower x={232} baseY={-76} w={62} h={78} seed={504} lit={false} />

    {/* Base moss clumps */}
    <MossAndVines x={-268} y={2} width={170} seed={706} vineCount={0} shade="lit" />
    <MossAndVines x={100} y={2} width={172} seed={707} vineCount={0} shade="shadow" />
  </g>
);

/**
 * ViharaMonasteryWing — Expansive multi-courtyard red-brick monastery wing
 * with colonnaded veranda, recessed arched monks' cells, chipped ruin tops & sunken steps.
 */
export const ViharaMonasteryWing: React.FC<{
  x: number;
  baseY: number;
  width: number;
  height: number;
  seed: number;
  lit?: boolean;
}> = ({ x, baseY, width, height, seed, lit = true }) => {
  const layout = useMemo(() => {
    const rng = createRng(seed);
    const cellSpacing = 52;
    const cellCount = Math.max(4, Math.floor((width - 40) / cellSpacing));
    const chips: string[] = [];
    // Stepped chipped ruin top profile
    let px = 0;
    const topPts = [`M 0 ${-height}`];
    while (px < width) {
      const stepW = range(rng, 28, 72);
      const drop = rng() > 0.62 ? range(rng, 4, 22) : range(rng, -4, 4);
      px = Math.min(width, px + stepW);
      topPts.push(`L ${px} ${-height + drop}`);
    }
    topPts.push(`L ${width} 0 L 0 0 Z`);
    chips.push(topPts.join(" "));
    return { cellCount, cellSpacing, ruinPath: chips[0] };
  }, [width, height, seed]);

  const wallFill = lit ? "#9E4431" : "#783024";
  const verandaFill = lit ? "#B4543A" : "#893728";
  const trim = lit ? "#D27552" : "#9E4934";

  return (
    <g transform={`translate(${x}, ${baseY})`} filter="url(#gouache-edge)">
      {/* Thick battered weathered brick wall with chipped ruin silhouette */}
      <path d={layout.ruinPath} fill={wallFill} />
      <BrickCourses x={0} y={-height + 8} width={width} height={height - 8} seed={seed + 11} rowHeight={7.5} />

      {/* Upper horizontal cornice ledge */}
      <rect x={-4} y={-height + 24} width={width + 8} height={6} fill={trim} opacity={0.9} />

      {/* Colonnaded veranda backing */}
      <rect x={16} y={-height * 0.64} width={width - 32} height={height * 0.56} fill={verandaFill} opacity={0.85} />

      {/* Rhythmic rows of recessed arched monks' cells & brick piers */}
      {Array.from({ length: layout.cellCount }, (_, i) => {
        const cx = 36 + i * layout.cellSpacing;
        return (
          <g key={i}>
            <path
              d={`M ${cx - 14} -8 L ${cx - 14} ${-height * 0.42} Q ${cx - 14} ${-height * 0.58} ${cx} ${-height * 0.6} Q ${cx + 14} ${-height * 0.58} ${cx + 14} ${-height * 0.42} L ${cx + 14} -8 Z`}
              fill="#3B1712"
            />
            {/* Sunlit inner arch rim */}
            <path
              d={`M ${cx - 12} ${-height * 0.42} Q ${cx - 12} ${-height * 0.54} ${cx - 2} ${-height * 0.57}`}
              fill="none"
              stroke="#E5986D"
              strokeWidth={1.3}
              opacity={0.45}
            />
            {/* Colonnaded square brick pier between cells */}
            <rect x={cx + 18} y={-height * 0.62} width={11} height={height * 0.62 - 6} fill={trim} opacity={0.82} />
          </g>
        );
      })}

      {/* Sunken courtyard entry steps */}
      <rect x={width * 0.36} y={-4} width={width * 0.28} height={6} fill="#6F2B20" />
      <rect x={width * 0.38} y={2} width={width * 0.24} height={5} fill="#8F3C2B" />
      <rect x={width * 0.4} y={7} width={width * 0.2} height={4} fill="#5B2219" />

      {/* Moss & hanging vines across chipped ruin top */}
      <MossAndVines x={6} y={-height + 2} width={width - 12} seed={seed + 77} vineCount={6} shade={lit ? "lit" : "shadow"} />
    </g>
  );
};

/**
 * VotiveStupaCluster — Dense asymmetrical cluster of 22 small & medium weathered brick votive stupas.
 */
export const VotiveStupaCluster: React.FC<{
  baseY: number;
  seed: number;
  count?: number;
}> = ({ baseY, seed, count = 22 }) => {
  const stupas = useMemo(() => {
    const rng = createRng(seed);
    return Array.from({ length: count }, (_, i) => {
      // Asymmetrical scatter mostly on left & right courtyard wings, leaving center path partially open
      const leftBias = i % 3 !== 0;
      const sx = leftBias
        ? range(rng, 140, 820)
        : range(rng, 1180, 1790);
      const sy = baseY + range(rng, -28, 38);
      const sc = range(rng, 0.56, 1.24);
      const broken = rng() > 0.58;
      const tone = rng() > 0.5 ? "#A94C35" : "#933E2B";
      const shade = "#68291E";
      return { id: i, sx, sy, sc, broken, tone, shade, mSeed: Math.floor(range(rng, 1, 9999)) };
    }).sort((a, b) => a.sy - b.sy);
  }, [baseY, seed, count]);

  return (
    <g filter="url(#gouache-edge)">
      {stupas.map((st) => (
        <g key={st.id} transform={`translate(${st.sx}, ${st.sy}) scale(${st.sc})`}>
          {/* Soft grounded shadow */}
          <ellipse cx="4" cy="3" rx="34" ry="7" fill="#18221A" opacity={0.42} />
          {/* Molded square brick plinth */}
          <rect x="-26" y="-22" width="52" height="22" fill={st.tone} />
          <rect x="0" y="-22" width="26" height="22" fill={st.shade} />
          <rect x="-29" y="-25" width="58" height="4" fill="#D47652" />
          {/* Cylindrical lotus drum */}
          <rect x="-20" y="-42" width="40" height="17" fill={st.tone} />
          <rect x="0" y="-42" width="20" height="17" fill={st.shade} />
          {/* Bell-shaped brick body or weathered broken top */}
          {st.broken ? (
            <path
              d="M -18 -42 L -16 -56 L -7 -52 L 3 -61 L 12 -54 L 18 -42 Z"
              fill={st.tone}
            />
          ) : (
            <>
              <path
                d="M -18 -42 C -20 -64 -10 -76 0 -76 C 10 -76 20 -64 18 -42 Z"
                fill={st.tone}
              />
              <path d="M 0 -76 C 10 -76 20 -64 18 -42 L 0 -42 Z" fill={st.shade} />
              <ChattravaliSpire x={0} y={-76} scale={0.46} />
            </>
          )}
          {/* Subtle moss cap */}
          <ellipse cx="-8" cy={st.broken ? -54 : -42} rx="11" ry="4" fill="#4B743B" opacity={0.82} />
        </g>
      ))}
    </g>
  );
};

/**
 * Rolling MorningMist ribbons driven horizontally by frame.
 */
export const MorningMist: React.FC<{
  frame: number;
  durationInFrames: number;
  opacity?: number;
  top?: string;
  speed?: number;
}> = ({ frame, durationInFrames, opacity = 0.28, top = "52%", speed = 1 }) => {
  const driftA = interpolate(frame, [0, durationInFrames], [-160 * speed, 160 * speed]);
  const driftB = interpolate(frame, [0, durationInFrames], [130 * speed, -130 * speed]);
  const breathe = 0.88 + 0.12 * Math.sin(frame * 0.025);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: "-20%",
          right: "-20%",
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
          left: "-20%",
          right: "-20%",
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
export const DawnSunbeams: React.FC<{ frame: number }> = ({ frame }) => {
  const pulseA = 0.14 + 0.05 * Math.sin(frame * 0.022);
  const pulseB = 0.09 + 0.04 * Math.sin(frame * 0.017 + 1.4);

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
            "linear-gradient(180deg, rgba(254,243,199,0.92) 0%, rgba(245,158,11,0.32) 52%, rgba(245,158,11,0) 86%)",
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
 * Deterministic floating GoldenDustParticles driven by frame.
 */
export const GoldenDustParticles: React.FC<{
  frame: number;
  count: number;
  seed: number;
  opacity?: number;
}> = ({ frame, count, seed, opacity = 0.42 }) => {
  const particles = useMemo(() => {
    const rng = createRng(seed);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: range(rng, 0, 1920),
      y: range(rng, 0, 1080),
      r: range(rng, 1.4, 4.2),
      vx: range(rng, 0.2, 0.6),
      vy: range(rng, -0.56, -0.14),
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
      {particles.map((p) => {
        const rawX = p.x + frame * p.vx + Math.sin(frame * p.swayFreq + p.phase) * p.swayAmp;
        const rawY = p.y + frame * p.vy;
        const cx = ((rawX % 1920) + 1920) % 1920;
        const cy = ((rawY % 1080) + 1080) % 1080;
        const twinkle =
          0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * p.twinkleSpeed + p.phase));

        return (
          <g key={p.id} opacity={twinkle}>
            <circle cx={cx} cy={cy} r={p.r * 3.1} fill="url(#gd-mote-glow)" />
            <circle cx={cx} cy={cy} r={p.r * 0.72} fill={p.hue} />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Foreground ruined brick walls + wind-swaying Bezier grass blades.
 */
const ForegroundRuinsAndGrass: React.FC<{ frame: number }> = ({ frame }) => {
  const blades = useMemo(() => {
    const rng = createRng(9087);
    return Array.from({ length: 205 }, (_, i) => {
      const baseX = (i / 204) * 2120 - 100 + range(rng, -10, 10);
      const height = range(rng, 52, 168);
      const width = range(rng, 3.2, 7.6);
      const baseY = 1094 + range(rng, -12, 14);
      const lean = range(rng, -16, 18);
      const layer = rng();
      const color =
        layer < 0.36 ? "#18241C" : layer < 0.72 ? "#253A26" : "#3E5D33";
      const highlight = layer > 0.78;
      return { id: i, baseX, baseY, height, width, lean, color, highlight, phase: range(rng, 0, Math.PI * 2) };
    });
  }, []);

  const t = frame / 30;

  return (
    <svg
      viewBox="0 0 1920 1080"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        overflow: "visible",
      }}
    >
      {/* Left foreground ruined chipped red-brick courtyard wall */}
      <g filter="url(#gouache-edge)">
        <path
          d="M -120 1120 L -120 886 L 28 886 L 68 906 L 136 906 L 164 934 L 222 934 L 246 972 L 298 994 L 318 1120 Z"
          fill="#61251B"
        />
        <BrickCourses x={-120} y={910} width={300} height={190} seed={911} rowHeight={11} brickOpacity={0.5} />
        <MossAndVines x={-60} y={888} width={280} seed={912} vineCount={6} shade="shadow" />
      </g>

      {/* Right foreground ruined chipped red-brick wall */}
      <g filter="url(#gouache-edge)">
        <path
          d="M 1642 1120 L 1662 982 L 1712 962 L 1764 932 L 1832 932 L 1872 894 L 2040 894 L 2040 1120 Z"
          fill="#4E1D15"
        />
        <BrickCourses x={1720} y={935} width={280} height={180} seed={921} rowHeight={11} brickOpacity={0.48} />
        <MossAndVines x={1680} y={900} width={290} seed={922} vineCount={5} shade="shadow" />
      </g>

      {/* Grounded foreground meadow ridge */}
      <path
        d="M -220 1036 Q 460 996 960 1024 Q 1480 990 2140 1032 L 2140 1160 L -220 1160 Z"
        fill="#1A261E"
      />

      {/* Wind-swaying Bezier grass blades */}
      {blades.map((b) => {
        const gust =
          Math.sin(t * 2.0 - b.baseX * 0.0085 + b.phase * 0.22) * 26 +
          Math.sin(t * 3.5 - b.baseX * 0.017) * 9;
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

/**
 * Refactored Scene 1 (`NalandaGhibli`) — Intricate 5-layer Studio Ghibli (Kazuo Oga gouache) Nalanda dawn complex.
 */
export const NalandaGhibli: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const camProgress = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pan = interpolate(camProgress, [0, 1], [-24, 24]);
  const baseScale = interpolate(camProgress, [0, 1], [1.0, 1.05]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1E293B", overflow: "hidden" }}>
      <PainterlyFilterDefs />

      {/* ─── LAYER 1: Sunrise Sky, Drifting Clouds & BirdFlock (0.08x parallax) ─── */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #1E293B 0%, #3E3B52 24%, #9A5546 48%, #F59E0B 72%, #FEF3C7 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          transform: `translateX(${pan * 0.08}px) scale(${1.04 + (baseScale - 1) * 0.15})`,
          background:
            "radial-gradient(circle 460px at 36% 62%, rgba(254,243,199,0.92) 0%, rgba(245,158,11,0.48) 38%, rgba(245,158,11,0) 76%)",
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill style={{ transform: `translateX(${pan * 0.12}px)` }}>
        <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
          <GhibliCloud x={210 + frame * 0.36} y={230} scale={0.96} seed={101} opacity={0.9} />
          <GhibliCloud x={980 + frame * 0.24} y={176} scale={1.14} seed={202} opacity={0.86} />
          <GhibliCloud x={1610 + frame * 0.32} y={292} scale={0.9} seed={303} opacity={0.9} />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateX(${pan * 0.18}px) translateY(-190px)` }}>
        <BirdFlock frame={frame} />
      </AbsoluteFill>

      {/* ─── LAYER 2: Distant Misty Hills (0.24x parallax) ─── */}
      <AbsoluteFill
        style={{
          transform: `translateX(${pan * 0.24}px) scale(${1.06 + (baseScale - 1) * 0.3})`,
          transformOrigin: "50% 70%",
        }}
      >
        <DistantHills />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(245,158,11,0) 40%, rgba(245,158,11,0.22) 66%, rgba(254,243,199,0.28) 100%)",
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />
      </AbsoluteFill>

      <MorningMist frame={frame} durationInFrames={durationInFrames} opacity={0.32} top="46%" speed={0.82} />

      {/* ─── LAYER 3: Sprawling Vihara + Great Stupa Complex + Sal Tree Line (0.48x parallax) ─── */}
      <AbsoluteFill
        style={{
          transform: `translateX(${pan * 0.48}px) scale(${1.06 + (baseScale - 1) * 0.56})`,
          transformOrigin: "52% 68%",
        }}
      >
        <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          {/* Far valley meadow */}
          <path
            d="M -220 770 Q 420 718 980 744 Q 1520 708 2140 762 L 2140 1160 L -220 1160 Z"
            fill="#324630"
          />

          {/* Background gnarled Sal forest behind complex */}
          <PaintedTree x={110} y={760} scale={0.95} frame={frame} phase={0.2} seed={301} variant="sal" tint="deep" />
          <PaintedTree x={420} y={752} scale={0.86} frame={frame} phase={1.4} seed={302} variant="sal" tint="deep" />
          <PaintedTree x={710} y={758} scale={0.92} frame={frame} phase={2.1} seed={303} variant="sal" tint="deep" />
          <PaintedTree x={1480} y={756} scale={1.04} frame={frame} phase={0.7} seed={304} variant="sal" tint="deep" />
          <PaintedTree x={1650} y={770} scale={1.16} frame={frame} phase={1.9} seed={305} variant="sal" tint="mid" />
          <PaintedTree x={1820} y={782} scale={1.08} frame={frame} phase={2.6} seed={306} variant="sal" tint="deep" />

          {/* Multi-courtyard Vihara Monastery Wings stretching across left & center midground */}
          <ViharaMonasteryWing x={60} baseY={786} width={380} height={116} seed={401} lit={true} />
          <ViharaMonasteryWing x={410} baseY={802} width={455} height={132} seed={402} lit={true} />

          {/* Hero monumental Temple Site No. 3 / Great Stupa Complex */}
          <GreatStupaComplex x={1135} baseY={804} scale={1.1} />
        </svg>
      </AbsoluteFill>

      {/* ─── LAYER 4: Courtyard Terrace & Dense Votive Stupa Cluster (0.74x parallax) ─── */}
      <MorningMist frame={frame} durationInFrames={durationInFrames} opacity={0.24} top="61%" speed={1.15} />
      <AbsoluteFill
        style={{
          transform: `translateX(${pan * 0.74}px) scale(${1.07 + (baseScale - 1) * 0.78})`,
          transformOrigin: "50% 78%",
        }}
      >
        <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          {/* Raised brick-and-moss courtyard terrace */}
          <path
            d="M -220 822 Q 480 786 1020 806 Q 1520 778 2140 818 L 2140 1160 L -220 1160 Z"
            fill="#283A28"
          />
          <ellipse cx="1060" cy="842" rx="740" ry="68" fill="#465F36" opacity={0.42} />
          {/* Worn stone processional pathway leading to the grand staircase */}
          <polygon points="1038,808 1196,808 1090,1040 820,1040" fill="#7D5E46" opacity={0.42} />

          {/* Dense asymmetrical cluster of 22 brick votive stupas */}
          <VotiveStupaCluster baseY={872} seed={8088} count={22} />
        </svg>
      </AbsoluteFill>

      {/* Volumetric DawnSunbeams */}
      <DawnSunbeams frame={frame} />

      {/* ─── LAYER 5: Foreground Ruined Brick Wall + Wind Grass + Banyan Framing (1.15x parallax) ─── */}
      <AbsoluteFill
        style={{
          transform: `translateX(${pan * 1.15}px) scale(${1.08 + (baseScale - 1)})`,
          transformOrigin: "50% 95%",
          pointerEvents: "none",
        }}
      >
        <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <PaintedTree x={92} y={928} scale={1.72} frame={frame} phase={0.3} seed={901} variant="banyan" tint="silhouette" />
          <PaintedTree x={1835} y={942} scale={1.78} frame={frame} phase={1.6} seed={902} variant="banyan" tint="silhouette" />
        </svg>
        <ForegroundRuinsAndGrass frame={frame} />
      </AbsoluteFill>

      {/* Floating GoldenDustParticles */}
      <GoldenDustParticles frame={frame} count={115} seed={3072} opacity={0.42} />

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
          opacity: 0.085,
        }}
      >
        <rect width="1920" height="1080" filter="url(#gouache-paper)" />
      </svg>
    </AbsoluteFill>
  );
};
