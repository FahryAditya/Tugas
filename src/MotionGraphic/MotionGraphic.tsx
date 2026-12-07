import React from "react";
import { Audio } from "@remotion/media";
import { ding, whoosh } from "@remotion/sfx";
import { springTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { SceneIntro } from "./SceneIntro";
import { SceneOutro } from "./SceneOutro";
import { SceneShapes } from "./SceneShapes";

export const MotionGraphic: React.FC = () => {
  const { fps } = useVideoConfig();

  const introDuration = Math.round(3.6 * fps); // 216 frames @ 60fps
  const shapesDuration = 4 * fps; // 240 frames @ 60fps
  const outroDuration = Math.round(3.6 * fps); // 216 frames @ 60fps
  const transitionDuration = Math.round(0.6 * fps); // 36 frames @ 60fps
  // Total = 216 + 240 + 216 - 36 - 36 = 600 frames (10s @ 60fps)

  return (
    <AbsoluteFill style={{ backgroundColor: "#09090b" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={introDuration}>
          <SceneIntro
            badgeText="2026 SHOWCASE"
            headlineTop="MOTION"
            headlineBottom="GRAPHICS"
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: transitionDuration,
          })}
        />

        <TransitionSeries.Sequence durationInFrames={shapesDuration}>
          <SceneShapes
            title="FAST • CLEAN • DYNAMIC"
            subtitle="Smooth Kinetic Typography & Vector Shapes"
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom-left" })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: transitionDuration,
          })}
        />

        <TransitionSeries.Sequence durationInFrames={outroDuration}>
          <SceneOutro
            title="BUILT WITH REMOTION"
            tagline="10 SECONDS • 120 FPS"
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Subtle transition SFX */}
      <Sequence from={3 * fps} durationInFrames={1.5 * fps}>
        <Audio src={whoosh} volume={0.35} />
      </Sequence>
      <Sequence from={6.5 * fps} durationInFrames={1.5 * fps}>
        <Audio src={whoosh} volume={0.35} />
      </Sequence>
      <Sequence from={7.2 * fps} durationInFrames={1.5 * fps}>
        <Audio src={ding} volume={0.25} />
      </Sequence>
    </AbsoluteFill>
  );
};
