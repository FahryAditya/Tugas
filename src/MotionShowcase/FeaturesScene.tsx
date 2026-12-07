import React from "react";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { Layers, Sparkles, Zap } from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const CARDS = [
  {
    id: "card-1",
    title: "KINETIC MOTION",
    desc: "Smooth spring physics & curves",
    color: "#FFA62B",
    Icon: Zap,
    delay: 0.15,
  },
  {
    id: "card-2",
    title: "VECTOR SHAPES",
    desc: "Crisp SVG paths at any scale",
    color: "#86C5FF",
    Icon: Layers,
    delay: 0.4,
  },
  {
    id: "card-3",
    title: "STUDIO READY",
    desc: "Modular & editable timeline",
    color: "#F8E6A0",
    Icon: Sparkles,
    delay: 0.65,
  },
];

export const FeaturesScene: React.FC<{
  heading: string;
}> = ({ heading }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(145deg, #162E5C 0%, #2E5AA7 58%, #1E4488 100%)",
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Smooth Camera Pan & Subtle Zoom */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 120px",
          gap: 64,
          scale: interpolate(frame, [0, 5 * fps], [1.04, 0.98], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.sin),
            output: "perceptual-scale",
          }),
          translate: interpolate(
            frame,
            [0, 5 * fps],
            ["22px 0px", "-22px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.inOut(Easing.sin),
            },
          ),
        }}
      >
        <Interactive.Div
          name="FeaturesHeading"
          style={{
            fontSize: 72,
            fontWeight: 800,
            color: "#F8E6A0",
            letterSpacing: "-0.02em",
            textAlign: "center",
            opacity: interpolate(frame, [0.1 * fps, 0.6 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {heading}
        </Interactive.Div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 40,
            width: "100%",
            justifyContent: "center",
          }}
        >
          {CARDS.map(({ id, title, desc, color, Icon, delay }) => {
            const start = delay * fps;
            return (
              <Interactive.Div
                key={id}
                name={id}
                style={{
                  width: 480,
                  padding: "52px 40px",
                  borderRadius: 32,
                  backgroundColor: "rgba(248, 230, 160, 0.08)",
                  border: "1px solid rgba(134, 197, 255, 0.28)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                  opacity: interpolate(frame, [start, start + 0.45 * fps], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: interpolate(
                    frame,
                    [start, start + 0.75 * fps],
                    ["0px 56px", "0px 0px"],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.spring({ damping: 14 }),
                    },
                  ),
                  scale: interpolate(
                    frame,
                    [start, start + 0.75 * fps],
                    [0.92, 1],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.spring({ damping: 14 }),
                      output: "perceptual-scale",
                    },
                  ),
                }}
              >
                <div
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: 22,
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color,
                  }}
                >
                  <Icon size={44} strokeWidth={2.4} />
                </div>
                <div
                  style={{
                    fontSize: 40,
                    fontWeight: 800,
                    color: "#ffffff",
                    letterSpacing: "0.02em",
                  }}
                >
                  {title}
                </div>
                <div
                  style={{
                    fontSize: 30,
                    fontWeight: 600,
                    color: "#cbd5e1",
                    lineHeight: 1.35,
                  }}
                >
                  {desc}
                </div>
              </Interactive.Div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
