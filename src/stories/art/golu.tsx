import { useId, type ComponentType, type ReactNode } from "react";
import { Art, Cloud, Heart, Move, Place, Sun } from "./kit";
import { Appear, Step } from "./play";
import "./golu.css";

/**
 * Golu and Bunty Say Sorry.
 * Golu is a big, friendly grey elephant. Bunty is a small brown monkey.
 * They are animals, so they have friendly faces. The quarrel stays mild.
 * The river flows to the right, so the lost mango floats to the right.
 */

/** Where Golu and Bunty stand on the near bank. */
const G = 360;

// ---------------- Colours ----------------

const E_SKIN = "#a9b0bc";
const E_DARK = "#8b939f";
const E_EAR = "#9ba3af";
const E_LINE = "#4b5563";
const E_PINK = "#f4b6c6";

const M_FUR = "#9a5b2c";
const M_DARK = "#7a4520";
const M_LINE = "#4a2a12";
const M_FACE = "#f0c9a0";

const INK = "#3a2e39";

export type Mood = "happy" | "laugh" | "cross" | "sad";

// ---------------- Helpers ----------------

/** At time `at`, fade out `a` and fade in `b`. */
export function Swap({ at, a, b, dur = 0.4 }: { at: number; a: ReactNode; b: ReactNode; dur?: number }) {
  return (
    <>
      <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={at} dur={dur}>
        {a}
      </Step>
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={at} dur={dur}>
        {b}
      </Step>
    </>
  );
}

/** A ripe mango, middle on (0, 0). */
export function Mango({ s = 1, bite }: { s?: number; bite?: boolean }) {
  return (
    <g transform={`scale(${s})`}>
      <path d="M3 -12 l2 -7" stroke="#6b3f1a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M5 -17 q12 -8 19 1 q-11 5 -19 -1 z" fill="#34a853" stroke="#1f7a3a" strokeWidth="1.4" />
      <ellipse cx="0" cy="0" rx="16" ry="12.5" fill="#fbbf24" stroke="#c2410c" strokeWidth="2" transform="rotate(-18)" />
      <ellipse cx="6" cy="3" rx="8" ry="6" fill="#fb923c" opacity="0.6" />
      <ellipse cx="-6" cy="-4" rx="5" ry="3" fill="#fff" opacity="0.55" />
      {bite && <circle cx="14" cy="-5" r="6" fill="#fde68a" stroke="#c2410c" strokeWidth="1.5" />}
    </g>
  );
}

/** A speech bubble. The tail points down to the left or right. Middle on (x, y). */
export function Bubble({ x, y, text, w = 120, tail = "left" }: { x: number; y: number; text: string; w?: number; tail?: "left" | "right" }) {
  const t = tail === "left" ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${t * (w / 2 - 34)} 14 L${t * (w / 2 - 6)} 38 L${t * (w / 2 - 14)} 12 Z`} fill="#fff" stroke={E_LINE} strokeWidth="3" strokeLinejoin="round" />
      <rect x={-w / 2} y={-24} width={w} height={42} rx={20} fill="#fff" stroke={E_LINE} strokeWidth="3" />
      <path d={`M${t * (w / 2 - 33)} 16 L${t * (w / 2 - 15)} 16`} stroke="#fff" strokeWidth="5" />
      <text x="0" y="5" textAnchor="middle" fontSize="21" fontWeight="800" fill="#374151">
        {text}
      </text>
    </g>
  );
}

/** A yellow "!" mark. */
function Bang() {
  return (
    <Move move="golu-pop">
      <circle r="17" fill="#fde047" stroke="#ca8a04" strokeWidth="3" />
      <rect x="-3" y="-11" width="6" height="14" rx="3" fill="#b45309" />
      <circle cy="8" r="3.2" fill="#b45309" />
    </Move>
  );
}

/** Laughing "Ha ha!" letters. */
function HaHa({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="golu-laugh" delay={delay}>
        <text x="0" y="0" textAnchor="middle" fontSize="24" fontWeight="900" fill="#f97316" stroke="#fff" strokeWidth="5" paintOrder="stroke" transform="rotate(-8)">
          Ha ha!
        </text>
      </Move>
    </g>
  );
}

/** A small grey cloud that hangs over someone who feels sad. */
function GreyCloud() {
  return (
    <Move move="golu-hover">
      <g fill="#9ca3af">
        <circle cx="-26" cy="6" r="17" />
        <circle cx="0" cy="-6" r="23" />
        <circle cx="26" cy="6" r="17" />
        <rect x="-42" y="4" width="84" height="18" rx="9" />
      </g>
      <ellipse cx="-6" cy="-14" rx="10" ry="5" fill="#fff" opacity="0.25" />
    </Move>
  );
}

/** Water rings where something drops in. */
function Ripples({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke="#e0f4ff" strokeWidth="3">
      {[0, 0.55, 1.1].map((d) => (
        <Move key={d} move="golu-ripple" delay={d}>
          <ellipse rx="30" ry="7" />
        </Move>
      ))}
    </g>
  );
}

// ---------------- The riverside ----------------

/** Sky, far hills, the river (flowing right), and the near grass bank. */
export function Riverside({ dim, sun = true, sunAt }: { dim?: boolean; sun?: boolean; sunAt?: number }) {
  const id = useId().replace(/:/g, "");
  const xs = Array.from({ length: 11 }, (_, i) => -100 + i * 100);
  return (
    <g>
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dim ? "#aebdcc" : "#8fd3ff"} />
          <stop offset="1" stopColor={dim ? "#e3e9f0" : "#e6f6ff"} />
        </linearGradient>
        <linearGradient id={`water${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6cc4ee" />
          <stop offset="1" stopColor="#3b9bd4" />
        </linearGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dim ? "#86c067" : "#8fd16a"} />
          <stop offset="1" stopColor={dim ? "#5a9a43" : "#5fae45"} />
        </linearGradient>
      </defs>
      <rect width="800" height="400" fill={`url(#sky${id})`} />
      {sun && sunAt === undefined && <Sun x={710} y={72} />}
      {sun && sunAt !== undefined && (
        <Place x={710} y={72}>
          <Step from={{ y: 150 }} to={{ y: 0 }} at={sunAt} dur={1.4} ease="easeOut">
            <Sun x={0} y={0} />
          </Step>
        </Place>
      )}
      {!dim && (
        <>
          <Cloud x={320} y={66} s={0.9} />
          <Cloud x={560} y={44} s={0.65} delay={-5} />
        </>
      )}
      <path d="M0 220 Q140 160 300 205 T600 192 T800 204 V260 H0 Z" fill={dim ? "#a9cf92" : "#b8e39a"} />
      <path d="M0 236 Q200 226 400 234 T800 232 V262 H0 Z" fill={dim ? "#7fb862" : "#8fd16a"} />
      {/* The river */}
      <rect x="0" y="244" width="800" height="54" fill={`url(#water${id})`} />
      <Move move="golu-flow">
        <g stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6">
          {xs.map((x) => (
            <path key={`a${x}`} d={`M${x} 256 q10 -5 20 0 t20 0`} />
          ))}
          {xs.map((x) => (
            <path key={`b${x}`} d={`M${x + 50} 272 q12 -5 24 0 t24 0`} />
          ))}
          {xs.map((x) => (
            <path key={`c${x}`} d={`M${x + 20} 288 q10 -4 20 0`} />
          ))}
        </g>
      </Move>
      {/* The near bank */}
      <path d="M0 294 Q200 284 400 292 T800 290 V400 H0 Z" fill={`url(#grass${id})`} />
      {/* Reeds and flowers */}
      {[30, 770].map((x) => (
        <g key={x} stroke="#3f8f35" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d={`M${x} 300 q-4 -30 -10 -44`} />
          <path d={`M${x + 8} 300 q2 -34 6 -50`} />
          <path d={`M${x + 16} 300 q6 -24 14 -36`} />
        </g>
      ))}
      {(
        [
          [80, 378, "#ff7aa8"],
          [330, 388, "#ffd23f"],
          [640, 384, "#ffffff"],
          [745, 362, "#ff7aa8"],
        ] as const
      ).map(([x, y, c]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx="0" cy="-6" r="5" fill={c} transform={`rotate(${r})`} />
          ))}
          <circle r="4" fill="#f59e0b" />
        </g>
      ))}
    </g>
  );
}

/** A mango tree. Its base is on (0, 0). The branch goes left, to about (-120, -128). */
export function MangoTree({ fruits = [] }: { fruits?: [number, number][] }) {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="60" ry="9" fill="#2f5a1f" opacity="0.2" />
      <path d="M-22 0 Q-12 -80 -16 -170 L16 -170 Q12 -80 24 0 Z" fill="#8b5a2b" stroke="#5a3312" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-4 -20 q-4 -40 0 -80" stroke="#6b3f1a" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
      <path d="M-10 -118 Q-60 -134 -124 -128" stroke="#5a3312" strokeWidth="15" strokeLinecap="round" fill="none" />
      <path d="M-10 -118 Q-60 -134 -124 -128" stroke="#8b5a2b" strokeWidth="10" strokeLinecap="round" fill="none" />
      <Move move="a-sway-slow">
        <g transform="translate(0 -6)">
          <circle cx="-70" cy="-190" r="50" fill="#3f8f35" />
          <circle cx="66" cy="-192" r="54" fill="#3f8f35" />
          <circle cx="-30" cy="-236" r="60" fill="#4fa03f" />
          <circle cx="36" cy="-240" r="58" fill="#4fa03f" />
          <circle cx="0" cy="-196" r="58" fill="#5cb349" />
          <circle cx="-26" cy="-262" r="16" fill="#fff" opacity="0.15" />
        </g>
      </Move>
      {fruits.map(([x, y]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
          <Mango s={0.8} />
        </g>
      ))}
    </g>
  );
}

/** A round rock to sit on. Its base is on (0, 0). */
function Rock() {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="44" ry="8" fill="#2f5a1f" opacity="0.2" />
      <path d="M-40 0 Q-44 -30 -10 -34 Q30 -38 40 -12 Q42 0 40 0 Z" fill="#a8a29e" stroke="#57534e" strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="-12" cy="-24" rx="12" ry="5" fill="#fff" opacity="0.3" />
    </g>
  );
}

// ---------------- Golu the elephant ----------------

export type Trunk = "down" | "up" | "low" | "reach" | "hold";

const TRUNKS: Record<Trunk, string> = {
  down: "M104 -128 Q126 -96 118 -60 Q114 -34 130 -32",
  up: "M104 -130 Q140 -132 146 -162 Q150 -184 162 -190",
  low: "M104 -126 Q140 -106 166 -76 Q184 -56 204 -54",
  reach: "M104 -126 Q142 -100 162 -62 Q176 -30 196 -26",
  hold: "M104 -126 Q138 -110 128 -88 Q118 -72 102 -82",
};

function GoluTrunk({ trunk }: { trunk: Trunk }) {
  const d = TRUNKS[trunk];
  return (
    <g>
      <path d={d} stroke={E_LINE} strokeWidth="25" strokeLinecap="round" fill="none" />
      <path d={d} stroke={E_SKIN} strokeWidth="19" strokeLinecap="round" fill="none" />
      {trunk === "hold" && (
        <g transform="translate(104 -84) rotate(-10)">
          <Mango s={1.05} bite />
        </g>
      )}
    </g>
  );
}

function GoluFace({ mood }: { mood: Mood }) {
  return (
    <g>
      {/* Eye */}
      <Move move="a-blink">
        <ellipse cx="86" cy="-142" rx="5" ry={mood === "laugh" ? 3 : 6.5} fill={INK} />
      </Move>
      {mood !== "laugh" && <circle cx="88" cy="-145" r="1.8" fill="#fff" />}
      {/* Brow */}
      {mood === "cross" && <path d="M74 -160 L96 -152" stroke={E_LINE} strokeWidth="4.5" strokeLinecap="round" />}
      {mood === "sad" && <path d="M76 -152 L96 -160" stroke={E_LINE} strokeWidth="4" strokeLinecap="round" />}
      {(mood === "happy" || mood === "laugh") && <path d="M76 -158 q10 -6 20 0" stroke={E_LINE} strokeWidth="3" fill="none" strokeLinecap="round" />}
      {/* Cheek */}
      <circle cx="76" cy="-122" r="8" fill="#f9a8c0" opacity={mood === "cross" ? 0.25 : 0.55} />
      {/* Mouth, under the trunk */}
      {mood === "happy" && <path d="M78 -108 q10 12 22 2" stroke={E_LINE} strokeWidth="3" fill="#f87171" strokeLinecap="round" />}
      {mood === "laugh" && <path d="M74 -110 q12 22 28 2 z" stroke={E_LINE} strokeWidth="3" fill="#f87171" strokeLinejoin="round" />}
      {mood === "cross" && <path d="M80 -102 q10 -6 20 -2" stroke={E_LINE} strokeWidth="3.5" fill="none" strokeLinecap="round" />}
      {mood === "sad" && <path d="M80 -100 q10 -9 20 0" stroke={E_LINE} strokeWidth="3.5" fill="none" strokeLinecap="round" />}
    </g>
  );
}

type GoluProps = {
  mood?: Mood;
  /** Mood after `moodAt` seconds. */
  moodTo?: Mood;
  moodAt?: number;
  trunk?: Trunk;
  /** Trunk after `trunkAt` seconds. */
  trunkTo?: Trunk;
  trunkAt?: number;
  /** Head hangs down (sad). */
  droop?: boolean;
};

/** Golu, a big grey elephant facing right. Feet on (0, 0). About 200 tall, 300 wide with the trunk. */
export function Golu({ mood = "happy", moodTo, moodAt = 2, trunk = "down", trunkTo, trunkAt = 2, droop }: GoluProps) {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="100" ry="13" fill="#2f5a1f" opacity="0.22" />
      {/* Tail */}
      <Move move="golu-tail">
        <path d="M-94 -104 q-16 22 -12 50" stroke={E_LINE} strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M-108 -58 l-4 12 l10 -3 z" fill={E_LINE} />
      </Move>
      {/* Far legs */}
      <rect x="-62" y="-64" width="28" height="64" rx="11" fill={E_DARK} stroke={E_LINE} strokeWidth="3" />
      <rect x="28" y="-64" width="28" height="64" rx="11" fill={E_DARK} stroke={E_LINE} strokeWidth="3" />
      {/* Body */}
      <ellipse cx="-8" cy="-96" rx="90" ry="62" fill={E_SKIN} stroke={E_LINE} strokeWidth="3" />
      <ellipse cx="-30" cy="-128" rx="42" ry="13" fill="#fff" opacity="0.25" />
      {/* Near legs, with toenails */}
      {[-84, 6].map((x) => (
        <g key={x}>
          <rect x={x} y="-62" width="32" height="62" rx="11" fill={E_SKIN} stroke={E_LINE} strokeWidth="3" />
          {[7, 16, 25].map((t) => (
            <path key={t} d={`M${x + t - 4} -1 a4 4 0 0 1 8 0`} fill="#f1f5f9" />
          ))}
        </g>
      ))}
      {/* Head */}
      <g transform={droop ? "rotate(16 50 -110)" : undefined}>
        {trunkTo ? <Swap at={trunkAt} a={<GoluTrunk trunk={trunk} />} b={<GoluTrunk trunk={trunkTo} />} /> : <GoluTrunk trunk={trunk} />}
        <circle cx="66" cy="-132" r="48" fill={E_SKIN} stroke={E_LINE} strokeWidth="3" />
        <ellipse cx="74" cy="-164" rx="20" ry="8" fill="#fff" opacity="0.28" />
        {/* Trunk base sits over the face edge */}
        <path d="M96 -142 Q110 -130 104 -112" stroke={E_SKIN} strokeWidth="14" strokeLinecap="round" fill="none" />
        {moodTo ? <Swap at={moodAt} a={<GoluFace mood={mood} />} b={<GoluFace mood={moodTo} />} /> : <GoluFace mood={mood} />}
        {/* Big ear */}
        <g transform={droop ? "rotate(12 46 -150)" : undefined}>
          <Move move="golu-ear">
            <path d="M52 -168 Q8 -178 2 -132 Q-2 -84 40 -90 Q60 -94 58 -120 Z" fill={E_EAR} stroke={E_LINE} strokeWidth="3" strokeLinejoin="round" />
            <path d="M46 -158 Q16 -162 14 -132 Q12 -102 38 -104 Q48 -108 48 -124 Z" fill={E_PINK} />
          </Move>
        </g>
      </g>
    </g>
  );
}

// ---------------- Bunty the monkey ----------------

export type Pose = "down" | "up" | "grab" | "forward" | "hold" | "climb";
const HANDS: Record<Pose, [[number, number], [number, number]]> = {
  down: [
    [-24, -24],
    [24, -24],
  ],
  up: [
    [-10, -122],
    [10, -122],
  ],
  grab: [
    [-24, -26],
    [38, -30],
  ],
  forward: [
    [30, -46],
    [34, -56],
  ],
  hold: [
    [-9, -48],
    [9, -48],
  ],
  climb: [
    [-16, -82],
    [16, -114],
  ],
};

function BuntyFace({ mood }: { mood: Mood }) {
  const sad = mood === "sad";
  return (
    <g transform={sad ? "rotate(12 0 -56)" : undefined}>
      <circle cx="0" cy="-78" r="22" fill={M_FUR} stroke={M_LINE} strokeWidth="2.5" />
      {/* Face patch */}
      <g fill={M_FACE}>
        <circle cx="-8" cy="-82" r="9" />
        <circle cx="8" cy="-82" r="9" />
        <ellipse cx="0" cy="-69" rx="14" ry="10" />
      </g>
      <Move move="a-blink">
        <ellipse cx="-7" cy="-82" rx="3" ry={mood === "laugh" ? 1.6 : 3.6} fill={INK} />
        <ellipse cx="7" cy="-82" rx="3" ry={mood === "laugh" ? 1.6 : 3.6} fill={INK} />
      </Move>
      {mood !== "laugh" && (
        <>
          <circle cx="-6" cy="-83.5" r="1.1" fill="#fff" />
          <circle cx="8" cy="-83.5" r="1.1" fill="#fff" />
        </>
      )}
      {mood === "cross" && <path d="M-13 -93 L-3 -88 M13 -93 L3 -88" stroke={M_LINE} strokeWidth="3" strokeLinecap="round" />}
      {sad && <path d="M-13 -88 L-3 -92 M13 -88 L3 -92" stroke={M_LINE} strokeWidth="2.6" strokeLinecap="round" />}
      <circle cx="-2.5" cy="-73" r="1.4" fill={M_LINE} />
      <circle cx="2.5" cy="-73" r="1.4" fill={M_LINE} />
      {mood === "happy" && <path d="M-6 -67 q6 6 12 0" stroke={M_LINE} strokeWidth="2.4" fill="none" strokeLinecap="round" />}
      {mood === "laugh" && <path d="M-8 -68 q8 12 16 0 z" stroke={M_LINE} strokeWidth="2" fill="#f87171" strokeLinejoin="round" />}
      {mood === "cross" && <path d="M-6 -64 q6 -4 12 0" stroke={M_LINE} strokeWidth="2.4" fill="none" strokeLinecap="round" />}
      {sad && <path d="M-6 -63 q6 -6 12 0" stroke={M_LINE} strokeWidth="2.4" fill="none" strokeLinecap="round" />}
      <circle cx="-13" cy="-70" r="3.5" fill="#f9a8c0" opacity="0.5" />
      <circle cx="13" cy="-70" r="3.5" fill="#f9a8c0" opacity="0.5" />
    </g>
  );
}

type BuntyProps = { mood?: Mood; moodTo?: Mood; moodAt?: number; pose?: Pose; sit?: boolean; mango?: boolean };

/** Bunty, a small brown monkey looking at us, a little to the right. Feet on (0, 0). About 110 tall. */
export function Bunty({ mood = "happy", moodTo, moodAt = 2, pose = "down", sit, mango }: BuntyProps) {
  const [l, r] = HANDS[pose];
  const legs = pose === "up" ? 8 : 0;
  return (
    <g>
      {!sit && pose !== "up" && <ellipse cx="0" cy="2" rx="26" ry="5" fill="#2f5a1f" opacity="0.22" />}
      {/* Curly tail */}
      <g transform="translate(14 -24)">
        <Move move="golu-tail">
          <path d={mood === "sad" ? "M0 0 C22 6 30 18 26 30" : "M0 0 C30 2 34 -32 18 -38 C8 -42 4 -30 12 -28"} stroke={M_DARK} strokeWidth="5" fill="none" strokeLinecap="round" />
        </Move>
      </g>
      {/* Legs */}
      {sit ? (
        <g fill={M_FUR} stroke={M_LINE} strokeWidth="2">
          <ellipse cx="-12" cy="-6" rx="11" ry="7" />
          <ellipse cx="12" cy="-6" rx="11" ry="7" />
          <ellipse cx="-20" cy="-2" rx="6" ry="4" fill={M_FACE} />
          <ellipse cx="20" cy="-2" rx="6" ry="4" fill={M_FACE} />
        </g>
      ) : (
        <g>
          <rect x="-14" y={-24 - legs} width="9" height={24} rx="4" fill={M_DARK} stroke={M_LINE} strokeWidth="2" />
          <rect x="5" y={-24 - legs} width="9" height={24} rx="4" fill={M_DARK} stroke={M_LINE} strokeWidth="2" />
          <ellipse cx="-11" cy={-2 - legs} rx="8" ry="4.5" fill={M_FACE} stroke={M_LINE} strokeWidth="1.5" />
          <ellipse cx="11" cy={-2 - legs} rx="8" ry="4.5" fill={M_FACE} stroke={M_LINE} strokeWidth="1.5" />
        </g>
      )}
      {/* Body */}
      <ellipse cx="0" cy={sit ? -30 : -38} rx="20" ry="22" fill={M_FUR} stroke={M_LINE} strokeWidth="2.5" />
      <ellipse cx="0" cy={sit ? -27 : -35} rx="12" ry="14" fill={M_FACE} />
      {/* Arms */}
      {(
        [
          [-14, l],
          [14, r],
        ] as const
      ).map(([sx, [hx, hy]]) => (
        <g key={sx}>
          <path d={`M${sx} ${sit ? -42 : -50} L${hx} ${hy}`} stroke={M_FUR} strokeWidth="7" strokeLinecap="round" />
          <circle cx={hx} cy={hy} r="5" fill={M_DARK} />
        </g>
      ))}
      {mango && (
        <g transform="translate(0 -50)">
          <Mango s={0.85} bite />
        </g>
      )}
      {/* Ears */}
      {[-22, 22].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-80" r="10" fill={M_FUR} stroke={M_LINE} strokeWidth="2" />
          <circle cx={x} cy="-80" r="5.5" fill={M_FACE} />
        </g>
      ))}
      {moodTo ? <Swap at={moodAt} a={<BuntyFace mood={mood} />} b={<BuntyFace mood={moodTo} />} /> : <BuntyFace mood={mood} />}
    </g>
  );
}

// ---------------- Scene 1: playing by the river ----------------

function Spray() {
  return (
    <g fill="#bfe6ff" stroke="#3b8fd0" strokeWidth="1.2">
      {[0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1.05].map((d, i) => (
        <Move key={d} move="golu-spray" delay={d}>
          <path d={`M0 ${(i % 3) * 5 - 8} q8 10 0 15 q-8 -5 0 -15 z`} />
        </Move>
      ))}
    </g>
  );
}

function Scene1() {
  return (
    <Art label="Golu the grey elephant sprays water from his trunk by the river. Bunty the monkey swings on a mango tree branch. They both laugh.">
      <Riverside />
      <Place x={650} y={332}>
        <MangoTree />
      </Place>
      {/* Bunty swings from the branch */}
      <Place x={566} y={322}>
        <Move move="golu-swing">
          <Bunty mood="laugh" pose="up" />
        </Move>
      </Place>
      {/* Golu walks in, then sprays */}
      <Step from={{ x: -170 }} to={{ x: 0 }} at={0} dur={1.4} ease="easeOut">
        <Place x={190} y={G}>
          <Golu mood="laugh" trunk="up" />
        </Place>
      </Step>
      <Place x={354} y={172}>
        <Appear at={1.3}>
          <Spray />
        </Appear>
      </Place>
      <Appear at={1.9}>
        <Ripples x={488} y={262} />
      </Appear>
      <Appear at={2.4}>
        <HaHa x={150} y={150} />
      </Appear>
      <Appear at={2.9}>
        <HaHa x={510} y={222} delay={0.2} />
      </Appear>
    </Art>
  );
}

// ---------------- Scene 2: one big mango ----------------

function Scene2() {
  return (
    <Art label="One big yellow mango falls from the tree and bounces. Golu and Bunty both reach for it. They look cross and each says: Mine!">
      <Riverside />
      <Place x={400} y={330} flip>
        <MangoTree />
      </Place>
      {/* The mango drops, then bounces */}
      <Place x={400} y={344}>
        <Step from={{ y: -190 }} to={{ y: 0 }} at={0.3} dur={0.8} ease="easeIn">
          <Step from={{ y: 0 }} to={{ y: -34 }} at={1.1} dur={0.25} ease="easeOut">
            <Step from={{ y: 0 }} to={{ y: 34 }} at={1.35} dur={0.25} ease="easeIn">
              <Mango s={1.4} />
            </Step>
          </Step>
        </Step>
      </Place>
      {/* Both step in to grab it */}
      <Step from={{ x: 0 }} to={{ x: 20 }} at={1.5} dur={0.5}>
        <Place x={170} y={G}>
          <Golu mood="happy" moodTo="cross" moodAt={2.3} trunk="down" trunkTo="reach" trunkAt={1.5} />
        </Place>
      </Step>
      <Step from={{ x: 0 }} to={{ x: -20 }} at={1.5} dur={0.5}>
        <Place x={472} y={G} flip>
          <Bunty mood="happy" moodTo="cross" moodAt={2.3} pose="grab" />
        </Place>
      </Step>
      <Place x={262} y={150}>
        <Appear at={1.9}>
          <Bang />
        </Appear>
      </Place>
      <Place x={452} y={228}>
        <Appear at={2.0}>
          <Bang />
        </Appear>
      </Place>
      <Appear at={2.8}>
        <Bubble x={140} y={120} text="Mine!" w={100} tail="right" />
      </Appear>
      <Appear at={3.3}>
        <Bubble x={560} y={200} text="No, mine!" w={130} tail="left" />
      </Appear>
    </Art>
  );
}

// ---------------- Scene 3: tug of war ----------------

function Scene3() {
  return (
    <Art label="Golu and Bunty pull the mango. It pops out, falls in the river and floats away. Golu stomps off. Bunty sits alone on a rock.">
      <Riverside />
      {/* The mango: held, pops up, lands in the river, floats away */}
      <Step from={{ x: 0 }} to={{ x: 250 }} at={3.2} dur={3.2} ease="easeIn">
        <Step from={{ x: 0 }} to={{ x: 112 }} at={2.0} dur={1.0} ease="linear">
          <Step from={{ y: 0 }} to={{ y: -96 }} at={2.0} dur={0.5} ease="easeOut">
            <Step from={{ y: 0 }} to={{ y: 60 }} at={2.5} dur={0.5} ease="easeIn">
              <Place x={384} y={306}>
                <Step from={{ rotate: 0 }} to={{ rotate: 360 }} at={2.0} dur={1}>
                  <Mango s={1.3} />
                </Step>
              </Place>
            </Step>
          </Step>
        </Step>
      </Step>
      <Appear at={2.95}>
        <Ripples x={496} y={270} />
      </Appear>
      {/* The rock Bunty will sit on */}
      <Place x={448} y={G}>
        <Rock />
      </Place>
      {/* The tug: Golu and Bunty pull, then fall back when the mango pops out */}
      <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={3.3} dur={0.4}>
        <Move move="golu-tug">
          <Step from={{ x: 0 }} to={{ x: -16 }} at={2.0} dur={0.3}>
            <Place x={170} y={G}>
              <Golu mood="cross" trunk="low" />
            </Place>
          </Step>
          <Step from={{ x: 0 }} to={{ x: 16 }} at={2.0} dur={0.3}>
            <Place x={420} y={G} flip>
              <Bunty mood="cross" pose="forward" />
            </Place>
          </Step>
        </Move>
      </Step>
      {/* Golu turns and stomps off to the left */}
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={3.3} dur={0.4}>
        <Step from={{ x: 0 }} to={{ x: -190 }} at={3.4} dur={2.2} ease="easeInOut">
          <Place x={170} y={G} flip>
            <Move move="golu-stomp">
              <Golu mood="cross" trunk="down" />
            </Move>
          </Place>
        </Step>
      </Step>
      {/* Bunty sits alone on the rock */}
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={3.5} dur={0.5}>
        <Place x={448} y={G - 30}>
          <Bunty mood="sad" pose="hold" sit />
        </Place>
      </Step>
    </Art>
  );
}

// ---------------- Scene 4: the next day, apart ----------------

function Scene4() {
  return (
    <Art label="The next day. Golu is alone on one side, sad, with a small grey cloud above him. Bunty is alone on the other side, sad on a rock, with a grey cloud too. A leaf falls.">
      <Riverside dim sun={false} />
      {/* A soft line splits the picture in two */}
      <rect x="395" y="-10" width="10" height="420" rx="5" fill="#fff" opacity="0.85" />
      {/* Golu, alone, with a ball */}
      <Place x={180} y={G}>
        <Move move="a-breathe">
          <Golu mood="sad" trunk="down" droop />
        </Move>
      </Place>
      <Place x={320} y={G - 16}>
        <Step from={{ x: 0, rotate: 0 }} to={{ x: 34, rotate: 200 }} at={1.0} dur={1.4} ease="easeOut">
          <circle r="16" fill="#ef4444" stroke="#991b1b" strokeWidth="2.5" />
          <path d="M-16 0 H16 M0 -16 V16" stroke="#fde047" strokeWidth="3" />
        </Step>
      </Place>
      {/* Bunty, alone on a rock */}
      <Place x={600} y={G}>
        <Rock />
      </Place>
      <Place x={600} y={G - 30}>
        <Move move="a-breathe">
          <Bunty mood="sad" pose="hold" sit />
        </Move>
      </Place>
      {/* A little grey cloud over each */}
      <Place x={200} y={96}>
        <Step from={{ y: -40, opacity: 0 }} to={{ y: 0, opacity: 1 }} at={0.3} dur={1}>
          <GreyCloud />
        </Step>
      </Place>
      <Place x={600} y={150}>
        <Step from={{ y: -40, opacity: 0 }} to={{ y: 0, opacity: 1 }} at={0.7} dur={1}>
          <GreyCloud />
        </Step>
      </Place>
      {/* One leaf falls slowly */}
      <Place x={500} y={20}>
        <Step from={{ y: 0, opacity: 0 }} to={{ y: 330, opacity: 1 }} at={0.6} dur={4.6} ease="easeOut">
          <Move move="golu-leaf">
            <path d="M0 -10 Q12 0 0 12 Q-12 0 0 -10 Z" fill="#84cc16" stroke="#4d7c0f" strokeWidth="1.5" />
            <path d="M0 -8 V10" stroke="#4d7c0f" strokeWidth="1.2" />
          </Move>
        </Step>
      </Place>
    </Art>
  );
}

// ---------------- Scene 5: sorry ----------------

function Scene5() {
  return (
    <Art label="Bunty walks over to Golu with his head down and says: I am sorry. Golu lowers his trunk and says: Sorry too. Hearts pop up.">
      {/* The sun comes up when they make up */}
      <Riverside sunAt={3.4} />
      <Place x={200} y={G}>
        <Golu mood="sad" moodTo="happy" moodAt={3.4} trunk="down" trunkTo="low" trunkAt={2.4} />
      </Place>
      {/* Bunty walks over, head down */}
      <Step from={{ x: 300 }} to={{ x: 0 }} at={0.3} dur={2} ease="easeOut">
        <Place x={448} y={G} flip>
          <Move move="golu-steps">
            <Bunty mood="sad" moodTo="happy" moodAt={3.4} pose="down" />
          </Move>
        </Place>
      </Step>
      <Appear at={2.3}>
        <Bubble x={520} y={196} text="I am sorry" w={140} tail="left" />
      </Appear>
      <Appear at={3.0}>
        <Bubble x={150} y={118} text="Sorry too!" w={136} tail="right" />
      </Appear>
      <Appear at={3.8}>
        <g>
          <Place x={330} y={220} s={1.3}>
            <Heart />
          </Place>
          <Place x={380} y={190}>
            <Heart delay={0.8} />
          </Place>
          <Place x={300} y={180} s={0.8}>
            <Heart delay={1.5} />
          </Place>
        </g>
      </Appear>
    </Art>
  );
}

// ---------------- Scene 6: two mangoes ----------------

function Scene6() {
  return (
    <Art label="Bunty climbs the mango tree and picks two mangoes. He drops one into Golu's trunk. They eat together and laugh.">
      <Riverside />
      <Place x={520} y={332}>
        <MangoTree />
      </Place>
      {/* Two mangoes on the tree. Bunty picks them. */}
      <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={2.0} dur={0.3}>
        <Place x={572} y={178}>
          <Mango s={0.9} />
        </Place>
        <Place x={548} y={160}>
          <Mango s={0.9} />
        </Place>
      </Step>
      {/* Bunty climbs up the trunk */}
      <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={2.0} dur={0.3}>
        <Step from={{ y: 0 }} to={{ y: -150 }} at={0.3} dur={1.6} ease="easeInOut">
          <Place x={522} y={G}>
            <Bunty mood="happy" pose="climb" />
          </Place>
        </Step>
      </Step>
      {/* ... then sits on the branch with a mango */}
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={2.0} dur={0.3}>
        <Place x={455} y={208}>
          <Move move="golu-laugh" delay={3.6}>
            <Bunty mood="happy" moodTo="laugh" moodAt={3.6} pose="hold" sit mango />
          </Move>
        </Place>
      </Step>
      {/* The second mango drops into Golu's trunk */}
      <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={3.4} dur={0.2}>
        <Step from={{ x: 0 }} to={{ x: -80 }} at={2.4} dur={0.8} ease="linear">
          <Step from={{ y: 0 }} to={{ y: -40 }} at={2.4} dur={0.4} ease="easeOut">
            <Step from={{ y: 0 }} to={{ y: 54 }} at={2.8} dur={0.4} ease="easeIn">
              <Place x={452} y={150}>
                <Appear at={2.2} dur={0.2}>
                  <Mango s={1.05} />
                </Appear>
              </Place>
            </Step>
          </Step>
        </Step>
      </Step>
      {/* Golu catches it and eats */}
      <Place x={210} y={G}>
        <Move move="golu-laugh" delay={3.6}>
          <Golu mood="happy" moodTo="laugh" moodAt={3.6} trunk="up" trunkTo="hold" trunkAt={3.4} />
        </Move>
      </Place>
      <Appear at={3.9}>
        <HaHa x={170} y={146} />
      </Appear>
      <Appear at={4.2}>
        <HaHa x={380} y={96} delay={0.25} />
      </Appear>
    </Art>
  );
}

export const GOLU_ART: Record<string, ComponentType> = {
  "golu-1": Scene1,
  "golu-2": Scene2,
  "golu-3": Scene3,
  "golu-4": Scene4,
  "golu-5": Scene5,
  "golu-6": Scene6,
};
