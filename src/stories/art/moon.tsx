import { useContext, useEffect, useId, useState, type ComponentType, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { Art, Move, Place, W, H } from "./kit";
import { Appear, Draw, LiveContext, Step } from "./play";
import "./moon.css";

/**
 * Meera Asks the Moon.
 * No human faces: Meera and Papa are seen from behind (or from the top of the head).
 * Science: the Sun (the lamp) always lights exactly half of the Moon (the ball): the half that faces it.
 * What changes is how much of that lit half we can see from the Earth (Meera's head).
 * The phase pictures are worked out from the real positions, so they are always right.
 */

// ---------------- Colours ----------------

const SKIN = "#a8683f";
const SKIN_LINE = "#7a4526";
const HAIR = "#2a1a14";
const HAIR_LINE = "#120a07";
const FROCK = "#8b5cf6";
const FROCK_LINE = "#6d28d9";
const RIBBON = "#ef4444";
const SANDAL = "#f59e0b";
const SANDAL_LINE = "#b45309";
const KURTA = "#3b82f6";
const KURTA_LINE = "#1d4ed8";
const PYJAMA = "#eef2f7";
const PYJAMA_LINE = "#9aa5b4";
const LIT = "#fff8dc";
const MOON_DARK = "#2a3263";
const BALL_DARK = "#4b5563";
const FONT = "system-ui, -apple-system, 'Segoe UI', sans-serif";

const deg = (r: number) => (r * 180) / Math.PI;
type Pt = [number, number];

// ---------------- Moon science helpers ----------------

/**
 * What the eye sees of a ball lit by a lamp.
 * theta: angle at the ball between the lamp and the eye. 0 = full, 90 deg = half, 180 deg = new.
 * side: 1 if the lit part is on the eye's right, -1 if on the left.
 */
export function seen(lamp: Pt, ball: Pt, eye: Pt) {
  const lx = lamp[0] - ball[0];
  const ly = lamp[1] - ball[1];
  const ex = eye[0] - ball[0];
  const ey = eye[1] - ball[1];
  const c = (lx * ex + ly * ey) / (Math.hypot(lx, ly) * Math.hypot(ex, ey) || 1);
  const theta = Math.acos(Math.max(-1, Math.min(1, c)));
  // The eye looks along f = ball - eye. Its right hand points along (-fy, fx) on screen.
  const fx = -ex;
  const fy = -ey;
  const side: 1 | -1 = lx * -fy + ly * fx >= 0 ? 1 : -1;
  return { theta, side };
}

/** The lit shape of a moon of radius r, lit on the right. */
function phasePath(r: number, theta: number) {
  const e = Math.abs(Math.cos(theta)) * r;
  const sweep = theta < Math.PI / 2 ? 1 : 0;
  return `M0 ${-r} A${r} ${r} 0 0 1 0 ${r} A${e.toFixed(2)} ${r} 0 0 ${sweep} 0 ${-r} Z`;
}

/** A moon in the sky (or in a picture bubble). No face: just soft grey spots. */
function MoonDisc({ r, theta, side = 1, glow = true }: { r: number; theta: number; side?: 1 | -1; glow?: boolean }) {
  const id = useId().replace(/:/g, "");
  const d = phasePath(r, theta);
  const lit = (1 + Math.cos(theta)) / 2;
  return (
    <g>
      <defs>
        <radialGradient id={`mg${id}`}>
          <stop offset="0.45" stopColor="#fff6cc" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff6cc" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`mc${id}`}>
          <path d={d} transform={side < 0 ? "scale(-1 1)" : undefined} />
        </clipPath>
      </defs>
      {glow && lit > 0.05 && <circle r={r * 2} fill={`url(#mg${id})`} opacity={0.35 + lit * 0.65} />}
      <circle r={r} fill={MOON_DARK} />
      <circle r={r} fill="none" stroke="#5a64a0" strokeWidth={Math.max(1, r * 0.04)} opacity="0.7" />
      <g clipPath={`url(#mc${id})`}>
        <circle r={r} fill={LIT} />
        <g fill="#e8ddb0">
          <circle cx={-r * 0.35} cy={-r * 0.3} r={r * 0.18} />
          <circle cx={r * 0.3} cy={r * 0.25} r={r * 0.22} />
          <circle cx={r * 0.45} cy={-r * 0.42} r={r * 0.1} />
          <circle cx={-r * 0.25} cy={r * 0.5} r={r * 0.12} />
          <circle cx={-r * 0.6} cy={r * 0.08} r={r * 0.09} />
        </g>
      </g>
    </g>
  );
}

/** The white ball on its stick, lit on the half that faces the lamp. dir: angle (radians) towards the lamp. */
function Ball({ r, dir }: { r: number; dir: number }) {
  return (
    <g>
      <circle r={r} fill={BALL_DARK} />
      <path d={`M0 ${-r} A${r} ${r} 0 0 1 0 ${r} Z`} fill="#fffef4" transform={`rotate(${deg(dir).toFixed(1)})`} />
      <circle r={r} fill="none" stroke="#334155" strokeWidth="1.6" />
    </g>
  );
}

const dirTo = (from: Pt, to: Pt) => Math.atan2(to[1] - from[1], to[0] - from[0]);

/** A round picture bubble: "what Meera sees". */
function SeeBubble({ x, y, r, theta, side, label }: { x: number; y: number; r: number; theta: number; side: 1 | -1; label: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 10} fill="#141a3f" stroke="#fff" strokeWidth="4" />
      <MoonDisc r={r} theta={theta} side={side} glow={false} />
      <Tag x={0} y={r + 26} text={label} />
    </g>
  );
}

/** A small white name tag. */
function Tag({ x, y, text, size = 17 }: { x: number; y: number; text: string; size?: number }) {
  const w = text.length * size * 0.56 + 18;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.55} rx={size * 0.75} fill="#fff" stroke="#c7d2fe" strokeWidth="2" />
      <text x="0" y={size * 0.33} textAnchor="middle" fontSize={size} fontWeight="800" fill="#3730a3" fontFamily={FONT}>
        {text}
      </text>
    </g>
  );
}

// ---------------- A clock for the turning test ----------------

/** Seconds since the scene came on screen. 0 while off screen. null for "reduce motion". */
function useClock() {
  const live = useContext(LiveContext);
  const still = useReducedMotion() ?? false;
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!live || still) {
      setT(0);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setT((now - start) / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, still]);
  return still ? null : t;
}

// ---------------- Meera and Papa (seen from behind) ----------------

type MArm = "down" | "sill" | "hold" | "up";
const MEERA_HAND: Record<MArm, Pt> = { down: [21, -44], sill: [30, -94], hold: [28, -100], up: [32, -122] };
/** Where Meera's right hand is (feet at 0,0, scale 1). */
export const meeraHand = (arm: MArm): Pt => MEERA_HAND[arm];

function MeeraArm({ side, arm }: { side: -1 | 1; arm: MArm }) {
  const [hx, hy] = MEERA_HAND[arm];
  return (
    <g>
      <path d={`M${12 * side} -74 L${hx * side} ${hy}`} stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
      <path d={`M${12 * side} -74 L${(12 + (hx - 12) * 0.3) * side} ${-74 + (hy + 74) * 0.3}`} stroke={FROCK} strokeWidth="10" strokeLinecap="round" />
      <circle cx={hx * side} cy={hy} r="5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
    </g>
  );
}

/** Meera from behind: one long braid with a red ribbon, a purple frock. Feet at (0, 0). About 120 tall. */
function Meera({ left = "down", right = "down" }: { left?: MArm; right?: MArm }) {
  return (
    <g>
      <rect x="-11" y="-32" width="7" height="28" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <rect x="4" y="-32" width="7" height="28" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <ellipse cx="-8" cy="-4" rx="8.5" ry="5" fill={SANDAL} stroke={SANDAL_LINE} strokeWidth="2" />
      <ellipse cx="8" cy="-4" rx="8.5" ry="5" fill={SANDAL} stroke={SANDAL_LINE} strokeWidth="2" />
      <MeeraArm side={-1} arm={left} />
      <MeeraArm side={1} arm={right} />
      <path d="M-13 -80 Q0 -84 13 -80 L30 -30 Q0 -22 -30 -30 Z" fill={FROCK} stroke={FROCK_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-26 -38 Q0 -31 26 -38" stroke="#fde68a" strokeWidth="3" fill="none" />
      <g fill="#ddd6fe">
        {[
          [-10, -62],
          [9, -56],
          [-16, -46],
          [16, -44],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="2.4" />
        ))}
      </g>
      <rect x="-5" y="-86" width="10" height="8" rx="3" fill={SKIN} />
      {/* Ears peek out at the sides */}
      <ellipse cx="-19" cy="-98" rx="3.5" ry="5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      <ellipse cx="19" cy="-98" rx="3.5" ry="5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      <circle cx="0" cy="-100" r="19" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
      <ellipse cx="-7" cy="-110" rx="6" ry="3" fill="#fff" opacity="0.25" />
      {/* The long braid down her back */}
      <g fill={HAIR} stroke={HAIR_LINE} strokeWidth="1.5">
        {[-84, -76, -68, -60].map((y, i) => (
          <ellipse key={y} cx={i % 2 ? 1.5 : -1.5} cy={y} rx="5.5" ry="5" />
        ))}
      </g>
      <path d="M0 -55 l-7 -4 v8 z M0 -55 l7 -4 v8 z" fill={RIBBON} stroke="#b91c1c" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M-2 -53 q-1 6 -3 9 M2 -53 q1 6 3 9" stroke={HAIR} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

type PArm = "down" | "reach" | "up" | "wave";
const PAPA_HAND: Record<PArm, Pt> = { down: [32, -78], reach: [76, -116], up: [46, -214], wave: [58, -196] };

function PapaArm({ side, arm }: { side: -1 | 1; arm: PArm }) {
  const [hx, hy] = PAPA_HAND[arm];
  const sx = 23 * side;
  const sy = -148;
  const ex = sx + (hx * side - sx) * 0.45;
  const ey = sy + (hy - sy) * 0.45;
  return (
    <g>
      <path d={`M${sx} ${sy} L${hx * side} ${hy}`} stroke={SKIN} strokeWidth="10" strokeLinecap="round" />
      <path d={`M${sx} ${sy} L${ex} ${ey}`} stroke={KURTA} strokeWidth="15" strokeLinecap="round" />
      <circle cx={hx * side} cy={hy} r="7" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
    </g>
  );
}

/** Papa from behind: short black hair, a blue kurta, white pyjama. Feet at (0, 0). About 200 tall. */
function Papa({ left = "down", right = "down" }: { left?: PArm; right?: PArm }) {
  return (
    <g>
      <rect x="-22" y="-74" width="17" height="70" rx="6" fill={PYJAMA} stroke={PYJAMA_LINE} strokeWidth="2" />
      <rect x="5" y="-74" width="17" height="70" rx="6" fill={PYJAMA} stroke={PYJAMA_LINE} strokeWidth="2" />
      <ellipse cx="-14" cy="-4" rx="12" ry="5.5" fill="#6b3f1a" />
      <ellipse cx="14" cy="-4" rx="12" ry="5.5" fill="#6b3f1a" />
      <PapaArm side={-1} arm={left} />
      <PapaArm side={1} arm={right} />
      <path d="M-25 -156 Q0 -162 25 -156 L36 -58 Q0 -50 -36 -58 Z" fill={KURTA} stroke={KURTA_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M0 -158 V-60" stroke={KURTA_LINE} strokeWidth="2" opacity="0.5" />
      <path d="M-34 -66 Q0 -58 34 -66" stroke="#93c5fd" strokeWidth="3" fill="none" />
      <rect x="-8" y="-166" width="16" height="12" rx="4" fill={SKIN} />
      <ellipse cx="-21" cy="-178" rx="4.5" ry="7" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      <ellipse cx="21" cy="-178" rx="4.5" ry="7" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
      <circle cx="0" cy="-180" r="21" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
      <ellipse cx="-8" cy="-192" rx="7" ry="3.5" fill="#fff" opacity="0.22" />
    </g>
  );
}

// ---------------- Top view of Meera (looking down from the ceiling) ----------------

/** Meera seen from above, facing +x. Head (the Earth) at (0, 0). Holds a stick of length `reach`. */
function MeeraTop({ reach }: { reach: number }) {
  return (
    <g>
      <path d={`M36 0 L${reach - 12} 0`} stroke="#a16207" strokeWidth="5" strokeLinecap="round" />
      <path d="M-2 -24 Q22 -20 36 -5 M-2 24 Q22 20 36 5" stroke={SKIN} strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M-2 -24 Q8 -23 14 -19 M-2 24 Q8 23 14 19" stroke={FROCK} strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx="37" cy="-4" r="5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.4" />
      <circle cx="37" cy="4" r="5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.4" />
      <ellipse cx="-6" cy="0" rx="15" ry="30" fill={FROCK} stroke={FROCK_LINE} strokeWidth="2.5" />
      {/* Braid hangs down her back */}
      <g fill={HAIR} stroke={HAIR_LINE} strokeWidth="1.4">
        {[-18, -25, -32].map((x) => (
          <ellipse key={x} cx={x} cy="0" rx="5" ry="4.5" />
        ))}
      </g>
      <path d="M-37 0 l-5 -6 v12 z" fill={RIBBON} />
      <circle r="17" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
      <path d="M13 0 H-13" stroke="#5a3b2e" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="4" cy="-7" rx="5" ry="2.5" fill="#fff" opacity="0.25" />
    </g>
  );
}

// ---------------- Places ----------------

function Star({ x, y, r = 4, delay = 0 }: { x: number; y: number; r?: number; delay?: number }) {
  const k = r * 0.25;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="moon-twinkle" delay={delay}>
        <path d={`M0 ${-r} Q${k} ${-k} ${r} 0 Q${k} ${k} 0 ${r} Q${-k} ${k} ${-r} 0 Q${-k} ${-k} 0 ${-r} Z`} fill="#fffbe6" />
      </Move>
    </g>
  );
}

const STARS: [number, number, number][] = [
  [40, 40, 4],
  [120, 90, 3],
  [210, 30, 5],
  [300, 70, 3],
  [360, 140, 4],
  [460, 36, 3],
  [560, 60, 5],
  [640, 30, 3],
  [700, 110, 4],
  [770, 60, 3],
  [90, 170, 3],
  [740, 190, 3],
  [250, 190, 3],
  [600, 170, 4],
];

function Stars({ only }: { only?: (x: number, y: number) => boolean }) {
  return (
    <g>
      {STARS.filter(([x, y]) => (only ? only(x, y) : true)).map(([x, y, r], i) => (
        <Star key={`${x}${y}`} x={x} y={y} r={r} delay={-i * 0.37} />
      ))}
    </g>
  );
}

/** A night window. Inside (0,0)-(w,h): sky, stars and whatever is passed in. */
function NightWindow({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  const id = useId().replace(/:/g, "");
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={`ns${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141a4a" />
          <stop offset="1" stopColor="#3b3f8f" />
        </linearGradient>
        <clipPath id={`nw${id}`}>
          <rect width={w} height={h} rx="6" />
        </clipPath>
      </defs>
      <rect x="-12" y="-12" width={w + 24} height={h + 24} rx="10" fill="#e9d5b5" stroke="#b08b5a" strokeWidth="3" />
      <g clipPath={`url(#nw${id})`}>
        <rect width={w} height={h} fill={`url(#ns${id})`} />
        <g transform={`translate(${-x} ${-y})`}>
          <Stars only={(sx, sy) => sx > x && sx < x + w && sy > y && sy < y + h} />
        </g>
        {children}
        {/* Far roof tops */}
        <path d={`M0 ${h - 16} h${w * 0.3} v-14 h${w * 0.2} v8 h${w * 0.25} v-20 h${w * 0.25} V${h} H0 Z`} fill="#1b1f45" />
      </g>
      <path d={`M${w / 2} 0 V${h} M0 ${h / 2} H${w}`} stroke="#b08b5a" strokeWidth="6" />
      <rect x="-18" y={h + 8} width={w + 36} height="14" rx="5" fill="#c79a63" stroke="#8a6232" strokeWidth="2.5" />
    </g>
  );
}

function Curtain({ x, y, h, flip }: { x: number; y: number; h: number; flip?: boolean }) {
  return (
    <Place x={x} y={y} flip={flip}>
      <Move move="moon-curtain">
        <path d={`M0 0 H40 Q30 ${h * 0.5} 46 ${h} H0 Z`} fill="#f472b6" stroke="#be185d" strokeWidth="2.5" />
        <path d={`M12 4 Q8 ${h * 0.5} 14 ${h - 4} M26 4 Q20 ${h * 0.5} 30 ${h - 4}`} stroke="#fbcfe8" strokeWidth="3" fill="none" />
      </Move>
    </Place>
  );
}

/** Meera's room at night: a warm wall, a wooden floor. */
function Room({ children }: { children?: ReactNode }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`wall${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7dcb4" />
          <stop offset="1" stopColor="#efc995" />
        </linearGradient>
        <linearGradient id={`floor${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c98f5b" />
          <stop offset="1" stopColor="#a96f3d" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#wall${id})`} />
      {children}
      <rect y="300" width={W} height="100" fill={`url(#floor${id})`} />
      <rect y="294" width={W} height="10" fill="#b07a45" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M0 ${322 + i * 22} H${W}`} stroke="#94602f" strokeWidth="2" opacity="0.4" />
      ))}
      <ellipse cx="420" cy="370" rx="250" ry="24" fill="#fda4af" opacity="0.55" />
    </g>
  );
}

/** A table lamp with a bare bulb. Base on the table at (0, 0). Bulb centre at (0, -66). */
function Lamp({ on, at = 0 }: { on: boolean; at?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <radialGradient id={`lg${id}`}>
          <stop offset="0" stopColor="#fffbe0" stopOpacity="1" />
          <stop offset="0.25" stopColor="#ffe58a" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffd34d" stopOpacity="0" />
        </radialGradient>
      </defs>
      {on && (
        <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={at} dur={0.6}>
          <g transform="translate(0 -66)">
            <Move move="moon-glow">
              <circle r="120" fill={`url(#lg${id})`} />
            </Move>
          </g>
        </Step>
      )}
      <ellipse cx="0" cy="-4" rx="30" ry="8" fill="#475569" />
      <rect x="-26" y="-10" width="52" height="10" rx="5" fill="#64748b" />
      <rect x="-4" y="-50" width="8" height="42" rx="3" fill="#94a3b8" />
      <rect x="-9" y="-54" width="18" height="10" rx="2" fill="#cbd5e1" />
      <circle cy="-68" r="17" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
      {on && (
        <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={at} dur={0.3}>
          <circle cy="-68" r="17" fill="#fff6bf" stroke="#fde68a" strokeWidth="2" />
          <path d="M-5 -66 q5 -10 10 0" stroke="#f59e0b" strokeWidth="2" fill="none" />
        </Step>
      )}
    </g>
  );
}

function Table({ x, w = 200 }: { x: number; w?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x={-w / 2 + 14} y="256" width="12" height="114" rx="4" fill="#7c4a1e" />
      <rect x={w / 2 - 26} y="256" width="12" height="114" rx="4" fill="#7c4a1e" />
      <rect x={-w / 2} y="244" width={w} height="16" rx="5" fill="#a0612b" stroke="#6b3f1a" strokeWidth="2.5" />
      <ellipse cx="0" cy="372" rx={w * 0.55} ry="8" fill="#000" opacity="0.12" />
    </g>
  );
}

function Calendar({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="-8" r="4" fill="#6b3f1a" />
      <rect x="-40" y="0" width="80" height="84" rx="6" fill="#fff" stroke="#94a3b8" strokeWidth="2.5" />
      <rect x="-40" y="0" width="80" height="20" rx="6" fill="#ef4444" />
      <text x="0" y="66" textAnchor="middle" fontSize="40" fontWeight="900" fill="#334155" fontFamily={FONT}>
        8
      </text>
      {/* The old page flips up out of the way */}
      <Step from={{ scaleY: 1, opacity: 1 }} to={{ scaleY: 0.05, opacity: 0 }} at={2.6} dur={0.7} origin="50% 0%">
        <rect x="-40" y="18" width="80" height="66" rx="4" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
        <text x="0" y="66" textAnchor="middle" fontSize="40" fontWeight="900" fill="#334155" fontFamily={FONT}>
          1
        </text>
      </Step>
    </g>
  );
}

// ---------------- Scene 1: the moon is only half ----------------

function MoonChanges() {
  const win = { x: 210, y: 34, w: 380, h: 230 };
  return (
    <Art label="Meera looks out of her window at night. First the moon is round and full. A week later it is only half. A question mark pops up over her head.">
      <rect width={W} height={H} fill="#3a3270" />
      <rect width={W} height={H} fill="#f7dcb4" opacity="0.35" />
      <NightWindow {...win}>
        <g transform="translate(150 0)">
          <Move move="moon-drift">
            <ellipse cx="60" cy="170" rx="50" ry="12" fill="#5b5fa8" opacity="0.55" />
          </Move>
        </g>
        <g transform="translate(270 92)">
          <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={2.2} dur={1.2}>
            <MoonDisc r={42} theta={0} />
          </Step>
          <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={2.2} dur={1.2}>
            {/* A week after full moon the left half is lit (last quarter). */}
            <MoonDisc r={42} theta={Math.PI / 2} side={-1} />
          </Step>
        </g>
        <g transform="translate(90 40)">
          <Appear at={1.4}>
            <Tag x={0} y={0} text="1 week later" size={16} />
          </Appear>
        </g>
      </NightWindow>
      <Curtain x={150} y={18} h={270} />
      <Curtain x={650} y={18} h={270} flip />
      <rect x="140" y="10" width="520" height="12" rx="6" fill="#8a6232" />
      <Place x={400} y={440} s={1.75}>
        <Meera left="sill" right="sill" />
      </Place>
      <g transform="translate(318 214)">
        <Step from={{ opacity: 0, scale: 0.3, y: 20 }} to={{ opacity: 1, scale: 1, y: 0 }} at={3.6} dur={0.6} ease="backOut">
          <Move move="moon-bob">
            <text x="0" y="0" textAnchor="middle" fontSize="64" fontWeight="900" fill="#facc15" stroke="#fff" strokeWidth="6" paintOrder="stroke" fontFamily={FONT}>
              ?
            </text>
          </Move>
        </Step>
      </g>
    </Art>
  );
}

// ---------------- Scene 2: Papa laughs and has an idea ----------------

function IdeaBulb() {
  return (
    <g>
      <g stroke="#facc15" strokeWidth="4" strokeLinecap="round">
        {[-60, -30, 0, 30, 60].map((a) => (
          <path key={a} d="M0 -30 V-42" transform={`rotate(${a})`} />
        ))}
      </g>
      <circle r="20" fill="#fde047" stroke="#ca8a04" strokeWidth="2.5" />
      <rect x="-9" y="16" width="18" height="12" rx="3" fill="#94a3b8" stroke="#64748b" strokeWidth="2" />
      <path d="M-6 4 q6 -12 12 0" stroke="#ca8a04" strokeWidth="2.5" fill="none" />
      <ellipse cx="-7" cy="-8" rx="5" ry="3" fill="#fff" opacity="0.7" />
    </g>
  );
}

function PapaLaughs() {
  return (
    <Art label="Papa laughs. Nobody eats the moon, he says. He has an idea. The calendar page flips: one week has gone by.">
      <Room>
        <NightWindow x={560} y={50} w={180} h={160}>
          <g transform="translate(120 62)">
            <MoonDisc r={26} theta={Math.PI / 2} side={-1} />
          </g>
        </NightWindow>
        <Calendar x={140} y={90} />
        <g transform="translate(140 214)">
          <Appear at={3.3}>
            <Tag x={0} y={0} text="1 week" />
          </Appear>
        </g>
      </Room>
      <Place x={320} y={372}>
        <Move move="moon-chuckle">
          <Papa left="down" right="wave" />
        </Move>
      </Place>
      {/* "Ha ha!" floats up while Papa laughs */}
      {[0, 0.8, 1.6].map((d, i) => (
        <g key={d} transform={`translate(${262 + i * 12} ${168 - i * 6})`}>
          <Move move="moon-ha" delay={d}>
            <text fontSize="22" fontWeight="900" fill="#0d9488" stroke="#fff" strokeWidth="4" paintOrder="stroke" fontFamily={FONT}>
              ha
            </text>
          </Move>
        </g>
      ))}
      <Place x={450} y={372} s={1.05}>
        <Meera />
      </Place>
      {/* Meera's question fades away when Papa gets his idea */}
      <g transform="translate(450 232)">
        <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={1.6} dur={0.5}>
          <text textAnchor="middle" fontSize="40" fontWeight="900" fill="#facc15" stroke="#fff" strokeWidth="5" paintOrder="stroke" fontFamily={FONT}>
            ?
          </text>
        </Step>
      </g>
      <g transform="translate(320 112)">
        <Appear at={1.9} dur={0.6}>
          <IdeaBulb />
        </Appear>
      </g>
    </Art>
  );
}

// ---------------- Scene 3: the lamp is the Sun, the ball is the Moon ----------------

const S3_LAMP: Pt = [190, 244 - 68];
const S3_BALL: Pt = [512, 186];

function LampAndBall() {
  const hand = meeraHand("hold");
  const hx = 540 + hand[0] * 1.1;
  const hy = 372 + hand[1] * 1.1;
  return (
    <Art label="Papa puts a lamp on the table. This lamp is the sun. He gives Meera a white ball on a stick. This ball is the moon. The lamp lights the side of the ball that faces it.">
      <Room>
        <NightWindow x={640} y={50} w={120} h={150} />
      </Room>
      <Table x={190} />
      <Place x={330} y={372}>
        <Papa left="reach" right="down" />
      </Place>
      <Place x={540} y={372} s={1.1}>
        <Meera right="hold" />
      </Place>
      {/* The room light goes off for the test */}
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={1.1} dur={0.8}>
        <rect width={W} height={H} fill="#0f1440" opacity="0.5" />
      </Step>
      {/* Papa sets the lamp down on the table */}
      <g transform="translate(190 244)">
        <Step from={{ y: -50, opacity: 0 }} to={{ y: 0, opacity: 1 }} at={0.2} dur={0.8} ease="easeOut">
          <Lamp on at={1.5} />
        </Step>
      </g>
      {/* The ball on a stick appears in Meera's hand */}
      <Appear at={2.4} dur={0.6}>
        <path d={`M${hx} ${hy} L${S3_BALL[0] + 8} ${S3_BALL[1] + 14}`} stroke="#a16207" strokeWidth="5" strokeLinecap="round" />
        <g transform={`translate(${S3_BALL[0]} ${S3_BALL[1]})`}>
          <Ball r={20} dir={dirTo(S3_BALL, S3_LAMP)} />
        </g>
        <circle cx={hx} cy={hy} r="5.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      </Appear>
      <Appear at={3.0}>
        <Tag x={190} y={92} text="Sun" size={20} />
      </Appear>
      <Appear at={3.5}>
        <Tag x={512} y={142} text="Moon" size={20} />
      </Appear>
    </Art>
  );
}

// ---------------- Scene 4: Meera turns around (seen from the ceiling) ----------------

const S4_LAMP: Pt = [150, 205];
const S4_HEAD: Pt = [480, 210];
const S4_REACH = 122;

/** Turn angle (degrees, counter-clockwise on screen is negative) at time t. Stops at each quarter. */
function turnAt(t: number | null) {
  if (t === null) return 0;
  const cycle = 8.4;
  let tt = t % cycle;
  tt -= 0.8;
  if (tt < 0) return 0;
  const seg = 1.1;
  const rest = 0.5;
  for (let i = 0; i < 4; i++) {
    if (tt < seg) {
      const p = 0.5 - 0.5 * Math.cos((Math.PI * tt) / seg);
      return -(i + p) * 90;
    }
    tt -= seg;
    if (tt < rest) return -(i + 1) * 90;
    tt -= rest;
  }
  return 0;
}

function TopFloor() {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <radialGradient id={`tl${id}`} cx={S4_LAMP[0] / W} cy={S4_LAMP[1] / H} r="0.9">
          <stop offset="0" stopColor="#fff2b3" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffd970" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffd970" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="#5a3d27" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M0 ${i * 48 + 10} H${W}`} stroke="#4a3020" strokeWidth="3" />
      ))}
      <circle cx={S4_HEAD[0]} cy={S4_HEAD[1]} r="168" fill="#7c3a5a" opacity="0.65" />
      <circle cx={S4_HEAD[0]} cy={S4_HEAD[1]} r="156" fill="none" stroke="#f9a8d4" strokeWidth="3" opacity="0.5" />
      <rect width={W} height={H} fill="#0f1440" opacity="0.35" />
      <rect width={W} height={H} fill={`url(#tl${id})`} />
    </g>
  );
}

function TopLamp({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-62" y="-62" width="124" height="124" rx="14" fill="#a0612b" stroke="#6b3f1a" strokeWidth="3" />
      <circle r="30" fill="#64748b" />
      <Move move="moon-glow">
        <circle r="44" fill="#fff2a8" opacity="0.55" />
      </Move>
      <circle r="18" fill="#fff6bf" stroke="#fde68a" strokeWidth="3" />
    </g>
  );
}

function MeeraTurns() {
  const t = useClock();
  const a = turnAt(t);
  const r = (a * Math.PI) / 180;
  const ball: Pt = [S4_HEAD[0] + Math.cos(r) * S4_REACH, S4_HEAD[1] + Math.sin(r) * S4_REACH];
  const view = seen(S4_LAMP, ball, S4_HEAD);
  return (
    <Art label="Seen from the ceiling: Meera's head is the Earth. She holds the ball and turns slowly around. The lit half of the ball always faces the lamp. A bubble shows what Meera sees: full, then half, then dark, then half again.">
      <TopFloor />
      <Draw d={`M${S4_HEAD[0]} ${S4_HEAD[1] - S4_REACH} A${S4_REACH} ${S4_REACH} 0 1 0 ${S4_HEAD[0] + 0.1} ${S4_HEAD[1] - S4_REACH}`} stroke="#fde68a" width={3} at={0.2} dur={1} opacity={0.55} />
      {/* Turning arrow */}
      <Draw d={`M${S4_HEAD[0] + 150} ${S4_HEAD[1] + 50} A158 158 0 0 0 ${S4_HEAD[0] + 120} ${S4_HEAD[1] - 104}`} stroke="#fff" width={5} at={0.4} dur={0.8} />
      <Appear at={1.1}>
        <path d={`M${S4_HEAD[0] + 106} ${S4_HEAD[1] - 122} l20 2 l-8 18 z`} fill="#fff" />
      </Appear>
      <TopLamp x={S4_LAMP[0]} y={S4_LAMP[1]} />
      <Tag x={S4_LAMP[0]} y={S4_LAMP[1] + 92} text="Sun" />
      {/* Meera's line of sight to the ball */}
      <path d={`M${S4_HEAD[0]} ${S4_HEAD[1]} L${ball[0]} ${ball[1]}`} stroke="#fff" strokeWidth="2" strokeDasharray="4 6" opacity="0.5" />
      <g transform={`translate(${S4_HEAD[0]} ${S4_HEAD[1]}) rotate(${a})`}>
        <MeeraTop reach={S4_REACH} />
      </g>
      <g transform={`translate(${ball[0]} ${ball[1]})`}>
        <Ball r={17} dir={dirTo(ball, S4_LAMP)} />
      </g>
      <Appear at={0.6}>
        <g transform="translate(705 96)">
          <text y="-66" textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff" fontFamily={FONT}>
            Meera sees
          </text>
          <circle r="54" fill="#141a3f" stroke="#fff" strokeWidth="4" />
          <MoonDisc r={42} theta={view.theta} side={view.side} glow={false} />
        </g>
      </Appear>
    </Art>
  );
}

// ---------------- Scene 5: the picture that explains it ----------------

const S5_LAMP: Pt = [112, 205];
const S5_HEAD: Pt = [440, 205];
const S5_R = 124;

function at5(angleDeg: number): Pt {
  const r = (angleDeg * Math.PI) / 180;
  return [S5_HEAD[0] + Math.cos(r) * S5_R, S5_HEAD[1] + Math.sin(r) * S5_R];
}

const S5_SPOTS: { a: number; bubble: Pt; label: string; at: number }[] = [
  { a: 0, bubble: [690, 205], label: "Full", at: 0.9 },
  { a: -90, bubble: [578, 66], label: "Half", at: 2.0 },
  { a: -140, bubble: [262, 58], label: "Crescent", at: 3.1 },
  { a: 90, bubble: [578, 332], label: "Half", at: 4.2 },
];

function Diagram() {
  const id = useId().replace(/:/g, "");
  return (
    <Art label="A picture from the top. The lamp lights the half of the ball that faces it, in every spot. From Meera's head we see the ball full, half, or a thin crescent.">
      <defs>
        <radialGradient id={`dl${id}`} cx={S5_LAMP[0] / W} cy={S5_LAMP[1] / H} r="0.8">
          <stop offset="0" stopColor="#fff2b3" stopOpacity="0.8" />
          <stop offset="0.4" stopColor="#ffe08a" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="#1e2457" />
      <rect width={W} height={H} fill={`url(#dl${id})`} />
      {/* Lamp = Sun, with rays that draw themselves */}
      <g transform={`translate(${S5_LAMP[0]} ${S5_LAMP[1]})`}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <Draw key={i} d={`M${Math.cos(a) * 34} ${Math.sin(a) * 34} L${Math.cos(a) * 52} ${Math.sin(a) * 52}`} stroke="#facc15" width={5} at={0.1 + i * 0.03} dur={0.4} />
          );
        })}
        <Move move="moon-glow">
          <circle r="30" fill="#ffe066" stroke="#f59e0b" strokeWidth="3" />
        </Move>
      </g>
      <Tag x={S5_LAMP[0]} y={S5_LAMP[1] + 82} text="Lamp = Sun" size={15} />
      {/* The path of the ball around Meera's head */}
      <Draw d={`M${S5_HEAD[0] + S5_R} ${S5_HEAD[1]} A${S5_R} ${S5_R} 0 1 0 ${S5_HEAD[0] + S5_R} ${S5_HEAD[1] + 0.1}`} stroke="#a5b4fc" width={3} at={0.2} dur={0.9} opacity={0.6} />
      {/* Meera's head = Earth, seen from the top */}
      <g transform={`translate(${S5_HEAD[0]} ${S5_HEAD[1]})`}>
        <g fill={HAIR} stroke={HAIR_LINE} strokeWidth="1.4">
          <ellipse cx="-18" cy="12" rx="5" ry="4.5" />
          <ellipse cx="-23" cy="17" rx="5" ry="4.5" />
        </g>
        <circle r="20" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
        <ellipse cx="4" cy="-8" rx="6" ry="3" fill="#fff" opacity="0.25" />
      </g>
      <Tag x={S5_HEAD[0]} y={S5_HEAD[1] + 44} text="Meera = Earth" size={14} />
      {S5_SPOTS.map(({ a, bubble, label, at }) => {
        const ball = at5(a);
        const v = seen(S5_LAMP, ball, S5_HEAD);
        return (
          <g key={`${a}`}>
            {/* Light goes from the lamp to the ball */}
            <Draw d={`M${S5_LAMP[0] + 36} ${S5_LAMP[1]} L${ball[0]} ${ball[1]}`} stroke="#fde68a" width={2.5} at={at + 0.2} dur={0.5} opacity={0.5} />
            {/* Meera looks at the ball */}
            <Draw d={`M${S5_HEAD[0]} ${S5_HEAD[1]} L${ball[0]} ${ball[1]}`} stroke="#fff" width={2.5} at={at + 0.45} dur={0.4} opacity={0.7} />
            <g transform={`translate(${ball[0]} ${ball[1]})`}>
              <Appear at={at}>
                <Ball r={18} dir={dirTo(ball, S5_LAMP)} />
              </Appear>
            </g>
            <Appear at={at + 0.7}>
              <SeeBubble x={bubble[0]} y={bubble[1]} r={26} theta={v.theta} side={v.side} label={label} />
            </Appear>
          </g>
        );
      })}
    </Art>
  );
}

// ---------------- Scene 6: back outside, the real moon ----------------

const PHASES: { theta: number; label: string }[] = [
  { theta: Math.PI, label: "New" },
  { theta: (Math.PI * 2) / 3, label: "Crescent" },
  { theta: Math.PI / 2, label: "Half" },
  { theta: Math.PI / 4, label: "More" },
  { theta: 0, label: "Full" },
];

function Terrace() {
  return (
    <g>
      <rect y="300" width={W} height="100" fill="#3c3a6b" />
      <rect y="292" width={W} height="16" rx="4" fill="#6b6aa3" />
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={i * 76 + 10} y="308" width="56" height="30" rx="4" fill="#565591" />
      ))}
      <rect y="338" width={W} height="62" fill="#2e2c58" />
    </g>
  );
}

function RealMoons() {
  const id = useId().replace(/:/g, "");
  return (
    <Art label="Back outside at night. Meera and Papa look up. The moon's shapes light up one by one: new, crescent, half, more, full. Meera jumps with joy.">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f1342" />
          <stop offset="1" stopColor="#3f3a8c" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#sky${id})`} />
      <Stars />
      <path d="M0 292 h90 v-30 h70 v14 h120 v-40 h60 v56 h180 v-24 h90 v-20 h80 v44 h110 V300 H0 Z" fill="#1b1f45" />
      <Draw d="M110 168 Q400 40 690 168" stroke="#c7d2fe" width={3} at={0.2} dur={3.4} opacity={0.45} />
      {PHASES.map(({ theta, label }, i) => {
        const x = 110 + i * 145;
        const y = 168 - Math.sin((i / 4) * Math.PI) * 66;
        return (
          <g key={label} transform={`translate(${x} ${y})`}>
            <Appear at={0.5 + i * 0.7} dur={0.6}>
              <MoonDisc r={30} theta={theta} side={1} />
              <text y="56" textAnchor="middle" fontSize="16" fontWeight="800" fill="#e0e7ff" fontFamily={FONT}>
                {label}
              </text>
            </Appear>
          </g>
        );
      })}
      <Terrace />
      <Place x={340} y={392}>
        <Papa left="down" right="up" />
      </Place>
      <Place x={450} y={392} s={1.08}>
        <Step from={{ y: 0 }} to={{ y: -26 }} at={4.0} dur={0.35} loop rest={0.15} ease="easeOut">
          <Meera left="up" right="up" />
        </Step>
      </Place>
    </Art>
  );
}

export const MOON_ART: Record<string, ComponentType> = {
  "moon-1": MoonChanges,
  "moon-2": PapaLaughs,
  "moon-3": LampAndBall,
  "moon-4": MeeraTurns,
  "moon-5": Diagram,
  "moon-6": RealMoons,
};
