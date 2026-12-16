import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { createRng, range } from "../ancient-city/prng";

const { fontFamily: displayFont } = loadSpaceGrotesk("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
});

export type Starkeeper10sProps = {
  showSubtitles?: boolean;
};

/**
 * Deterministic floating stardust motes for atmospheric depth.
 */
const StardustField: React.FC<{
  count: number;
  seed: number;
  intensity: number;
  tint?: string;
}> = ({ count, seed, intensity, tint = "#38BDF8" }) => {
  const frame = useCurrentFrame();
  const motes = useMemo(() => {
    const rng = createRng(seed);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: range(rng, 0, 1920),
      y: range(rng, 0, 1080),
      r: range(rng, 1.0, 3.2),
      vx: range(rng, -0.35, 0.35),
      vy: range(rng, -0.65, -0.15),
      phase: range(rng, 0, Math.PI * 2),
      speed: range(rng, 0.04, 0.1),
      warm: rng() > 0.62,
    }));
  }, [count, seed]);

  if (intensity <= 0.01) return null;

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
        opacity: intensity,
      }}
    >
      {motes.map((m) => {
        const px = ((m.x + frame * m.vx) % 1920 + 1920) % 1920;
        const py = ((m.y + frame * m.vy) % 1080 + 1080) % 1080;
        const twinkle =
          0.3 + 0.7 * (0.5 + 0.5 * Math.sin(frame * m.speed + m.phase));
        return (
          <circle
            key={m.id}
            cx={px}
            cy={py}
            r={m.r}
            fill={m.warm ? "#F59E0B" : tint}
            opacity={twinkle * 0.75}
          />
        );
      })}
    </svg>
  );
};

/**
 * Cinema-grade subtle vignette + anamorphic edge darkening.
 */
const CinemaVignette: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background:
        "radial-gradient(ellipse 82% 76% at 50% 48%, rgba(11,15,23,0) 48%, rgba(6,9,15,0.68) 100%)",
    }}
  />
);

/**
 * Restrained theatrical narration cue (preview guide until voiceover audio is added).
 */
const NarrationCue: React.FC<{
  text: string;
  startFrame: number;
  endFrame: number;
}> = ({ text, startFrame, endFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < startFrame || frame > endFrame) return null;

  const localIn = frame - startFrame;
  const localOut = endFrame - frame;
  const enter = spring({
    frame: localIn,
    fps,
    config: { damping: 24, stiffness: 170, mass: 0.7 },
  });
  const exit = interpolate(localOut, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 66,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: Math.min(enter, exit),
        transform: `translateY(${(1 - enter) * 14}px)`,
      }}
    >
      <div
        style={{
          fontFamily: bodyFont,
          fontSize: 30,
          fontWeight: 500,
          letterSpacing: "0.02em",
          color: "#F8FAFC",
          textShadow: "0 2px 24px rgba(6,9,15,0.95), 0 1px 4px rgba(0,0,0,0.9)",
          maxWidth: 1180,
          textAlign: "center",
        }}
      >
        {text}
      </div>
    </div>
  );
};

/**
 * Shot 01_01 — AERIAL crane rise & forward glide over Aethelgard (0.0–3.0s / 90f)
 */
const Shot01KingdomAerial: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 90], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateRight: "clamp",
  });
  const scale = interpolate(progress, [0, 1], [1.04, 1.15]);
  const translateY = interpolate(progress, [0, 1], [18, -22]);
  const translateX = interpolate(progress, [0, 1], [-10, 12]);
  const veilShift = interpolate(frame, [0, 90], [-140, 160]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0F17", overflow: "hidden" }}>
      <Img
        src={staticFile("clips/the-last-starkeeper/sh_01_01.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
        }}
      />
      {/* Living starlight canopy shimmer */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          mixBlendMode: "screen",
          opacity: 0.24,
          background: `radial-gradient(ellipse 68% 36% at ${52 + veilShift * 0.08}% 18%, rgba(56,189,248,0.55) 0%, rgba(245,158,11,0.12) 48%, rgba(11,15,23,0) 78%)`,
        }}
      />
      <StardustField count={55} seed={101} intensity={0.78} />
    </AbsoluteFill>
  );
};

/**
 * Shot 01_02 — MS low-angle tilt-up on Observatory Spire (3.0–5.0s / 60f)
 */
const Shot02SpireShield: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 60], [0, 1], {
    easing: Easing.bezier(0.25, 0.9, 0.35, 1),
    extrapolateRight: "clamp",
  });
  const scale = interpolate(progress, [0, 1], [1.1, 1.16]);
  const translateY = interpolate(progress, [0, 1], [-24, 24]);
  const waveX = interpolate(frame, [0, 60], [-30, 130]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0F17", overflow: "hidden" }}>
      <Img
        src={staticFile("clips/the-last-starkeeper/sh_01_02.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translateY(${translateY}px)`,
        }}
      />
      {/* Protective starlight ripple sweep across dome */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          mixBlendMode: "screen",
          opacity: 0.32,
          background: `linear-gradient(108deg, rgba(11,15,23,0) ${waveX - 24}%, rgba(56,189,248,0.55) ${waveX}%, rgba(245,158,11,0.35) ${waveX + 6}%, rgba(11,15,23,0) ${waveX + 26}%)`,
        }}
      />
      <StardustField count={42} seed={202} intensity={0.85} />
    </AbsoluteFill>
  );
};

/**
 * Shot 02_01 — WS locked-off sky extinguishing in silent darkness (5.0–7.6s / 78f)
 */
const Shot03SkyExtinguished: React.FC = () => {
  const frame = useCurrentFrame();
  const darkWave = interpolate(frame, [0, 72], [0, 125], {
    easing: Easing.bezier(0.35, 0, 0.55, 1),
    extrapolateRight: "clamp",
  });
  const dim = interpolate(frame, [0, 78], [1.0, 0.58]);
  const dustOut = interpolate(frame, [0, 52], [0.55, 0.0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#06090F", overflow: "hidden" }}>
      <Img
        src={staticFile("clips/the-last-starkeeper/sh_02_01.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: `brightness(${dim}) saturate(${interpolate(frame, [0, 78], [1, 0.55])})`,
          transform: "scale(1.02)",
        }}
      />
      {/* Silent ink-dark shadow sweep extinguishing stars left -> right */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: `linear-gradient(96deg, rgba(6,9,15,0.86) ${darkWave - 38}%, rgba(6,9,15,0.52) ${darkWave - 10}%, rgba(6,9,15,0) ${darkWave + 18}%)`,
        }}
      />
      <StardustField count={28} seed={303} intensity={dustOut} tint="#94A3B8" />
    </AbsoluteFill>
  );
};

/**
 * Shot 02_02 — ELS glacial push-in on the lone surviving amber star (7.6–10.0s / 72f)
 */
const Shot04LoneStar: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 72], [0, 1], {
    easing: Easing.bezier(0.2, 0.7, 0.3, 1),
    extrapolateRight: "clamp",
  });
  const scale = interpolate(progress, [0, 1], [1.02, 1.18]);
  // Delicate heartbeat pulse refusing to die
  const heartbeat =
    0.72 +
    0.28 * (0.5 + 0.5 * Math.sin(frame * 0.16)) +
    0.15 * Math.exp(-Math.pow((frame - 40) / 8, 2));

  return (
    <AbsoluteFill style={{ backgroundColor: "#06090F", overflow: "hidden" }}>
      <Img
        src={staticFile("clips/the-last-starkeeper/sh_02_02.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
        }}
      />
      {/* Heartbeat amber halation on the surviving star */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          mixBlendMode: "screen",
          opacity: 0.42 * heartbeat,
          background:
            "radial-gradient(circle at 50% 42%, rgba(245,158,11,0.92) 0%, rgba(245,158,11,0.22) 9%, rgba(56,189,248,0.06) 22%, rgba(6,9,15,0) 42%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Subtle opening title stamp in upper-left margin (Act I marker).
 */
const OpeningTag: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame > 88) return null;

  const enter = spring({
    frame: frame - 8,
    fps,
    config: { damping: 22, stiffness: 180, mass: 0.65 },
  });
  const exit = interpolate(frame, [68, 86], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 52,
        left: 64,
        pointerEvents: "none",
        opacity: Math.min(Math.max(enter, 0), exit),
        transform: `translateY(${(1 - Math.max(enter, 0)) * 10}px)`,
      }}
    >
      <div
        style={{
          fontFamily: displayFont,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "0.26em",
          textTransform: "uppercase",
          color: "#F59E0B",
          textShadow: "0 2px 12px rgba(6,9,15,0.9)",
        }}
      >
        THE LAST STARKEEPER
      </div>
      <div
        style={{
          fontFamily: bodyFont,
          fontSize: 12,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "rgba(248,250,252,0.7)",
          marginTop: 4,
        }}
      >
        ACT I · 10S TEST CUT
      </div>
    </div>
  );
};

export const Starkeeper10s: React.FC<Starkeeper10sProps> = ({
  showSubtitles = true,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#06090F" }}>
      <Sequence durationInFrames={90} name="sh_01_01_KingdomAerial">
        <Shot01KingdomAerial />
      </Sequence>
      <Sequence from={90} durationInFrames={60} name="sh_01_02_SpireShield">
        <Shot02SpireShield />
      </Sequence>
      <Sequence from={150} durationInFrames={78} name="sh_02_01_SkyExtinguished">
        <Shot03SkyExtinguished />
      </Sequence>
      <Sequence from={228} durationInFrames={72} name="sh_02_02_LoneStar">
        <Shot04LoneStar />
      </Sequence>

      <CinemaVignette />
      <OpeningTag />

      {showSubtitles && (
        <>
          <NarrationCue
            text="Before the world learned to fear the dark… the stars protected it."
            startFrame={10}
            endFrame={144}
          />
          <NarrationCue
            text="But one night, the sky went silent."
            startFrame={156}
            endFrame={222}
          />
          <NarrationCue
            text="Every star disappeared… except one."
            startFrame={232}
            endFrame={296}
          />
        </>
      )}
    </AbsoluteFill>
  );
};
