import React from "react";
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { AbsoluteFill, Easing, interpolate } from "remotion";

type EmptyProps = Record<string, never>;

const SmoothZoomDissolveComponent: React.FC<
  TransitionPresentationComponentProps<EmptyProps>
> = ({ children, presentationDirection, presentationProgress }) => {
  const eased = Easing.inOut(Easing.cubic)(presentationProgress);
  const isEntering = presentationDirection === "entering";

  const opacity = isEntering ? eased : 1 - eased;
  const scale = isEntering
    ? interpolate(eased, [0, 1], [0.97, 1])
    : interpolate(eased, [0, 1], [1, 1.035]);

  return (
    <AbsoluteFill
      style={{
        opacity,
        scale: String(scale),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const smoothZoomDissolve = (): TransitionPresentation<EmptyProps> => ({
  component: SmoothZoomDissolveComponent,
  props: {},
});

type DriftProps = {
  direction: "left" | "right" | "up";
};

const SmoothDriftDissolveComponent: React.FC<
  TransitionPresentationComponentProps<DriftProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const eased = Easing.inOut(Easing.cubic)(presentationProgress);
  const isEntering = presentationDirection === "entering";
  const opacity = isEntering ? eased : 1 - eased;

  const distance = 56;
  let tx = 0;
  let ty = 0;

  if (passedProps.direction === "left") {
    tx = isEntering
      ? interpolate(eased, [0, 1], [distance, 0])
      : interpolate(eased, [0, 1], [0, -distance]);
  } else if (passedProps.direction === "right") {
    tx = isEntering
      ? interpolate(eased, [0, 1], [-distance, 0])
      : interpolate(eased, [0, 1], [0, distance]);
  } else {
    ty = isEntering
      ? interpolate(eased, [0, 1], [distance, 0])
      : interpolate(eased, [0, 1], [0, -distance]);
  }

  return (
    <AbsoluteFill
      style={{
        opacity,
        translate: `${tx}px ${ty}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const smoothDriftDissolve = (
  props: DriftProps,
): TransitionPresentation<DriftProps> => ({
  component: SmoothDriftDissolveComponent,
  props,
});
