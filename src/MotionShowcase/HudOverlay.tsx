import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const HudOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const elapsedSeconds = frame / fps;
  const totalSeconds = durationInFrames / fps;
  const formattedTime = `${elapsedSeconds.toFixed(2).padStart(5, "0")}s / ${totalSeconds.toFixed(0)}s`;

  const dotOpacity = 0.45 + 0.55 * Math.sin((frame / fps) * Math.PI * 2);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {/* Top HUD Bar */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          fontSize: 22,
          letterSpacing: "0.14em",
          color: "rgba(248, 230, 160, 0.85)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: "#FFA62B",
              boxShadow: "0 0 12px #FFA62B",
              opacity: dotOpacity,
            }}
          />
          <span>MOTION SHOWCASE</span>
        </div>

        <div style={{ fontVariantNumeric: "tabular-nums" }}>
          {formattedTime} • {fps} FPS
        </div>
      </div>

      {/* Bottom Glowing Progress Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: "rgba(255, 255, 255, 0.08)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            background:
              "linear-gradient(90deg, #FFA62B 0%, #F8E6A0 50%, #86C5FF 100%)",
            boxShadow: "0 0 18px rgba(255, 166, 43, 0.7)",
          }}
        />
      </div>
    </div>
  );
};
