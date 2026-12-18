import { useContext, useId, type ComponentType, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Art, GROUND, Heart, Move, Place, W } from "./kit";
import { Appear, LiveContext, Step } from "./play";
import "./papa.css";

/**
 * Papa's Tired Day.
 * No faces: Papa and Kavya are seen from behind, or from the side with no eyes, nose or mouth.
 */

// ---------------- Colours ----------------

const SKIN = "#c68a5e";
const SKIN_LINE = "#97603b";
const HAIR = "#2b211d";
const HAIR_LINE = "#140f0c";

const SHIRT = "#7aa7e0";
const SHIRT_LINE = "#46689a";
const PANTS = "#4b5563";
const PANTS_LINE = "#2f3742";
const SHOE = "#3a2a22";
const SOCK = "#e5e7eb";
const BAG = "#9a6232";
const BAG_LINE = "#5c3a17";

const FROCK = "#fb923c";
const FROCK_LINE = "#c2410c";
const RIBBON = "#ef4444";
const SANDAL = "#f472b6";
const SANDAL_LINE = "#be185d";

const CHAIR = "#d9774a";
const CHAIR_DARK = "#b45a30";
const CHAIR_LINE = "#7c3517";
const WOOD = "#b77a43";
const WOOD_LINE = "#7a4a22";

// ---------------- Motion helpers ----------------

/**
 * Plays a short keyframe wiggle a set number of times, then stops.
 * Used for walking legs and a walking bob. Resets when the scene leaves the screen.
 */
function Keys({
  frames,
  at = 0,
  dur = 0.9,
  times = 1,
  origin = "50% 0%",
  children,
}: {
  frames: Record<string, number[]>;
  at?: number;
  dur?: number;
  times?: number;
  origin?: string;
  children: ReactNode;
}) {
  const live = useContext(LiveContext);
  const still = useReducedMotion() ?? false;
  const run = live && !still;
  const rest = Object.fromEntries(Object.keys(frames).map((k) => [k, 0]));
  return (
    <motion.g
      initial={rest}
      animate={run ? frames : rest}
      transition={run ? { delay: at, duration: dur, repeat: times - 1, ease: "easeInOut" } : { duration: 0 }}
      style={{ transformBox: "fill-box", transformOrigin: origin }}
    >
      {children}
    </motion.g>
  );
}

/** A walking leg swing: forward, back, and still at the end. */
const swing = (deg: number) => ({ rotate: [0, deg, 0, -deg, 0] });

/** A thing flies in an arc: across by dx, down by dy, up by `high` on the way. */
function Arc({ dx, dy, high, at, dur, children }: { dx: number; dy: number; high: number; at: number; dur: number; children: ReactNode }) {
  return (
    <Step from={{ x: 0 }} to={{ x: dx }} at={at} dur={dur} ease="linear">
      <Step from={{ y: 0 }} to={{ y: -high }} at={at} dur={dur / 2} ease="easeOut">
        <Step from={{ y: 0 }} to={{ y: high + dy }} at={at + dur / 2} dur={dur / 2} ease="easeIn">
          {children}
        </Step>
      </Step>
    </Step>
  );
}

// ---------------- Papa ----------------

function PapaLeg({ back }: { back?: boolean }) {
  return (
    <g>
      <rect x="-8" y="-92" width="16" height="88" rx="6" fill={back ? PANTS_LINE : PANTS} stroke={PANTS_LINE} strokeWidth="2" />
      <ellipse cx="3" cy="-4" rx="12" ry="6" fill={SHOE} />
    </g>
  );
}

/** The side of Papa's head, facing right. Hair on top and at the back. No face. Neck at (0, 0). */
function PapaHeadSide() {
  return (
    <g>
      <rect x="-6" y="-14" width="12" height="16" rx="4" fill={SKIN} />
      <circle cx="2" cy="-28" r="19" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <path d="M-17 -22 Q-23 -48 2 -48 Q20 -48 22 -32 Q10 -38 -2 -34 Q-5 -22 -10 -12 Q-16 -14 -17 -22 Z" fill={HAIR} stroke={HAIR_LINE} strokeWidth="1.5" strokeLinejoin="round" />
      <ellipse cx="-3" cy="-26" rx="4" ry="6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <ellipse cx="-4" cy="-42" rx="7" ry="2.5" fill="#fff" opacity="0.2" />
    </g>
  );
}

/**
 * Papa walking, seen from the side, facing right. Feet at (0, 0). About 195 tall.
 * He leans forward and his head hangs: he is tired. His work bag hangs from his hand.
 */
export function PapaWalk({ at = 0, times = 0 }: { at?: number; times?: number }) {
  const legs = (deg: number, back?: boolean) =>
    times > 0 ? (
      <Keys frames={swing(deg)} at={at} times={times}>
        <PapaLeg back={back} />
      </Keys>
    ) : (
      <PapaLeg back={back} />
    );
  return (
    <g>
      {legs(-16, true)}
      <g transform="rotate(7 0 -90)">
        {/* Back arm */}
        <path d="M-6 -144 L-16 -96" stroke={SHIRT_LINE} strokeWidth="14" strokeLinecap="round" />
        <circle cx="-16" cy="-94" r="6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      </g>
      {legs(16)}
      <g transform="rotate(7 0 -90)">
        {/* Shirt */}
        <path d="M-19 -90 L-18 -146 Q-2 -156 17 -146 L20 -90 Z" fill={SHIRT} stroke={SHIRT_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="-20" y="-96" width="40" height="7" rx="3" fill="#3b2f2a" />
        <path d="M-12 -142 Q-6 -126 -8 -110" stroke="#fff" strokeWidth="3" fill="none" opacity="0.25" strokeLinecap="round" />
        {/* Head hangs down a little */}
        <g transform="translate(2 -150) rotate(14)">
          <PapaHeadSide />
        </g>
        {/* Front arm, down to the heavy bag */}
        <path d="M2 -144 L6 -118" stroke={SHIRT_LINE} strokeWidth="16" strokeLinecap="round" />
        <path d="M2 -144 L6 -118" stroke={SHIRT} strokeWidth="12" strokeLinecap="round" />
        <path d="M6 -118 L8 -94" stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
        <g transform="translate(8 -92)">
          <Move move="papa-sway">
            <path d="M-10 6 Q0 -8 10 6" stroke={BAG_LINE} strokeWidth="4" fill="none" />
            <rect x="-24" y="4" width="48" height="34" rx="5" fill={BAG} stroke={BAG_LINE} strokeWidth="2.5" />
            <path d="M-24 14 H24" stroke={BAG_LINE} strokeWidth="2" />
            <rect x="-4" y="11" width="8" height="7" rx="1.5" fill="#fcd34d" stroke={BAG_LINE} strokeWidth="1.2" />
          </Move>
        </g>
        <circle cx="8" cy="-92" r="6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      </g>
    </g>
  );
}

/** A soft armchair seen from the side, its back on the left. Feet at (0, 0). */
function ChairBack() {
  return (
    <g>
      <rect x="-60" y="-158" width="28" height="132" rx="14" fill={CHAIR_DARK} stroke={CHAIR_LINE} strokeWidth="2.5" />
      <rect x="-54" y="-46" width="118" height="22" rx="6" fill={CHAIR_DARK} stroke={CHAIR_LINE} strokeWidth="2.5" />
      <rect x="-48" y="-26" width="9" height="26" rx="3" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2" />
      <rect x="50" y="-26" width="9" height="26" rx="3" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2" />
      <rect x="-48" y="-72" width="110" height="28" rx="12" fill={CHAIR} stroke={CHAIR_LINE} strokeWidth="2.5" />
      <ellipse cx="-50" cy="-148" rx="8" ry="4" fill="#fff" opacity="0.25" />
    </g>
  );
}

function ChairArm() {
  return (
    <g>
      <rect x="42" y="-100" width="18" height="58" rx="8" fill={CHAIR_DARK} stroke={CHAIR_LINE} strokeWidth="2.5" />
      <rect x="-44" y="-106" width="108" height="20" rx="10" fill={CHAIR} stroke={CHAIR_LINE} strokeWidth="2.5" />
      <path d="M-34 -100 H48" stroke="#fff" strokeWidth="3" opacity="0.25" strokeLinecap="round" />
    </g>
  );
}

/**
 * Papa sitting back in his armchair, seen from the side, facing right. Feet at (0, 0).
 * `socks` shows socks, not shoes (he took his shoes off).
 */
export function PapaSitting({ socks = true, sink }: { socks?: boolean; sink?: number }) {
  const body = (
    <g>
      {/* Legs: thigh on the seat, shin down to the floor */}
      <rect x="-20" y="-88" width="72" height="20" rx="10" fill={PANTS} stroke={PANTS_LINE} strokeWidth="2" />
      <rect x="36" y="-80" width="17" height="76" rx="7" fill={PANTS} stroke={PANTS_LINE} strokeWidth="2" />
      <ellipse cx="50" cy="-5" rx="13" ry="6" fill={socks ? SOCK : SHOE} stroke={socks ? "#9ca3af" : SHOE} strokeWidth="1.5" />
      {/* Body, leaning back */}
      <Move move="a-breathe">
        <path d="M-28 -70 L-40 -138 Q-24 -150 -6 -142 L16 -72 Z" fill={SHIRT} stroke={SHIRT_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M-30 -132 Q-24 -114 -20 -96" stroke="#fff" strokeWidth="3" fill="none" opacity="0.25" strokeLinecap="round" />
        <g transform="translate(-24 -146) rotate(-14)">
          <PapaHeadSide />
        </g>
      </Move>
    </g>
  );
  return (
    <g>
      <ChairBack />
      {sink ? (
        <Step from={{ y: -34, rotate: 6 }} to={{ y: 0, rotate: 0 }} at={sink} dur={1} ease="backOut" origin="50% 100%">
          {body}
        </Step>
      ) : (
        body
      )}
      <ChairArm />
      {/* Arm resting on the chair arm */}
      <path d="M-22 -136 L-10 -108" stroke={SHIRT_LINE} strokeWidth="16" strokeLinecap="round" />
      <path d="M-22 -136 L-10 -108" stroke={SHIRT} strokeWidth="12" strokeLinecap="round" />
      <path d="M-10 -108 L30 -110" stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
      <circle cx="32" cy="-110" r="6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
    </g>
  );
}

/** Papa kneeling on the floor, seen from behind. Feet at (0, 0). */
function PapaKneelBack() {
  return (
    <g>
      <ellipse cx="-17" cy="-6" rx="12" ry="7" fill={SHOE} />
      <ellipse cx="17" cy="-6" rx="12" ry="7" fill={SHOE} />
      <path d="M-30 -64 Q-32 -10 -26 -6 H26 Q32 -10 30 -64 Z" fill={PANTS} stroke={PANTS_LINE} strokeWidth="2" />
      {/* Left arm hangs down */}
      <path d="M-26 -120 L-36 -70" stroke={SHIRT_LINE} strokeWidth="16" strokeLinecap="round" />
      <path d="M-26 -120 L-36 -70" stroke={SHIRT} strokeWidth="12" strokeLinecap="round" />
      <circle cx="-37" cy="-66" r="6.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <path d="M-29 -126 Q0 -134 29 -126 L32 -58 Q0 -52 -32 -58 Z" fill={SHIRT} stroke={SHIRT_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M0 -126 V-58" stroke={SHIRT_LINE} strokeWidth="1.5" opacity="0.5" />
      <g transform="rotate(8 0 -130)">
        <rect x="-7" y="-142" width="14" height="16" rx="4" fill={SKIN} />
        <ellipse cx="-21" cy="-158" rx="4.5" ry="7" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
        <ellipse cx="21" cy="-158" rx="4.5" ry="7" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
        <circle cx="0" cy="-160" r="21" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
        <path d="M-21 -160 Q-23 -185 0 -183 Q23 -185 21 -160 Q19 -145 0 -144 Q-19 -145 -21 -160 Z" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
        <ellipse cx="-7" cy="-174" rx="7" ry="3" fill="#fff" opacity="0.2" />
      </g>
    </g>
  );
}

// ---------------- Kavya ----------------

function KavyaLeg() {
  return (
    <g>
      <rect x="-3.5" y="-34" width="7" height="30" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <ellipse cx="2" cy="-4" rx="8" ry="4.5" fill={SANDAL} stroke={SANDAL_LINE} strokeWidth="2" />
    </g>
  );
}

/** The side of Kavya's head, facing right: hair, one pigtail at the back, a red ribbon. No face. Neck at (0, 0). */
function KavyaHeadSide() {
  return (
    <g>
      <rect x="-4" y="-8" width="9" height="10" rx="3" fill={SKIN} />
      <path d="M-14 -28 Q-30 -26 -34 -10 Q-30 -12 -26 -14 Q-22 -20 -12 -20 Z" fill={HAIR} stroke={HAIR_LINE} strokeWidth="1.5" />
      <ellipse cx="-16" cy="-25" rx="4" ry="5.5" fill={RIBBON} stroke="#991b1b" strokeWidth="1.2" />
      <circle cx="2" cy="-22" r="16" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <path d="M-14 -18 Q-18 -40 2 -40 Q17 -40 18 -26 Q8 -32 -2 -28 Q-4 -18 -8 -10 Q-13 -11 -14 -18 Z" fill={HAIR} stroke={HAIR_LINE} strokeWidth="1.5" strokeLinejoin="round" />
      <ellipse cx="-3" cy="-20" rx="3.4" ry="5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      <ellipse cx="-3" cy="-35" rx="6" ry="2" fill="#fff" opacity="0.22" />
    </g>
  );
}

/**
 * Kavya from the side, facing right, holding something in front of her. Feet at (0, 0). About 120 tall.
 * `hold` is drawn at her hands (about 24, -62).
 */
export function KavyaSide({ at = 0, times = 0, hold, offerAt }: { at?: number; times?: number; hold?: ReactNode; offerAt?: number }) {
  // Arm out in front, holding. With `offerAt` she lifts it up to give.
  const hands = (
    <g>
      {hold && <g transform="translate(26 -60)">{hold}</g>}
      <path d="M0 -74 L14 -60 L24 -62" stroke={SKIN} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="24" cy="-62" r="4.6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
    </g>
  );
  const leg = (deg: number) =>
    times > 0 ? (
      <Keys frames={swing(deg)} at={at} dur={0.8} times={times}>
        <KavyaLeg />
      </Keys>
    ) : (
      <KavyaLeg />
    );
  return (
    <g>
      {leg(-18)}
      {leg(18)}
      <path d="M-10 -80 Q2 -84 12 -80 L22 -30 Q2 -24 -20 -30 Z" fill={FROCK} stroke={FROCK_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <g fill="#fde68a">
        <circle cx="-4" cy="-62" r="2.4" />
        <circle cx="8" cy="-50" r="2.4" />
        <circle cx="-10" cy="-42" r="2.4" />
        <circle cx="12" cy="-36" r="2.4" />
      </g>
      <path d="M-16 -34 Q2 -28 20 -34" stroke="#fff" strokeWidth="2" fill="none" opacity="0.5" />
      <g transform="translate(1 -82)">
        <KavyaHeadSide />
      </g>
      {offerAt !== undefined ? (
        <Step from={{ x: 0, y: 0 }} to={{ x: 4, y: -12 }} at={offerAt} dur={0.6} ease="backOut">
          {hands}
        </Step>
      ) : (
        hands
      )}
    </g>
  );
}

type KArm = "down" | "reach" | "up" | "none";
const K_HAND: Record<Exclude<KArm, "none">, [number, number]> = { down: [22, -44], reach: [34, -56], up: [30, -106] };

/** Kavya from behind: two pigtails with red ribbons, an orange frock. Feet at (0, 0). */
export function KavyaBack({ left = "down", right = "down" }: { left?: KArm; right?: KArm }) {
  const arm = (side: -1 | 1, a: KArm) => {
    if (a === "none") return null;
    const [hx, hy] = K_HAND[a];
    return (
      <g>
        <path d={`M${12 * side} -74 L${hx * side} ${hy}`} stroke={SKIN} strokeWidth="7" strokeLinecap="round" />
        <circle cx={hx * side} cy={hy} r="4.6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      </g>
    );
  };
  return (
    <g>
      <rect x="-11" y="-34" width="7" height="30" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <rect x="4" y="-34" width="7" height="30" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <ellipse cx="-8" cy="-4" rx="8" ry="4.5" fill={SANDAL} stroke={SANDAL_LINE} strokeWidth="2" />
      <ellipse cx="8" cy="-4" rx="8" ry="4.5" fill={SANDAL} stroke={SANDAL_LINE} strokeWidth="2" />
      {arm(-1, left)}
      {arm(1, right)}
      <path d="M-12 -80 Q0 -84 12 -80 L28 -30 Q0 -22 -28 -30 Z" fill={FROCK} stroke={FROCK_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <g fill="#fde68a">
        {[
          [-8, -64],
          [8, -58],
          [-14, -44],
          [2, -42],
          [16, -38],
          [-4, -52],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="2.4" />
        ))}
      </g>
      <rect x="-5" y="-86" width="10" height="8" rx="3" fill={SKIN} />
      <g fill={HAIR} stroke={HAIR_LINE} strokeWidth="2">
        <path d="M-14 -104 Q-30 -104 -32 -88 Q-32 -76 -26 -70 Q-26 -84 -14 -94 Z" />
        <path d="M14 -104 Q30 -104 32 -88 Q32 -76 26 -70 Q26 -84 14 -94 Z" />
      </g>
      <circle cx="0" cy="-100" r="18" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
      <path d="M0 -117 V-84" stroke="#5a3b2e" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="-7" cy="-110" rx="6" ry="3" fill="#fff" opacity="0.25" />
      <ellipse cx="-18" cy="-99" rx="4" ry="5.5" fill={RIBBON} stroke="#991b1b" strokeWidth="1.2" transform="rotate(-25 -18 -99)" />
      <ellipse cx="18" cy="-99" rx="4" ry="5.5" fill={RIBBON} stroke="#991b1b" strokeWidth="1.2" transform="rotate(25 18 -99)" />
    </g>
  );
}

// ---------------- Things ----------------

/** A steel glass of cool water. Base at (0, 0). */
export function SteelGlass() {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`steel${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9aa3ad" />
          <stop offset="0.35" stopColor="#eef2f6" />
          <stop offset="0.7" stopColor="#b9c1ca" />
          <stop offset="1" stopColor="#8a939d" />
        </linearGradient>
      </defs>
      <path d="M-11 -30 L-9 0 H9 L11 -30 Z" fill={`url(#steel${id})`} stroke="#6b7480" strokeWidth="1.5" strokeLinejoin="round" />
      <ellipse cx="0" cy="-30" rx="11" ry="3" fill="#7cc8f2" stroke="#6b7480" strokeWidth="1.2" />
      <g transform="translate(0 -30)">
        <Move move="papa-ripple">
          <ellipse cx="0" cy="0" rx="6" ry="1.2" fill="#e0f4ff" />
        </Move>
      </g>
    </g>
  );
}

/** A pair of house slippers, seen from the side. Middle at (0, 0). */
function Slippers() {
  return (
    <g>
      <path d="M-34 0 Q-36 -8 -24 -9 L2 -8 Q6 -4 2 0 Z" fill="#60a5fa" stroke="#1e40af" strokeWidth="2" />
      <path d="M-26 -9 Q-16 -18 -6 -9" fill="#93c5fd" stroke="#1e40af" strokeWidth="2" />
      <path d="M-2 4 Q-4 -4 8 -5 L34 -4 Q38 0 34 4 Z" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
      <path d="M6 -5 Q16 -14 26 -5" fill="#93c5fd" stroke="#1e40af" strokeWidth="2" />
    </g>
  );
}

/** A table lamp glow and lamp. Lamp base at (0, 0). */
function Lamp() {
  return (
    <g>
      <rect x="-14" y="-6" width="28" height="6" rx="2" fill="#7a4a22" />
      <rect x="-3" y="-76" width="6" height="72" fill="#8a5a2c" />
      <path d="M-30 -76 L-20 -116 H20 L30 -76 Z" fill="#fde68a" stroke="#d97706" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-20 -112 L-26 -80" stroke="#fff" strokeWidth="3" opacity="0.5" strokeLinecap="round" />
    </g>
  );
}

/** A warm round glow. */
function Glow({ x, y, r, id, color = "#ffd27a", move = "papa-glow" }: { x: number; y: number; r: number; id: string; color?: string; move?: string }) {
  return (
    <g>
      <defs>
        <radialGradient id={`glow${id}`}>
          <stop offset="0" stopColor={color} stopOpacity="0.75" />
          <stop offset="0.5" stopColor={color} stopOpacity="0.28" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={`translate(${x} ${y})`}>
        <Move move={move}>
          <circle r={r} fill={`url(#glow${id})`} />
        </Move>
      </g>
    </g>
  );
}

function Star({ x, y, r = 3, delay = 0 }: { x: number; y: number; r?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="papa-twinkle" delay={delay}>
        <path d={`M0 ${-r * 2} L${r * 0.5} ${-r * 0.5} L${r * 2} 0 L${r * 0.5} ${r * 0.5} L0 ${r * 2} L${-r * 0.5} ${r * 0.5} L${-r * 2} 0 L${-r * 0.5} ${-r * 0.5} Z`} fill="#fff7cc" />
      </Move>
    </g>
  );
}

/** The moon, lit by the sun. Middle at (0, 0). */
function Moon({ r = 30 }: { r?: number }) {
  return (
    <g>
      <circle r={r * 1.8} fill="#fff7d6" opacity="0.12" />
      <circle r={r} fill="#fff4c2" stroke="#f2dc8a" strokeWidth="2" />
      <circle cx={-r * 0.3} cy={-r * 0.2} r={r * 0.18} fill="#efe0a0" />
      <circle cx={r * 0.35} cy={r * 0.25} r={r * 0.12} fill="#efe0a0" />
      <circle cx={r * 0.1} cy={r * 0.5} r={r * 0.08} fill="#efe0a0" />
    </g>
  );
}

/** A room at night: warm wall, wooden floor, a window with the moon, a clock. */
function NightRoom({ clockX = 400, lampX }: { clockX?: number; lampX?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`wall${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3d9b5" />
          <stop offset="1" stopColor="#fbe9cf" />
        </linearGradient>
        <linearGradient id={`night${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e2a5a" />
          <stop offset="1" stopColor="#4c4f93" />
        </linearGradient>
        <clipPath id={`win${id}`}>
          <rect x="44" y="70" width="150" height="130" />
        </clipPath>
      </defs>
      <rect width={W} height="300" fill={`url(#wall${id})`} />
      <rect y="300" width={W} height="100" fill="#d9a46b" />
      {[332, 366].map((y) => (
        <path key={y} d={`M0 ${y} H${W}`} stroke="#b9844f" strokeWidth="2" opacity="0.5" />
      ))}
      {[90, 270, 450, 630].map((x, i) => (
        <path key={x} d={`M${x + (i % 2) * 50} 300 V332 M${x + 60} 332 V366 M${x - 20} 366 V400`} stroke="#b9844f" strokeWidth="2" opacity="0.5" />
      ))}
      <rect y="292" width={W} height="10" fill="#b07a45" />
      {/* Window with the night sky */}
      <g clipPath={`url(#win${id})`}>
        <rect x="44" y="70" width="150" height="130" fill={`url(#night${id})`} />
        <g transform="translate(150 110)">
          <Moon r={20} />
        </g>
        <Star x={72} y={96} r={2.5} />
        <Star x={100} y={150} r={2} delay={-1} />
        <Star x={176} y={170} r={2} delay={-1.8} />
        <path d="M44 186 Q100 168 194 182 V200 H44 Z" fill="#2c3d6e" />
      </g>
      <rect x="44" y="70" width="150" height="130" fill="none" stroke="#fff" strokeWidth="8" />
      <rect x="38" y="64" width="162" height="142" fill="none" stroke="#c9a77a" strokeWidth="2.5" />
      <path d="M119 70 V200 M44 135 H194" stroke="#fff" strokeWidth="6" />
      <rect x="28" y="200" width="182" height="12" rx="3" fill="#e9cfa0" stroke="#b9844f" strokeWidth="2" />
      <path d="M14 50 Q32 140 18 236 H44 Q36 140 48 50 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
      <path d="M224 50 Q206 140 220 236 H194 Q202 140 190 50 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
      <rect x="6" y="44" width="230" height="8" rx="4" fill="#8a5a2c" />
      {/* A wall clock: it is late */}
      <g transform={`translate(${clockX} 86)`}>
        <circle r="30" fill="#fff" stroke="#8a5a2c" strokeWidth="5" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="-1.5" y="-26" width="3" height={i % 3 ? 4 : 7} fill="#6b4a2a" transform={`rotate(${i * 30})`} />
        ))}
        {/* Hour hand on 9 */}
        <path d="M0 0 L-15 0" stroke="#3b2f2a" strokeWidth="4" strokeLinecap="round" />
        <g transform="translate(0 -11)">
          <Move move="papa-tick">
            <path d="M0 11 L0 -11" stroke="#3b2f2a" strokeWidth="2.5" strokeLinecap="round" />
          </Move>
        </g>
        <circle r="3" fill="#3b2f2a" />
      </g>
      {lampX !== undefined && <Glow x={lampX} y={200} r={190} id={`l${id}`} />}
    </g>
  );
}

/** A little sweat drop that runs down: Papa is tired. */
function Sweat({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="a-drip" delay={delay}>
        <path d="M0 -8 Q-5 0 0 3 Q5 0 0 -8 Z" fill="#7cc8ff" stroke="#3b82f6" strokeWidth="1" />
      </Move>
    </g>
  );
}

// ---------------- Scene 1: Papa walks home late ----------------

function HouseFront() {
  return (
    <g>
      {/* Walls and roof */}
      <rect x="-10" y="-170" width="250" height="170" fill="#f2c79a" stroke="#a0643a" strokeWidth="3" />
      <path d="M-30 -166 L115 -250 L260 -166 Z" fill="#b4533a" stroke="#7d2e1c" strokeWidth="3" strokeLinejoin="round" />
      <path d="M10 -178 H220 M45 -200 H185 M80 -222 H150" stroke="#93402a" strokeWidth="3" opacity="0.6" />
      {/* Door frame with warm light inside */}
      <rect x="30" y="-108" width="56" height="108" fill="#ffd98a" />
      <rect x="30" y="-108" width="56" height="108" fill="#fff3c4" opacity="0.6" />
      {/* Window, lit */}
      <g>
        <rect x="140" y="-124" width="70" height="56" rx="4" fill="#ffe08a" stroke="#6b3f1a" strokeWidth="4" />
        <Move move="papa-glow">
          <rect x="144" y="-120" width="62" height="48" fill="#fff6cf" opacity="0.7" />
        </Move>
        <path d="M175 -124 V-68 M140 -96 H210" stroke="#6b3f1a" strokeWidth="3" />
      </g>
      <rect x="20" y="-6" width="76" height="8" rx="2" fill="#a8a29e" />
    </g>
  );
}

function ComeHome() {
  const id = useId().replace(/:/g, "");
  const HX = 530;
  return (
    <Art label="At night Papa walks home slowly with his heavy work bag. The moon and stars shine. A warm light waits at the door.">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16204a" />
          <stop offset="0.6" stopColor="#38407e" />
          <stop offset="1" stopColor="#6b6aa8" />
        </linearGradient>
        <radialGradient id={`spill${id}`}>
          <stop offset="0" stopColor="#ffe08a" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={GROUND} fill={`url(#sky${id})`} />
      <g transform="translate(120 74)">
        <Moon r={32} />
      </g>
      {[
        [240, 40, 3, 0],
        [330, 90, 2.4, -0.7],
        [420, 34, 3, -1.4],
        [520, 70, 2.2, -2],
        [640, 30, 3, -0.4],
        [740, 80, 2.4, -1.1],
        [40, 150, 2, -1.7],
        [300, 160, 2, -2.3],
      ].map(([x, y, r, d]) => (
        <Star key={`${x}`} x={x} y={y} r={r} delay={d} />
      ))}
      {/* Far houses */}
      <path d="M0 250 H40 V214 L70 190 L100 214 V250 H150 V226 H200 V250 H260 V206 L290 186 L320 206 V250 H360 V318 H0 Z" fill="#2b3363" />
      {[
        [60, 222],
        [176, 234],
        [282, 216],
      ].map(([x, y]) => (
        <rect key={x} x={x} y={y} width="14" height="12" fill="#ffd98a" opacity="0.8" />
      ))}
      {/* Street lamp */}
      <g transform="translate(360 318)">
        <rect x="-4" y="-200" width="8" height="200" fill="#4b5563" />
        <path d="M0 -200 Q0 -214 22 -214" stroke="#4b5563" strokeWidth="6" fill="none" />
        <path d="M10 -214 H38 L32 -202 H16 Z" fill="#374151" />
        <Glow x={384 - 360} y={-196} r={70} id={`sl${id}`} color="#fff2b0" />
        <ellipse cx="24" cy="-202" rx="8" ry="4" fill="#fff6cf" />
      </g>
      {/* The house */}
      <g transform={`translate(${HX} ${GROUND})`}>
        <HouseFront />
      </g>
      {/* Ground: a footpath */}
      <rect y={GROUND} width={W} height={H_REST} fill="#5b6e4a" />
      <rect y={GROUND - 4} width={W} height="40" fill="#9b9488" />
      <path d={`M0 ${GROUND + 36} H${W}`} stroke="#7d776c" strokeWidth="3" />
      {[60, 180, 300, 420].map((x) => (
        <path key={x} d={`M${x} ${GROUND - 4} V${GROUND + 36}`} stroke="#857f74" strokeWidth="2" />
      ))}
      {/* A bush with fireflies */}
      <g transform={`translate(460 ${GROUND - 4})`}>
        <circle cx="-22" cy="-18" r="22" fill="#2f5a3a" />
        <circle cx="10" cy="-26" r="26" fill="#3a6b45" />
        <circle cx="34" cy="-14" r="18" fill="#2f5a3a" />
      </g>
      {[
        [440, 260, 0],
        [500, 250, -1.5],
        [470, 230, -2.8],
        [250, 280, -0.8],
      ].map(([x, y, d]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
          <Move move="papa-firefly" delay={d}>
            <circle r="7" fill="#fef08a" opacity="0.35" />
            <circle r="2.6" fill="#fef9c3" />
          </Move>
        </g>
      ))}

      {/* The door opens and warm light spills out */}
      <Appear at={4.7} dur={0.8}>
        <ellipse cx={HX + 58} cy={GROUND + 18} rx="80" ry="22" fill={`url(#spill${id})`} />
      </Appear>
      <g transform={`translate(${HX + 30} ${GROUND - 108})`}>
        <Step from={{ scaleX: 1 }} to={{ scaleX: 0.2 }} at={4.5} dur={0.8} origin="0% 50%">
          <rect x="0" y="0" width="56" height="108" fill="#7a4520" stroke="#4a2a10" strokeWidth="3" />
          <rect x="8" y="10" width="40" height="38" rx="3" fill="none" stroke="#5c3415" strokeWidth="2.5" />
          <rect x="8" y="58" width="40" height="40" rx="3" fill="none" stroke="#5c3415" strokeWidth="2.5" />
          <circle cx="46" cy="56" r="3.5" fill="#fcd34d" />
        </Step>
      </g>

      {/* Papa walks slowly to the door */}
      <Place x={70} y={GROUND + 18}>
        <Step from={{ x: 0 }} to={{ x: 440 }} at={0.3} dur={4.4} ease="linear">
          <Keys frames={{ y: [0, -3, 0, -3, 0] }} at={0.3} dur={0.9} times={5} origin="50% 100%">
            <ellipse cx="0" cy="0" rx="34" ry="6" fill="#000" opacity="0.2" />
            <PapaWalk at={0.3} times={5} />
            <Sweat x={34} y={-178} />
            <Sweat x={40} y={-164} delay={0.6} />
          </Keys>
        </Step>
      </Place>
    </Art>
  );
}

const H_REST = 400 - GROUND;

// ---------------- Scene 2: water and slippers ----------------

function WaterAndSlippers() {
  const id = useId().replace(/:/g, "");
  return (
    <Art label="Papa sinks into his chair. Kavya walks over with a cool glass of water. Then she puts his slippers by the chair.">
      <NightRoom clockX={360} lampX={720} />
      <Place x={720} y={300}>
        <rect x="-36" y="-70" width="72" height="70" rx="4" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
        <Place x={0} y={-70}>
          <Lamp />
        </Place>
      </Place>
      {/* Rug */}
      <ellipse cx="470" cy="350" rx="250" ry="26" fill="#f59e0b" opacity="0.35" />
      <ellipse cx="470" cy="350" rx="210" ry="18" fill="none" stroke="#fde68a" strokeWidth="4" opacity="0.6" />
      {/* Papa's bag, put down */}
      <g transform="translate(700 336)">
        <rect x="-26" y="-36" width="52" height="36" rx="5" fill={BAG} stroke={BAG_LINE} strokeWidth="2.5" />
        <path d="M-26 -26 H26" stroke={BAG_LINE} strokeWidth="2" />
        <path d="M-10 -36 Q0 -48 10 -36" stroke={BAG_LINE} strokeWidth="4" fill="none" />
      </g>
      {/* Papa sinks into his chair, facing left */}
      <Place x={620} y={340} flip>
        <PapaSitting sink={0.2} />
      </Place>
      <Glow x={598} y={168} r={60} id={`p${id}`} color="#fff4d6" move="papa-glow" />
      {/* Slippers slide in by the chair */}
      <g transform="translate(530 344)">
        <Step from={{ x: -60, opacity: 0 }} to={{ x: 0, opacity: 1 }} at={4.4} dur={0.7} ease="backOut">
          <Slippers />
        </Step>
      </g>
      {/* Kavya walks over with the water */}
      <Place x={460} y={344}>
        <Step from={{ x: -360 }} to={{ x: 0 }} at={1.2} dur={2.8} ease="easeOut">
          <ellipse cx="0" cy="0" rx="22" ry="4" fill="#000" opacity="0.15" />
          <KavyaSide
            at={1.2}
            times={3}
            hold={<SteelGlass />}
            offerAt={4}
          />
        </Step>
      </Place>
    </Art>
  );
}

// ---------------- Scene 3: toys away, plates out ----------------

function Ball() {
  return (
    <g>
      <circle cx="0" cy="-14" r="14" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
      <path d="M-14 -14 Q0 -4 14 -14" stroke="#fff" strokeWidth="3" fill="none" />
    </g>
  );
}
function Block() {
  return (
    <g>
      <rect x="-14" y="-28" width="28" height="28" rx="3" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="2" />
      <text x="0" y="-8" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff" fontFamily="sans-serif">
        A
      </text>
    </g>
  );
}
function Teddy() {
  return (
    <g>
      <ellipse cx="0" cy="-14" rx="14" ry="14" fill="#c08452" stroke="#7a4a22" strokeWidth="2" />
      <circle cx="-11" cy="-40" r="6" fill="#c08452" stroke="#7a4a22" strokeWidth="2" />
      <circle cx="11" cy="-40" r="6" fill="#c08452" stroke="#7a4a22" strokeWidth="2" />
      <circle cx="0" cy="-32" r="13" fill="#c08452" stroke="#7a4a22" strokeWidth="2" />
      <ellipse cx="0" cy="-28" rx="6" ry="4.5" fill="#e8c39a" />
      <circle cx="-5" cy="-35" r="2" fill="#3a2a22" />
      <circle cx="5" cy="-35" r="2" fill="#3a2a22" />
      <circle cx="0" cy="-29.5" r="1.8" fill="#3a2a22" />
    </g>
  );
}
function Car() {
  return (
    <g>
      <path d="M-22 -10 V-20 Q-20 -24 -14 -24 L-8 -34 H8 L16 -24 Q22 -24 22 -18 V-10 Z" fill="#22c55e" stroke="#166534" strokeWidth="2" strokeLinejoin="round" />
      <path d="M-5 -31 H6 L11 -24 H-9 Z" fill="#bfe6ff" />
      <circle cx="-12" cy="-8" r="6" fill="#374151" />
      <circle cx="12" cy="-8" r="6" fill="#374151" />
    </g>
  );
}

function Plate({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <ellipse cx="0" cy="0" rx="26" ry="6" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="2" />
      <ellipse cx="0" cy="-1" rx="16" ry="3" fill="#f8fafc" />
      <ellipse cx="-5" cy="-3" rx="7" ry="3" fill="#fff" />
      <ellipse cx="7" cy="-3" rx="6" ry="2.6" fill="#f2b84b" />
    </g>
  );
}

function TidyUp() {
  const BOX = 130;
  const FLOOR = 344;
  // Toys on the floor: x, and when each one hops into the box.
  const toys: [number, number, ReactNode][] = [
    [275, 0.5, <Ball key="b" />],
    [330, 1.3, <Block key="k" />],
    [385, 2.1, <Teddy key="t" />],
    [440, 2.9, <Car key="c" />],
  ];
  return (
    <Art label="Kavya puts her toys in the toy box, one by one. Then she sets the plates for dinner. Papa watches from his chair.">
      <NightRoom clockX={470} lampX={760} />
      <ellipse cx="400" cy="356" rx="300" ry="26" fill="#f59e0b" opacity="0.3" />
      {/* Papa in his chair, watching */}
      <Place x={720} y={FLOOR} flip>
        <PapaSitting />
      </Place>
      <g transform="translate(700 150)">
        <Appear at={5.2}>
          <Heart delay={0} />
        </Appear>
      </g>
      {/* Toy box: back */}
      <g transform={`translate(${BOX} ${FLOOR})`}>
        <path d="M-56 -70 L-48 -100 H48 L56 -70 Z" fill="#a855f7" stroke="#6b21a8" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="-56" y="-72" width="112" height="10" fill="#7e22ce" />
      </g>
      {/* Toys hop into the box */}
      {toys.map(([x, t, toy], i) => (
        <g key={i} transform={`translate(${x} ${FLOOR})`}>
          <Arc dx={BOX - x + (i - 1.5) * 16} dy={-30} high={110} at={t} dur={0.8}>
            {toy}
          </Arc>
        </g>
      ))}
      {/* Toy box: front */}
      <g transform={`translate(${BOX} ${FLOOR})`}>
        <rect x="-56" y="-70" width="112" height="70" rx="6" fill="#c084fc" stroke="#6b21a8" strokeWidth="2.5" />
        <path d="M-40 -50 l8 -8 l8 8 l-8 8 Z M-8 -36 a8 8 0 1 0 0.1 0 M24 -54 h14 v14 h-14 Z" fill="#fde68a" stroke="#ca8a04" strokeWidth="1.5" />
        <text x="0" y="-12" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="sans-serif">
          TOYS
        </text>
      </g>
      {/* Dinner table */}
      <g transform={`translate(520 ${FLOOR})`}>
        <rect x="-90" y="-86" width="180" height="14" rx="4" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
        <rect x="-80" y="-72" width="12" height="72" rx="3" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2" />
        <rect x="68" y="-72" width="12" height="72" rx="3" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2" />
        <g transform="translate(0 -90)">
          <Appear at={3.9}>
            <Plate x={-56} />
          </Appear>
          <Appear at={4.3}>
            <Plate x={0} />
          </Appear>
          <Appear at={4.7}>
            <Plate x={56} />
          </Appear>
          <Appear at={5.1}>
            <g transform="translate(-28 0)">
              <SteelGlass />
            </g>
            <g transform="translate(28 0)">
              <path d="M-14 -16 Q-14 0 0 0 Q14 0 14 -16 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
              <ellipse cx="0" cy="-16" rx="14" ry="3.5" fill="#f2b84b" />
              <g transform="translate(0 -24)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.8">
                <Move move="a-smoke">
                  <path d="M-4 4 q-4 -6 0 -10 q4 -4 0 -10" />
                </Move>
              </g>
            </g>
          </Appear>
        </g>
      </g>
      {/* Kavya: first by the toys, then she goes to the table */}
      <Place x={212} y={FLOOR + 6}>
        <Step from={{ x: 0 }} to={{ x: 196 }} at={3.4} dur={0.8} ease="easeInOut">
          <ellipse cx="0" cy="0" rx="24" ry="4" fill="#000" opacity="0.15" />
          <Move move="a-work">
            <KavyaBack left="reach" right="reach" />
          </Move>
        </Step>
      </Place>
    </Art>
  );
}

// ---------------- Scene 4: the hug ----------------

function BigHug() {
  const id = useId().replace(/:/g, "");
  const FLOOR = 340;
  const PX = 360;
  return (
    <Art label="Papa says thank you. Kavya gives him a big hug. Hearts float up and the room glows warm.">
      <NightRoom clockX={620} lampX={740} />
      <ellipse cx="400" cy="356" rx="280" ry="26" fill="#f59e0b" opacity="0.35" />
      {/* The empty chair with the slippers */}
      <Place x={720} y={FLOOR} flip>
        <ChairBack />
        <ChairArm />
      </Place>
      <g transform={`translate(640 ${FLOOR + 4})`}>
        <Slippers />
      </g>
      {/* Warm glow grows around them */}
      <g transform={`translate(${PX + 40} 230)`}>
        <Step from={{ scale: 0.3, opacity: 0 }} to={{ scale: 1, opacity: 1 }} at={1.3} dur={1.4} ease="easeOut">
          <circle r="170" fill={`url(#hug${id})`} />
        </Step>
      </g>
      <defs>
        <radialGradient id={`hug${id}`}>
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.8" />
          <stop offset="0.55" stopColor="#ffd27a" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={PX + 36} cy={FLOOR} rx="80" ry="9" fill="#000" opacity="0.15" />
      <Place x={PX} y={FLOOR}>
        <Move move="papa-lean">
          <PapaKneelBack />
        </Move>
      </Place>
      {/* Kavya runs in from the right */}
      <Place x={PX + 74} y={FLOOR}>
        <Step from={{ x: 260 }} to={{ x: 0 }} at={0.2} dur={1} ease="easeOut">
          <KavyaBack left="none" right="down" />
        </Step>
      </Place>
      {/* Arms around each other */}
      <Place x={PX} y={FLOOR}>
        <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={1.15} dur={0.4}>
          {/* Papa's right arm around Kavya */}
          <path d="M24 -120 Q40 -100 50 -86" stroke={SHIRT_LINE} strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M24 -120 Q40 -100 50 -86" stroke={SHIRT} strokeWidth="12" strokeLinecap="round" fill="none" />
          <path d="M50 -86 Q74 -80 94 -70" stroke={SKIN} strokeWidth="9" strokeLinecap="round" fill="none" />
          <circle cx="95" cy="-69" r="6.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
          {/* Kavya's left arm around Papa */}
          <path d="M62 -74 Q36 -84 10 -96" stroke={SKIN} strokeWidth="7" strokeLinecap="round" fill="none" />
          <circle cx="8" cy="-97" r="4.8" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
        </Step>
      </Place>
      {/* Hearts float up */}
      {[
        [PX + 10, 150, 1.6, 0],
        [PX + 60, 130, 2.0, 0.9],
        [PX + 110, 160, 2.4, 1.7],
        [PX - 40, 170, 2.8, 0.5],
      ].map(([x, y, t, d]) => (
        <g key={`${x}`} transform={`translate(${x} ${y})`}>
          <Appear at={t}>
            <Heart delay={d} />
          </Appear>
        </g>
      ))}
    </Art>
  );
}

export const PAPA_ART: Record<string, ComponentType> = {
  "papa-1": ComeHome,
  "papa-2": WaterAndSlippers,
  "papa-3": TidyUp,
  "papa-4": BigHug,
};

export { Lamp, Glow, Moon, NightRoom };
