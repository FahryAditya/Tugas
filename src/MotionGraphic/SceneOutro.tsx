import React from "react";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { evolvePath } from "@remotion/paths";
import { makeRect, Spark } from "@remotion/shapes";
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

const frameRect = makeRect({ width: 1120, height: 420, cornerRadius: 36 });

export const SceneOutro: React.FC<{
  title: string;
  tagline: string;
}> = ({ title, tagline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rectProgress = interpolate(frame, [0.1 * fps, 1.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const evolvedRect = evolvePath(rectProgress, frameRect.path);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 50%, #064e3b 0%, #09090b 75%)",
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Smooth Camera Settle Layer */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          scale: interpolate(frame, [0, 3.67 * fps], [1.07, 0.98], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.22, 1, 0.36, 1),
            output: "perceptual-scale",
          }),
          translate: interpolate(
            frame,
            [0, 3.67 * fps],
            ["0px 18px", "0px -10px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.inOut(Easing.sin),
            },
          ),
        }}
      >
        {/* Animated Frame + Content */}
      <Interactive.Div
        name="OutroCard"
        style={{
          position: "relative",
          width: 1120,
          height: 420,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 20,
          opacity: interpolate(frame, [2.7 * fps, 3.4 * fps], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [2.7 * fps, 3.4 * fps], [1, 0.94], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
        }}
      >
        <svg
          width={1120}
          height={420}
          viewBox="0 0 1120 420"
          style={{ position: "absolute", inset: 0 }}
        >
          <path
            d={frameRect.path}
            fill="rgba(16, 185, 129, 0.08)"
            stroke="#34d399"
            strokeWidth={4}
            strokeDasharray={evolvedRect.strokeDasharray}
            strokeDashoffset={evolvedRect.strokeDashoffset}
          />
        </svg>

        <div
          style={{
            position: "absolute",
            top: -36,
            right: -36,
            scale: interpolate(frame, [0.5 * fps, 1.2 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 12 }),
              output: "perceptual-scale",
            }),
          }}
        >
          <Spark width={72} height={72} fill="#34d399" />
        </div>

        <Interactive.Div
          name="OutroTitle"
          style={{
            fontSize: 88,
            fontWeight: 800,
            color: "#f8fafc",
            letterSpacing: "-0.02em",
            textAlign: "center",
            opacity: interpolate(frame, [0.3 * fps, 0.8 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [0.3 * fps, 1.0 * fps], [0.88, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 14 }),
              output: "perceptual-scale",
            }),
          }}
        >
          {title}
        </Interactive.Div>

        <Interactive.Div
          name="OutroTagline"
          style={{
            fontSize: 44,
            fontWeight: 600,
            color: "#6ee7b7",
            letterSpacing: "0.14em",
            textAlign: "center",
            opacity: interpolate(frame, [0.6 * fps, 1.1 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {tagline}
        </Interactive.Div>
      </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
