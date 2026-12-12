import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const { fontFamily: displayFont } = loadSpaceGrotesk("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
});

export const TitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Crisp spring physics — zero generic fade-ins
  const eyebrowSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 18, stiffness: 160, mass: 0.7 },
  });

  const titleSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 20, stiffness: 140, mass: 0.85 },
  });

  const ruleSpring = spring({
    frame: frame - 34,
    fps,
    config: { damping: 22, stiffness: 120, mass: 0.9 },
  });

  const subtitleSpring = spring({
    frame: frame - 42,
    fps,
    config: { damping: 19, stiffness: 150, mass: 0.8 },
  });

  const metaSpring = spring({
    frame: frame - 108,
    fps,
    config: { damping: 18, stiffness: 165, mass: 0.75 },
  });

  const mandalaRotate = interpolate(frame, [0, 300], [0, 28]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Subtle geometric lotus/mandala watermark rotating behind the title */}
      <div
        style={{
          position: "absolute",
          top: 52,
          width: 220,
          height: 220,
          opacity: interpolate(titleSpring, [0, 1], [0, 0.2]),
          scale: `${interpolate(titleSpring, [0, 1], [0.78, 1])}`,
          rotate: `${mandalaRotate}deg`,
        }}
      >
        <svg viewBox="0 0 200 200" width="100%" height="100%">
          <circle cx="100" cy="100" r="92" fill="none" stroke="#F59E0B" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="100" cy="100" r="68" fill="none" stroke="#FDE68A" strokeWidth="0.9" />
          {Array.from({ length: 12 }, (_, i) => {
            const angle = i * 30;
            return (
              <ellipse
                key={i}
                cx="100"
                cy="42"
                rx="10"
                ry="24"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="1.2"
                transform={`rotate(${angle} 100 100)`}
              />
            );
          })}
        </svg>
      </div>

      {/* Main kinetic title stack */}
      <div
        style={{
          marginTop: 78,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Masked eyebrow slide */}
        <div style={{ overflow: "hidden", marginBottom: 14 }}>
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "#38BDF8",
              transform: `translateY(${interpolate(eyebrowSpring, [0, 1], [40, 0])}px)`,
            }}
          >
            Ancient India • c. 300 BCE
          </div>
        </div>

        {/* Masked display title slide */}
        <div style={{ overflow: "hidden" }}>
          <h1
            style={{
              margin: 0,
              fontFamily: displayFont,
              fontSize: 112,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "0.14em",
              color: "#FFF7ED",
              textShadow: "0 12px 42px rgba(11, 15, 23, 0.72), 0 0 36px rgba(245, 158, 11, 0.25)",
              transform: `translateY(${interpolate(titleSpring, [0, 1], [130, 0])}px)`,
            }}
          >
            PATALIPUTRA
          </h1>
        </div>

        {/* Expanding golden hairline rule */}
        <div
          style={{
            marginTop: 18,
            marginBottom: 16,
            height: 2,
            width: interpolate(ruleSpring, [0, 1], [0, 320]),
            background:
              "linear-gradient(90deg, rgba(245,158,11,0) 0%, #F59E0B 50%, rgba(245,158,11,0) 100%)",
          }}
        />

        {/* Masked subtitle */}
        <div style={{ overflow: "hidden" }}>
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 25,
              fontWeight: 400,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#FDE68A",
              transform: `translateY(${interpolate(subtitleSpring, [0, 1], [42, 0])}px)`,
            }}
          >
            Jewel of the Mauryan Empire
          </div>
        </div>
      </div>

      {/* Lower-third architectural metadata chips (appear during Living City push-in) */}
      <div
        style={{
          position: "absolute",
          bottom: 58,
          left: 72,
          right: 72,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transform: `translateY(${interpolate(metaSpring, [0, 1], [56, 0])}px)`,
          opacity: interpolate(metaSpring, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            background: "rgba(11, 15, 23, 0.62)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(245, 158, 11, 0.35)",
            padding: "12px 22px",
            borderRadius: 6,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#F59E0B",
              boxShadow: "0 0 12px #F59E0B",
            }}
          />
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: "#F8FAFC",
              textTransform: "uppercase",
            }}
          >
            Confluence of Ganga &amp; Son
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            background: "rgba(11, 15, 23, 0.62)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(56, 189, 248, 0.3)",
            padding: "12px 24px",
            borderRadius: 6,
          }}
        >
          <span
            style={{
              fontFamily: displayFont,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#38BDF8",
            }}
          >
            400,000+
          </span>
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 14,
              fontWeight: 400,
              letterSpacing: "0.14em",
              color: "#CBD5E1",
              textTransform: "uppercase",
            }}
          >
            Citizens • Timber &amp; Sandstone Citadel
          </span>
        </div>
      </div>
    </div>
  );
};
