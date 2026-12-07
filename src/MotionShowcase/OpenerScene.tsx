import React from "react";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { noise2D } from "@remotion/noise";
import { evolvePath } from "@remotion/paths";
import { Circle } from "@remotion/shapes";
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

const accentLine = "M 0 6 L 420 6";
const orbitCircle = "M 380 0 A 380 380 0 1 1 379.9 0 Z";

const ORBS = [
  { id: "orb-1", x: 260, y: 240, r: 120, color: "rgba(255, 166, 43, 0.22)" },
  { id: "orb-2", x: 1620, y: 300, r: 160, color: "rgba(134, 197, 255, 0.22)" },
  { id: "orb-3", x: 1480, y: 840, r: 110, color: "rgba(248, 230, 160, 0.18)" },
];

export const OpenerScene: React.FC<{
  kicker: string;
  headlineTop: string;
  headlineBottom: string;
}> = ({ kicker, headlineTop, headlineBottom }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineProgress = interpolate(frame, [0.55 * fps, 1.45 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const evolvedLine = evolvePath(lineProgress, accentLine);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #2E5AA7 0%, #162E5C 72%)",
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Procedural Ambient Orbs */}
      {ORBS.map((orb, idx) => {
        const dx = noise2D(orb.id + "x", frame * 0.012, idx) * 45;
        const dy = noise2D(orb.id + "y", frame * 0.012, idx + 5) * 45;
        return (
          <div
            key={orb.id}
            style={{
              position: "absolute",
              left: orb.x,
              top: orb.y,
              translate: `${dx}px ${dy}px`,
              filter: "blur(24px)",
            }}
          >
            <Circle radius={orb.r} fill={orb.color} />
          </div>
        );
      })}

      {/* Smooth Camera Push-In */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          scale: interpolate(frame, [0, 4 * fps], [0.94, 1.04], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        {/* Rotating Dashed Orbit Ring */}
        <svg
          width={860}
          height={860}
          viewBox="-430 -430 860 860"
          style={{
            position: "absolute",
            opacity: interpolate(frame, [0.1 * fps, 0.8 * fps], [0, 0.28], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            rotate: interpolate(frame, [0, 4 * fps], ["0deg", "42deg"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <path
            d={orbitCircle}
            fill="none"
            stroke="#86C5FF"
            strokeWidth={2}
            strokeDasharray="14 22"
          />
        </svg>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <Interactive.Div
            name="OpenerKicker"
            style={{
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "0.24em",
              color: "#F8E6A0",
              opacity: interpolate(frame, [0.1 * fps, 0.55 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(
                frame,
                [0.1 * fps, 0.75 * fps],
                ["0px 24px", "0px 0px"],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.spring({ damping: 16 }),
                },
              ),
            }}
          >
            {kicker}
          </Interactive.Div>

          <Interactive.Div
            name="OpenerHeadlineTop"
            style={{
              fontSize: 132,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              color: "#f8fafc",
              opacity: interpolate(frame, [0.25 * fps, 0.7 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [0.25 * fps, 1.0 * fps], [0.86, 1], {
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
            name="OpenerHeadlineBottom"
            style={{
              fontSize: 132,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              background: "linear-gradient(90deg, #FFA62B 0%, #F8E6A0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              opacity: interpolate(frame, [0.4 * fps, 0.85 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(
                frame,
                [0.4 * fps, 1.15 * fps],
                ["0px 36px", "0px 0px"],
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

          <svg width={420} height={12} viewBox="0 0 420 12">
            <path
              d={accentLine}
              fill="none"
              stroke="#FFA62B"
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray={evolvedLine.strokeDasharray}
              strokeDashoffset={evolvedLine.strokeDashoffset}
            />
          </svg>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
