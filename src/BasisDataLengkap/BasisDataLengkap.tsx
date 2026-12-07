import React from "react";
import type { Caption } from "@remotion/captions";
import { springTiming, TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill } from "remotion";
import captionsBab1AB from "../../transcripts/Bab 1 Mengenal Struktur Data dan Hirarki Basis Data  ( A - B)-captions.json";
import captionsBab1C from "../../transcripts/Bab 1 ( C)-captions.json";
import captionsBab2 from "../../transcripts/Bab 2  Mengenal Diagran Hubungan Antarentitas-captions.json";
import captionsPembukaan from "../../transcripts/Pembukaan Benang Merah Materi-captions.json";
import captions083322 from "../../transcripts/video_20261207_083322-captions.json";
import captions085441 from "../../transcripts/video_20261207_085441-captions.json";
import captions085601 from "../../transcripts/video_20261207_085601-captions.json";
import captions085702 from "../../transcripts/video_20261207_085702-captions.json";
import captions085842 from "../../transcripts/video_20261207_085842-captions.json";
import captions090200 from "../../transcripts/video_20261207_090200-captions.json";
import {
  BenefitsIllustration,
  HierarchyIllustration,
  IntroIllustration,
} from "./IllustrationsPart1";
import {
  ErdIllustration,
  NormalizationIllustration,
} from "./IllustrationsPart2";
import {
  CourseHudOverlay,
  OutroIllustration,
  SqlIllustration,
} from "./IllustrationsPart3";
import { AMALFI } from "./theme";
import { smoothDriftDissolve, smoothZoomDissolve } from "./transitions";
import { VideoClipScene } from "./VideoClipScene";

const TRANSITION_FRAMES = 24;

export const BasisDataLengkap: React.FC = () => {
  const spring = springTiming({
    config: { damping: 200 },
    durationInFrames: TRANSITION_FRAMES,
  });

  const zoomDissolve = smoothZoomDissolve();
  const driftLeft = smoothDriftDissolve({ direction: "left" });
  const driftUp = smoothDriftDissolve({ direction: "up" });

  return (
    <AbsoluteFill style={{ backgroundColor: AMALFI.deepNavy }}>
      <TransitionSeries>
        {/* 1. Opening Illustration (20s = 600f) */}
        <TransitionSeries.Sequence durationInFrames={600}>
          <IntroIllustration />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomDissolve} timing={spring} />

        {/* 2. Video Hook (15.73s = 472f) */}
        <TransitionSeries.Sequence durationInFrames={472}>
          <VideoClipScene
            src="videos/video_20261207_083322.mp4"
            chapter="Pembukaan"
            title="Mengapa Aplikasi Membutuhkan Basis Data?"
            captions={captions083322 as Caption[]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={driftLeft} timing={spring} />

        {/* 3. Pembukaan Benang Merah Materi (58.23s = 1747f) */}
        <TransitionSeries.Sequence durationInFrames={1747}>
          <VideoClipScene
            src="videos/Pembukaan Benang Merah Materi.mp4"
            chapter="Pembukaan"
            title="Benang Merah Materi (Bab I – IV)"
            captions={captionsPembukaan as Caption[]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomDissolve} timing={spring} />

        {/* 4. Ilustrasi Bab I: 6 Hierarki Basis Data (35s = 1050f) */}
        <TransitionSeries.Sequence durationInFrames={1050}>
          <HierarchyIllustration />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={driftUp} timing={spring} />

        {/* 5. Video Bab I (A - B) (115.10s = 3453f) */}
        <TransitionSeries.Sequence durationInFrames={3453}>
          <VideoClipScene
            src="videos/Bab 1 Mengenal Struktur Data dan Hirarki Basis Data  ( A - B).mp4"
            chapter="Bab I • Bagian A & B"
            title="Konsep & Hierarki Basis Data"
            captions={captionsBab1AB as Caption[]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomDissolve} timing={spring} />

        {/* 6. Ilustrasi Bab I: 4 Keuntungan Basis Data (22s = 660f) */}
        <TransitionSeries.Sequence durationInFrames={660}>
          <BenefitsIllustration />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={driftLeft} timing={spring} />

        {/* 7. Video Bab I (C) (49.81s = 1494f) */}
        <TransitionSeries.Sequence durationInFrames={1494}>
          <VideoClipScene
            src="videos/Bab 1 ( C).mp4"
            chapter="Bab I • Bagian C"
            title="Tujuan & Keuntungan Basis Data"
            captions={captionsBab1C as Caption[]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomDissolve} timing={spring} />

        {/* 8. Ilustrasi Bab II: ERD & Kardinalitas (38s = 1140f) */}
        <TransitionSeries.Sequence durationInFrames={1140}>
          <ErdIllustration />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={driftUp} timing={spring} />

        {/* 9. Video Bab II: ERD (139.30s = 4179f) */}
        <TransitionSeries.Sequence durationInFrames={4179}>
          <VideoClipScene
            src="videos/Bab 2  Mengenal Diagran Hubungan Antarentitas.mp4"
            chapter="Bab II"
            title="Diagram Hubungan Antarentitas (ERD)"
            captions={captionsBab2 as Caption[]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomDissolve} timing={spring} />

        {/* 10. Ilustrasi Bab III: Normalisasi 1NF-3NF (38s = 1140f) */}
        <TransitionSeries.Sequence durationInFrames={1140}>
          <NormalizationIllustration />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={driftLeft} timing={spring} />

        {/* 11. Video Bab III Part 1 (18.84s = 565f) */}
        <TransitionSeries.Sequence durationInFrames={565}>
          <VideoClipScene
            src="videos/video_20261207_085441.mp4"
            chapter="Bab III • Bagian A"
            title="Pengenalan Normalisasi & Anomali Data"
            captions={captions085441 as Caption[]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={driftLeft} timing={spring} />

        {/* 12. Video Bab III Part 2 (58.41s = 1752f) */}
        <TransitionSeries.Sequence durationInFrames={1752}>
          <VideoClipScene
            src="videos/video_20261207_085601.mp4"
            chapter="Bab III • Bagian B"
            title="Bentuk Normalisasi: 1NF, 2NF, 3NF"
            captions={captions085601 as Caption[]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomDissolve} timing={spring} />

        {/* 13. Ilustrasi Bab IV: SQL DDL, DML, DCL (35s = 1050f) */}
        <TransitionSeries.Sequence durationInFrames={1050}>
          <SqlIllustration />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={driftUp} timing={spring} />

        {/* 14. Video Bab IV Part 1 (85.74s = 2572f) */}
        <TransitionSeries.Sequence durationInFrames={2572}>
          <VideoClipScene
            src="videos/video_20261207_085702.mp4"
            chapter="Bab IV"
            title="Perintah SQL: DDL, DML, dan DCL"
            captions={captions085702 as Caption[]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={driftLeft} timing={spring} />

        {/* 15. Video Bab IV Part 2 (94.44s = 2833f) */}
        <TransitionSeries.Sequence durationInFrames={2833}>
          <VideoClipScene
            src="videos/video_20261207_085842.mp4"
            chapter="Bab IV • Lanjutan"
            title="Analogi & Implementasi Perintah SQL"
            captions={captions085842 as Caption[]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomDissolve} timing={spring} />

        {/* 16. Video Penutup (41.48s = 1244f) */}
        <TransitionSeries.Sequence durationInFrames={1244}>
          <VideoClipScene
            src="videos/video_20261207_090200.mp4"
            chapter="Penutup"
            title="Kesimpulan Alur Perancangan Basis Data"
            captions={captions090200 as Caption[]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomDissolve} timing={spring} />

        {/* 17. Grand Outro Illustration (47.77s = 1433f) -> Total = 27,000f (15:00) */}
        <TransitionSeries.Sequence durationInFrames={1433}>
          <OutroIllustration />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <CourseHudOverlay />
    </AbsoluteFill>
  );
};
