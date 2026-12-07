import React, { useMemo } from "react";
import { type Caption, createTikTokStyleCaptions } from "@remotion/captions";
import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AMALFI, fontFamily } from "./theme";

export type VideoClipProps = {
  src: string;
  chapter: string;
  title: string;
  captions?: Caption[];
};

const SubtitleOverlay: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions,
        combineTokensWithinMilliseconds: 2400,
        breakOnSilenceAfterMilliseconds: 900,
      }),
    [captions],
  );

  const currentTimeMs = (frame / fps) * 1000;
  const activePage = pages.find(
    (page) =>
      currentTimeMs >= page.startMs &&
      currentTimeMs <= page.startMs + page.durationMs,
  );

  if (!activePage) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: 60,
        left: 140,
        right: 140,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      <div
        style={{
          padding: "16px 34px",
          borderRadius: 20,
          backgroundColor: "rgba(22, 46, 92, 0.88)",
          border: "1px solid rgba(134, 197, 255, 0.35)",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
          textAlign: "center",
          maxWidth: 1420,
          lineHeight: 1.35,
          fontSize: 42,
          fontWeight: 800,
        }}
      >
        {activePage.tokens.map((token, idx) => {
          const isActive =
            currentTimeMs >= token.fromMs && currentTimeMs <= token.toMs;
          return (
            <span
              key={`${token.fromMs}-${idx}`}
              style={{
                color: isActive ? AMALFI.citrus : AMALFI.white,
                textShadow: isActive
                  ? "0 0 18px rgba(255, 166, 43, 0.45)"
                  : "none",
              }}
            >
              {token.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const VideoClipInner: React.FC<VideoClipProps> = ({
  src,
  chapter,
  title,
  captions,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barOpacity = interpolate(
    frame,
    [0.3 * fps, 0.8 * fps, 7.5 * fps, 8.3 * fps],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: AMALFI.deepNavy,
        fontFamily,
      }}
    >
      <Video
        src={staticFile(src)}
        objectFit="cover"
        style={{
          width: "100%",
          height: "100%",
        }}
      />

      {/* Subtle Amalfi Top & Bottom Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(22,46,92,0.5) 0%, rgba(22,46,92,0) 20%, rgba(22,46,92,0) 74%, rgba(22,46,92,0.68) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Top-Left Animated Chapter Badge (never collides with bottom subtitles) */}
      <Interactive.Div
        name="LowerThird"
        style={{
          position: "absolute",
          left: 56,
          top: 34,
          display: "flex",
          flexDirection: "row",
          alignItems: "stretch",
          borderRadius: 18,
          overflow: "hidden",
          backgroundColor: "rgba(22, 46, 92, 0.9)",
          border: "1px solid rgba(134, 197, 255, 0.35)",
          boxShadow: "0 16px 36px rgba(0, 0, 0, 0.35)",
          opacity: barOpacity,
          translate: interpolate(
            frame,
            [0.3 * fps, 0.95 * fps],
            ["-40px 0px", "0px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 16 }),
            },
          ),
        }}
      >
        <div
          style={{
            width: 10,
            backgroundColor: AMALFI.citrus,
          }}
        />
        <div
          style={{
            padding: "14px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <span
            style={{
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: AMALFI.cream,
              textTransform: "uppercase",
            }}
          >
            {chapter}
          </span>
          <span
            style={{
              fontSize: 30,
              fontWeight: 800,
              color: AMALFI.white,
            }}
          >
            {title}
          </span>
        </div>
      </Interactive.Div>

      {captions && captions.length > 0 ? (
        <SubtitleOverlay captions={captions} />
      ) : null}
    </AbsoluteFill>
  );
};

export const VideoClipScene = Interactive.create({
  Component: VideoClipInner,
  layout: "absolute-fill",
});
