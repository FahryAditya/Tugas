import React from "react";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { Circle, Star } from "@remotion/shapes";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "800"],
  subsets: ["latin"],
});

export const FinaleScene: React.FC<{
  title: string;
  subtitle: string;
}> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 50%, #2E5AA7 0%, #162E5C 75%)",
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 24,
          opacity: interpolate(frame, [3.1 * fps, 3.9 * fps], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 4 * fps], [1.05, 0.96], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.22, 1, 0.36, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        {/* Expanding Shockwave Ring */}
        <div
          style={{
            position: "absolute",
            scale: interpolate(frame, [0.15 * fps, 1.4 * fps], [0.2, 3.2], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              output: "perceptual-scale",
            }),
            opacity: interpolate(frame, [0.15 * fps, 1.4 * fps], [0.55, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <Circle
            radius={140}
            fill="none"
            stroke="#86C5FF"
            strokeWidth={3}
          />
        </div>

        <Interactive.Div
          name="FinaleStar"
          style={{
            scale: interpolate(frame, [0.1 * fps, 0.9 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 12 }),
              output: "perceptual-scale",
            }),
            rotate: interpolate(frame, [0, 4 * fps], ["-20deg", "25deg"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <Star points={5} innerRadius={32} outerRadius={68} fill="#FFA62B" />
        </Interactive.Div>

        <Interactive.Div
          name="FinaleTitle"
          style={{
            fontSize: 104,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            textAlign: "center",
            opacity: interpolate(frame, [0.2 * fps, 0.7 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {title}
        </Interactive.Div>

        <Interactive.Div
          name="FinaleSubtitle"
          style={{
            fontSize: 44,
            fontWeight: 600,
            color: "#F8E6A0",
            letterSpacing: "0.14em",
            textAlign: "center",
            opacity: interpolate(frame, [0.45 * fps, 0.95 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {subtitle}
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
