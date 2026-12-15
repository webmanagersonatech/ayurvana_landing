"use client";

import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

const GOLD = "#D9B584";

const IDLE_START = 2.6;
const WAVE_STEP = 0.3;
const GLOW_DURATION = 1.8;
const CYCLE = 10 * WAVE_STEP + 2.5;

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const tiltIn = {
  hidden: { opacity: 0, rotateX: 35, scale: 0.9, y: 40 },
  visible: { opacity: 1, rotateX: 0, scale: 1, y: 0, transition: { duration: 1.1, ease: "easeOut" as const } },
};

const drawSpoke = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number) => ({ pathLength: 1, opacity: 1, transition: { delay: 0.3 + i * 0.1, duration: 0.6 } }),
};

const popOut = {
  hidden: ([, dx, dy]: number[]) => ({ opacity: 0, scale: 0.3, x: dx, y: dy }),
  visible: ([i]: number[]) => ({
    opacity: 1, scale: 1, x: 0, y: 0,
    transition: { delay: 0.5 + i * 0.1, type: "spring" as const, stiffness: 90, damping: 14 },
  }),
};

const fadeLabel = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({ opacity: 1, transition: { delay: 0.9 + i * 0.1, duration: 0.6 } }),
};

const pillars: { id: string; lines: string[]; icon: ReactNode }[] = [
  { id: "pain", lines: ["Pain", "Management"], icon: <><path d="M-9 10 L0 0 M-8 -8 L-1 -1" /><circle r="2.5" /><path d="M5 -5 L8 -8 M6 1 L10 1" /></> },
  { id: "gut", lines: ["Gut", "Health"], icon: <path d="M-9 -10 H5 a4 4 0 0 1 0 8 H-5 a4 4 0 0 0 0 8 H9 M-9 12 H9" /> },
  { id: "diabetes", lines: ["Diabetes", "Reversal"], icon: <><path d="M0 -12 C5 -5 9 -1 9 4 a9 9 0 0 1 -18 0 C-9 -1 -5 -5 0 -12 Z" /><path d="M-4 2 L0 6 L2 4 L6 8 M6 4 V8 H2" /></> },
  { id: "mindset", lines: ["Mindset", "Engineering"], icon: <><path d="M-8 12 V0 a8 8 0 0 1 16 0 V12" /><path d="M0 -8 C-3 -11 -2 -13 0 -15 C2 -13 3 -11 0 -8 C-5 -8 -6 -10 -6 -12 C-3 -12 -1 -11 0 -8 C1 -11 3 -12 6 -12 C6 -10 5 -8 0 -8" /></> },
  { id: "she", lines: ["She", "Health"], icon: <><path d="M3 -11 a11 11 0 1 0 0 22" /><path d="M6 -4 C9 0 10 2 10 4 a4 4 0 0 1 -8 0 C2 2 3 0 6 -4 Z" /></> },
  { id: "bp", lines: ["Anti Hypertensive", "Care"], icon: <><path d="M0 11 C-6 6 -11 2 -11 -3 a5.5 5.5 0 0 1 11 -2 a5.5 5.5 0 0 1 11 2 C11 2 6 6 0 11 Z" /><path d="M-11 1 H-4 L-2 -3 L1 5 L3 1 H11" /></> },
  { id: "ageing", lines: ["Anti", "Ageing"], icon: <><path d="M-10 10 C-10 -3 0 -10 11 -10 C11 3 3 10 -10 10 Z M-10 10 L5 -5" /><path d="M3 -1 C6 3 6 4 6 5 a3 3 0 0 1 -6 0 C0 4 0 3 3 -1" /></> },
  { id: "stress", lines: ["Stress", "Care"], icon: <><path d="M-11 -5 L0 -11 L11 -5 C10 2 6 4 0 1 C-6 4 -10 2 -11 -5 Z" /><circle cy="3" r="2" /><path d="M0 5 V7 L-6 11 M0 7 L6 11" /></> },
  { id: "detox", lines: ["Detoxification"], icon: <><path d="M-10 -1 H10 L8 11 H-8 Z" /><path d="M-5 -5 L-2 -11 M0 -5 L3 -11 M5 -5 L8 -11" /></> },
  { id: "sports", lines: ["Sports", "Medicine"], icon: <><circle cx="4" cy="-10" r="2.5" /><path d="M-6 -2 L-1 -5 L3 -4 L5 1 L10 2 M2 -4 L-1 3 L4 6 L3 12 M-1 3 L-5 8 L-11 9" /></> },
];

/* 5 pillars on the right, 5 on the left, none at the very top */
const point = (i: number, r: number): [number, number] => {
  const a = (i * 36 - 72) * (Math.PI / 180);
  return [+(320 + r * Math.cos(a)).toFixed(2), +(507 + r * Math.sin(a)).toFixed(2)];
};

/* where the dashed connector ends and the label starts (centre is x = 320) */
const LABEL_RIGHT_X = 560;
const LABEL_LEFT_X = 80;

function Wheel({ wide, reduce }: { wide: boolean; reduce: boolean | null }) {
  return (
    <svg
      viewBox={wide ? "-150 315 940 385" : "130 320 380 370"}
      className="w-full h-auto"
      role="group"
      aria-label="The ten pillars of care"
    >
      {/* Soft side glows so the left and right space has some design */}
      {wide && (
        <>
          <defs>
            <linearGradient id="sideFadeR" x1="0" x2="1">
              <stop offset="0" stopColor={GOLD} stopOpacity="0.07" />
              <stop offset="1" stopColor={GOLD} stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sideFadeL" x1="1" x2="0">
              <stop offset="0" stopColor={GOLD} stopOpacity="0.07" />
              <stop offset="1" stopColor={GOLD} stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="520" y="330" width="270" height="355" rx="24" fill="url(#sideFadeR)" />
          <rect x="-150" y="330" width="270" height="355" rx="24" fill="url(#sideFadeL)" />
        </>
      )}

      {/* Orbit */}
      <motion.circle
        cx="320" cy="507" r="152" fill="none" stroke={GOLD} strokeOpacity="0.35" strokeDasharray="1.5 6"
        animate={reduce ? undefined : { strokeDashoffset: [0, -150] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      />

      {pillars.map((p, i) => {
        const [x, y] = point(i, 124);
        const [sx, sy] = point(i, 50);
        return <motion.line custom={i} variants={drawSpoke} key={p.id} x1={sx} y1={sy} x2={x} y2={y} stroke="#F3E9D8" strokeOpacity="0.18" />;
      })}
      <circle cx="320" cy="507" r="50" fill="#27352F" stroke="#F3E9D8" strokeOpacity="0.22" />

      {/* Lotus */}
      <motion.image
        href="/images/pillars-lotus.png" x="280" y="484" width="81" height="47"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ delay: IDLE_START, duration: 3.5, ease: "easeInOut", repeat: Infinity }}
      />

      {pillars.map((p, i) => {
        const [x, y] = point(i, 152);
        const right = i < 5;
        const dir = right ? 1 : -1;
        const startX = x + dir * 38;
        const endX = right ? LABEL_RIGHT_X : LABEL_LEFT_X;
        const textX = endX + dir * 18;
        const wave = {
          delay: IDLE_START + i * WAVE_STEP,
          duration: GLOW_DURATION,
          ease: "easeInOut" as const,
          repeat: Infinity,
          repeatDelay: CYCLE - GLOW_DURATION,
        };

        return (
          <Link key={p.id} href={`/wellness#pillar-${p.id}`} aria-label={p.lines.join(" ")} className="group cursor-pointer">
            {wide && (
              <motion.g custom={i} variants={fadeLabel}>
                {/* Dashed connector ------ */}
                <motion.line
                  x1={startX} y1={y} x2={endX} y2={y}
                  stroke={GOLD} strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="5 7" strokeLinecap="round"
                  animate={reduce ? undefined : { strokeDashoffset: [0, right ? -24 : 24] }}
                  transition={{ duration: 1.6, ease: "linear", repeat: Infinity }}
                />
                {/* End dot with a halo */}
                <circle cx={endX} cy={y} r="8" fill="none" stroke={GOLD} strokeOpacity="0.35" />
                <motion.circle
                  cx={endX} cy={y} r="4" fill={GOLD}
                  initial={{ opacity: 0.5 }}
                  animate={reduce ? undefined : { opacity: [0.5, 1, 0.5], scale: [1, 1.6, 1] }}
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  transition={wave}
                />
                {/* Label */}
                <g textAnchor={right ? "start" : "end"}>
                  <text x={textX} y={y - 10} fontSize="17" fill={GOLD} fontFamily="'Cormorant Garamond', Georgia, serif">
                    {String(i + 1).padStart(2, "0")}
                  </text>
                  {p.lines.map((line, n) => (
                    <text
                      key={line}
                      x={textX} y={y + 9 + n * 18}
                      fontSize="14" fontWeight="600" letterSpacing="2" fill="#F3E9D8"
                      className="transition-colors group-hover:fill-[#D9B584]"
                    >
                      {line.toUpperCase()}
                    </text>
                  ))}
                </g>
              </motion.g>
            )}

            <motion.g custom={[i, (320 - x) * 0.7, (507 - y) * 0.7]} variants={popOut}>
              {/* Spinning dashed ring that glows in sequence */}
              <motion.circle
                cx={x} cy={y} r="36" fill="none" stroke={GOLD} strokeWidth="1.3"
                strokeDasharray="2 6" strokeLinecap="round" pointerEvents="none"
                initial={{ opacity: 0.35 }}
                animate={reduce ? undefined : { strokeDashoffset: [0, -64], opacity: [0.35, 1, 0.35] }}
                transition={{
                  strokeDashoffset: { duration: 8, ease: "linear", repeat: Infinity },
                  opacity: wave,
                }}
              />
              <circle
                cx={x} cy={y} r="28" stroke={GOLD}
                className="fill-[#27352F] transition-colors group-hover:fill-[#3A4A40] group-focus-visible:fill-[#3A4A40]"
              />
              <g transform={`translate(${x} ${y})`} fill="none" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                {p.icon}
              </g>
            </motion.g>
          </Link>
        );
      })}
    </svg>
  );
}

export default function PillarsWheel() {
  const reduce = useReducedMotion();

  return (
    <section id="ten-pillars" className="bg-[#27352F] py-10 lg:py-14 text-[#F3E9D8] [font-family:Karla,sans-serif]">
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
      >
        <motion.div className="mb-4" variants={fadeInUp}>
          <span className="section-label !text-[#D9B584]">The ten pillars of care</span>
        </motion.div>

        <motion.h2 className="section-title mb-8 !text-[#F3E9D8]" variants={fadeInUp}>
          Every programme at Ayurvana
          <br className="hidden md:block" />{" "}
          is built on one of them,{" "}
          <span className="title-accent !text-[#D9B584]">and most on several.</span>
        </motion.h2>

        <motion.p
          className="card-text mx-auto max-w-3xl text-base leading-relaxed !text-[#E6D3B5]"
          variants={fadeInUp}
        >
          From the knee that will not bend to the mind that will not stop, each pillar is a programme of Ayurvedic,
          naturopathic and physiotherapy treatment drawn from the catalogue, prescribed after consultation and measured
          through the stay.
        </motion.p>
      </motion.div>

      <MotionConfig reducedMotion="user">
        {/* much wider container: uses the full left and right space */}
        <div className="max-w-[1500px] mx-auto px-4 sm:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
            <motion.div variants={tiltIn} style={{ transformPerspective: 1000 }} className="mt-10">
              <div className="hidden sm:block">
                <Wheel wide reduce={reduce} />
              </div>
              <div className="sm:hidden">
                <Wheel wide={false} reduce={reduce} />
              </div>
            </motion.div>

            <ol className="sm:hidden mt-6 grid grid-cols-2 gap-x-4">
              {pillars.map((p, i) => (
                <li key={p.id}>
                  <Link href={`/wellness#pillar-${p.id}`} className="flex gap-2 py-2.5 text-[11px] uppercase tracking-[0.12em]">
                    <span className="text-[#D9B584]">{String(i + 1).padStart(2, "0")}</span>
                    {p.lines.join(" ")}
                  </Link>
                </li>
              ))}
            </ol>
          </motion.div>

          <div className="mt-10 text-center">
            <Link
              href="/wellness#pillars"
              className="inline-block rounded-full border border-[#D9B584] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#D9B584] transition-colors hover:bg-[#D9B584] hover:text-[#27352F]"
            >
              Explore ↗
            </Link>
          </div>
        </div>
      </MotionConfig>
    </section>
  );
}