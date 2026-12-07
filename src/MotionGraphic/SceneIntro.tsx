import React from "react";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { evolvePath } from "@remotion/paths";
import { makeCircle } from "@remotion/shapes";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

const ring = makeCircle({ radius: 340 });

export const SceneIntro: React.FC<{
  badgeText: string;
  headlineTop: string;
  headlineBottom: string;
}> = ({ badgeText, headlineTop, headlineBottom }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ringProgress = interpolate(frame, [0, 1.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const evolvedRing = evolvePath(ringProgress, ring.path);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #1e1b4b 0%, #09090b 70%)",
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Smooth Camera Push-In Layer */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          scale: interpolate(frame, [0, 3.67 * fps], [0.95, 1.05], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
            output: "perceptual-scale",
          }),
          translate: interpolate(
            frame,
            [0, 3.67 * fps],
            ["-16px 8px", "16px -8px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.inOut(Easing.sin),
            },
          ),
        }}
      >
        {/* Animated SVG ring */}
      <Interactive.Div
        name="IntroRing"
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          rotate: interpolate(frame, [0, 3.5 * fps], ["-45deg", "15deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          opacity: interpolate(frame, [0, 0.4 * fps], [0, 0.55], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <svg width={720} height={720} viewBox="0 0 680 680">
          <path
            d={ring.path}
            fill="none"
            stroke="#38bdf8"
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray={evolvedRing.strokeDasharray}
            strokeDashoffset={evolvedRing.strokeDashoffset}
          />
        </svg>
      </Interactive.Div>

      {/* Center Typography */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          zIndex: 1,
        }}
      >
        <Interactive.Div
          name="IntroBadge"
          style={{
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(56, 189, 248, 0.14)",
            border: "1px solid rgba(56, 189, 248, 0.45)",
            color: "#7dd3fc",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.18em",
            opacity: interpolate(frame, [0.15 * fps, 0.6 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(
              frame,
              [0.15 * fps, 0.8 * fps],
              ["0px 24px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 16 }),
              },
            ),
          }}
        >
          {badgeText}
        </Interactive.Div>

        <Interactive.Div
          name="HeadlineTop"
          style={{
            fontSize: 136,
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            color: "#f8fafc",
            opacity: interpolate(frame, [0.3 * fps, 0.75 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [0.3 * fps, 1.1 * fps], [0.84, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 14 }),
              output: "perceptual-scale",
            }),
          }}
        >
          {headlineTop}
        </Interactive.Div>

        <Interactive.Div
          name="HeadlineBottom"
          style={{
            fontSize: 136,
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            background: "linear-gradient(90deg, #38bdf8 0%, #a855f7 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            opacity: interpolate(frame, [0.5 * fps, 0.95 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(
              frame,
              [0.5 * fps, 1.2 * fps],
              ["0px 40px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 14 }),
              },
            ),
          }}
        >
          {headlineBottom}
        </Interactive.Div>
      </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
