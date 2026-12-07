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
  weights: ["600", "800"],
  subsets: ["latin"],
});

const meterRing = makeCircle({ radius: 220 });

export const StatsScene: React.FC<{
  label: string;
}> = ({ label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [0.25 * fps, 2.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const evolved = evolvePath(progress, meterRing.path);
  const percentValue = Math.round(progress * 100);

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
      {/* Smooth Camera Zoom-In */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 36,
          scale: interpolate(frame, [0, 4 * fps], [0.95, 1.04], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.sin),
            output: "perceptual-scale",
          }),
        }}
      >
        <div
          style={{
            position: "relative",
            width: 480,
            height: 480,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <svg
            width={480}
            height={480}
            viewBox="0 0 440 440"
            style={{ position: "absolute", rotate: "-90deg" }}
          >
            <path
              d={meterRing.path}
              fill="none"
              stroke="rgba(248, 230, 160, 0.2)"
              strokeWidth={18}
            />
            <path
              d={meterRing.path}
              fill="none"
              stroke="#FFA62B"
              strokeWidth={18}
              strokeLinecap="round"
              strokeDasharray={evolved.strokeDasharray}
              strokeDashoffset={evolved.strokeDashoffset}
            />
          </svg>

          <Interactive.Div
            name="CounterNumber"
            style={{
              fontSize: 120,
              fontWeight: 800,
              color: "#f8fafc",
              letterSpacing: "-0.03em",
            }}
          >
            {percentValue}%
          </Interactive.Div>
        </div>

        <Interactive.Div
          name="StatsLabel"
          style={{
            fontSize: 52,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: "#F8E6A0",
            textAlign: "center",
            opacity: interpolate(frame, [0.3 * fps, 0.9 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {label}
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
