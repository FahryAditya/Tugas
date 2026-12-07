import React from "react";
import { Building2, KeyRound, PackageCheck, Terminal } from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AMALFI, fontFamily } from "./theme";

export const SqlIllustration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const groups = [
    {
      code: "DDL",
      full: "Data Definition Language",
      cmds: "CREATE • ALTER • DROP • TRUNCATE",
      analogy: "Membangun Gedung & Ruangan (Tabel)",
      Icon: Building2,
      color: AMALFI.citrus,
    },
    {
      code: "DML",
      full: "Data Manipulation Language",
      cmds: "SELECT • INSERT • UPDATE • DELETE",
      analogy: "Mengisi & Mengatur Barang (Data)",
      Icon: PackageCheck,
      color: AMALFI.seaBreeze,
    },
    {
      code: "DCL",
      full: "Data Control Language",
      cmds: "GRANT • REVOKE",
      analogy: "Satpam & Kunci Hak Akses (Keamanan)",
      Icon: KeyRound,
      color: AMALFI.cream,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(145deg, ${AMALFI.deepNavy} 0%, ${AMALFI.tile} 100%)`,
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
        padding: "70px 100px",
      }}
    >
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 36,
          padding: "0 100px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: AMALFI.citrus,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.14em",
          }}
        >
          <Terminal size={32} />
          <span>BAB IV • ILUSTRASI PERINTAH SQL</span>
        </div>

        <div style={{ fontSize: 60, fontWeight: 800, color: AMALFI.white }}>
          DDL, DML, dan DCL dalam Basis Data
        </div>

        <div style={{ display: "flex", gap: 36 }}>
          {groups.map(({ code, full, cmds, analogy, Icon, color }, idx) => {
            const start = (1.0 + idx * 2.2) * fps;
            return (
              <div
                key={code}
                style={{
                  width: 460,
                  padding: "38px 32px",
                  borderRadius: 28,
                  backgroundColor: "rgba(22, 46, 92, 0.88)",
                  border: `2px solid ${color}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  opacity: interpolate(frame, [start, start + 0.6 * fps], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: interpolate(
                    frame,
                    [start, start + 0.9 * fps],
                    ["0px 44px", "0px 0px"],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.spring({ damping: 14 }),
                    },
                  ),
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 52, fontWeight: 800, color }}>{code}</span>
                  <div style={{ color }}>
                    <Icon size={44} />
                  </div>
                </div>
                <span style={{ fontSize: 28, fontWeight: 700, color: AMALFI.white }}>
                  {full}
                </span>
                <div
                  style={{
                    padding: "14px 18px",
                    borderRadius: 14,
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    fontFamily: "ui-monospace, monospace",
                    fontSize: 22,
                    fontWeight: 700,
                    color,
                  }}
                >
                  {cmds}
                </div>
                <span style={{ fontSize: 25, fontWeight: 500, color: AMALFI.muted }}>
                  Analogi: {analogy}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const OutroIllustration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const steps = ["1. Hierarki", "2. Diagram ERD", "3. Normalisasi", "4. SQL (DDL/DML/DCL)"];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 50%, ${AMALFI.tile} 0%, ${AMALFI.deepNavy} 76%)`,
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 36,
          padding: "0 120px",
          opacity: interpolate(
            frame,
            [durationInFrames - 1.5 * fps, durationInFrames - 0.2 * fps],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          ),
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: AMALFI.cream,
          }}
        >
          RINGKASAN ALUR PERANCANGAN
        </div>

        <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
          {steps.map((step, idx) => {
            const start = (0.8 + idx * 1.0) * fps;
            return (
              <div
                key={step}
                style={{
                  padding: "22px 30px",
                  borderRadius: 20,
                  backgroundColor: "rgba(248, 230, 160, 0.1)",
                  border: `2px solid ${idx % 2 === 0 ? AMALFI.citrus : AMALFI.seaBreeze}`,
                  fontSize: 30,
                  fontWeight: 800,
                  color: AMALFI.white,
                  opacity: interpolate(frame, [start, start + 0.5 * fps], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                {step}
              </div>
            );
          })}
        </div>

        <div
          style={{
            fontSize: 108,
            fontWeight: 800,
            color: AMALFI.white,
            marginTop: 20,
          }}
        >
          TERIMA KASIH
        </div>

        <div
          style={{
            fontSize: 40,
            fontWeight: 600,
            color: AMALFI.citrus,
            letterSpacing: "0.14em",
          }}
        >
          REKAYASA BASIS DATA • 15 MENIT LENGKAP
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const CourseHudOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const elapsedSec = Math.floor(frame / fps);
  const mins = String(Math.floor(elapsedSec / 60)).padStart(2, "0");
  const secs = String(elapsedSec % 60).padStart(2, "0");

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 34,
          right: 52,
          padding: "8px 18px",
          borderRadius: 999,
          backgroundColor: "rgba(22, 46, 92, 0.72)",
          border: "1px solid rgba(134, 197, 255, 0.35)",
          fontFamily: "ui-monospace, monospace",
          fontSize: 20,
          fontWeight: 700,
          color: AMALFI.cream,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {mins}:{secs} / 15:00
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: "rgba(255, 255, 255, 0.1)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            background: `linear-gradient(90deg, ${AMALFI.citrus} 0%, ${AMALFI.cream} 50%, ${AMALFI.seaBreeze} 100%)`,
          }}
        />
      </div>
    </div>
  );
};
