import { useId, type ComponentType, type ReactNode } from "react";
import { Art, Cloud, GROUND, H, Move, Place, Sun, Tree, W } from "./kit";
import { Appear, Draw, Step } from "./play";
import "./ice.css";

/**
 * Aarav's Ice Test.
 * No human faces: Aarav and Amma are always seen from behind.
 * Science: two ice cubes of the SAME size. Only the place changes (a fair test).
 * The cube in the hot sun melts fast into a puddle. The cube in the cool shade stays.
 */

// ---------------- Colours ----------------

const SKIN = "#b0714a";
const SKIN_LINE = "#7f4a2a";
const HAIR = "#2a1a14";
const HAIR_LINE = "#120a07";
const SHIRT = "#f97316";
const SHIRT_LINE = "#c2410c";
const SHORTS = "#2563eb";
const SHORTS_LINE = "#1e40af";
const SANDAL = "#a16207";
const SAREE = "#db2777";
const SAREE_LINE = "#9d174d";
const BORDER = "#fbbf24";
const BLOUSE = "#15803d";
const ICE = "#bfe9ff";
const ICE_LINE = "#4aa8d8";
const WATER = "#7cc8f0";

// ---------------- Aarav (seen from behind) ----------------

type Arm = "down" | "up" | "out" | "hold";
const AARAV_HAND: Record<Arm, [number, number]> = { down: [26, -54], up: [32, -142], out: [56, -82], hold: [44, -108] };

function AaravArm({ side, arm }: { side: -1 | 1; arm: Arm }) {
  const [hx, hy] = AARAV_HAND[arm];
  const x = hx * side;
  const sx = 17 * side;
  const sy = -95;
  const mx = sx + (x - sx) * 0.3;
  const my = sy + (hy - sy) * 0.3;
  return (
    <g>
      <path d={`M${sx} ${sy} L${x} ${hy}`} stroke={SKIN} strokeWidth="8" strokeLinecap="round" fill="none" />
      {/* A short sleeve */}
      <path d={`M${sx} ${sy} L${mx} ${my}`} stroke={SHIRT_LINE} strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d={`M${sx} ${sy} L${mx} ${my}`} stroke={SHIRT} strokeWidth="10" strokeLinecap="round" fill="none" />
      <circle cx={x} cy={hy} r="5.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
    </g>
  );
}

/** Aarav from behind: short black hair, an orange T-shirt, blue shorts. Feet at (0, 0). About 140 tall. */
function Aarav({ left = "down", right = "down", kneel, leftSlot, rightSlot }: { left?: Arm; right?: Arm; kneel?: boolean; leftSlot?: ReactNode; rightSlot?: ReactNode }) {
  const [lx, ly] = AARAV_HAND[left];
  const [rx, ry] = AARAV_HAND[right];
  return (
    <g>
      {kneel ? (
        <g>
          <ellipse cx="-11" cy="-4" rx="8" ry="5" fill={SANDAL} stroke="#713f12" strokeWidth="2" />
          <ellipse cx="11" cy="-4" rx="8" ry="5" fill={SANDAL} stroke="#713f12" strokeWidth="2" />
        </g>
      ) : (
        <g>
          <rect x="-13" y="-42" width="9" height="38" rx="4" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
          <rect x="4" y="-42" width="9" height="38" rx="4" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
          <ellipse cx="-9" cy="-4" rx="9" ry="5" fill={SANDAL} stroke="#713f12" strokeWidth="2" />
          <ellipse cx="9" cy="-4" rx="9" ry="5" fill={SANDAL} stroke="#713f12" strokeWidth="2" />
        </g>
      )}
      <g transform={kneel ? "translate(0 30)" : undefined}>
        <AaravArm side={-1} arm={left} />
        <AaravArm side={1} arm={right} />
        {/* Shorts */}
        <path d="M-21 -62 H21 L23 -38 H3 L0 -46 L-3 -38 H-23 Z" fill={SHORTS} stroke={SHORTS_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        {/* T-shirt with a white stripe */}
        <path d="M-19 -100 Q0 -105 19 -100 L23 -58 Q0 -53 -23 -58 Z" fill={SHIRT} stroke={SHIRT_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M-21 -78 Q0 -74 21 -78" stroke="#fff7ed" strokeWidth="6" fill="none" />
        <path d="M-12 -96 Q-4 -92 -3 -84" stroke="#fff" strokeWidth="3" fill="none" opacity="0.3" strokeLinecap="round" />
        {/* Neck, ears, and the back of his head */}
        <rect x="-5" y="-108" width="10" height="9" rx="3" fill={SKIN} />
        <ellipse cx="-18" cy="-121" rx="4" ry="6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
        <ellipse cx="18" cy="-121" rx="4" ry="6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
        <circle cx="0" cy="-122" r="18" fill={SKIN} />
        <path d="M-19 -121 Q-21 -144 0 -142 Q21 -144 19 -121 Q17 -108 0 -107 Q-17 -108 -19 -121 Z" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
        <path d="M-4 -141 q4 -7 10 -3" stroke={HAIR} strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx="-7" cy="-134" rx="6" ry="2.6" fill="#fff" opacity="0.22" />
        {leftSlot ? <g transform={`translate(${-lx} ${ly})`}>{leftSlot}</g> : null}
        {rightSlot ? <g transform={`translate(${rx} ${ry})`}>{rightSlot}</g> : null}
      </g>
    </g>
  );
}

// ---------------- Amma (seen from behind) ----------------

type AmmaArm = "down" | "point" | "clap";
const AMMA_HAND: Record<AmmaArm, [number, number]> = { down: [32, -84], point: [74, -150], clap: [7, -224] };

function AmmaArm({ side, arm }: { side: -1 | 1; arm: AmmaArm }) {
  const [hx, hy] = AMMA_HAND[arm];
  const x = hx * side;
  const sx = 22 * side;
  const sy = -146;
  if (arm === "clap") {
    // Elbows out, hands meet over her head.
    const ex = 44 * side;
    const ey = -188;
    return (
      <g>
        <path d={`M${sx} ${sy} L${ex} ${ey} L${x} ${hy}`} stroke={SKIN} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx={ex + (x - ex) * 0.75} cy={ey + (hy - ey) * 0.75} r="5.5" fill="none" stroke="#22c55e" strokeWidth="2.5" />
        <circle cx={x} cy={hy} r="6.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      </g>
    );
  }
  return (
    <g>
      <path d={`M${sx} ${sy} L${x} ${hy}`} stroke={SKIN} strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* Green bangles */}
      <circle cx={sx + (x - sx) * 0.82} cy={sy + (hy - sy) * 0.82} r="5.5" fill="none" stroke="#22c55e" strokeWidth="2.5" />
      <circle cx={x} cy={hy} r="6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
    </g>
  );
}

/** Amma from behind: a long braid, a pink saree with a gold border. Feet at (0, 0). About 200 tall. */
function Amma({ left = "down", right = "down", clap }: { left?: AmmaArm; right?: AmmaArm; clap?: boolean }) {
  return (
    <g>
      {clap ? (
        <>
          <Step from={{ rotate: 0 }} to={{ rotate: -10 }} loop dur={0.28} at={0.6} origin="100% 100%">
            <AmmaArm side={-1} arm="clap" />
          </Step>
          <Step from={{ rotate: 0 }} to={{ rotate: 10 }} loop dur={0.28} at={0.6} origin="0% 100%">
            <AmmaArm side={1} arm="clap" />
          </Step>
        </>
      ) : (
        <>
          <AmmaArm side={-1} arm={left} />
          <AmmaArm side={1} arm={right} />
        </>
      )}
      {/* Saree skirt with pleats and a gold border */}
      <path d="M-24 -112 Q0 -116 24 -112 L36 -6 Q0 2 -36 -6 Z" fill={SAREE} stroke={SAREE_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-35 -16 Q0 -8 35 -16 L36 -6 Q0 2 -36 -6 Z" fill={BORDER} stroke="#b45309" strokeWidth="1.5" />
      <path d="M-10 -108 L-14 -16 M2 -110 L2 -14 M14 -108 L18 -16" stroke={SAREE_LINE} strokeWidth="1.5" opacity="0.45" />
      {/* Blouse */}
      <path d="M-22 -150 Q0 -156 22 -150 L23 -122 Q0 -118 -23 -122 Z" fill={BLOUSE} stroke="#14532d" strokeWidth="2" />
      <rect x="-23" y="-123" width="46" height="10" fill={SKIN} />
      {/* The pallu: the end of the saree over her left shoulder and down her back */}
      <path d="M-26 -152 Q-6 -150 10 -128 Q26 -104 30 -78 L12 -70 Q8 -98 -8 -116 Q-20 -130 -28 -132 Z" fill={SAREE} stroke={SAREE_LINE} strokeWidth="2" strokeLinejoin="round" />
      <path d="M30 -78 L12 -70" stroke={BORDER} strokeWidth="5" strokeLinecap="round" />
      <path d="M-4 -136 Q8 -122 16 -100" stroke="#fff" strokeWidth="3" fill="none" opacity="0.25" strokeLinecap="round" />
      {/* Neck, ears, the back of her head, and a long braid */}
      <rect x="-6" y="-162" width="12" height="12" rx="4" fill={SKIN} />
      <ellipse cx="-19" cy="-174" rx="4" ry="6.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <ellipse cx="19" cy="-174" rx="4" ry="6.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <circle cx="0" cy="-176" r="19" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
      <path d="M0 -194 V-160" stroke="#4a3328" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="-7" cy="-187" rx="6" ry="3" fill="#fff" opacity="0.2" />
      <g fill={HAIR} stroke={HAIR_LINE} strokeWidth="1.5">
        {[-156, -146, -136, -126, -116].map((y, i) => (
          <ellipse key={y} cx={i % 2 ? 1.5 : -1.5} cy={y} rx={7 - i * 0.6} ry="6" />
        ))}
      </g>
      <circle cx="0" cy="-108" r="3.5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.2" />
      <path d="M-3 -106 L-4 -98 M3 -106 L4 -98" stroke={HAIR} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

// ---------------- Ice, water, sun, shade ----------------

/** An ice cube. Bottom middle at (0, 0). About 40 wide and 40 tall. */
function IceCube({ mist = true }: { mist?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`icef${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ecfaff" />
          <stop offset="0.55" stopColor={ICE} />
          <stop offset="1" stopColor="#8fd3f4" />
        </linearGradient>
      </defs>
      {/* Top face */}
      <path d="M-18 -34 L-8 -42 H24 L14 -34 Z" fill="#f2fbff" stroke={ICE_LINE} strokeWidth="2" strokeLinejoin="round" />
      {/* Side face */}
      <path d="M14 -34 L24 -42 V-8 L14 0 Z" fill="#9fd8f5" stroke={ICE_LINE} strokeWidth="2" strokeLinejoin="round" />
      {/* Front face */}
      <rect x="-18" y="-34" width="32" height="34" rx="4" fill={`url(#icef${id})`} stroke={ICE_LINE} strokeWidth="2" />
      <path d="M-13 -28 V-12" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      <path d="M-6 -28 V-23" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <g transform="translate(6 -26)">
        <Move move="ice-glint">
          <path d="M0 -6 Q1 -1 6 0 Q1 1 0 6 Q-1 1 -6 0 Q-1 -1 0 -6 Z" fill="#fff" />
        </Move>
      </g>
      {mist ? <Mist /> : null}
    </g>
  );
}

/** Cold mist curling up off the ice. */
function Mist({ y = -46 }: { y?: number }) {
  return (
    <g transform={`translate(0 ${y})`}>
      {[
        [-8, 0],
        [4, -1],
        [14, -2],
      ].map(([x, d]) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <Move move="ice-mist" delay={d}>
            <path d="M0 0 q-5 -6 0 -12 q5 -6 0 -12" stroke="#e0f4ff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </Move>
        </g>
      ))}
    </g>
  );
}

/** A puddle of water. Middle at (0, 0). */
function Puddle({ w = 56 }: { w?: number }) {
  return (
    <g>
      <path d={`M${-w} 0 Q${-w} ${-w * 0.2} ${-w * 0.5} ${-w * 0.22} Q0 ${-w * 0.3} ${w * 0.55} ${-w * 0.2} Q${w} ${-w * 0.16} ${w} 0 Q${w * 0.9} ${w * 0.2} ${w * 0.2} ${w * 0.2} Q${-w * 0.4} ${w * 0.26} ${-w * 0.8} ${w * 0.16} Q${-w} ${w * 0.1} ${-w} 0 Z`} fill={WATER} stroke="#3b9bd1" strokeWidth="2" opacity="0.9" />
      <ellipse cx={-w * 0.3} cy={-w * 0.06} rx={w * 0.28} ry={w * 0.05} fill="#fff" opacity="0.6" />
      <Move move="ice-ripple">
        <ellipse cx={w * 0.2} cy="0" rx={w * 0.35} ry={w * 0.08} fill="none" stroke="#fff" strokeWidth="2" />
      </Move>
    </g>
  );
}

/** Wavy hot-air lines over a sunny spot. Bottom middle at (0, 0). */
function Shimmer() {
  return (
    <g>
      {[-30, 0, 30].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <Move move="ice-shimmer" delay={-i * 0.5}>
            <path d="M0 0 q-6 -10 0 -20 q6 -10 0 -20 q-6 -10 0 -20" stroke="#fb923c" strokeWidth="3" fill="none" strokeLinecap="round" />
          </Move>
        </g>
      ))}
    </g>
  );
}

/** The sun with a soft, pulsing glow. */
function HotSun({ x, y }: { x: number; y: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <radialGradient id={`icesun${id}`}>
          <stop offset="0" stopColor="#fff3b0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffd95e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={`translate(${x} ${y})`}>
        <Move move="ice-glow">
          <circle r="96" fill={`url(#icesun${id})`} />
        </Move>
      </g>
      <Sun x={x} y={y} />
    </g>
  );
}

/** Sky, hills and grass of the garden, with a warm sunny patch and a cool shady patch. */
function Garden({ hot = 230, shade = 620 }: { hot?: number; shade?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`icesky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fcdfc" />
          <stop offset="1" stopColor="#fff4d6" />
        </linearGradient>
        <linearGradient id={`icegrass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd16a" />
          <stop offset="1" stopColor="#5fae45" />
        </linearGradient>
        <radialGradient id={`icewarm${id}`}>
          <stop offset="0" stopColor="#ffe066" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffe066" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#icesky${id})`} />
      <Cloud x={380} y={60} s={0.8} delay={-3} />
      <Cloud x={700} y={40} s={0.6} delay={-8} />
      <path d="M0 250 Q120 190 260 232 T520 220 T800 230 V400 H0 Z" fill="#b8e39a" />
      <path d="M0 274 Q160 225 330 264 T640 254 T800 266 V400 H0 Z" fill="#a3d982" />
      <path d={`M0 ${GROUND - 14} Q200 ${GROUND - 30} 400 ${GROUND - 16} T800 ${GROUND - 18} V400 H0 Z`} fill={`url(#icegrass${id})`} />
      {/* Warm, sunny patch */}
      <ellipse cx={hot} cy={GROUND + 22} rx="170" ry="60" fill={`url(#icewarm${id})`} />
      {/* Cool shade under the tree */}
      <ellipse cx={shade} cy={GROUND + 24} rx="150" ry="34" fill="#2f5a1f" opacity="0.32" />
      <ellipse cx={shade} cy={GROUND + 24} rx="110" ry="22" fill="#24491a" opacity="0.18" />
      {/* A few flowers */}
      {[
        [40, 372, "#ff7aa8"],
        [120, 390, "#ffd23f"],
        [470, 384, "#ffffff"],
        [770, 372, "#ff7aa8"],
      ].map(([x, y, c]) => (
        <g key={`${x}`} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx="0" cy="-5" r="4.5" fill={c as string} transform={`rotate(${r})`} />
          ))}
          <circle r="3.5" fill="#f59e0b" />
        </g>
      ))}
    </g>
  );
}

/** The big shady tree. Its trunk stands at (x, y). */
function ShadyTree({ x }: { x: number }) {
  return <Tree x={x} y={GROUND - 4} s={1.7} delay={-1} />;
}

/** A pop-up badge: a green tick in a white circle. */
function Tick() {
  return (
    <g>
      <circle r="26" fill="#fff" stroke="#16a34a" strokeWidth="4" />
      <path d="M-12 1 L-3 10 L13 -9" stroke="#16a34a" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Star({ r = 10, color = "#facc15" }: { r?: number; color?: string }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`;
  }).join(" ");
  return <polygon points={pts} fill={color} stroke="#d97706" strokeWidth="1.5" strokeLinejoin="round" />;
}

// ---------------- Scenes ----------------

/** A steel plate with two ice cubes on it. Middle of the plate at (0, 0). */
function PlateOfIce() {
  return (
    <g>
      <g transform="translate(-14 -2) scale(0.62)">
        <IceCube />
      </g>
      <g transform="translate(14 -2) scale(0.62)">
        <IceCube />
      </g>
      <ellipse cx="0" cy="0" rx="34" ry="7" fill="#d7dee6" stroke="#7b8794" strokeWidth="2" />
      <ellipse cx="-8" cy="-1" rx="14" ry="2" fill="#fff" opacity="0.7" />
    </g>
  );
}

/** 1. At home: Aarav has two ice cubes. Which will melt first? */
function Question() {
  const id = useId().replace(/:/g, "");
  return (
    <Art label="At home, Aarav holds up a plate with two ice cubes and wonders which will melt first, while Amma stands beside him">
      <defs>
        <linearGradient id={`icewin${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc4f2" />
          <stop offset="1" stopColor="#e9f7ff" />
        </linearGradient>
        <clipPath id={`iceclip${id}`}>
          <rect x="60" y="70" width="190" height="150" />
        </clipPath>
      </defs>
      {/* Wall and floor */}
      <rect width={W} height="300" fill="#fdf1dc" />
      <rect y="300" width={W} height="100" fill="#d9a46b" />
      <rect y="292" width={W} height="10" fill="#b07a45" />
      {[332, 366].map((y) => (
        <path key={y} d={`M0 ${y} H${W}`} stroke="#b9844f" strokeWidth="2" opacity="0.6" />
      ))}
      {/* Window: a sunny garden with a tree outside */}
      <g clipPath={`url(#iceclip${id})`}>
        <rect x="60" y="70" width="190" height="150" fill={`url(#icewin${id})`} />
        <Sun x={100} y={110} />
        <path d="M60 190 Q150 170 250 186 V220 H60 Z" fill="#a8db88" />
        <Tree x={205} y={196} s={0.55} />
      </g>
      <rect x="60" y="70" width="190" height="150" fill="none" stroke="#fff" strokeWidth="9" />
      <path d="M155 70 V220 M60 145 H250" stroke="#fff" strokeWidth="6" />
      <rect x="46" y="220" width="218" height="12" rx="3" fill="#e9cfa0" stroke="#b9844f" strokeWidth="2" />
      {/* The fridge the ice came from */}
      <g transform="translate(690 300)">
        <rect x="-62" y="-236" width="124" height="236" rx="14" fill="#eef4f8" stroke="#94a3b8" strokeWidth="3" />
        <path d="M-62 -150 H62" stroke="#94a3b8" strokeWidth="3" />
        <rect x="40" y="-212" width="8" height="40" rx="4" fill="#94a3b8" />
        <rect x="40" y="-130" width="8" height="56" rx="4" fill="#94a3b8" />
        <circle cx="-30" cy="-200" r="8" fill="#f87171" />
        <rect x="-24" y="-120" width="22" height="16" rx="3" fill="#fde047" transform="rotate(-8 -13 -112)" />
        <g transform="translate(-20 -186)">
          <Move move="ice-glint" delay={-1}>
            <path d="M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7 Z" fill="#bfe9ff" />
          </Move>
        </g>
      </g>
      {/* Amma */}
      <Place x={520} y={350} s={1.02}>
        <ellipse cx="0" cy="2" rx="46" ry="7" fill="#7a4a22" opacity="0.25" />
        <Amma />
      </Place>
      {/* Aarav holds up the plate */}
      <Place x={340} y={356}>
        <ellipse cx="0" cy="2" rx="32" ry="6" fill="#7a4a22" opacity="0.25" />
        <Move move="a-breathe">
          <Aarav
            left="down"
            right="hold"
            rightSlot={
              <Step from={{ y: 40, opacity: 0 }} to={{ y: 0, opacity: 1 }} at={0.2} dur={0.8} ease="backOut">
                <g transform="translate(6 -8)">
                  <PlateOfIce />
                </g>
              </Step>
            }
          />
        </Move>
      </Place>
      {/* "Which one will melt first?" */}
      <g transform="translate(290 150)">
        <Appear at={1.1} dur={0.5}>
          <Move move="ice-bob">
            <circle r="26" fill="#fff" stroke="#38bdf8" strokeWidth="4" />
            <text y="13" textAnchor="middle" fontSize="38" fontWeight="900" fill="#0284c7">
              ?
            </text>
          </Move>
        </Appear>
      </g>
      {/* Amma's idea: one cube in the sun, one in the shade */}
      <g transform="translate(450 70)">
        <Appear at={2.2} dur={0.6}>
          <circle cx="66" cy="68" r="6" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="58" cy="52" r="9" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="0" y="-46" width="170" height="86" rx="40" fill="#fff" stroke="#cbd5e1" strokeWidth="3" />
          {/* A little sun over a cube */}
          <g transform="translate(46 -8)">
            <circle r="12" fill="#ffd95e" stroke="#f6b733" strokeWidth="2.5" />
            {Array.from({ length: 8 }, (_, i) => (
              <rect key={i} x="-2" y="-21" width="4" height="6" rx="2" fill="#ffc94a" transform={`rotate(${i * 45})`} />
            ))}
            <g transform="translate(0 36) scale(0.45)">
              <IceCube mist={false} />
            </g>
          </g>
          <path d="M85 -26 V26" stroke="#e2e8f0" strokeWidth="3" strokeDasharray="5 5" />
          {/* A little tree over a cube */}
          <g transform="translate(126 6)">
            <rect x="-3" y="-8" width="6" height="12" fill="#8b5a2b" />
            <circle cx="0" cy="-18" r="14" fill="#5cae45" />
            <ellipse cx="0" cy="22" rx="22" ry="5" fill="#2f5a1f" opacity="0.3" />
            <g transform="translate(0 22) scale(0.45)">
              <IceCube mist={false} />
            </g>
          </g>
        </Appear>
      </g>
    </Art>
  );
}

/** 2. In the garden: one cube in the hot sun, one in the cool shade. Same size. */
function Place2() {
  const sunX = 220;
  const shadeX = 610;
  return (
    <Art label="In the garden, Aarav puts one ice cube in the hot sun and the other in the cool shade of a tree. Both cubes are the same size">
      <Garden hot={sunX} shade={shadeX} />
      <HotSun x={110} y={80} />
      <ShadyTree x={660} />
      {/* Sun rays reach down to the sunny cube */}
      <Draw d={`M140 120 L${sunX - 14} ${GROUND - 20}`} stroke="#fbbf24" width={5} at={2.6} dur={0.7} opacity={0.75} />
      <Draw d={`M156 112 L${sunX + 10} ${GROUND - 24}`} stroke="#fbbf24" width={5} at={2.75} dur={0.7} opacity={0.75} />
      <Draw d={`M168 98 L${sunX + 34} ${GROUND - 20}`} stroke="#fbbf24" width={5} at={2.9} dur={0.7} opacity={0.75} />
      <g transform={`translate(${sunX} ${GROUND - 40})`}>
        <Appear at={3.3}>
          <Shimmer />
        </Appear>
      </g>
      {/* Same size: a dotted line across both tops */}
      <g>
        <Appear at={2.1}>
          <path d={`M${sunX - 34} ${GROUND + 22 - 54} H${shadeX + 34}`} stroke="#0ea5e9" strokeWidth="3" strokeDasharray="7 7" strokeLinecap="round" />
          <g transform={`translate(${(sunX + shadeX) / 2 + 80} ${GROUND + 22 - 70})`}>
            <rect x="-22" y="-14" width="44" height="28" rx="10" fill="#fff" stroke="#0ea5e9" strokeWidth="3" />
            <path d="M-10 -4 H10 M-10 5 H10" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
          </g>
        </Appear>
      </g>
      {/* The two cubes drop into place */}
      <Place x={sunX} y={GROUND + 22} s={1.3}>
        <Step from={{ y: -60, opacity: 0 }} to={{ y: 0, opacity: 1 }} at={0.5} dur={0.6} ease="backOut">
          <IceCube />
        </Step>
      </Place>
      <Place x={shadeX} y={GROUND + 22} s={1.3}>
        <Step from={{ y: -60, opacity: 0 }} to={{ y: 0, opacity: 1 }} at={1.3} dur={0.6} ease="backOut">
          <IceCube />
        </Step>
      </Place>
      {/* Aarav kneels between them and points to both */}
      <Place x={410} y={GROUND + 52}>
        <ellipse cx="0" cy="0" rx="34" ry="6" fill="#2f5a1f" opacity="0.22" />
        <Step from={{ rotate: -4 }} to={{ rotate: 4 }} at={0.5} dur={1.2} loop origin="50% 100%">
          <Aarav kneel left="out" right="out" />
        </Step>
      </Place>
    </Art>
  );
}

/** 3. The ice in the sun gets small fast and turns into a puddle. */
function Melting() {
  const sunX = 250;
  const shadeX = 620;
  return (
    <Art label="Aarav waits and watches. The ice cube in the sun gets smaller and smaller and becomes a puddle of water, while the cube in the shade stays">
      <Garden hot={sunX} shade={shadeX} />
      <HotSun x={110} y={80} />
      <ShadyTree x={670} />
      {/* A clock: time goes by */}
      <g transform="translate(420 82)">
        <circle r="30" fill="#fff" stroke="#64748b" strokeWidth="4" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="-1.5" y="-26" width="3" height="5" fill="#94a3b8" transform={`rotate(${i * 30})`} />
        ))}
        <Step from={{ rotate: 0 }} to={{ rotate: 300 }} at={0.4} dur={4} ease="linear" origin="50% 100%">
          <path d="M0 0 V-20" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        </Step>
        <path d="M0 0 L10 6" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        <circle r="3.5" fill="#334155" />
      </g>
      {/* Puddle grows under the sunny cube */}
      <g transform={`translate(${sunX} ${GROUND + 24})`}>
        <Step from={{ scale: 0.15, opacity: 0.4 }} to={{ scale: 1, opacity: 1 }} at={0.5} dur={3.8} ease="easeIn">
          <Puddle w={62} />
        </Step>
      </g>
      <g transform={`translate(${sunX} ${GROUND - 34})`}>
        <Shimmer />
      </g>
      {/* The sunny cube shrinks, then is gone */}
      <Place x={sunX} y={GROUND + 22} s={1.3}>
        <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={3.9} dur={0.6}>
          <Step from={{ scale: 1 }} to={{ scale: 0.18 }} at={0.5} dur={3.6} ease="easeIn" origin="50% 100%">
            <IceCube mist={false} />
            {/* Drips running off */}
            {[-14, 20].map((x, i) => (
              <g key={x} transform={`translate(${x} -10)`}>
                <Move move="ice-fall" delay={i * 0.6}>
                  <path d="M0 -4 Q4 2 0 5 Q-4 2 0 -4 Z" fill={WATER} stroke="#3b9bd1" strokeWidth="1" />
                </Move>
              </g>
            ))}
          </Step>
        </Step>
      </Place>
      {/* The shady cube stays */}
      <Place x={shadeX} y={GROUND + 22} s={1.3}>
        <IceCube />
      </Place>
      {/* Aarav kneels and leans in to watch */}
      <Place x={420} y={GROUND + 56}>
        <ellipse cx="0" cy="0" rx="34" ry="6" fill="#2f5a1f" opacity="0.22" />
        <Step from={{ rotate: 0 }} to={{ rotate: -12 }} at={0.6} dur={1} origin="50% 100%">
          <Aarav kneel left="down" right="down" />
        </Step>
      </Place>
    </Art>
  );
}

/** 4. The shade cube is still there. Heat makes ice melt faster! Amma claps. */
function FairTest() {
  const puddleX = 270;
  const shadeX = 620;
  return (
    <Art label="The ice in the shade is still there next to the sunny puddle. Aarav jumps for joy and Amma claps">
      <Garden hot={puddleX} shade={shadeX} />
      <HotSun x={110} y={80} />
      <ShadyTree x={670} />
      <g transform={`translate(${puddleX} ${GROUND + 26})`}>
        <Puddle w={66} />
      </g>
      {/* The shady cube: still here, just a tiny drip */}
      <Place x={shadeX} y={GROUND + 22} s={1.25}>
        <ellipse cx="2" cy="1" rx="26" ry="5" fill={WATER} opacity="0.7" />
        <IceCube />
        <g transform="translate(20 -12)">
          <Move move="ice-fall" delay={0.4}>
            <path d="M0 -4 Q4 2 0 5 Q-4 2 0 -4 Z" fill={WATER} stroke="#3b9bd1" strokeWidth="1" />
          </Move>
        </g>
      </Place>
      <g transform={`translate(${shadeX + 4} ${GROUND - 70})`}>
        <Appear at={0.8} dur={0.6}>
          <Move move="ice-bob">
            <Tick />
          </Move>
        </Appear>
      </g>
      {/* Little stars pop around the tick */}
      {[
        [shadeX - 50, GROUND - 92, 1.3],
        [shadeX + 58, GROUND - 100, 1.5],
        [shadeX + 44, GROUND - 40, 1.7],
      ].map(([x, y, at], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <Appear at={at}>
            <Move move="ice-glint" delay={-i * 0.7}>
              <Star r={10} />
            </Move>
          </Appear>
        </g>
      ))}
      {/* Amma claps */}
      <Place x={110} y={GROUND + 40} s={0.95}>
        <ellipse cx="0" cy="2" rx="42" ry="7" fill="#2f5a1f" opacity="0.22" />
        <Amma clap />
      </Place>
      {/* Aarav jumps for joy */}
      <Place x={430} y={GROUND + 50}>
        <ellipse cx="0" cy="2" rx="30" ry="5" fill="#2f5a1f" opacity="0.22" />
        <Step from={{ y: 0 }} to={{ y: -28 }} at={0.3} dur={0.36} loop rest={0.1} ease="easeOut">
          <Aarav left="up" right="up" />
        </Step>
      </Place>
    </Art>
  );
}

export const ICE_ART: Record<string, ComponentType> = {
  "ice-1": Question,
  "ice-2": Place2,
  "ice-3": Melting,
  "ice-4": FairTest,
};

export { Aarav, IceCube, Puddle, Shimmer, HotSun };
