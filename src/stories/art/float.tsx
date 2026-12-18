import { useId, type ComponentType, type ReactNode } from "react";
import { Art, Butterfly, Cloud, Heart, Move, Place, Sun, Tree, W, H } from "./kit";
import { Appear, Draw, Step } from "./play";
import "./float.css";

/**
 * Sink or Float?
 * Zoya and Kabir test things in a clear tub of water. Both are seen from behind: no faces.
 * Science: the leaf and the cork float (they sit on top, a little dipped).
 * The coin, the stone and the spoon sink to the bottom.
 * The tub's side is clear glass, so we can see things on the bottom.
 */

// ---------------- Colours ----------------

const SKIN = "#b5703f";
const SKIN_LINE = "#7f4723";
const HAIR = "#231512";
const HAIR_LINE = "#0f0806";

const KURTA = "#f59e0b";
const KURTA_LINE = "#b45309";
const KURTA_TRIM = "#fde68a";
const LEGGINGS = "#0f766e";
const RIBBON = "#ef4444";
const SANDAL = "#be185d";

const TEE = "#3b82f6";
const TEE_LINE = "#1d4ed8";
const SHORTS = "#c2a26b";
const SHORTS_LINE = "#8a6d3b";
const SHOE = "#ef4444";

const FLOAT_GREEN = "#16a34a";
const SINK_BLUE = "#2563eb";

// ---------------- Garden ----------------

/** A home garden: sky, sun, clouds, a fence, a tree and soft grass. */
export function Garden({ tree = true }: { tree?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`fsky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3ff" />
          <stop offset="1" stopColor="#e9f7ff" />
        </linearGradient>
        <linearGradient id={`fgrass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd16a" />
          <stop offset="1" stopColor="#5fae45" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#fsky${id})`} />
      <Sun x={84} y={70} />
      <Cloud x={330} y={62} s={0.9} />
      <Cloud x={640} y={48} s={0.7} delay={-5} />
      <path d="M0 236 Q150 186 300 228 T600 214 T800 226 V400 H0 Z" fill="#b8e39a" />
      {tree && <Tree x={60} y={276} s={0.85} delay={-1} />}
      {tree && <Tree x={752} y={272} s={0.75} delay={-2.2} />}
      {/* A low garden fence */}
      <g>
        <rect x="0" y="250" width={W} height="7" fill="#e6cf9f" />
        <rect x="0" y="266" width={W} height="7" fill="#e6cf9f" />
        {Array.from({ length: 27 }, (_, i) => (
          <path key={i} d={`M${i * 30 + 4} 284 V244 l7 -9 l7 9 V284 Z`} fill="#f7e8c4" stroke="#d6b77d" strokeWidth="1.5" />
        ))}
      </g>
      <path d="M0 284 Q200 270 400 282 T800 278 V400 H0 Z" fill={`url(#fgrass${id})`} />
      {/* Grass tufts and flowers */}
      <g stroke="#4c9a35" strokeWidth="2.5" strokeLinecap="round" fill="none">
        {[40, 130, 270, 520, 610, 760].map((x, i) => (
          <path key={x} d={`M${x} ${392 - (i % 2) * 6} l-4 -10 M${x} ${392 - (i % 2) * 6} l0 -12 M${x} ${392 - (i % 2) * 6} l4 -10`} />
        ))}
      </g>
      {[
        [24, 312, "#ff7aa8"],
        [116, 300, "#ffd23f"],
        [700, 304, "#ffffff"],
        [782, 318, "#ff7aa8"],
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

// ---------------- Zoya and Kabir (seen from behind) ----------------

type Pose = "down" | "hold" | "up" | "reach" | "none" | [number, number];
const HANDS: Record<"down" | "hold" | "up" | "reach", [number, number]> = {
  down: [24, -50],
  hold: [40, -138],
  up: [30, -164],
  reach: [52, -96],
};

function handAt(side: -1 | 1, pose: Exclude<Pose, "none">): [number, number] {
  if (Array.isArray(pose)) return pose;
  const [x, y] = HANDS[pose];
  return [x * side, y];
}

/** One arm, from the shoulder to the hand. side is -1 for the left of the picture, 1 for the right. */
/** `pivot` adds an empty ring round the shoulder, so a Step with origin "50% 50%" turns the arm at the shoulder. */
export function KidArm({ who, side, pose, pivot, children }: { who: "zoya" | "kabir"; side: -1 | 1; pose: Exclude<Pose, "none">; pivot?: boolean; children?: ReactNode }) {
  const [hx, hy] = handAt(side, pose);
  const sx = 14 * side;
  const sy = -94;
  // Elbow: the middle, pushed a little out and down.
  const ex = (sx + hx) / 2 + 7 * side;
  const ey = (sy + hy) / 2 + 6;
  const sleeve = who === "zoya" ? KURTA : TEE;
  const sleeveLine = who === "zoya" ? KURTA_LINE : TEE_LINE;
  return (
    <g>
      {pivot && <circle cx={sx} cy={sy} r="90" fill="none" />}
      <path d={`M${sx} ${sy} Q${ex} ${ey} ${hx} ${hy}`} stroke={SKIN_LINE} strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d={`M${sx} ${sy} Q${ex} ${ey} ${hx} ${hy}`} stroke={SKIN} strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <circle cx={sx} cy={sy + 2} r="8" fill={sleeve} stroke={sleeveLine} strokeWidth="2" />
      {children && <g transform={`translate(${hx} ${hy})`}>{children}</g>}
      <circle cx={hx} cy={hy} r="5.2" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
    </g>
  );
}

/** Zoya from behind: one long braid with a red ribbon, a yellow kurta. Feet at (0, 0). About 140 tall. */
export function Zoya({ left = "down", right = "down" }: { left?: Pose; right?: Pose }) {
  return (
    <g>
      <ellipse cx="0" cy="1" rx="26" ry="5" fill="#2f5a1f" opacity="0.2" />
      <rect x="-12" y="-46" width="9" height="42" rx="4" fill={LEGGINGS} />
      <rect x="3" y="-46" width="9" height="42" rx="4" fill={LEGGINGS} />
      <ellipse cx="-8" cy="-4" rx="8" ry="4.5" fill={SANDAL} />
      <ellipse cx="8" cy="-4" rx="8" ry="4.5" fill={SANDAL} />
      {left !== "none" && <KidArm who="zoya" side={-1} pose={left} />}
      {right !== "none" && <KidArm who="zoya" side={1} pose={right} />}
      {/* Kurta */}
      <path d="M-14 -100 Q0 -104 14 -100 Q21 -97 22 -88 L27 -40 Q0 -33 -27 -40 L-22 -88 Q-21 -97 -14 -100 Z" fill={KURTA} stroke={KURTA_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-26 -42 Q0 -35 26 -42" stroke={KURTA_TRIM} strokeWidth="4" fill="none" />
      <g fill={KURTA_TRIM}>
        {[
          [-9, -82],
          [7, -76],
          [-12, -62],
          [4, -58],
          [15, -66],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="2.2" />
        ))}
      </g>
      <rect x="-5" y="-106" width="10" height="9" rx="3" fill={SKIN} />
      {/* Ears peek out at the sides */}
      <ellipse cx="-18" cy="-118" rx="4" ry="6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      <ellipse cx="18" cy="-118" rx="4" ry="6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      {/* Back of the head */}
      <circle cx="0" cy="-120" r="19" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
      <path d="M-10 -134 Q0 -126 0 -106 M10 -134 Q0 -126 0 -106" stroke="#4a3027" strokeWidth="1.6" fill="none" />
      <ellipse cx="-7" cy="-130" rx="6" ry="3" fill="#fff" opacity="0.22" />
      {/* One braid down her back */}
      <g fill={HAIR} stroke={HAIR_LINE} strokeWidth="1.5">
        {[-100, -91, -82, -73].map((y) => (
          <ellipse key={y} cx="0" cy={y} rx="5.5" ry="6" />
        ))}
      </g>
      <path d="M-7 -66 L0 -62 L-6 -58 Z M7 -66 L0 -62 L6 -58 Z" fill={RIBBON} stroke="#b91c1c" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M-3 -61 Q0 -50 3 -61" fill={HAIR} />
    </g>
  );
}

/** Kabir from behind: short black hair, a blue striped T-shirt, shorts. Feet at (0, 0). About 140 tall. */
export function Kabir({ left = "down", right = "down" }: { left?: Pose; right?: Pose }) {
  return (
    <g>
      <ellipse cx="0" cy="1" rx="26" ry="5" fill="#2f5a1f" opacity="0.2" />
      <rect x="-12" y="-34" width="8" height="30" rx="3.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      <rect x="4" y="-34" width="8" height="30" rx="3.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      <rect x="-12" y="-12" width="8" height="6" fill="#fff" />
      <rect x="4" y="-12" width="8" height="6" fill="#fff" />
      <ellipse cx="-8" cy="-4" rx="9" ry="5" fill={SHOE} stroke="#b91c1c" strokeWidth="1.5" />
      <ellipse cx="8" cy="-4" rx="9" ry="5" fill={SHOE} stroke="#b91c1c" strokeWidth="1.5" />
      {left !== "none" && <KidArm who="kabir" side={-1} pose={left} />}
      {right !== "none" && <KidArm who="kabir" side={1} pose={right} />}
      {/* Shorts */}
      <path d="M-18 -58 H18 L20 -30 H3 L0 -40 L-3 -30 H-20 Z" fill={SHORTS} stroke={SHORTS_LINE} strokeWidth="2" strokeLinejoin="round" />
      {/* T-shirt with two white stripes */}
      <path d="M-15 -100 Q0 -104 15 -100 Q22 -97 23 -88 L20 -52 Q0 -48 -20 -52 L-23 -88 Q-22 -97 -15 -100 Z" fill={TEE} stroke={TEE_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-21 -80 H21 M-20 -68 H20" stroke="#fff" strokeWidth="4" opacity="0.75" />
      <rect x="-5" y="-106" width="10" height="9" rx="3" fill={SKIN} />
      <ellipse cx="-18" cy="-116" rx="4" ry="6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      <ellipse cx="18" cy="-116" rx="4" ry="6" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      {/* Back of the head: skin at the neck, short hair above */}
      <circle cx="0" cy="-118" r="18" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <path d="M-18 -118 A18 18 0 1 1 18 -118 Q14 -106 8 -108 Q0 -103 -8 -108 Q-14 -106 -18 -118 Z" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
      <path d="M-2 -136 q3 -8 9 -5" stroke={HAIR} strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <ellipse cx="-6" cy="-128" rx="6" ry="3" fill="#fff" opacity="0.2" />
    </g>
  );
}

// ---------------- Things to test ----------------

/** A big leaf, lying flat. Middle at (0, 0), about 70 wide. */
export function Leaf() {
  return (
    <g>
      <path d="M-30 0 l-11 4" stroke="#3f7d2a" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M-30 0 C-18 -19 16 -19 30 0 C16 19 -18 19 -30 0 Z" fill="#4caf50" stroke="#2e7d32" strokeWidth="2.5" />
      <path d="M-28 0 H26 M-12 0 l7 -9 M-12 0 l7 9 M4 0 l7 -8 M4 0 l7 8" stroke="#a5d6a7" strokeWidth="2" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** A small coin. Middle at (0, 0). */
export function Coin() {
  return (
    <g>
      <circle r="10" fill="#f5c542" stroke="#b8860b" strokeWidth="2" />
      <circle r="6" fill="none" stroke="#d99a16" strokeWidth="1.4" />
      <circle cx="-2.5" cy="-3" r="1.8" fill="#fff" opacity="0.7" />
    </g>
  );
}

/** A cork, standing up. Middle at (0, 0), 24 tall. */
export function Cork() {
  return (
    <g>
      <path d="M-10 -12 H10 L8 12 H-8 Z" fill="#d9a066" stroke="#9a6a38" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="0" cy="-12" rx="10" ry="3" fill="#e8bb85" stroke="#9a6a38" strokeWidth="1.5" />
      <g fill="#a87443">
        <circle cx="-4" cy="-3" r="1.3" />
        <circle cx="3" cy="2" r="1.3" />
        <circle cx="-2" cy="7" r="1.1" />
        <circle cx="5" cy="-6" r="1.1" />
      </g>
    </g>
  );
}

/** A round grey stone. Middle at (0, 0). */
export function Stone() {
  return (
    <g>
      <path d="M-15 4 Q-17 -8 -5 -11 Q8 -13 15 -5 Q19 5 8 9 Q-8 12 -15 4 Z" fill="#9aa3ad" stroke="#6b7380" strokeWidth="2" />
      <ellipse cx="-4" cy="-5" rx="5" ry="2.5" fill="#fff" opacity="0.35" />
    </g>
  );
}

/** A steel spoon, lying on its side. Middle at (0, 0). */
export function Spoon() {
  return (
    <g>
      <rect x="-2" y="-2.5" width="30" height="5" rx="2.5" fill="#cfd6de" stroke="#7d8794" strokeWidth="1.5" />
      <ellipse cx="-10" cy="0" rx="11" ry="7" fill="#dfe5ec" stroke="#7d8794" strokeWidth="2" />
      <ellipse cx="-12" cy="-2" rx="5" ry="2.2" fill="#fff" opacity="0.8" />
    </g>
  );
}

const THINGS = { leaf: Leaf, coin: Coin, cork: Cork, stone: Stone, spoon: Spoon } as const;
type Thing = keyof typeof THINGS;

// ---------------- The clear tub ----------------

/** Where the water top is, from the bottom of a tub of height h. */
export const waterTop = (h: number) => -Math.round(h * 0.72);

/**
 * A clear glass tub of water. Bottom middle at (0, 0).
 * `inside` is drawn under the water's front, so the lower part of it looks wet and blue.
 * Use tub-local numbers for things inside: the floor is at about y = -14, the water top at waterTop(h).
 */
export function Tub({ w, h, inside }: { w: number; h: number; inside?: ReactNode }) {
  const id = useId().replace(/:/g, "");
  const L = -w / 2;
  const R = w / 2;
  const top = -h;
  const wy = waterTop(h);
  return (
    <g>
      <defs>
        <linearGradient id={`fwater${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7dd3fc" />
          <stop offset="1" stopColor="#3aa6e0" />
        </linearGradient>
      </defs>
      <ellipse cx="0" cy="3" rx={w / 2 + 16} ry="9" fill="#2f5a1f" opacity="0.22" />
      {/* Back glass */}
      <path d={`M${L} ${top} V-14 Q${L} 0 ${L + 14} 0 H${R - 14} Q${R} 0 ${R} -14 V${top} Z`} fill="#e8f7ff" opacity="0.6" />
      <ellipse cx="0" cy={top} rx={w / 2} ry="9" fill="none" stroke="#a5d8f0" strokeWidth="3" />
      {/* Sand and pebbles on the floor */}
      <path d={`M${L + 4} -16 Q0 -20 ${R - 4} -16 V-10 Q${R - 4} -3 ${R - 12} -3 H${L + 12} Q${L + 4} -3 ${L + 4} -10 Z`} fill="#f3dfb0" />
      {[-0.38, -0.12, 0.2, 0.41].map((f, i) => (
        <ellipse key={f} cx={f * w} cy={-9 + (i % 2) * 2} rx={4 + (i % 2) * 2} ry="2.6" fill={i % 2 ? "#c7b28a" : "#d8c49d"} />
      ))}
      {/* The water's top face */}
      <ellipse cx="0" cy={wy} rx={w / 2 - 3} ry="8" fill="#c4ecfc" stroke="#7cc8ec" strokeWidth="1.5" />
      {inside}
      {/* The water seen through the front glass */}
      <path
        d={`M${L + 3} ${wy} A${w / 2 - 3} 8 0 0 0 ${R - 3} ${wy} V-10 Q${R - 3} -3 ${R - 12} -3 H${L + 12} Q${L + 3} -3 ${L + 3} -10 Z`}
        fill={`url(#fwater${id})`}
        opacity="0.48"
      />
      <path d={`M${L + 3} ${wy} A${w / 2 - 3} 8 0 0 0 ${R - 3} ${wy}`} stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
      {/* Front glass: outline, rim and shine */}
      <path d={`M${L} ${top} V-14 Q${L} 0 ${L + 14} 0 H${R - 14} Q${R} 0 ${R} -14 V${top}`} fill="none" stroke="#8ccbe8" strokeWidth="3.5" />
      <path d={`M${L} ${top} A${w / 2} 9 0 0 0 ${R} ${top}`} fill="none" stroke="#8ccbe8" strokeWidth="3.5" />
      <rect x={L + 10} y={top + 14} width="7" height={h - 34} rx="3.5" fill="#fff" opacity="0.55" />
      <rect x={L + 22} y={top + 20} width="3" height={h - 50} rx="1.5" fill="#fff" opacity="0.45" />
      <Move move="float-glint">
        <rect x={R - 20} y={top + 16} width="6" height={h - 40} rx="3" fill="#fff" />
      </Move>
    </g>
  );
}

/** Gentle rings that keep spreading on the water. Middle at (0, 0). */
export function Ripples({ rx = 30, delay = 0 }: { rx?: number; delay?: number }) {
  return (
    <g>
      {[0, 0.9, 1.8].map((d) => (
        <Move key={d} move="float-ripple" delay={delay + d}>
          <ellipse rx={rx} ry={rx * 0.17} fill="none" stroke="#fff" strokeWidth="2" />
        </Move>
      ))}
    </g>
  );
}

/** One ring that spreads once, at time `at`. */
function Splash({ at, rx = 34, drops = true }: { at: number; rx?: number; drops?: boolean }) {
  return (
    <g>
      {[0, 0.3].map((d) => (
        <Step key={d} from={{ scale: 0.2, opacity: 0 }} to={{ scale: 1.7, opacity: 0 }} at={at + d} dur={1.3} ease="easeOut">
          <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={at + d} dur={0.05}>
            <ellipse rx={rx} ry={rx * 0.17} fill="none" stroke="#fff" strokeWidth="2.5" />
          </Step>
        </Step>
      ))}
      {drops &&
        [
          [-22, -26],
          [-9, -36],
          [8, -38],
          [22, -24],
        ].map(([dx, dy]) => (
          <Step key={dx} from={{ opacity: 0 }} to={{ opacity: 1 }} at={at} dur={0.05}>
            <Step from={{ x: 0, y: 0, opacity: 1 }} to={{ x: dx, y: dy, opacity: 0 }} at={at} dur={0.7} ease="easeOut">
              <path d="M0 -5 Q4 1 0 4 Q-4 1 0 -5 Z" fill="#7cc8f5" stroke="#3b9bd6" strokeWidth="1" />
            </Step>
          </Step>
        ))}
    </g>
  );
}

/** A bubble that rises once, at time `at`. */
function OneBubble({ x, y, at, rise = 50, r = 3 }: { x: number; y: number; at: number; rise?: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={at} dur={0.05}>
        <Step from={{ y: 0, opacity: 0.95 }} to={{ y: -rise, opacity: 0 }} at={at} dur={1.4} ease="easeIn">
          <circle r={r} fill="#e6f8ff" stroke="#fff" strokeWidth="1.2" opacity="0.9" />
        </Step>
      </Step>
    </g>
  );
}

/** Bubbles that keep rising from a spot. */
function BubbleLoop({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[
        [0, 0, 3],
        [5, 1.2, 2.2],
        [-4, 0.6, 2.6],
      ].map(([dx, d, r]) => (
        <Move key={dx} move="float-bubble" delay={delay + d}>
          <circle cx={dx} r={r} fill="#e6f8ff" stroke="#fff" strokeWidth="1" opacity="0.9" />
        </Move>
      ))}
    </g>
  );
}

/** Something floating: it sits on the water and bobs. y is the water top. */
function Floating({ thing, x, wy }: { thing: "leaf" | "cork"; x: number; wy: number }) {
  return thing === "leaf" ? (
    <Place x={x} y={wy + 1}>
      <Move move="float-bob">
        <g transform="scale(1.2 0.46)">
          <Leaf />
        </g>
      </Move>
    </Place>
  ) : (
    <Place x={x} y={wy - 6}>
      <Move move="float-bob" delay={-1}>
        <Cork />
      </Move>
    </Place>
  );
}

/** Something on the bottom of the tub. */
function OnBottom({ thing, x }: { thing: "coin" | "stone" | "spoon"; x: number }) {
  if (thing === "coin")
    return (
      <Place x={x} y={-18}>
        <g transform="scale(1 0.5)">
          <Coin />
        </g>
      </Place>
    );
  if (thing === "stone")
    return (
      <Place x={x} y={-24}>
        <Stone />
      </Place>
    );
  return (
    <Place x={x} y={-19}>
      <g transform="rotate(-6)">
        <Spoon />
      </g>
    </Place>
  );
}

// ---------------- Bubbles for words and thoughts ----------------

/** A thought bubble: a cloud with little dots that lead to (tx, ty). */
function Think({ x, y, w, h, tx, ty, children }: { x: number; y: number; w: number; h: number; tx: number; ty: number; children: ReactNode }) {
  return (
    <g>
      {[0.7, 0.86].map((f, i) => (
        <circle key={f} cx={x + (tx - x) * f} cy={y + (ty - y) * f} r={7 - i * 3} fill="#fff" stroke="#b6c3d1" strokeWidth="2" />
      ))}
      <g fill="#fff" stroke="#b6c3d1" strokeWidth="2">
        <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} />
      </g>
      <g fill="#fff">
        <circle cx={x - w * 0.28} cy={y - h * 0.32} r={h * 0.32} />
        <circle cx={x + w * 0.22} cy={y - h * 0.36} r={h * 0.3} />
      </g>
      <g transform={`translate(${x} ${y})`}>{children}</g>
    </g>
  );
}

/** A speech bubble with a tail to (tx, ty). */
function Say({ x, y, w, h, tx, ty, children }: { x: number; y: number; w: number; h: number; tx: number; ty: number; children: ReactNode }) {
  const side = tx < x ? -1 : 1;
  return (
    <g>
      <path d={`M${x + side * 10} ${y + h / 2 - 4} L${tx} ${ty} L${x + side * 30} ${y + h / 2 - 4} Z`} fill="#fff" stroke="#b6c3d1" strokeWidth="2" strokeLinejoin="round" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill="#fff" stroke="#b6c3d1" strokeWidth="2" />
      <rect x={x + side * 8} y={y + h / 2 - 6} width="24" height="5" fill="#fff" transform={side < 0 ? "translate(-24 0)" : undefined} />
      <g transform={`translate(${x} ${y})`}>{children}</g>
    </g>
  );
}

function Words({ children, size = 20, color = "#334155", y = 7 }: { children: string; size?: number; color?: string; y?: number }) {
  return (
    <text x="0" y={y} textAnchor="middle" fontSize={size} fontWeight="800" fill={color} fontFamily="inherit">
      {children}
    </text>
  );
}

// ---------------- The box and the chart ----------------

/** A cardboard box. Bottom middle at (0, 0). `open` lifts the lid at that time; things rise out. */
function Box({ openAt }: { openAt?: number }) {
  const lift = (i: number) => (openAt === undefined ? undefined : openAt + 0.4 + i * 0.25);
  const peek = (i: number, node: ReactNode) => {
    const at = lift(i);
    return at === undefined ? node : (
      <Step from={{ y: 34 }} to={{ y: 0 }} at={at} dur={0.5} ease="backOut">
        {node}
      </Step>
    );
  };
  const lid = (
    <rect x="-54" y="-62" width="108" height="10" rx="3" fill="#d4a373" stroke="#8b5e34" strokeWidth="2" />
  );
  return (
    <g>
      <ellipse cx="0" cy="2" rx="58" ry="6" fill="#2f5a1f" opacity="0.22" />
      <rect x="-50" y="-54" width="100" height="10" fill="#a87443" />
      {openAt === undefined ? null : (
        <Step from={{ x: 0, y: 0, rotate: 0 }} to={{ x: 64, y: 2, rotate: 84 }} at={openAt} dur={0.7} ease="easeInOut">
          {lid}
        </Step>
      )}
      {peek(
        0,
        <g transform="translate(-26 -60) rotate(-60)">
          <Leaf />
        </g>,
      )}
      {peek(
        1,
        <g transform="translate(20 -64) rotate(-70)">
          <Spoon />
        </g>,
      )}
      {peek(
        2,
        <g transform="translate(-2 -58)">
          <Cork />
        </g>,
      )}
      {peek(
        3,
        <g transform="translate(36 -54)">
          <Stone />
        </g>,
      )}
      {peek(
        4,
        <g transform="translate(-40 -52)">
          <Coin />
        </g>,
      )}
      {/* Box front */}
      <path d="M-52 -54 H52 L48 0 H-48 Z" fill="#d4a373" stroke="#8b5e34" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-50 -40 H50" stroke="#b9875a" strokeWidth="2" />
      <path d="M-20 -26 h40" stroke="#8b5e34" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    </g>
  );
}

const ROWS: { thing: Thing; floats: boolean }[] = [
  { thing: "leaf", floats: true },
  { thing: "coin", floats: false },
  { thing: "cork", floats: true },
  { thing: "stone", floats: false },
  { thing: "spoon", floats: false },
];

/** A float or sink mark: an arrow up to a wave, or an arrow down to the floor. */
function Mark({ floats, at }: { floats: boolean; at?: number }) {
  const c = floats ? FLOAT_GREEN : SINK_BLUE;
  const arrow = floats ? "M-6 3 V-9 M-11 -4 L-6 -10 L-1 -4" : "M-6 -9 V4 M-11 -1 L-6 5 L-1 -1";
  const base = floats ? "M-15 8 q2.25 -3 4.5 0 t4.5 0 t4.5 0 t4.5 0" : "M-14 9 H2";
  const word = (
    <text x="8" y="5" fontSize="13" fontWeight="800" fill={c} fontFamily="inherit">
      {floats ? "float" : "sink"}
    </text>
  );
  if (at === undefined)
    return (
      <g>
        <path d={base} stroke={floats ? "#0ea5e9" : c} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d={arrow} stroke={c} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {word}
      </g>
    );
  return (
    <g>
      <Draw d={base} stroke={floats ? "#0ea5e9" : c} width={2.5} at={at} dur={0.3} />
      <Draw d={arrow} stroke={c} width={2.5} at={at + 0.2} dur={0.4} />
      <Appear at={at + 0.5} dur={0.4}>
        {word}
      </Appear>
    </g>
  );
}

/**
 * Our chart on a clipboard. Bottom middle at (0, 0).
 * marks[i]: false = not written yet, undefined = already written, a number = written at that time.
 */
function Chart({ marks, done }: { marks: (number | false | undefined)[]; done?: number }) {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="62" ry="6" fill="#2f5a1f" opacity="0.22" />
      {/* A little stand behind it */}
      <path d="M-30 0 L-14 -150 M30 0 L14 -150" stroke="#8b5e34" strokeWidth="5" strokeLinecap="round" />
      <rect x="-64" y="-180" width="128" height="176" rx="10" fill="#c08552" stroke="#8b5e34" strokeWidth="2.5" />
      <rect x="-56" y="-170" width="112" height="158" rx="4" fill="#fffdf6" stroke="#e5dcc5" strokeWidth="1.5" />
      <rect x="-20" y="-186" width="40" height="14" rx="4" fill="#94a3b8" stroke="#64748b" strokeWidth="2" />
      {ROWS.map((r, i) => {
        const y = -148 + i * 30;
        const Icon = THINGS[r.thing];
        const m = marks[i];
        return (
          <g key={r.thing} transform={`translate(0 ${y})`}>
            <path d="M-52 15 H52" stroke="#dbeafe" strokeWidth="1.5" />
            <g transform={`translate(-36 0) scale(${r.thing === "leaf" ? 0.42 : r.thing === "spoon" ? 0.55 : 0.75})`}>
              <Icon />
            </g>
            {m !== false && (
              <g transform="translate(6 0)">
                <Mark floats={r.floats} at={m} />
              </g>
            )}
          </g>
        );
      })}
      {done !== undefined && (
        <g transform="translate(46 -168)">
          <Appear at={done} dur={0.5}>
            <circle r="14" fill={FLOAT_GREEN} stroke="#fff" strokeWidth="3" />
          </Appear>
          <Draw d="M-6 0 L-1 5 L7 -5" stroke="#fff" width={3.5} at={done + 0.3} dur={0.4} />
        </g>
      )}
    </g>
  );
}

/** Round paper dots and strips that drift down, like a party. Not magic. */
function Confetti({ at }: { at: number }) {
  const bits: [number, number, string, number, boolean][] = [
    [230, 70, "#ef4444", 0, true],
    [290, 40, "#f59e0b", 0.7, false],
    [350, 80, "#22c55e", 1.4, true],
    [420, 50, "#3b82f6", 0.3, false],
    [490, 75, "#ec4899", 1.1, true],
    [550, 45, "#a855f7", 1.8, false],
    [600, 85, "#facc15", 0.5, true],
    [260, 110, "#06b6d4", 2.2, false],
    [520, 115, "#f97316", 2.6, true],
  ];
  return (
    <Appear at={at} dur={0.4}>
      {bits.map(([x, y, c, d, strip]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Move move="float-confetti" delay={d}>
            {strip ? <rect x="-3" y="-7" width="6" height="14" rx="2" fill={c} /> : <circle r="5" fill={c} />}
          </Move>
        </g>
      ))}
    </Appear>
  );
}

// ---------------- Scenes ----------------

const KS = 1.1; // kid size
const FEET = 372;

/** 1. A garden, a clear tub of water and a box of things. Both friends hop, ready to play. */
function Scene1() {
  const tw = 250;
  const th = 120;
  const wy = waterTop(th);
  return (
    <Art label="Zoya and Kabir stand in the garden by a clear tub of water. A box holds a leaf, a coin, a cork, a stone and a spoon. Both hop, ready to play.">
      <Garden />
      <Place x={380} y={356}>
        <Tub
          w={tw}
          h={th}
          inside={
            <>
              <Place x={-40} y={wy}>
                <Ripples rx={34} />
              </Place>
              <Place x={50} y={wy}>
                <Ripples rx={26} delay={1.3} />
              </Place>
            </>
          }
        />
      </Place>
      <Place x={560} y={376}>
        <Box openAt={0.6} />
      </Place>
      <Place x={205} y={FEET} s={KS}>
        <Move move="a-hop">
          <Zoya left="up" right="up" />
        </Move>
      </Place>
      <Place x={690} y={FEET} s={KS}>
        <Move move="a-hop" delay={0.4}>
          <Kabir left="down" right="up" />
        </Move>
      </Place>
      <Appear at={2.2}>
        <Say x={300} y={150} w={170} h={46} tx={222} ty={196}>
          <Words>Let us play!</Words>
        </Say>
      </Appear>
      <Place x={470} y={120}>
        <Butterfly color="#f472b6" delay={-1} />
      </Place>
    </Art>
  );
}

/** 2. Kabir guesses "float", puts in the big leaf, and it floats on top. */
function Scene2() {
  const TX = 380;
  const TY = 356;
  const tw = 250;
  const th = 120;
  const wy = waterTop(th);
  const KX = 600;
  // Kabir's left hand, in the picture.
  const hand: [number, number] = [-40, -138];
  const hx = KX + hand[0] * KS;
  const hy = FEET + hand[1] * KS;
  // Where the leaf lands, in tub numbers.
  const lx = 50;
  const land = 2.5;
  // Leaf in the hand, in tub numbers.
  const fromX = hx - 30 - (TX + lx);
  const fromY = hy - (TY + wy + 1);
  return (
    <Art label="Kabir thinks the big leaf will float. He puts it in the water. The leaf floats on top, and rings spread on the water.">
      <Garden />
      <Place x={TX} y={TY}>
        <Tub
          w={tw}
          h={th}
          inside={
            <>
              <Place x={lx} y={wy}>
                <Splash at={land} rx={36} drops={false} />
                <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={land + 0.8} dur={0.5}>
                  <Ripples rx={40} />
                </Step>
              </Place>
              <Place x={lx} y={wy + 1}>
                <Step from={{ x: fromX }} to={{ x: 0 }} at={1.6} dur={0.9} ease="easeOut">
                  <Step from={{ y: fromY, scaleY: 1 }} to={{ y: 0, scaleY: 0.46 }} at={1.6} dur={0.9} ease="easeIn">
                    <Move move="float-bob">
                      <Leaf />
                    </Move>
                  </Step>
                </Step>
              </Place>
            </>
          }
        />
      </Place>
      <Place x={170} y={FEET} s={KS}>
        <Step from={{ y: 0 }} to={{ y: -10 }} at={land + 0.2} dur={0.3} loop rest={0.6}>
          <Zoya left="down" right="up" />
        </Step>
      </Place>
      <Place x={KX} y={FEET} s={KS}>
        <Kabir left={hand} right="down" />
      </Place>
      <Appear at={0.4}>
        <Think x={690} y={140} w={130} h={62} tx={618} ty={208}>
          <g transform="translate(-34 -2) scale(0.5)">
            <Leaf />
          </g>
          <g transform="translate(16 0)">
            <Words size={19} y={6}>
              float?
            </Words>
          </g>
        </Think>
      </Appear>
      <g transform="translate(744 116)">
        <Appear at={land + 0.6}>
          <circle r="15" fill={FLOAT_GREEN} stroke="#fff" strokeWidth="3" />
        </Appear>
        <Draw d="M-7 0 L-2 5 L7 -6" stroke="#fff" width={3.5} at={land + 0.9} dur={0.4} />
      </g>
    </Art>
  );
}

/** 3. Zoya guesses the tiny coin will float. Plop! It sinks to the bottom, with bubbles. */
function Scene3() {
  const TX = 420;
  const TY = 356;
  const tw = 250;
  const th = 120;
  const wy = waterTop(th);
  const ZX = 215;
  const hand: [number, number] = [40, -138];
  const hx = ZX + hand[0] * KS;
  const hy = FEET + hand[1] * KS - 6;
  const cx = -70; // where the coin goes in, in tub numbers
  const bottom = -18;
  const above = -150; // above the water, in tub numbers
  const plop = 2.0;
  return (
    <Art label="Zoya thinks the tiny coin will float. She drops it in. Plop! The coin sinks slowly to the bottom of the clear tub, and bubbles rise.">
      <Garden />
      <Place x={TX} y={TY}>
        <Tub
          w={tw}
          h={th}
          inside={
            <>
              <Place x={cx} y={wy}>
                <Splash at={plop} rx={30} />
              </Place>
              <OneBubble x={cx - 4} y={wy + 30} at={plop + 0.4} rise={26} />
              <OneBubble x={cx + 5} y={wy + 46} at={plop + 0.9} rise={40} r={2.4} />
              <OneBubble x={cx - 2} y={bottom - 6} at={plop + 1.8} rise={56} />
              <OneBubble x={cx + 4} y={bottom - 4} at={plop + 2.3} rise={56} r={2.2} />
              <Place x={cx} y={bottom}>
                <Step from={{ y: wy - bottom }} to={{ y: 0 }} at={plop + 0.05} dur={2} ease="easeInOut">
                  <Step from={{ y: above - wy }} to={{ y: 0 }} at={1.6} dur={0.4} ease="easeIn">
                    <Step from={{ x: hx - (TX + cx), y: hy - (TY + above) }} to={{ x: 0, y: 0 }} at={0.7} dur={0.7} ease="easeInOut">
                      <Step from={{ scaleY: 1 }} to={{ scaleY: 0.5 }} at={plop + 2.1} dur={0.3}>
                        <Coin />
                      </Step>
                    </Step>
                  </Step>
                </Step>
              </Place>
            </>
          }
        />
      </Place>
      <Place x={ZX} y={FEET} s={KS}>
        <Zoya left="down" right={hand} />
      </Place>
      <Place x={650} y={FEET} s={KS}>
        <Kabir left="reach" right="down" />
      </Place>
      <Appear at={0.2}>
        <Think x={110} y={140} w={130} h={62} tx={196} ty={206}>
          <g transform="translate(-36 0) scale(1.1)">
            <Coin />
          </g>
          <g transform="translate(16 0)">
            <Words size={19} y={6}>
              float?
            </Words>
          </g>
        </Think>
      </Appear>
      <Appear at={plop}>
        <g transform={`translate(${TX + cx - 10} 216) rotate(-8)`}>
          <Words size={24} color="#0369a1">
            Plop!
          </Words>
        </g>
      </Appear>
      {/* A down arrow beside the tub: it went to the bottom */}
      <Draw d={`M${TX + tw / 2 + 22} ${TY + wy} V${TY - 22}`} stroke={SINK_BLUE} width={4} at={plop + 1} dur={1.4} />
      <Appear at={plop + 2.2}>
        <path d={`M${TX + tw / 2 + 12} ${TY - 32} L${TX + tw / 2 + 22} ${TY - 18} L${TX + tw / 2 + 32} ${TY - 32}`} stroke={SINK_BLUE} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Appear>
    </Art>
  );
}

/** A light bulb: "now I know". */
function Bulb() {
  return (
    <g>
      <path d="M0 -20 C12 -20 18 -10 14 0 C12 5 8 7 7 12 H-7 C-8 7 -12 5 -14 0 C-18 -10 -12 -20 0 -20 Z" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
      <rect x="-7" y="12" width="14" height="8" rx="2" fill="#94a3b8" stroke="#64748b" strokeWidth="1.5" />
      <path d="M-4 0 L0 6 L4 0" stroke="#ca8a04" strokeWidth="1.8" fill="none" />
      <g stroke="#facc15" strokeWidth="3" strokeLinecap="round">
        <path d="M0 -28 V-34 M20 -18 L25 -22 M-20 -18 L-25 -22 M24 0 H30 M-24 0 H-30" />
      </g>
    </g>
  );
}

/** 4. "My guess was wrong." Kabir does not laugh. He puts a kind hand on her shoulder. */
function Scene4() {
  const tw = 190;
  const th = 110;
  const wy = waterTop(th);
  const ZX = 300;
  const KX = 390;
  // Zoya's right shoulder, in Kabir's numbers.
  const shoulder: [number, number] = [(ZX + 15 * KS - KX) / KS, -92];
  return (
    <Art label="Zoya says her guess was wrong. Kabir does not laugh. He puts a kind hand on her shoulder and says that is fine. A wrong guess helps us learn.">
      <Garden />
      <Place x={640} y={356}>
        <Tub
          w={tw}
          h={th}
          inside={
            <>
              <Place x={-40} y={wy}>
                <Ripples rx={30} />
              </Place>
              <Floating thing="leaf" x={-40} wy={wy} />
              <OnBottom thing="coin" x={30} />
              <BubbleLoop x={30} y={-26} delay={0.5} />
            </>
          }
        />
      </Place>
      <Place x={ZX} y={FEET} s={KS}>
        <Zoya />
      </Place>
      <Place x={KX} y={FEET} s={KS}>
        <Kabir left="none" right="down" />
        <Step from={{ rotate: -80 }} to={{ rotate: 0 }} at={1.2} dur={0.7} ease="easeOut">
          <KidArm who="kabir" side={-1} pose={shoulder} pivot />
        </Step>
      </Place>
      {/* Zoya's thought: "?" becomes a light bulb */}
      <Think x={175} y={130} w={110} h={70} tx={278} ty={206}>
        <Step from={{ opacity: 1, scale: 1 }} to={{ opacity: 0, scale: 0.4 }} at={3} dur={0.4}>
          <Words size={42} y={15} color="#64748b">
            ?
          </Words>
        </Step>
        <Appear at={3.3} dur={0.6}>
          <g transform="translate(0 4) scale(0.95)">
            <Bulb />
          </g>
        </Appear>
      </Think>
      <Appear at={1.9}>
        <Say x={520} y={138} w={180} h={48} tx={410} ty={198}>
          <Words>That is fine!</Words>
        </Say>
      </Appear>
      <Place x={348} y={208}>
        <Appear at={2.4}>
          <Heart />
        </Appear>
      </Place>
      <Place x={372} y={196}>
        <Appear at={2.8}>
          <Heart delay={1.2} />
        </Appear>
      </Place>
      <Place x={340} y={214}>
        <Appear at={2.4} dur={0.6}>
          <path d="M0 8 C-20 -6 -12 -22 0 -12 C12 -22 20 -6 0 8 Z" fill="#ff5d8f" transform="translate(4 -14) scale(0.9)" />
        </Appear>
      </Place>
    </Art>
  );
}

/** A small yellow pencil, tip to the right. */
function Pencil() {
  return (
    <g transform="rotate(-30)">
      <rect x="-18" y="-3" width="26" height="6" fill="#facc15" stroke="#a16207" strokeWidth="1.2" />
      <path d="M8 -3 L16 0 L8 3 Z" fill="#f5d0a9" stroke="#a16207" strokeWidth="1.2" />
      <rect x="-22" y="-3" width="4" height="6" fill="#f472b6" />
    </g>
  );
}

/** 5. Cork floats, the stone and the spoon sink. Zoya writes each answer on the chart. */
function Scene5() {
  const TX = 390;
  const TY = 356;
  const tw = 280;
  const th = 120;
  const wy = waterTop(th);
  const high = -176; // where things start, above the tub
  const drop = (x: number, at: number, kind: "cork" | "stone" | "spoon") => {
    const sinks = kind !== "cork";
    const rest = kind === "cork" ? wy - 6 : kind === "stone" ? -24 : -19;
    const surface = kind === "cork" ? wy - 6 : wy;
    const Icon = THINGS[kind];
    return (
      <g key={kind}>
        <Place x={x} y={wy}>
          <Splash at={at + 0.45} rx={26} />
        </Place>
        {sinks && (
          <>
            <OneBubble x={x - 3} y={wy + 34} at={at + 0.8} rise={28} />
            <OneBubble x={x + 4} y={-30} at={at + 1.6} rise={52} r={2.4} />
          </>
        )}
        <Place x={x} y={rest}>
          <Step from={{ y: surface - rest }} to={{ y: 0 }} at={at + 0.5} dur={sinks ? 1.3 : 0.01} ease="easeInOut">
            <Step from={{ y: high - surface, opacity: 0 }} to={{ y: 0, opacity: 1 }} at={at} dur={0.45} ease="easeIn">
              {kind === "spoon" ? (
                <Step from={{ rotate: 40 }} to={{ rotate: -6 }} at={at + 0.4} dur={1.4}>
                  <Spoon />
                </Step>
              ) : kind === "cork" ? (
                <Move move="float-bob">
                  <Cork />
                </Move>
              ) : (
                <Icon />
              )}
            </Step>
          </Step>
        </Place>
      </g>
    );
  };
  return (
    <Art label="They test a cork, a stone and a spoon. The cork floats. The stone and the spoon sink to the bottom. Zoya writes every answer on a chart.">
      <Garden tree={false} />
      <Place x={TX} y={TY}>
        <Tub
          w={tw}
          h={th}
          inside={
            <>
              <Place x={-90} y={wy}>
                <Ripples rx={30} />
              </Place>
              <Floating thing="leaf" x={-90} wy={wy} />
              <OnBottom thing="coin" x={-56} />
              {drop(-20, 0.6, "cork")}
              {drop(40, 1.9, "stone")}
              {drop(100, 3.3, "spoon")}
            </>
          }
        />
      </Place>
      <Place x={680} y={382}>
        <Chart marks={[undefined, undefined, 1.6, 3.4, 4.9]} />
      </Place>
      <Place x={160} y={FEET} s={KS}>
        <Kabir left="down" right="reach" />
      </Place>
      <Place x={590} y={FEET} s={KS}>
        <Zoya left="down" right="none" />
        <Move move="a-work">
          <KidArm who="zoya" side={1} pose={[48, -112]}>
            <Pencil />
          </KidArm>
        </Move>
      </Place>
    </Art>
  );
}

/** 6. All done. "The stuff it is made of matters." They shake hands: good test, partner! */
function Scene6() {
  const tw = 200;
  const th = 115;
  const wy = waterTop(th);
  const ZX = 340;
  const KX = 460;
  const meet: [number, number] = [(400 - ZX) / KS, -80];
  return (
    <Art label="The test is done and the chart is full. Zoya and Kabir shake hands. Good test, partner! Bright paper dots fall like a party.">
      <Garden />
      <Place x={150} y={356}>
        <Tub
          w={tw}
          h={th}
          inside={
            <>
              <Place x={-50} y={wy}>
                <Ripples rx={26} />
              </Place>
              <Floating thing="leaf" x={-50} wy={wy} />
              <Floating thing="cork" x={30} wy={wy} />
              <OnBottom thing="coin" x={-62} />
              <OnBottom thing="stone" x={-14} />
              <OnBottom thing="spoon" x={50} />
              <BubbleLoop x={-14} y={-34} delay={0.3} />
            </>
          }
        />
      </Place>
      <Place x={680} y={382}>
        <Chart marks={[undefined, undefined, undefined, undefined, undefined]} done={2.6} />
      </Place>
      <Place x={ZX} y={FEET} s={KS}>
        <Zoya left="up" right="none" />
      </Place>
      <Place x={KX} y={FEET} s={KS}>
        <Kabir left="none" right="up" />
      </Place>
      {/* The two hands meet in the middle, then give a little shake */}
      <Step from={{ y: 0 }} to={{ y: 5 }} at={1.6} dur={0.22} loop rest={1.2}>
        <Place x={ZX} y={FEET} s={KS}>
          <Step from={{ rotate: 70 }} to={{ rotate: 0 }} at={0.6} dur={0.8} ease="easeOut">
            <KidArm who="zoya" side={1} pose={meet} pivot />
          </Step>
        </Place>
        <Place x={KX} y={FEET} s={KS}>
          <Step from={{ rotate: -70 }} to={{ rotate: 0 }} at={0.6} dur={0.8} ease="easeOut">
            <KidArm who="kabir" side={-1} pose={[-meet[0], meet[1]]} pivot />
          </Step>
        </Place>
      </Step>
      <Appear at={1.8}>
        <Say x={420} y={128} w={240} h={48} tx={448} ty={200}>
          <Words>Good test, partner!</Words>
        </Say>
      </Appear>
      <Confetti at={1.5} />
    </Art>
  );
}

export const FLOAT_ART: Record<string, ComponentType> = {
  "float-1": Scene1,
  "float-2": Scene2,
  "float-3": Scene3,
  "float-4": Scene4,
  "float-5": Scene5,
  "float-6": Scene6,
};
