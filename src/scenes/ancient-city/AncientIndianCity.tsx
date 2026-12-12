import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  DistantHills,
  FarTempleSkyline,
  ForegroundGhats,
  MidPalaceComplex,
} from "./CityArchitecture";
import { BirdFlock, RiverReflection, SkyLanterns, StarField } from "./Atmosphere";
import { TitleOverlay } from "./TitleOverlay";

export const AncientIndianCity: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Smooth cinematic camera push-in curve across 10 seconds
  const camProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle horizontal drift so the frame breathes alive
  const driftX = interpolate(frame, [0, durationInFrames], [-14, 14]);

  // Rising golden sun/moon behind the temple silhouettes
  const sunY = interpolate(frame, [0, durationInFrames], [565, 455], {
    easing: Easing.bezier(0.2, 0.85, 0.3, 1),
  });
  const sunScale = interpolate(frame, [0, durationInFrames], [0.94, 1.06]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B0F17",
        overflow: "hidden",
      }}
    >
      {/* Layer 0: Twilight sky gradient */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #0B0F17 0%, #141B30 28%, #301E3A 52%, #7D3B2E 71%, #D97706 86%, #F59E0B 100%)",
        }}
      />

      {/* Layer 1: Twinkling stars */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          translate: `${driftX * 0.15}px 0px`,
        }}
      >
        <StarField frame={frame} />
      </div>

      {/* Layer 2: Rising golden celestial disc + seamless atmospheric halo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(circle at 50% ${(sunY / 1080) * 100}%, rgba(254,249,195,0.95) 0%, rgba(251,191,36,0.55) 11%, rgba(245,158,11,0.22) 24%, rgba(217,119,6,0.06) 40%, rgba(11,15,23,0) 58%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: sunY,
          width: 310,
          height: 310,
          marginLeft: -155,
          marginTop: -155,
          borderRadius: "50%",
          scale: `${sunScale}`,
          background:
            "radial-gradient(circle, rgba(255,253,235,1) 0%, rgba(254,240,138,0.98) 54%, rgba(251,191,36,0.92) 78%, rgba(245,158,11,0) 100%)",
        }}
      />

      {/* Subtle volumetric warm light rays */}
      <div
        style={{
          position: "absolute",
          inset: -200,
          opacity: 0.14,
          maskImage:
            "radial-gradient(circle at 50% 48%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 28%, rgba(0,0,0,0) 56%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 48%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 28%, rgba(0,0,0,0) 56%)",
          background:
            "conic-gradient(from 180deg at 50% 48%, transparent 0deg, rgba(253,230,138,0.55) 12deg, transparent 24deg, transparent 56deg, rgba(253,230,138,0.4) 68deg, transparent 82deg, transparent 266deg, rgba(253,230,138,0.4) 280deg, transparent 294deg, transparent 330deg, rgba(253,230,138,0.55) 344deg, transparent 360deg)",
          rotate: `${interpolate(frame, [0, durationInFrames], [-4, 6])}deg`,
        }}
      />

      {/* Layer 3: Gliding flock of birds across the horizon */}
      <BirdFlock frame={frame} />

      {/* Layer 4: Distant mountain ridge (slowest parallax) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: `${1 + camProgress * 0.05}`,
          translate: `${driftX * 0.35}px ${interpolate(camProgress, [0, 1], [10, -4])}px`,
        }}
      >
        <DistantHills />
      </div>

      {/* Warm horizon mist separating ridges from far city */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 500,
          height: 260,
          background:
            "linear-gradient(180deg, rgba(245,158,11,0) 0%, rgba(217,119,6,0.22) 55%, rgba(42,25,38,0.45) 100%)",
        }}
      />

      {/* Layer 5: Far temple skyline */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: `${1 + camProgress * 0.08}`,
          translate: `${driftX * 0.65}px ${interpolate(camProgress, [0, 1], [16, -6])}px`,
        }}
      >
        <FarTempleSkyline />
      </div>

      {/* Layer 6: Mid-ground grand palace complex & flickering lamps */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: `${1 + camProgress * 0.12}`,
          translate: `${driftX * 1.1}px ${interpolate(camProgress, [0, 1], [20, -8])}px`,
        }}
      >
        <MidPalaceComplex frame={frame} />
      </div>

      {/* Layer 7: Sacred river with golden reflection ripples & floating diyas */}
      <RiverReflection frame={frame} />

      {/* Layer 8: Floating golden sky lanterns */}
      <SkyLanterns frame={frame} />

      {/* Layer 9: Foreground river ghats, chhatris & flickering torch braziers (fastest parallax) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: `${1 + camProgress * 0.18}`,
          translate: `${driftX * 1.75}px ${interpolate(camProgress, [0, 1], [26, -10])}px`,
        }}
      >
        <ForegroundGhats frame={frame} />
      </div>

      {/* Subtle atmospheric cinematic vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(11,15,23,0) 48%, rgba(11,15,23,0.68) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Layer 10: High-contrast spring-driven kinetic title & metadata */}
      <TitleOverlay />
    </AbsoluteFill>
  );
};
