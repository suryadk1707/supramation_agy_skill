import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { createRng, range } from "../ancient-city/prng";

/**
 * Subtle floating golden dust particles (deterministic, opacity capped at 0.4).
 */
const GoldenDustParticles: React.FC<{
  count: number;
  seed: number;
  opacity?: number;
}> = ({ count, seed, opacity = 0.4 }) => {
  const frame = useCurrentFrame();

  const particles = useMemo(() => {
    const rng = createRng(seed);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: range(rng, 0, 1920),
      y: range(rng, 0, 1080),
      r: range(rng, 1.4, 4.2),
      vx: range(rng, 0.18, 0.55),
      vy: range(rng, -0.55, -0.14),
      swayAmp: range(rng, 6, 22),
      swayFreq: range(rng, 0.012, 0.028),
      phase: range(rng, 0, Math.PI * 2),
      twinkleSpeed: range(rng, 0.03, 0.075),
      hue: rng() > 0.45 ? "#FFE5A3" : "#FFD166",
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
        <radialGradient id="golden-dust-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF6D6" stopOpacity="1" />
          <stop offset="45%" stopColor="#FFD166" stopOpacity="0.55" />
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
            <circle cx={cx} cy={cy} r={p.r * 3.1} fill="url(#golden-dust-glow)" />
            <circle cx={cx} cy={cy} r={p.r * 0.72} fill={p.hue} />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Gentle rolling morning mist layers over the lower ruins and grass.
 */
const MorningMist: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const driftA = interpolate(frame, [0, durationInFrames], [-80, 90]);
  const driftB = interpolate(frame, [0, durationInFrames], [70, -70]);
  const breathe = 0.85 + 0.15 * Math.sin(frame * 0.025);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "-12%",
          right: "-12%",
          top: "48%",
          height: "36%",
          transform: `translateX(${driftA}px)`,
          opacity: 0.22 * breathe,
          background:
            "radial-gradient(ellipse 60% 45% at 32% 60%, rgba(255,244,228,0.65) 0%, rgba(255,235,210,0) 72%), radial-gradient(ellipse 55% 40% at 75% 55%, rgba(242,245,250,0.55) 0%, rgba(242,245,250,0) 72%)",
          filter: "blur(18px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "-15%",
          right: "-15%",
          top: "60%",
          height: "32%",
          transform: `translateX(${driftB}px)`,
          opacity: 0.18 * (2 - breathe),
          background:
            "radial-gradient(ellipse 58% 42% at 50% 62%, rgba(255,239,218,0.58) 0%, rgba(255,239,218,0) 75%)",
          filter: "blur(22px)",
        }}
      />
    </div>
  );
};

/**
 * Subtle breathing golden sunbeams aligned with the dawn light in the upper-left sky.
 */
const DawnSunbeams: React.FC = () => {
  const frame = useCurrentFrame();
  const pulseA = 0.09 + 0.04 * Math.sin(frame * 0.022);
  const pulseB = 0.06 + 0.03 * Math.sin(frame * 0.017 + 1.4);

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
          left: "-10%",
          top: "-22%",
          width: "75%",
          height: "110%",
          transform: "rotate(-28deg)",
          transformOrigin: "18% 0%",
          opacity: pulseA,
          background:
            "linear-gradient(180deg, rgba(255,226,162,0.85) 0%, rgba(255,209,130,0.32) 48%, rgba(255,200,120,0) 85%)",
          filter: "blur(28px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "18%",
          top: "-18%",
          width: "42%",
          height: "95%",
          transform: "rotate(-22deg)",
          transformOrigin: "20% 0%",
          opacity: pulseB,
          background:
            "linear-gradient(180deg, rgba(255,236,192,0.75) 0%, rgba(255,214,150,0.22) 52%, rgba(255,205,140,0) 88%)",
          filter: "blur(32px)",
        }}
      />
    </div>
  );
};

export const Nalanda01Dawn: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Requested direction: Slow zoom-in (scale: 1.0 -> 1.07)
  const scale = interpolate(frame, [0, durationInFrames - 1], [1.0, 1.07], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1b1410",
        overflow: "hidden",
      }}
    >
      {/* Painted Studio Ghibli background with slow zoom-in */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "48% 44%",
        }}
      >
        <Img
          src={staticFile("clips/nalanda/01_nalanda_dawn.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <MorningMist />
        <DawnSunbeams />
      </AbsoluteFill>

      {/* Requested direction: subtle floating golden dust particles (opacity: 0.4) */}
      <GoldenDustParticles count={95} seed={1047} opacity={0.4} />
    </AbsoluteFill>
  );
};
