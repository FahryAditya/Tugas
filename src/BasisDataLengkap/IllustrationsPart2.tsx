import React from "react";
import { evolvePath } from "@remotion/paths";
import { GitBranch, Split } from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AMALFI, fontFamily } from "./theme";

export const ErdIllustration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineProg = interpolate(frame, [1.2 * fps, 3.0 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const evolvedConnect = evolvePath(lineProg, "M 320 110 L 980 110");

  const cardinalities = [
    {
      ratio: "1 : 1",
      title: "One-to-One",
      example: "1 Kepala_Sekolah ↔ 1 Sekolah",
      color: AMALFI.citrus,
    },
    {
      ratio: "1 : N",
      title: "One-to-Many",
      example: "1 Kelas → Banyak Siswa",
      color: AMALFI.seaBreeze,
    },
    {
      ratio: "M : N",
      title: "Many-to-Many",
      example: "Siswa ↔ Ekstrakurikuler (Butuh Junction Table)",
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
        padding: "60px 100px",
      }}
    >
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 32,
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
          <GitBranch size={32} />
          <span>BAB II • ILUSTRASI DIAGRAM ERD & KARDINALITAS</span>
        </div>

        <div style={{ fontSize: 60, fontWeight: 800, color: AMALFI.white }}>
          Komponen Utama & Derajat Relasi ERD
        </div>

        {/* Visual ERD Diagram */}
        <div
          style={{
            position: "relative",
            width: 1300,
            height: 220,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <svg
            width={1300}
            height={220}
            viewBox="0 0 1300 220"
            style={{ position: "absolute", inset: 0 }}
          >
            <path
              d="M 320 110 L 980 110"
              fill="none"
              stroke={AMALFI.seaBreeze}
              strokeWidth={5}
              strokeDasharray={evolvedConnect.strokeDasharray}
              strokeDashoffset={evolvedConnect.strokeDashoffset}
            />
          </svg>

          {/* Entity 1 */}
          <div
            style={{
              width: 320,
              height: 120,
              borderRadius: 14,
              backgroundColor: AMALFI.deepNavy,
              border: `3px solid ${AMALFI.citrus}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1,
              opacity: interpolate(frame, [0.4 * fps, 1.0 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span style={{ fontSize: 20, color: AMALFI.cream, fontWeight: 700 }}>
              ENTITAS (Persegi)
            </span>
            <span style={{ fontSize: 34, color: AMALFI.white, fontWeight: 800 }}>
              Siswa
            </span>
            <span
              style={{
                fontSize: 20,
                color: AMALFI.seaBreeze,
                textDecoration: "underline",
              }}
            >
              PK: ID_Siswa
            </span>
          </div>

          {/* Relationship Diamond */}
          <div
            style={{
              width: 210,
              height: 130,
              backgroundColor: AMALFI.citrus,
              clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1,
              scale: interpolate(frame, [1.0 * fps, 1.8 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 12 }),
                output: "perceptual-scale",
              }),
            }}
          >
            <span
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: AMALFI.deepNavy,
              }}
            >
              Mengambil
            </span>
          </div>

          {/* Entity 2 */}
          <div
            style={{
              width: 320,
              height: 120,
              borderRadius: 14,
              backgroundColor: AMALFI.deepNavy,
              border: `3px solid ${AMALFI.citrus}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1,
              opacity: interpolate(frame, [1.6 * fps, 2.2 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span style={{ fontSize: 20, color: AMALFI.cream, fontWeight: 700 }}>
              ENTITAS (Persegi)
            </span>
            <span style={{ fontSize: 34, color: AMALFI.white, fontWeight: 800 }}>
              Mata_Pelajaran
            </span>
            <span
              style={{
                fontSize: 20,
                color: AMALFI.seaBreeze,
                textDecoration: "underline",
              }}
            >
              PK: ID_Mapel
            </span>
          </div>
        </div>

        {/* 3 Cardinality Cards */}
        <div style={{ display: "flex", gap: 32, marginTop: 12 }}>
          {cardinalities.map((c, idx) => {
            const start = (4.0 + idx * 2.0) * fps;
            return (
              <div
                key={c.ratio}
                style={{
                  width: 440,
                  padding: "30px 28px",
                  borderRadius: 24,
                  backgroundColor: "rgba(22, 46, 92, 0.85)",
                  border: `2px solid ${c.color}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  opacity: interpolate(frame, [start, start + 0.6 * fps], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: interpolate(
                    frame,
                    [start, start + 0.9 * fps],
                    ["0px 32px", "0px 0px"],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.spring({ damping: 14 }),
                    },
                  ),
                }}
              >
                <span style={{ fontSize: 44, fontWeight: 800, color: c.color }}>
                  {c.ratio}
                </span>
                <span style={{ fontSize: 32, fontWeight: 700, color: AMALFI.white }}>
                  {c.title}
                </span>
                <span style={{ fontSize: 24, fontWeight: 500, color: AMALFI.muted }}>
                  {c.example}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const NormalizationIllustration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stages = [
    {
      badge: "1NF",
      title: "First Normal Form",
      desc: "Setiap sel atomik (1 nilai tunggal), bebas grup berulang (Hobi_1, Hobi_2).",
      color: AMALFI.seaBreeze,
    },
    {
      badge: "2NF",
      title: "Second Normal Form",
      desc: "Lulus 1NF + tidak ada ketergantungan parsial pada sebagian Primary Key.",
      color: AMALFI.cream,
    },
    {
      badge: "3NF",
      title: "Third Normal Form",
      desc: "Lulus 2NF + bebas ketergantungan transitif (misal Kode_Pos → Nama_Kota).",
      color: AMALFI.citrus,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, ${AMALFI.tile} 0%, ${AMALFI.deepNavy} 76%)`,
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
          gap: 32,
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
          <Split size={32} />
          <span>BAB III • ILUSTRASI NORMALISASI & ANOMALI</span>
        </div>

        <div style={{ fontSize: 60, fontWeight: 800, color: AMALFI.white }}>
          Mencegah 3 Anomali Data (Insertion • Update • Deletion)
        </div>

        {/* 3 Stages 1NF -> 2NF -> 3NF */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 1420 }}>
          {stages.map((s, idx) => {
            const start = (1.5 + idx * 2.5) * fps;
            return (
              <div
                key={s.badge}
                style={{
                  padding: "30px 40px",
                  borderRadius: 24,
                  backgroundColor: "rgba(22, 46, 92, 0.85)",
                  border: `2px solid ${s.color}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 36,
                  opacity: interpolate(frame, [start, start + 0.6 * fps], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: interpolate(
                    frame,
                    [start, start + 0.9 * fps],
                    ["-48px 0px", "0px 0px"],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.spring({ damping: 14 }),
                    },
                  ),
                }}
              >
                <div
                  style={{
                    minWidth: 130,
                    height: 84,
                    borderRadius: 18,
                    backgroundColor: s.color,
                    color: AMALFI.deepNavy,
                    fontSize: 40,
                    fontWeight: 800,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {s.badge}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span style={{ fontSize: 34, fontWeight: 800, color: AMALFI.white }}>
                    {s.title}
                  </span>
                  <span style={{ fontSize: 28, fontWeight: 500, color: AMALFI.muted }}>
                    {s.desc}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
