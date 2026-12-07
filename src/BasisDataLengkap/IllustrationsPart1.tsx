import React from "react";
import { noise2D } from "@remotion/noise";
import { evolvePath } from "@remotion/paths";
import { Circle } from "@remotion/shapes";
import {
  CheckCircle2,
  Database,
  Lock,
  Layers,
  Zap,
} from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AMALFI, fontFamily } from "./theme";

const ORBIT_PATH = "M 360 0 A 360 360 0 1 1 359.9 0 Z";

export const IntroIllustration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const roadmap = [
    { num: "01", label: "Hierarki Data" },
    { num: "02", label: "Diagram ERD" },
    { num: "03", label: "Normalisasi" },
    { num: "04", label: "Perintah SQL" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, ${AMALFI.tile} 0%, ${AMALFI.deepNavy} 74%)`,
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Ambient Orbs */}
      {[0, 1, 2].map((idx) => {
        const dx = noise2D(`intro-x-${idx}`, frame * 0.015, idx) * 40;
        const dy = noise2D(`intro-y-${idx}`, frame * 0.015, idx + 4) * 40;
        const positions = [
          { x: 220, y: 180, r: 130, color: "rgba(255, 166, 43, 0.2)" },
          { x: 1580, y: 220, r: 150, color: "rgba(134, 197, 255, 0.2)" },
          { x: 1440, y: 780, r: 110, color: "rgba(248, 230, 160, 0.16)" },
        ][idx];
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: positions.x,
              top: positions.y,
              translate: `${dx}px ${dy}px`,
              filter: "blur(24px)",
            }}
          >
            <Circle radius={positions.r} fill={positions.color} />
          </div>
        );
      })}

      {/* Smooth Camera Push-In */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 36,
          padding: "0 120px",
          scale: interpolate(frame, [0, 20 * fps], [0.95, 1.03], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        <svg
          width={780}
          height={780}
          viewBox="-390 -390 780 780"
          style={{
            position: "absolute",
            opacity: 0.24,
            rotate: interpolate(frame, [0, 20 * fps], ["0deg", "60deg"]),
          }}
        >
          <path
            d={ORBIT_PATH}
            fill="none"
            stroke={AMALFI.seaBreeze}
            strokeWidth={2}
            strokeDasharray="14 20"
          />
        </svg>

        <Interactive.Div
          name="IntroBadge"
          style={{
            padding: "12px 32px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 166, 43, 0.18)",
            border: `1px solid ${AMALFI.citrus}`,
            color: AMALFI.cream,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.18em",
            opacity: interpolate(frame, [0.2 * fps, 0.8 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          MATERI LENGKAP • 15 MENIT
        </Interactive.Div>

        <Interactive.Div
          name="IntroMainTitle"
          style={{
            fontSize: 112,
            fontWeight: 800,
            color: AMALFI.white,
            textAlign: "center",
            lineHeight: 1.04,
            letterSpacing: "-0.02em",
            opacity: interpolate(frame, [0.4 * fps, 1.0 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [0.4 * fps, 1.2 * fps], [0.9, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 14 }),
              output: "perceptual-scale",
            }),
          }}
        >
          REKAYASA BASIS DATA
        </Interactive.Div>

        <Interactive.Div
          name="IntroSubtitle"
          style={{
            fontSize: 42,
            fontWeight: 600,
            color: AMALFI.seaBreeze,
            textAlign: "center",
            opacity: interpolate(frame, [0.8 * fps, 1.4 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Dari Struktur Terkecil Hingga Eksekusi SQL
        </Interactive.Div>

        {/* 4-Chapter Roadmap */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 28,
            marginTop: 28,
          }}
        >
          {roadmap.map((item, idx) => {
            const start = (1.8 + idx * 0.5) * fps;
            return (
              <div
                key={item.num}
                style={{
                  width: 340,
                  padding: "28px 26px",
                  borderRadius: 24,
                  backgroundColor: "rgba(248, 230, 160, 0.08)",
                  border: `1px solid rgba(134, 197, 255, 0.35)`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  opacity: interpolate(frame, [start, start + 0.5 * fps], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: interpolate(
                    frame,
                    [start, start + 0.8 * fps],
                    ["0px 36px", "0px 0px"],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.spring({ damping: 14 }),
                    },
                  ),
                }}
              >
                <span
                  style={{
                    fontSize: 28,
                    fontWeight: 800,
                    color: AMALFI.citrus,
                  }}
                >
                  BAB {item.num}
                </span>
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 700,
                    color: AMALFI.white,
                  }}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const HIERARCHY_TIERS = [
  { name: "1. BIT", desc: "Unit biner terkecil (0 atau 1)", width: 520, color: AMALFI.seaBreeze },
  { name: "2. BYTE", desc: "8 Bit = 1 Karakter ('A')", width: 660, color: AMALFI.cream },
  { name: "3. FIELD", desc: "Kolom bermakna (NIS, Nama_Siswa)", width: 800, color: AMALFI.citrus },
  { name: "4. RECORD", desc: "1 Baris objek utuh (Data Budi)", width: 960, color: AMALFI.seaBreeze },
  { name: "5. TABLE", desc: "Kumpulan record (Tabel_Siswa)", width: 1120, color: AMALFI.cream },
  { name: "6. DATABASE", desc: "Sistem tabel berelasi (Database_Sekolah)", width: 1280, color: AMALFI.citrus },
];

export const HierarchyIllustration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineProg = interpolate(frame, [0.4 * fps, 1.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const evolved = evolvePath(lineProg, "M 0 4 L 460 4");

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${AMALFI.deepNavy} 0%, ${AMALFI.tile} 100%)`,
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
          gap: 22,
          scale: interpolate(frame, [0, 35 * fps], [0.97, 1.03], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: AMALFI.citrus,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: "0.14em",
          }}
        >
          <Layers size={34} />
          <span>BAB I • ILUSTRASI KONSEP & HIERARKI</span>
        </div>

        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: AMALFI.white,
            textAlign: "center",
          }}
        >
          6 Tingkatan Hierarki Basis Data
        </div>

        <svg width={460} height={8} viewBox="0 0 460 8">
          <path
            d="M 0 4 L 460 4"
            fill="none"
            stroke={AMALFI.citrus}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={evolved.strokeDasharray}
            strokeDashoffset={evolved.strokeDashoffset}
          />
        </svg>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            marginTop: 18,
          }}
        >
          {HIERARCHY_TIERS.map((tier, idx) => {
            const start = (1.2 + idx * 1.4) * fps;
            return (
              <div
                key={tier.name}
                style={{
                  width: tier.width,
                  padding: "18px 34px",
                  borderRadius: 18,
                  backgroundColor: "rgba(22, 46, 92, 0.78)",
                  border: `2px solid ${tier.color}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: interpolate(frame, [start, start + 0.6 * fps], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  scale: interpolate(frame, [start, start + 0.8 * fps], [0.88, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.spring({ damping: 14 }),
                    output: "perceptual-scale",
                  }),
                }}
              >
                <span style={{ fontSize: 30, fontWeight: 800, color: tier.color }}>
                  {tier.name}
                </span>
                <span style={{ fontSize: 28, fontWeight: 600, color: AMALFI.white }}>
                  {tier.desc}
                </span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 18,
            fontSize: 28,
            fontWeight: 600,
            color: AMALFI.cream,
            opacity: interpolate(frame, [10 * fps, 11 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Dikelola Terpusat oleh DBMS: MySQL • PostgreSQL • Oracle
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const BENEFITS = [
  {
    title: "Anti Redundansi",
    desc: "Mencegah duplikasi data berulang di banyak file.",
    Icon: Database,
    color: AMALFI.citrus,
  },
  {
    title: "Konsistensi & Integritas",
    desc: "Ubah di satu tempat, seluruh sistem ikut terbarui.",
    Icon: CheckCircle2,
    color: AMALFI.seaBreeze,
  },
  {
    title: "Keamanan & Isolasi",
    desc: "Hak akses dibatasi sesuai peran pengguna.",
    Icon: Lock,
    color: AMALFI.cream,
  },
  {
    title: "Cepat & Multi-User",
    desc: "Ribuan akses bersamaan tanpa saling bertabrakan.",
    Icon: Zap,
    color: AMALFI.citrus,
  },
];

export const BenefitsIllustration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, ${AMALFI.tile} 0%, ${AMALFI.deepNavy} 76%)`,
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
        padding: "80px 120px",
      }}
    >
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 44,
          padding: "0 120px",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: AMALFI.cream,
            textAlign: "center",
          }}
        >
          4 Keuntungan Utama Basis Data Modern
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 36,
            width: "100%",
            maxWidth: 1480,
          }}
        >
          {BENEFITS.map(({ title, desc, Icon, color }, idx) => {
            const start = (0.8 + idx * 1.4) * fps;
            return (
              <div
                key={title}
                style={{
                  padding: "40px 38px",
                  borderRadius: 28,
                  backgroundColor: "rgba(248, 230, 160, 0.08)",
                  border: `1px solid rgba(134, 197, 255, 0.35)`,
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
                    ["0px 40px", "0px 0px"],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.spring({ damping: 14 }),
                    },
                  ),
                }}
              >
                <div style={{ color }}>
                  <Icon size={48} strokeWidth={2.3} />
                </div>
                <div style={{ fontSize: 38, fontWeight: 800, color: AMALFI.white }}>
                  {title}
                </div>
                <div style={{ fontSize: 28, fontWeight: 600, color: AMALFI.muted }}>
                  {desc}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
