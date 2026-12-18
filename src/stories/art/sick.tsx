import { useId, type ComponentType, type ReactNode } from "react";
import { Art, Cloud, Heart, Move, Place, Sun } from "./kit";
import { Appear, Step } from "./play";
import "./sick.css";

/**
 * Pictures for "When Amma Was Sick".
 * No human faces: Amma, Papa, Rohan and the doctor are seen from behind.
 * Amma lies in bed with her face turned away: we see her hair on the pillow.
 * Real medicine only: a thermometer, the doctor, a stethoscope, medicine, water, rest and soap.
 * Germs are tiny friendly green blobs. Soap and water wash them away.
 */

// ---------------- Colours ----------------

const SKIN = "#a8683f";
const SKIN_LINE = "#7a4526";
const HAIR = "#2a1a14";
const HAIR_LINE = "#120a07";
const SHOE = "#5b3a1e";
const WOOD = "#c58a55";
const WOOD_LINE = "#8a5a2f";
const STEEL = "#cbd5e1";
const STEEL_LINE = "#64748b";
const WATER = "#7cc8ff";

type Pt = [number, number];

/** How a person looks from behind. */
type Look = {
  top: string;
  topLine: string;
  low: string;
  lowLine: string;
  hair: "short" | "boy" | "bun" | "braid";
  body: "kurta" | "tee" | "coat" | "sari";
};

const PAPA: Look = { top: "#38bdf8", topLine: "#0369a1", low: "#f1f5f9", lowLine: "#94a3b8", hair: "short", body: "kurta" };
const ROHAN: Look = { top: "#f59e0b", topLine: "#b45309", low: "#1e40af", lowLine: "#172554", hair: "boy", body: "tee" };
const DOCTOR: Look = { top: "#ffffff", topLine: "#94a3b8", low: "#6366f1", lowLine: "#4338ca", hair: "bun", body: "coat" };
const AMMA: Look = { top: "#ec4899", topLine: "#be185d", low: "#fbcfe8", lowLine: "#db2777", hair: "braid", body: "sari" };

/** A fresh id for gradients and clip paths, so two copies on one page do not clash. */
const useUid = () => useId().replace(/:/g, "");

// ---------------- People (from behind) ----------------

/** One arm. side is -1 (our left) or 1 (our right). It can bend at an elbow. */
function Arm({ look, side, hand, elbow }: { look: Look; side: -1 | 1; hand: Pt; elbow?: Pt }) {
  const sx = 22 * side;
  const sy = -122;
  const [hx, hy] = hand;
  const joint = elbow ? ` L${elbow[0]} ${elbow[1]}` : "";
  const d = `M${sx} ${sy}${joint} L${hx} ${hy}`;
  // The sleeve covers the top part of the arm.
  const [ex, ey] = elbow ?? [sx + (hx - sx) * 0.5, sy + (hy - sy) * 0.5];
  const short = look.body === "tee" || look.body === "sari";
  const k = short ? 0.55 : 1;
  const mx = sx + (ex - sx) * k;
  const my = sy + (ey - sy) * k;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={d} stroke={SKIN_LINE} strokeWidth="11" />
      <path d={d} stroke={SKIN} strokeWidth="8" />
      <path d={`M${sx} ${sy} L${mx} ${my}`} stroke={look.topLine} strokeWidth="16" />
      <path d={`M${sx} ${sy} L${mx} ${my}`} stroke={look.top} strokeWidth="13" />
      <circle cx={hx} cy={hy} r="6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
    </g>
  );
}

/**
 * A person seen from behind. Feet at (0, 0). About 170 tall at size 1.
 * left / right: where each hand is (null hides that arm, so a scene can draw it).
 * under: drawn behind the body (arms reaching forward). over: drawn on top.
 */
function Person({
  look,
  left = [-30, -66],
  right = [30, -66],
  under,
  over,
  stetho,
}: {
  look: Look;
  left?: Pt | null;
  right?: Pt | null;
  under?: ReactNode;
  over?: ReactNode;
  stetho?: boolean;
}) {
  const { body, hair } = look;
  return (
    <g>
      {/* Legs and feet */}
      {body === "sari" ? (
        <g>
          <ellipse cx="-10" cy="-3" rx="10" ry="5" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
          <ellipse cx="10" cy="-3" rx="10" ry="5" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
          <path d="M-25 -86 L-34 -6 Q0 2 34 -6 L25 -86 Z" fill={look.low} stroke={look.lowLine} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M-33 -14 Q0 -6 33 -14" stroke={look.lowLine} strokeWidth="5" fill="none" opacity="0.7" />
          <path d="M-8 -80 L-12 -10 M10 -80 L14 -10" stroke={look.lowLine} strokeWidth="1.5" opacity="0.4" />
        </g>
      ) : body === "tee" ? (
        <g>
          <rect x="-15" y="-58" width="10" height="54" rx="4" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
          <rect x="5" y="-58" width="10" height="54" rx="4" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
          <ellipse cx="-10" cy="-4" rx="11" ry="6" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
          <ellipse cx="10" cy="-4" rx="11" ry="6" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
          <rect x="-21" y="-82" width="42" height="30" rx="7" fill={look.low} stroke={look.lowLine} strokeWidth="2" />
          <path d="M0 -76 V-54" stroke={look.lowLine} strokeWidth="2" />
        </g>
      ) : (
        <g>
          <rect x="-18" y="-74" width="15" height="70" rx="6" fill={look.low} stroke={look.lowLine} strokeWidth="2" />
          <rect x="3" y="-74" width="15" height="70" rx="6" fill={look.low} stroke={look.lowLine} strokeWidth="2" />
          <ellipse cx="-11" cy="-4" rx="12" ry="6" fill={SHOE} />
          <ellipse cx="11" cy="-4" rx="12" ry="6" fill={SHOE} />
        </g>
      )}
      {under}
      {/* Body */}
      {body === "kurta" && (
        <g>
          <path d="M-22 -132 Q-31 -130 -30 -114 L-32 -56 Q0 -50 32 -56 L30 -114 Q31 -130 22 -132 Z" fill={look.top} stroke={look.topLine} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M-31 -62 Q0 -56 31 -62" stroke="#fff" strokeWidth="2" fill="none" opacity="0.5" />
        </g>
      )}
      {body === "coat" && (
        <g>
          <path d="M-22 -132 Q-31 -130 -30 -114 L-34 -34 Q0 -28 34 -34 L30 -114 Q31 -130 22 -132 Z" fill={look.top} stroke={look.topLine} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M0 -60 V-31" stroke={look.topLine} strokeWidth="2" />
          <path d="M-20 -92 Q0 -86 20 -92" stroke={look.topLine} strokeWidth="2" fill="none" opacity="0.6" />
        </g>
      )}
      {body === "tee" && (
        <path d="M-21 -132 Q-30 -130 -29 -116 L-27 -78 Q0 -72 27 -78 L29 -116 Q30 -130 21 -132 Z" fill={look.top} stroke={look.topLine} strokeWidth="2.5" strokeLinejoin="round" />
      )}
      {body === "sari" && (
        <g>
          <path d="M-21 -132 Q-30 -130 -29 -116 L-27 -84 Q0 -80 27 -84 L29 -116 Q30 -130 21 -132 Z" fill={look.top} stroke={look.topLine} strokeWidth="2.5" strokeLinejoin="round" />
          {/* The end of the sari goes over the left shoulder and down the back */}
          <path d="M-24 -132 Q-6 -128 8 -100 Q18 -78 28 -40 L14 -36 Q4 -76 -8 -96 Q-18 -112 -28 -118 Z" fill={look.low} stroke={look.lowLine} strokeWidth="2" strokeLinejoin="round" />
          <path d="M14 -40 L28 -44" stroke={look.lowLine} strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
      {left && <Arm look={look} side={-1} hand={left} />}
      {right && <Arm look={look} side={1} hand={right} />}
      {/* Neck, ears and the back of the head */}
      <rect x="-6" y="-140" width="12" height="12" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      <circle cx="-18.5" cy="-150" r="4.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      <circle cx="18.5" cy="-150" r="4.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      {hair === "boy" && <path d="M-16 -164 l-4 -10 l9 5 l3 -10 l6 8 l5 -9 l3 10 l8 -5 l-3 10 z" fill={HAIR} stroke={HAIR_LINE} strokeWidth="1.5" strokeLinejoin="round" />}
      {hair === "braid" && (
        <g fill={HAIR} stroke={HAIR_LINE} strokeWidth="1.5">
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx="0" cy={-130 + i * 11} rx={7 - i * 0.6} ry="7" />
          ))}
          <path d="M-3 -88 l3 10 l3 -10 z" />
          <rect x="-4" y="-92" width="8" height="4" rx="2" fill="#facc15" stroke="#b45309" />
        </g>
      )}
      <circle cx="0" cy="-152" r="19" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
      {hair === "bun" && <circle cx="0" cy="-146" r="9" fill="#1a0f0b" stroke={HAIR_LINE} strokeWidth="1.5" />}
      {hair === "braid" && <path d="M0 -170 V-140" stroke="#5a3b2e" strokeWidth="2" strokeLinecap="round" />}
      <path d="M-9 -164 q5 -4 12 -3" stroke="#fff" strokeWidth="2.5" fill="none" opacity="0.25" strokeLinecap="round" />
      {/* A stethoscope goes round the back of the neck */}
      {stetho && <path d="M-15 -128 Q0 -120 15 -128" stroke="#334155" strokeWidth="3.5" fill="none" strokeLinecap="round" />}
      {over}
    </g>
  );
}

/** Fades one look out and another in at `at` seconds (for an arm that moves). */
function Swap({ at, a, b }: { at: number; a: ReactNode; b: ReactNode }) {
  return (
    <>
      <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={at} dur={0.35}>
        {a}
      </Step>
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={at} dur={0.35}>
        {b}
      </Step>
    </>
  );
}

// ---------------- The room ----------------

/** A warm bedroom wall and a wooden floor. */
function Room({ id, wall = "#fde8cc", floor = "#d9a46c" }: { id: string; wall?: string; floor?: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`wall${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wall} />
          <stop offset="1" stopColor="#f6d3a8" />
        </linearGradient>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3ff" />
          <stop offset="1" stopColor="#dff3ff" />
        </linearGradient>
      </defs>
      <rect width="800" height="400" fill={`url(#wall${id})`} />
      <rect x="0" y="292" width="800" height="108" fill={floor} />
      <rect x="0" y="288" width="800" height="9" fill="#b9814d" />
      <g stroke="#c48f5a" strokeWidth="2.5">
        <path d="M0 330 H800 M0 368 H800" />
        <path d="M140 297 V330 M420 297 V330 M690 297 V330 M60 330 V368 M300 330 V368 M560 330 V368 M200 368 V400 M480 368 V400 M740 368 V400" />
      </g>
    </g>
  );
}

/** A window with the sky, the sun and soft curtains. `rise` makes the sun come up. */
function Window({ id, x, y, w, h, rise, bright }: { id: string; x: number; y: number; w: number; h: number; rise?: boolean; bright?: boolean }) {
  const clip = `win${id}${x}`;
  const sun = (
    <g>
      {bright && (
        <Move move="sick-glow">
          <circle r="62" fill="#fff6bf" opacity="0.8" />
        </Move>
      )}
      <g transform="scale(0.62)">
        <Sun x={0} y={0} />
      </g>
    </g>
  );
  return (
    <g>
      <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} rx="8" fill={WOOD} stroke={WOOD_LINE} strokeWidth="3" />
      <clipPath id={clip}>
        <rect x={x} y={y} width={w} height={h} rx="3" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect x={x} y={y} width={w} height={h} fill={`url(#sky${id})`} />
        <g transform={`translate(${x + w * 0.7} ${y + h * 0.36})`}>
          {rise ? (
            <Step from={{ y: 70 }} to={{ y: 0 }} at={0} dur={2.4} ease="easeOut">
              {sun}
            </Step>
          ) : (
            sun
          )}
        </g>
        <Cloud x={x + w * 0.28} y={y + h * 0.3} s={0.42} delay={-3} />
        <path d={`M${x} ${y + h} Q${x + w * 0.3} ${y + h * 0.7} ${x + w * 0.6} ${y + h * 0.86} T${x + w} ${y + h * 0.8} V${y + h} Z`} fill="#8fd16a" />
      </g>
      <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke={WOOD} strokeWidth="7" />
      <rect x={x - 18} y={y + h + 6} width={w + 36} height="10" rx="4" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
      {/* Curtains */}
      <path d={`M${x - 26} ${y - 22} H${x + 18} Q${x + 6} ${y + h * 0.5} ${x + 22} ${y + h + 4} H${x - 26} Z`} fill="#f9a8d4" stroke="#db2777" strokeWidth="2" />
      <path d={`M${x + w + 26} ${y - 22} H${x + w - 18} Q${x + w - 6} ${y + h * 0.5} ${x + w - 22} ${y + h + 4} H${x + w + 26} Z`} fill="#f9a8d4" stroke="#db2777" strokeWidth="2" />
      <rect x={x - 34} y={y - 28} width={w + 68} height="8" rx="4" fill={WOOD_LINE} />
    </g>
  );
}

/**
 * The bed seen from the side. Headboard on the left at x = 0, legs on the floor at y = 0.
 * With Amma: her face is turned away, so we see her hair and bun on the pillow.
 */
function Bed({ amma = true }: { amma?: boolean }) {
  return (
    <g>
      <rect x="6" y="-14" width="12" height="14" rx="3" fill={WOOD_LINE} />
      <rect x="312" y="-14" width="12" height="14" rx="3" fill={WOOD_LINE} />
      <rect x="-8" y="-162" width="24" height="162" rx="9" fill={WOOD} stroke={WOOD_LINE} strokeWidth="3" />
      <circle cx="4" cy="-166" r="9" fill={WOOD} stroke={WOOD_LINE} strokeWidth="3" />
      <rect x="318" y="-106" width="22" height="106" rx="8" fill={WOOD} stroke={WOOD_LINE} strokeWidth="3" />
      <rect x="10" y="-54" width="312" height="40" rx="6" fill={WOOD} stroke={WOOD_LINE} strokeWidth="3" />
      <rect x="12" y="-84" width="308" height="34" rx="12" fill="#fff7ed" stroke="#e7d3b5" strokeWidth="2.5" />
      <ellipse cx="62" cy="-94" rx="44" ry="16" fill="#ffffff" stroke="#d6d3d1" strokeWidth="2.5" />
      {amma ? (
        <g>
          {/* Hair on the pillow, the back of her head toward us */}
          <circle cx="74" cy="-108" r="19" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
          <circle cx="76" cy="-104" r="9" fill="#1a0f0b" stroke={HAIR_LINE} strokeWidth="1.5" />
          <rect x="70" y="-117" width="12" height="4" rx="2" fill="#f472b6" />
          <path d="M66 -120 q6 -4 13 -2" stroke="#fff" strokeWidth="2.5" fill="none" opacity="0.25" strokeLinecap="round" />
          {/* The blanket goes up and down as she breathes */}
          <Move move="a-breathe">
            <path
              d="M80 -92 Q94 -122 132 -118 Q182 -112 222 -104 Q270 -98 300 -100 Q326 -98 328 -76 L330 -44 Q200 -38 70 -44 Q62 -72 80 -92 Z"
              fill="#c4b5fd"
              stroke="#7c3aed"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <g fill="#ede9fe">
              {[
                [120, -96],
                [160, -84],
                [205, -92],
                [250, -80],
                [290, -88],
                [140, -60],
                [230, -58],
                [300, -60],
                [100, -66],
              ].map(([cx, cy]) => (
                <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="5" />
              ))}
            </g>
            <path d="M74 -50 Q200 -44 328 -52" stroke="#a78bfa" strokeWidth="5" fill="none" />
          </Move>
        </g>
      ) : (
        <g>
          {/* A neat, empty bed */}
          <path d="M150 -88 Q240 -96 330 -88 L330 -44 Q240 -40 150 -44 Z" fill="#c4b5fd" stroke="#7c3aed" strokeWidth="2.5" />
          <path d="M150 -78 H330" stroke="#ede9fe" strokeWidth="6" />
        </g>
      )}
    </g>
  );
}

/** A small bedside table. Its top is at y = -72. Put things on it with `children`. */
function SideTable({ children }: { children?: ReactNode }) {
  return (
    <g>
      <rect x="-30" y="-64" width="60" height="64" rx="5" fill={WOOD} stroke={WOOD_LINE} strokeWidth="3" />
      <rect x="-22" y="-54" width="44" height="20" rx="3" fill="#d9a46c" stroke={WOOD_LINE} strokeWidth="2" />
      <circle cx="0" cy="-44" r="3" fill={WOOD_LINE} />
      <rect x="-38" y="-74" width="76" height="12" rx="5" fill={WOOD} stroke={WOOD_LINE} strokeWidth="3" />
      {children}
    </g>
  );
}

/** A little round clock. The big hand turns slowly. Bottom at (0, 0). */
function Clock() {
  return (
    <g transform="translate(0 -22)">
      <circle r="20" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
      <path d="M0 0 L8 4" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(0 -6)">
        <Move move="sick-tick">
          <path d="M0 6 V-8" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
        </Move>
      </g>
      <circle r="2.5" fill="#334155" />
    </g>
  );
}

/** A steel glass. Bottom middle at (0, 0). `fill` is how full it is, 0 to 1. */
function Glass({ full = 0.7 }: { full?: number }) {
  const top = -34;
  return (
    <g>
      <path d={`M-12 ${top} L-9 0 H9 L12 ${top} Z`} fill="#eef2f6" stroke={STEEL_LINE} strokeWidth="2" strokeLinejoin="round" />
      <path d={`M${-12 + 3 * (1 - full)} ${top * full} L-9 -1 H9 L${12 - 3 * (1 - full)} ${top * full} Z`} fill={WATER} opacity="0.85" />
      <path d={`M-7 ${top + 4} L-5 -4`} stroke="#fff" strokeWidth="2.5" opacity="0.7" strokeLinecap="round" />
    </g>
  );
}

/** A medicine bottle with a white cap. Bottom middle at (0, 0). */
function Bottle() {
  return (
    <g>
      <rect x="-12" y="-38" width="24" height="38" rx="6" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
      <rect x="-9" y="-48" width="18" height="11" rx="3" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
      <rect x="-9" y="-28" width="18" height="16" rx="2" fill="#fff" />
      <path d="M0 -25 V-15 M-5 -20 H5" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** A strip of medicine tablets. Middle at (0, 0). */
function Strip() {
  return (
    <g>
      <rect x="-26" y="-15" width="52" height="30" rx="5" fill="#e2e8f0" stroke={STEEL_LINE} strokeWidth="2" />
      {[-15, -5, 5, 15].map((x) =>
        [-6, 6].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill={x < 0 ? "#fff" : "#f9a8d4"} stroke="#94a3b8" strokeWidth="1.2" />),
      )}
    </g>
  );
}

/** A small thermometer, lying down. Middle at (0, 0). */
function SmallThermo() {
  return (
    <g>
      <rect x="-20" y="-3.5" width="40" height="7" rx="3.5" fill="#fff" stroke={STEEL_LINE} strokeWidth="1.5" />
      <circle cx="-20" cy="0" r="5" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />
      <rect x="-18" y="-1.5" width="26" height="3" rx="1.5" fill="#ef4444" />
    </g>
  );
}

/** A tiny friendly germ: a green blob with little bumps. Middle at (0, 0). */
function Germ({ r = 10, c = "#84cc16" }: { r?: number; c?: string }) {
  return (
    <g>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={Math.cos((a * Math.PI) / 180) * r} cy={Math.sin((a * Math.PI) / 180) * r} r={r * 0.32} fill={c} stroke="#3f6212" strokeWidth="1.2" />
      ))}
      <circle r={r} fill={c} stroke="#3f6212" strokeWidth="1.5" />
      <circle cx={-r * 0.32} cy={-r * 0.15} r={r * 0.17} fill="#1f2937" />
      <circle cx={r * 0.32} cy={-r * 0.15} r={r * 0.17} fill="#1f2937" />
      <path d={`M${-r * 0.3} ${r * 0.28} q${r * 0.3} ${r * 0.25} ${r * 0.6} 0`} stroke="#1f2937" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** Wavy heat lines that rise and fade. */
function Heat() {
  return (
    <g stroke="#f97316" strokeWidth="4" fill="none" strokeLinecap="round">
      {[
        [-18, 0],
        [0, 0.6],
        [18, 1.2],
      ].map(([x, d]) => (
        <Move key={x} move="sick-heat" delay={d}>
          <path d={`M${x} 0 q7 -7 0 -14 q-7 -7 0 -14`} />
        </Move>
      ))}
    </g>
  );
}

/** "z Z Z" floating up from someone asleep. */
function Zzz() {
  return (
    <g fill="#6d5dd3" fontFamily="'Baloo 2', 'Comic Sans MS', system-ui, sans-serif" fontWeight="800">
      {[
        [0, 0, 18],
        [1.05, 6, 24],
        [2.1, 12, 30],
      ].map(([d, x, size]) => (
        <Move key={d} move="sick-zz" delay={d}>
          <text x={x} y="0" fontSize={size} textAnchor="middle">
            Z
          </text>
        </Move>
      ))}
    </g>
  );
}

/** A white round bubble for a close-up picture. Middle at (0, 0). */
function Bubble({ r, color = "#f472b6", children }: { r: number; color?: string; children?: ReactNode }) {
  return (
    <g>
      <circle r={r + 5} fill={color} opacity="0.35" />
      <circle r={r} fill="#ffffff" stroke={color} strokeWidth="4" />
      {children}
    </g>
  );
}

/** A small round soap bubble. */
function Soap({ r = 6 }: { r?: number }) {
  return (
    <g>
      <circle r={r} fill="#e0f2fe" fillOpacity="0.55" stroke="#7dd3fc" strokeWidth="1.5" />
      <circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.25} fill="#fff" />
    </g>
  );
}

/** A water jug with a spout on the right. Bottom middle at (0, 0). */
function Jug() {
  return (
    <g>
      <path d="M-20 0 Q-26 -30 -18 -52 L18 -52 Q26 -30 20 0 Z" fill="#dbeafe" stroke={STEEL_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-22 -24 Q-24 -4 -16 -2 H16 Q24 -4 22 -24 Z" fill={WATER} opacity="0.75" />
      <path d="M18 -52 L32 -60 L22 -44 Z" fill="#dbeafe" stroke={STEEL_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-20 -44 Q-40 -40 -36 -22 Q-32 -14 -22 -16" stroke={STEEL_LINE} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M-10 -44 L-12 -10" stroke="#fff" strokeWidth="3" opacity="0.8" strokeLinecap="round" />
    </g>
  );
}

// ---------------- Scene 1: Amma has a fever ----------------

function SickOne() {
  const id = useUid();
  return (
    <Art label="Morning in the bedroom. Amma lies in bed with a fever, and Papa comes to feel her hot head">
      <Room id={id} />
      <Window id={id} x={470} y={46} w={190} h={140} rise />
      {/* A rug */}
      <ellipse cx="420" cy="372" rx="230" ry="20" fill="#fca5a5" opacity="0.55" />
      <Place x={720} y={338}>
        <SideTable>
          <g transform="translate(-14 -74)">
            <Clock />
          </g>
          <g transform="translate(18 -74)">
            <Glass full={0.3} />
          </g>
        </SideTable>
      </Place>
      <Place x={330} y={335}>
        <Bed />
      </Place>
      {/* Heat lines rise from her hot head */}
      <Place x={404} y={204}>
        <Appear at={1.3}>
          <Heat />
        </Appear>
      </Place>
      {/* Papa walks in and gently feels her head */}
      <Place x={318} y={374} s={1.04}>
        <Step from={{ x: -300 }} to={{ x: 0 }} at={0.2} dur={1.9} ease="easeOut">
          <Person
            look={PAPA}
            right={null}
            over={<Swap at={2.3} a={<Arm look={PAPA} side={1} hand={[30, -66]} />} b={<Arm look={PAPA} side={1} hand={[78, -132]} elbow={[52, -96]} />} />}
          />
        </Step>
      </Place>
    </Art>
  );
}

// ---------------- Scene 2: the thermometer and a call ----------------

function SickTwo() {
  const id = useUid();
  return (
    <Art label="Papa checks Amma's fever with a thermometer. The red line goes up a little high, so he phones the doctor">
      <Room id={id} />
      <Window id={id} x={70} y={50} w={150} h={130} />
      <ellipse cx="560" cy="372" rx="220" ry="20" fill="#fca5a5" opacity="0.55" />
      <Place x={420} y={335}>
        <Bed />
      </Place>
      <Place x={494} y={204}>
        <Heat />
      </Place>
      {/* Papa, with the thermometer in one hand and soon a phone in the other */}
      <Place x={250} y={374} s={1.04}>
        <Person
          look={PAPA}
          left={null}
          right={[44, -104]}
          over={
            <g>
              <g transform="translate(58 -110) rotate(-30)">
                <SmallThermo />
              </g>
              <Swap
                at={3.3}
                a={<Arm look={PAPA} side={-1} hand={[-30, -66]} />}
                b={
                  <g>
                    <Arm look={PAPA} side={-1} hand={[-26, -158]} elbow={[-42, -116]} />
                    <rect x="-34" y="-182" width="14" height="28" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="2" transform="rotate(-12 -27 -168)" />
                    <rect x="-31" y="-178" width="8" height="18" rx="2" fill="#7dd3fc" transform="rotate(-12 -27 -168)" />
                  </g>
                }
              />
            </g>
          }
        />
        {/* Ring lines by the phone */}
        <g transform="translate(-54 -178)">
          <Appear at={3.6}>
            <g stroke="#f97316" strokeWidth="3.5" fill="none" strokeLinecap="round">
              <Move move="sick-ring">
                <path d="M0 -10 q-8 10 0 20" />
              </Move>
              <Move move="sick-ring" delay={0.3}>
                <path d="M-9 -16 q-12 16 0 32" />
              </Move>
            </g>
          </Appear>
        </g>
      </Place>
      {/* Dots from the thermometer up to a close-up bubble */}
      <g fill="#f472b6">
        <Appear at={0.3}>
          <circle cx="330" cy="236" r="5" />
        </Appear>
        <Appear at={0.45}>
          <circle cx="352" cy="210" r="7" />
        </Appear>
      </g>
      <Place x={420} y={118}>
        <Appear at={0.6}>
          <Bubble r={82}>
            {/* A big thermometer: the red line goes up, past the green mark, and stops a bit high */}
            <rect x="-11" y="-66" width="22" height="114" rx="11" fill="#fff" stroke={STEEL_LINE} strokeWidth="3" />
            {[-56, -44, -32, -20, -8, 4, 16, 28].map((y) => (
              <path key={y} d={`M14 ${y} h${y % 24 === 4 || y === -20 ? 14 : 8}`} stroke={STEEL_LINE} strokeWidth="2.5" strokeLinecap="round" />
            ))}
            <path d="M-14 -8 h-16" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" />
            <circle cx="0" cy="54" r="16" fill="#ef4444" stroke="#b91c1c" strokeWidth="3" />
            <Step from={{ scaleY: 0.12 }} to={{ scaleY: 1 }} at={1.1} dur={2.2} ease="easeOut" origin="50% 100%">
              <rect x="-5" y="-36" width="10" height="90" rx="5" fill="#ef4444" />
            </Step>
            <circle cx="-5" cy="48" r="4" fill="#fff" opacity="0.6" />
            {/* A little red flag for "a bit high" */}
            <Appear at={3.2}>
              <g transform="translate(-34 -38)">
                <path d="M0 0 h-18" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
                <path d="M-28 0 l8 -7 v14 z" fill="#ef4444" />
              </g>
            </Appear>
          </Bubble>
        </Appear>
      </Place>
    </Art>
  );
}

// ---------------- Scene 3: the doctor ----------------

function SickThree() {
  const id = useUid();
  const items: [number, ReactNode][] = [
    [
      2.9,
      <g>
        <circle r="17" fill="none" stroke="#475569" strokeWidth="4" />
        <path d="M12 12 l10 10" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
        <Germ r={8} />
      </g>,
    ],
    [3.5, <Strip />],
    [
      4.1,
      <g transform="translate(0 16)">
        <Glass full={0.8} />
      </g>,
    ],
    [
      4.7,
      <g>
        <ellipse cx="0" cy="12" rx="22" ry="8" fill="#fff" stroke="#d6d3d1" strokeWidth="2" />
        <text x="-4" y="2" fontSize="20" fontWeight="800" fill="#6d5dd3" textAnchor="middle" fontFamily="'Baloo 2', system-ui, sans-serif">
          z
        </text>
        <text x="9" y="-6" fontSize="26" fontWeight="800" fill="#6d5dd3" textAnchor="middle" fontFamily="'Baloo 2', system-ui, sans-serif">
          Z
        </text>
      </g>,
    ],
  ];
  const colors = ["#84cc16", "#f472b6", "#38bdf8", "#8b5cf6"];
  return (
    <Art label="The doctor comes with her bag and listens with a stethoscope. Amma needs medicine, water and rest">
      <Room id={id} />
      <Window id={id} x={70} y={50} w={150} h={130} />
      <ellipse cx="560" cy="372" rx="220" ry="20" fill="#fca5a5" opacity="0.55" />
      <Place x={420} y={335}>
        <Bed />
      </Place>
      {/* The things Amma needs pop up one by one */}
      {items.map(([at, icon], i) => (
        <Place key={i} x={500 + i * 82} y={74}>
          <Appear at={at}>
            <Bubble r={32} color={colors[i]}>
              {icon}
            </Bubble>
          </Appear>
        </Place>
      ))}
      {/* The doctor walks in with her bag, then listens with the stethoscope */}
      <Place x={410} y={376} s={1.04}>
        <Step from={{ x: -440 }} to={{ x: 0 }} at={0.2} dur={2.3} ease="easeOut">
          <Person
            look={DOCTOR}
            stetho
            left={[-34, -64]}
            right={null}
            over={
              <g>
                {/* The doctor's bag */}
                <g transform="translate(-36 -58)">
                  <path d="M-10 -4 q0 -12 12 -12 q12 0 12 12" stroke="#3f2a1a" strokeWidth="4" fill="none" />
                  <rect x="-22" y="-4" width="48" height="34" rx="7" fill="#7c4a2a" stroke="#3f2a1a" strokeWidth="2.5" />
                  <rect x="-2" y="4" width="8" height="18" rx="2" fill="#fff" />
                  <rect x="-7" y="9" width="18" height="8" rx="2" fill="#fff" />
                </g>
                <Swap
                  at={2.6}
                  a={<Arm look={DOCTOR} side={1} hand={[32, -64]} />}
                  b={
                    <g>
                      <path d="M15 -128 Q40 -126 46 -104 Q52 -80 76 -126" stroke="#334155" strokeWidth="3" fill="none" strokeLinecap="round" />
                      <Arm look={DOCTOR} side={1} hand={[70, -128]} elbow={[50, -98]} />
                      <circle cx="80" cy="-128" r="7" fill="#94a3b8" stroke="#334155" strokeWidth="2.5" />
                    </g>
                  }
                />
              </g>
            }
          />
        </Step>
      </Place>
    </Art>
  );
}

// ---------------- Scene 4: Rohan brings water ----------------

function SickFour() {
  const id = useUid();
  return (
    <Art label="Rohan fills Amma's glass from the jug and tiptoes to her bed, so she can sleep">
      <Room id={id} />
      <Window id={id} x={250} y={50} w={150} h={130} />
      {/* A flower picture */}
      <g transform="translate(600 66)">
        <rect x="-36" y="-30" width="72" height="60" rx="4" fill="#fff7ed" stroke={WOOD_LINE} strokeWidth="5" />
        {[0, 72, 144, 216, 288].map((r) => (
          <circle key={r} cx="0" cy="-9" r="8" fill="#fb7185" transform={`rotate(${r})`} />
        ))}
        <circle r="7" fill="#facc15" />
      </g>
      <ellipse cx="620" cy="374" rx="180" ry="18" fill="#fca5a5" opacity="0.55" />
      <Place x={470} y={335}>
        <Bed />
      </Place>
      <Place x={544} y={200}>
        <Zzz />
      </Place>
      {/* Quiet toys on the floor */}
      <g transform="translate(700 388)">
        <rect x="-40" y="-24" width="24" height="24" rx="3" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="2" />
        <rect x="-14" y="-24" width="24" height="24" rx="3" fill="#facc15" stroke="#a16207" strokeWidth="2" />
        <rect x="-27" y="-48" width="24" height="24" rx="3" fill="#f87171" stroke="#b91c1c" strokeWidth="2" />
        <circle cx="36" cy="-14" r="14" fill="#34d399" stroke="#047857" strokeWidth="2" />
      </g>
      {/* A small table with the jug */}
      <g transform="translate(140 340)">
        <rect x="-40" y="-62" width="80" height="10" rx="4" fill={WOOD} stroke={WOOD_LINE} strokeWidth="3" />
        <rect x="-34" y="-54" width="8" height="54" rx="3" fill={WOOD_LINE} />
        <rect x="26" y="-54" width="8" height="54" rx="3" fill={WOOD_LINE} />
        <g transform="translate(4 -62)">
          {/* The jug tips to pour, then stands up again */}
          <Step from={{ rotate: 0 }} to={{ rotate: 34 }} at={0.3} dur={0.6} origin="100% 100%">
            <Step from={{ rotate: 0 }} to={{ rotate: -34 }} at={2.0} dur={0.5} origin="100% 100%">
              <Jug />
            </Step>
          </Step>
        </g>
      </g>
      {/* Water pours down into the glass */}
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={0.8} dur={0.2}>
        <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={1.95} dur={0.2}>
          <Move move="sick-shimmer">
            <path d="M186 254 Q194 262 194 292" stroke={WATER} strokeWidth="6" fill="none" strokeLinecap="round" />
          </Move>
        </Step>
      </Step>
      {/* Rohan holds the glass, then tiptoes to the bed */}
      <Place x={222} y={384} s={0.74}>
        <Step from={{ x: 0 }} to={{ x: 300 }} at={2.6} dur={2.6} ease="easeInOut">
          <Move move="sick-tiptoe">
            <Person
              look={ROHAN}
              left={[-38, -104]}
              over={
                <g transform="translate(-38 -104)">
                  <path d="M-16 -46 L-12 0 H12 L16 -46 Z" fill="#eef2f6" stroke={STEEL_LINE} strokeWidth="2.5" strokeLinejoin="round" />
                  <Step from={{ scaleY: 0.05 }} to={{ scaleY: 1 }} at={0.9} dur={1.1} origin="50% 100%">
                    <path d="M-14 -36 L-11 -2 H11 L14 -36 Z" fill={WATER} opacity="0.85" />
                  </Step>
                  <path d="M-9 -40 L-7 -6" stroke="#fff" strokeWidth="3" opacity="0.7" strokeLinecap="round" />
                </g>
              }
            />
          </Move>
        </Step>
      </Place>
    </Art>
  );
}

// ---------------- Scene 5: clean hands and dal-rice ----------------

function SickFive() {
  const id = useUid();
  const germs: [number, number, string][] = [
    [-30, 2, "#84cc16"],
    [24, -4, "#a3e635"],
    [-6, 22, "#65a30d"],
    [34, 22, "#84cc16"],
  ];
  return (
    <Art label="In the kitchen, Rohan washes his hands with soap, and the germs wash away. Papa cooks soft dal and rice">
      <defs>
        <pattern id={`tile${id}`} width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="#e0f2fe" />
          <path d="M0 0 H40 V40" stroke="#bae6fd" strokeWidth="2" fill="none" />
        </pattern>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3ff" />
          <stop offset="1" stopColor="#dff3ff" />
        </linearGradient>
      </defs>
      <rect width="800" height="400" fill={`url(#tile${id})`} />
      <Window id={id} x={540} y={40} w={150} h={110} />
      {/* The counter */}
      <rect x="0" y="262" width="800" height="138" fill="#a16207" />
      <rect x="0" y="256" width="800" height="14" rx="3" fill="#94a3b8" stroke="#64748b" strokeWidth="2" />
      <g stroke="#854d0e" strokeWidth="3" fill="none">
        {[0, 160, 320, 480, 640].map((x) => (
          <rect key={x} x={x + 10} y="282" width="140" height="110" rx="6" />
        ))}
      </g>
      {[80, 240, 400, 560, 720].map((x) => (
        <circle key={x} cx={x} cy="300" r="5" fill="#fde68a" />
      ))}
      {/* The sink and the tap */}
      <rect x="110" y="252" width="130" height="10" rx="4" fill="#475569" />
      <path d="M170 254 V222 Q170 212 182 212 H196 V222" stroke="#94a3b8" strokeWidth="8" fill="none" strokeLinecap="round" />
      <rect x="160" y="246" width="20" height="10" rx="3" fill="#64748b" />
      <g transform="translate(250 252)">
        <rect x="-16" y="-10" width="30" height="12" rx="5" fill="#f9a8d4" stroke="#db2777" strokeWidth="2" />
      </g>
      {/* Soap bubbles float up from the sink */}
      {[
        [130, 0],
        [158, 0.5],
        [200, 1],
        [222, 1.5],
        [176, 2],
        [142, 2.3],
      ].map(([x, d]) => (
        <g key={x} transform={`translate(${x} 244)`}>
          <Move move="sick-bubble" delay={d}>
            <Soap r={5 + (x % 4)} />
          </Move>
        </g>
      ))}
      {/* The stove and the pot of dal */}
      <rect x="560" y="244" width="170" height="14" rx="4" fill="#334155" />
      <g transform="translate(645 246)">
        <path d="M-44 -54 H44 L40 -4 Q0 2 -40 -4 Z" fill={STEEL} stroke={STEEL_LINE} strokeWidth="3" strokeLinejoin="round" />
        <rect x="-50" y="-60" width="100" height="10" rx="5" fill="#e2e8f0" stroke={STEEL_LINE} strokeWidth="2.5" />
        <path d="M-50 -42 h-14 M50 -42 h14" stroke={STEEL_LINE} strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="0" cy="-55" rx="40" ry="5" fill="#facc15" />
        <g fill="#f8fafc" opacity="0.9">
          {[0, 0.9, 1.8].map((d, i) => (
            <g key={d} transform={`translate(${-20 + i * 18} -66)`}>
              <Move move="a-smoke" delay={d}>
                <circle r="10" />
              </Move>
            </g>
          ))}
        </g>
      </g>
      {/* Bowls of soft rice and dal appear on the counter */}
      <g transform="translate(400 256)">
        <Appear at={3.2}>
          <g>
            <ellipse cx="0" cy="-20" rx="30" ry="12" fill="#fff" />
            <circle cx="-12" cy="-26" r="7" fill="#fff" stroke="#e5e7eb" />
            <circle cx="4" cy="-30" r="8" fill="#fff" stroke="#e5e7eb" />
            <circle cx="15" cy="-24" r="6" fill="#fff" stroke="#e5e7eb" />
            <path d="M-34 -20 Q0 14 34 -20 Z" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        </Appear>
      </g>
      <g transform="translate(474 256)">
        <Appear at={3.7}>
          <g>
            <ellipse cx="0" cy="-18" rx="27" ry="7" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            <path d="M-30 -18 Q0 14 30 -18 Z" fill={STEEL} stroke={STEEL_LINE} strokeWidth="2.5" strokeLinejoin="round" />
            <g fill="#f8fafc" opacity="0.8">
              <Move move="a-smoke" delay={0.4}>
                <circle cx="0" cy="-30" r="7" />
              </Move>
            </g>
          </g>
        </Appear>
      </g>
      {/* Rohan at the sink, his hands in front of him */}
      <Place x={170} y={392} s={0.8}>
        <Person look={ROHAN} left={null} right={null} under={<><Arm look={ROHAN} side={-1} hand={[-6, -112]} elbow={[-36, -96]} /><Arm look={ROHAN} side={1} hand={[6, -112]} elbow={[36, -96]} /></>} />
      </Place>
      {/* Papa stirs the dal */}
      <Place x={560} y={396} s={1.02}>
        <Person
          look={PAPA}
          right={null}
          over={
            <Move move="sick-stir">
              <path d="M78 -150 L96 -202" stroke="#8a5a2f" strokeWidth="6" strokeLinecap="round" />
              <Arm look={PAPA} side={1} hand={[80, -150]} elbow={[56, -106]} />
            </Move>
          }
        />
      </Place>
      {/* A close-up of Rohan's hands: soap, water, and the germs wash away */}
      <g fill="#38bdf8">
        <circle cx="222" cy="214" r="5" />
        <circle cx="240" cy="192" r="7" />
      </g>
      <Place x={330} y={118}>
        <Bubble r={84} color="#38bdf8">
          {/* Tap and water */}
          <path d="M-40 -76 H-6 Q8 -76 8 -62 V-56" stroke="#94a3b8" strokeWidth="10" fill="none" strokeLinecap="round" />
          <Move move="sick-shimmer">
            <rect x="3" y="-52" width="10" height="40" rx="5" fill={WATER} />
          </Move>
          {/* Two hands rubbing together */}
          <Move move="sick-rub">
            <g transform="scale(1.3)">
            {[-1, 1].map((side) => (
              <g key={side} transform={`translate(${side * 22} ${side === 1 ? 14 : 6}) scale(${-side} 1) rotate(${side === 1 ? -14 : 14})`}>
                {/* Arm comes in from the side, then the palm, four fingers and a thumb */}
                <rect x="10" y="-10" width="30" height="20" rx="9" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2" />
                {[-9, -3, 3, 9].map((fy, k) => (
                  <rect key={fy} x={-26 + (k === 0 || k === 3 ? 4 : 0)} y={fy - 3} width="26" height="7" rx="3.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
                ))}
                <ellipse cx="2" cy="0" rx="16" ry="14" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2" />
                <rect x="-10" y="-20" width="20" height="8" rx="4" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" transform="rotate(-20 0 -16)" />
              </g>
            ))}
            </g>
          </Move>
          {/* Soap foam */}
          <Appear at={0.5}>
            <g fill="#fff" stroke="#bae6fd" strokeWidth="1.5">
              <circle cx="-26" cy="-4" r="8" />
              <circle cx="-14" cy="-8" r="7" />
              <circle cx="20" cy="-2" r="8" />
              <circle cx="32" cy="6" r="6" />
              <circle cx="0" cy="18" r="6" />
            </g>
          </Appear>
          {/* Germs slide off and go down the drain */}
          {germs.map(([x, y, c], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <Step from={{ y: 0, opacity: 1, scale: 1 }} to={{ y: 56 - y, opacity: 0, scale: 0.5 }} at={1.2 + i * 0.45} dur={1.1} ease="easeIn">
                <Germ r={8} c={c} />
              </Step>
            </g>
          ))}
          {/* Bubbles rise in the close-up */}
          {[
            [-44, 0.2],
            [-20, 0.9],
            [30, 0.5],
            [48, 1.3],
          ].map(([x, d]) => (
            <g key={x} transform={`translate(${x} 30)`}>
              <Move move="sick-bubble" delay={d}>
                <Soap r={6} />
              </Move>
            </g>
          ))}
          <ellipse cx="0" cy="66" rx="22" ry="5" fill="#94a3b8" />
          <ellipse cx="0" cy="66" rx="8" ry="2.5" fill="#475569" />
        </Bubble>
      </Place>
    </Art>
  );
}

// ---------------- Scene 6: three days later, Amma is well ----------------

function SickSix() {
  const id = useUid();
  const page = (n: number) => (
    <g>
      <rect x="-46" y="-40" width="92" height="96" rx="6" fill="#fff" stroke="#94a3b8" strokeWidth="2.5" />
      <rect x="-46" y="-40" width="92" height="24" rx="6" fill="#ef4444" />
      <rect x="-46" y="-24" width="92" height="8" fill="#ef4444" />
      <text x="0" y="40" fontSize="48" fontWeight="800" fill="#334155" textAnchor="middle" fontFamily="'Baloo 2', system-ui, sans-serif">
        {n}
      </text>
    </g>
  );
  return (
    <Art label="Three days later, Amma is well again. The sun is bright, and Amma and Rohan hug by the window">
      <Room id={id} wall="#fff1d6" />
      <Window id={id} x={250} y={40} w={230} h={170} bright />
      {/* A calendar: the pages flip, one day, two days, three days */}
      <g transform="translate(690 110)">
        <circle cx="-22" cy="-44" r="5" fill="none" stroke="#475569" strokeWidth="3" />
        <circle cx="22" cy="-44" r="5" fill="none" stroke="#475569" strokeWidth="3" />
        {page(3)}
        <Step from={{ x: 0, y: 0, rotate: 0, opacity: 1 }} to={{ x: 40, y: -70, rotate: 24, opacity: 0 }} at={1.5} dur={0.8} ease="easeIn">
          {page(2)}
        </Step>
        <Step from={{ x: 0, y: 0, rotate: 0, opacity: 1 }} to={{ x: 40, y: -70, rotate: 24, opacity: 0 }} at={0.6} dur={0.8} ease="easeIn">
          {page(1)}
        </Step>
      </g>
      {/* The empty, neat bed */}
      <Place x={-150} y={335}>
        <Bed amma={false} />
      </Place>
      {/* A plant on the floor */}
      <g transform="translate(590 352)">
        <path d="M-22 -36 H22 L16 0 H-16 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="2.5" />
        <Move move="a-sway-slow">
          <path d="M0 -36 Q-26 -70 -10 -96 M0 -36 Q22 -66 14 -100 M0 -36 Q2 -80 0 -110" stroke="#16a34a" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="0" cy="-112" r="9" fill="#f472b6" />
          <circle cx="-10" cy="-98" r="7" fill="#facc15" />
          <circle cx="14" cy="-102" r="7" fill="#f472b6" />
        </Move>
      </g>
      {/* Amma, well again, standing by the window */}
      <Place x={350} y={380} s={1.04}>
        <Person look={AMMA} />
      </Place>
      {/* Rohan runs to her and they hug */}
      <Place x={420} y={386} s={0.74}>
        <Step from={{ x: 150 }} to={{ x: 0 }} at={2.2} dur={0.9} ease="easeOut">
          <Person look={ROHAN} left={null} over={<Swap at={3.0} a={<Arm look={ROHAN} side={-1} hand={[-30, -66]} />} b={<Arm look={ROHAN} side={-1} hand={[-74, -98]} elbow={[-46, -90]} />} />} />
        </Step>
      </Place>
      {/* Amma's arm goes round Rohan */}
      <Place x={350} y={380} s={1.04}>
        <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={3.0} dur={0.35}>
          <Arm look={AMMA} side={1} hand={[92, -82]} elbow={[60, -96]} />
        </Step>
      </Place>
      {/* Hearts float up */}
      {[
        [370, 196, 0],
        [400, 170, 0.6],
        [436, 200, 1.2],
      ].map(([x, y, d]) => (
        <Place key={x} x={x} y={y}>
          <Appear at={3.4 + d * 0.4}>
            <Heart delay={d} />
          </Appear>
        </Place>
      ))}
    </Art>
  );
}

export const SICK_ART: Record<string, ComponentType> = {
  "sick-1": SickOne,
  "sick-2": SickTwo,
  "sick-3": SickThree,
  "sick-4": SickFour,
  "sick-5": SickFive,
  "sick-6": SickSix,
};

export { Bed, Bottle, Glass, Person, ROHAN, SideTable, SmallThermo, Strip, Window, Zzz, Room };
