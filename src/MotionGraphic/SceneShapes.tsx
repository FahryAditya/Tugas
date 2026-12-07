import React from "react";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { evolvePath } from "@remotion/paths";
import { Circle, Star, Triangle } from "@remotion/shapes";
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

const underlinePath = "M 0 12 Q 320 -8 640 12";

export const SceneShapes: React.FC<{
  title: string;
  subtitle: string;
}> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const underlineProgress = interpolate(
    frame,
    [0.6 * fps, 1.6 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );
  const evolvedLine = evolvePath(underlineProgress, underlinePath);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #312e81 100%)",
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Smooth Camera Drift & Gentle Zoom-Out Layer */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          scale: interpolate(frame, [0, 4 * fps], [1.06, 0.98], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.sin),
            output: "perceptual-scale",
          }),
          translate: interpolate(
            frame,
            [0, 4 * fps],
            ["24px 12px", "-24px -12px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.inOut(Easing.sin),
            },
          ),
        }}
      >
        {/* Floating Geometric Shapes */}
      <Interactive.Div
        name="ShapeCircle"
        style={{
          position: "absolute",
          left: 220,
          top: 220,
          scale: interpolate(frame, [0.1 * fps, 0.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
          translate: interpolate(
            frame,
            [0, 4 * fps],
            ["0px 0px", "0px -28px"],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          ),
        }}
      >
        <Circle radius={90} fill="#38bdf8" />
      </Interactive.Div>

      <Interactive.Div
        name="ShapeTriangle"
        style={{
          position: "absolute",
          right: 230,
          top: 200,
          scale: interpolate(frame, [0.25 * fps, 1.05 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [0, 4 * fps], ["0deg", "45deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Triangle length={170} direction="up" fill="#f472b6" />
      </Interactive.Div>

      <Interactive.Div
        name="ShapeStar"
        style={{
          position: "absolute",
          right: 280,
          bottom: 180,
          scale: interpolate(frame, [0.4 * fps, 1.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [0, 4 * fps], ["-15deg", "35deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Star points={5} innerRadius={42} outerRadius={88} fill="#34d399" />
      </Interactive.Div>

      {/* Center Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          padding: "0 120px",
          zIndex: 1,
        }}
      >
        <Interactive.Div
          name="ShapesTitle"
          style={{
            fontSize: 96,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "0.04em",
            textAlign: "center",
            opacity: interpolate(frame, [0.2 * fps, 0.7 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(
              frame,
              [0.2 * fps, 0.9 * fps],
              ["0px 36px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 14 }),
              },
            ),
          }}
        >
          {title}
        </Interactive.Div>

        <svg width={640} height={24} viewBox="0 0 640 24">
          <path
            d={underlinePath}
            fill="none"
            stroke="#34d399"
            strokeWidth={8}
            strokeLinecap="round"
            strokeDasharray={evolvedLine.strokeDasharray}
            strokeDashoffset={evolvedLine.strokeDashoffset}
          />
        </svg>

        <Interactive.Div
          name="ShapesSubtitle"
          style={{
            fontSize: 44,
            fontWeight: 600,
            color: "#cbd5e1",
            textAlign: "center",
            opacity: interpolate(frame, [0.7 * fps, 1.2 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {subtitle}
        </Interactive.Div>
      </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
