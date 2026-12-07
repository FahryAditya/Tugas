import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

export const AMALFI = {
  citrus: "#FFA62B",
  seaBreeze: "#86C5FF",
  tile: "#2E5AA7",
  deepNavy: "#162E5C",
  cream: "#F8E6A0",
  white: "#FFFFFF",
  muted: "#D9E8FF",
} as const;

export const { fontFamily } = loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});
