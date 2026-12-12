import React, { useMemo } from "react";
import { createRng, range } from "./prng";

export const StarField: React.FC<{ frame: number }> = ({ frame }) => {
  const stars = useMemo(() => {
    const rng = createRng(42);
    return Array.from({ length: 85 }, () => ({
      x: range(rng, 0, 1920),
      y: range(rng, 0, 440),
      r: range(rng, 0.8, 2.4),
      phase: range(rng, 0, Math.PI * 2),
      speed: range(rng, 0.03, 0.09),
    }));
  }, []);

  return (
    <svg
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    >
      {stars.map((s, i) => {
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * s.speed + s.phase));
        return (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill={i % 7 === 0 ? "#BAE6FD" : "#FEF3C7"}
            opacity={twinkle * (1 - s.y / 520)}
          />
        );
      })}
    </svg>
  );
};

export const SkyLanterns: React.FC<{ frame: number }> = ({ frame }) => {
  const lanterns = useMemo(() => {
    const rng = createRng(777);
    return Array.from({ length: 24 }, () => ({
      baseX: range(rng, 180, 1740),
      baseY: range(rng, 320, 740),
      speedY: range(rng, 0.45, 1.15),
      driftAmp: range(rng, 12, 34),
      driftFreq: range(rng, 0.015, 0.032),
      phase: range(rng, 0, Math.PI * 2),
      scale: range(rng, 0.55, 1.35),
    }));
  }, []);

  return (
    <svg
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <defs>
        <radialGradient id="lanternHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>
      {lanterns.map((l, i) => {
        const y = ((l.baseY - frame * l.speedY) % 680 + 680) % 680 + 40;
        const x = l.baseX + Math.sin(frame * l.driftFreq + l.phase) * l.driftAmp;
        const fade = Math.min(1, y / 120) * Math.min(1, (730 - y) / 90);
        const s = l.scale;
        return (
          <g key={i} opacity={Math.max(0, fade * 0.92)}>
            <circle cx={x} cy={y} r={22 * s} fill="url(#lanternHalo)" />
            <rect
              x={x - 5 * s}
              y={y - 7 * s}
              width={10 * s}
              height={13 * s}
              rx={3 * s}
              fill="#FDE68A"
            />
            <rect
              x={x - 3.5 * s}
              y={y + 2 * s}
              width={7 * s}
              height={4 * s}
              rx={1 * s}
              fill="#F59E0B"
            />
          </g>
        );
      })}
    </svg>
  );
};

export const RiverReflection: React.FC<{ frame: number }> = ({ frame }) => {
  const ripples = useMemo(() => {
    const rng = createRng(909);
    return Array.from({ length: 42 }, (_, i) => {
      const t = i / 41;
      const y = 785 + t * 275;
      const maxWidth = 80 + t * 520;
      return {
        y,
        w: range(rng, maxWidth * 0.35, maxWidth * 0.95),
        h: range(rng, 2, 5.5),
        xOffset: range(rng, -45, 45),
        speed: range(rng, 0.04, 0.11),
        phase: range(rng, 0, Math.PI * 2),
        isCyan: i % 6 === 0,
      };
    });
  }, []);

  const riverDiyas = useMemo(() => {
    const rng = createRng(321);
    return Array.from({ length: 14 }, () => ({
      x: range(rng, 320, 1600),
      y: range(rng, 810, 1020),
      speedX: range(rng, 0.25, 0.75) * (rng() > 0.5 ? 1 : -1),
      bobPhase: range(rng, 0, Math.PI * 2),
      scale: range(rng, 0.65, 1.3),
    }));
  }, []);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* Base river gradient with soft golden reflection sheen */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 760,
          bottom: 0,
          background:
            "radial-gradient(ellipse 38% 65% at 50% 8%, rgba(245, 158, 11, 0.28) 0%, rgba(125, 59, 46, 0.14) 38%, rgba(11, 15, 23, 0) 72%), linear-gradient(180deg, #2A1926 0%, #171326 36%, #0B0F17 100%)",
        }}
      />
      <svg
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="diyaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#F59E0B" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Central golden reflection path from horizon sun/moon */}
        {ripples.map((r, i) => {
          const shift = Math.sin(frame * r.speed + r.phase) * 18;
          const op = 0.2 + 0.35 * (0.5 + 0.5 * Math.sin(frame * r.speed * 1.3 + r.phase));
          return (
            <rect
              key={i}
              x={960 - r.w / 2 + r.xOffset + shift}
              y={r.y}
              width={r.w}
              height={r.h}
              rx={r.h / 2}
              fill={r.isCyan ? "#38BDF8" : i % 2 === 0 ? "#FBBF24" : "#F59E0B"}
              opacity={r.isCyan ? op * 0.25 : op * 0.65}
            />
          );
        })}

        {/* Floating river diya lamps */}
        {riverDiyas.map((d, i) => {
          const x = d.x + frame * d.speedX;
          const y = d.y + Math.sin(frame * 0.08 + d.bobPhase) * 2.5;
          const s = d.scale;
          return (
            <g key={i}>
              {/* Soft reflection streak on water */}
              <ellipse
                cx={x}
                cy={y + 10 * s}
                rx={16 * s}
                ry={3.5 * s}
                fill="#F59E0B"
                opacity={0.32}
              />
              <circle cx={x} cy={y} r={20 * s} fill="url(#diyaGlow)" />
              {/* Clay lamp boat */}
              <path
                d={`M ${x - 8 * s} ${y + 2 * s} Q ${x} ${y + 7 * s} ${x + 8 * s} ${y + 2 * s} Z`}
                fill="#451A03"
              />
              {/* Flame */}
              <circle cx={x} cy={y - 1 * s} r={3.5 * s} fill="#FEF08A" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const BirdFlock: React.FC<{ frame: number }> = ({ frame }) => {
  const birds = useMemo(
    () => [
      { ox: 0, oy: 0, s: 1.0, phase: 0 },
      { ox: -36, oy: 18, s: 0.82, phase: 1.1 },
      { ox: -68, oy: -12, s: 0.72, phase: 2.3 },
      { ox: -102, oy: 24, s: 0.65, phase: 0.7 },
      { ox: -135, oy: 4, s: 0.58, phase: 1.8 },
    ],
    [],
  );

  const baseX = 640 + frame * 2.35;
  const baseY = 445 - frame * 0.2 + Math.sin(frame * 0.03) * 10;

  return (
    <svg
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    >
      {birds.map((b, i) => {
        const x = baseX + b.ox;
        const y = baseY + b.oy;
        const flap = Math.sin(frame * 0.24 + b.phase) * 9 * b.s;
        return (
          <path
            key={i}
            d={`M ${x - 16 * b.s} ${y + flap} Q ${x - 6 * b.s} ${y - 6 * b.s} ${x} ${y} Q ${x + 6 * b.s} ${y - 6 * b.s} ${x + 16 * b.s} ${y + flap}`}
            fill="none"
            stroke="#160F1D"
            strokeWidth={2.6 * b.s}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
};
