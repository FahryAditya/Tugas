import React from "react";
import { Audio } from "@remotion/media";
import { ding, uiSwitch, whoosh } from "@remotion/sfx";
import { springTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { FeaturesScene } from "./FeaturesScene";
import { FinaleScene } from "./FinaleScene";
import { HudOverlay } from "./HudOverlay";
import { OpenerScene } from "./OpenerScene";
import { StatsScene } from "./StatsScene";

export const MotionShowcase: React.FC = () => {
  const { fps } = useVideoConfig();

  const openerDuration = 4 * fps; // 240 frames @ 60fps
  const featuresDuration = 5 * fps; // 300 frames @ 60fps
  const statsDuration = 4 * fps; // 240 frames @ 60fps
  const finaleDuration = 4 * fps; // 240 frames @ 60fps
  const transitionDuration = Math.round((2 / 3) * fps); // 40 frames @ 60fps
  // Total = 240 + 300 + 240 + 240 - 40 - 40 - 40 = 900 frames (15s @ 60fps)

  return (
    <AbsoluteFill style={{ backgroundColor: "#162E5C" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={openerDuration}>
          <OpenerScene
            kicker="REMOTION STUDIO"
            headlineTop="CREATE"
            headlineBottom="BEYOND LIMITS"
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: transitionDuration,
          })}
        />

        <TransitionSeries.Sequence durationInFrames={featuresDuration}>
          <FeaturesScene heading="BUILT FOR MODERN MOTION" />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: transitionDuration,
          })}
        />

        <TransitionSeries.Sequence durationInFrames={statsDuration}>
          <StatsScene label="SMOOTH • MODULAR • SCALABLE" />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: transitionDuration,
          })}
        />

        <TransitionSeries.Sequence durationInFrames={finaleDuration}>
          <FinaleScene
            title="MOTION GRAPHICS"
            subtitle="POWERED BY REMOTION"
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Sound Effects */}
      <Sequence from={3.4 * fps} durationInFrames={1.5 * fps}>
        <Audio src={whoosh} volume={0.32} />
      </Sequence>
      <Sequence from={5.158333333333333 * fps} durationInFrames={1 * fps}>
        <Audio src={uiSwitch} volume={0.22} />
      </Sequence>
      <Sequence from={7.7 * fps} durationInFrames={1.5 * fps}>
        <Audio src={whoosh} volume={0.32} />
      </Sequence>
      <Sequence from={11.5 * fps} durationInFrames={1.5 * fps}>
        <Audio src={ding} volume={0.25} />
      </Sequence>

      <HudOverlay />
    </AbsoluteFill>
  );
};
