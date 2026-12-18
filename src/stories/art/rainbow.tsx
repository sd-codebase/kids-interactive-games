import { useId, type ComponentType, type ReactNode } from "react";
import { Art, Butterfly, Move, Place, Sun, Tree, W, H } from "./kit";
import { Appear, Draw, Step } from "./play";
import "./rainbow.css";

/**
 * Riya Makes a Rainbow.
 * No human faces: Riya and Papa are always seen from behind.
 * Science: the rainbow bands go red (outside, top) to violet (inside).
 * In the glass test, white sunlight goes in and a fan of colours comes out.
 */

// ---------------- Colours ----------------

/** Red on the outside, violet on the inside. */
export const BANDS = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#3b82f6", "#4f46e5", "#8b5cf6"];

const SKIN = "#a8683f";
const SKIN_LINE = "#7a4526";
const HAIR = "#2a1a14";
const HAIR_LINE = "#120a07";
const DRESS = "#ec4899";
const DRESS_LINE = "#be185d";
const TIE = "#facc15";
const SANDAL = "#f59e0b";
const SANDAL_LINE = "#b45309";
const SHIRT = "#0d9488";
const SHIRT_LINE = "#0f5f58";
const PANTS = "#475569";
const PANTS_LINE = "#334155";
const SHOE = "#5b3a1e";

// ---------------- The rainbow ----------------

/**
 * A rainbow arc. Middle of the circle at (cx, cy), outer edge at radius r, each band w wide.
 * With `draw`, the bands draw themselves one by one from that second: red first, violet last.
 */
export function Rainbow({ cx, cy, r, w, opacity = 0.85, draw }: { cx: number; cy: number; r: number; w: number; opacity?: number; draw?: number }) {
  const inner = r - BANDS.length * w;
  const glow = <path d={`M${cx - inner} ${cy} A${inner} ${inner} 0 0 1 ${cx + inner} ${cy} Z`} fill="#fff" opacity="0.18" />;
  return (
    <Move move="rb-glow">
      {/* The sky inside a rainbow is a little brighter */}
      {draw === undefined ? (
        glow
      ) : (
        <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={draw + 1.6} dur={1}>
          {glow}
        </Step>
      )}
      <g fill="none" opacity={draw === undefined ? opacity : 1}>
        {BANDS.map((c, i) => {
          const rr = r - w / 2 - i * w;
          const d = `M${cx - rr} ${cy} A${rr} ${rr} 0 0 1 ${cx + rr} ${cy}`;
          return draw === undefined ? (
            <path key={c} d={d} stroke={c} strokeWidth={w + 0.6} />
          ) : (
            <Draw key={c} d={d} stroke={c} width={w + 0.6} cap="butt" opacity={opacity} at={draw + i * 0.28} dur={1.4} />
          );
        })}
      </g>
    </Move>
  );
}

// ---------------- Riya and Papa (seen from behind) ----------------

type RiyaArm = "down" | "up" | "point" | "hold";
const RIYA_HAND: Record<RiyaArm, [number, number]> = { down: [22, -44], up: [30, -106], point: [46, -60], hold: [28, -88] };

/** One arm from the shoulder at (sx, sy). side is -1 for left, 1 for right. */
function RiyaArmPath({ side, arm }: { side: -1 | 1; arm: RiyaArm }) {
  const [hx, hy] = RIYA_HAND[arm];
  const x = hx * side;
  const sx = 12 * side;
  return (
    <g>
      <path d={`M${sx} -72 L${x} ${hy}`} stroke={SKIN} strokeWidth="7" strokeLinecap="round" fill="none" />
      <circle cx={x} cy={hy} r="4.8" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      {arm === "point" || arm === "up" ? (
        <path d={`M${x} ${hy} l${((x - sx) / Math.hypot(x - sx, hy + 72)) * 8} ${((hy + 72) / Math.hypot(x - sx, hy + 72)) * 8}`} stroke={SKIN} strokeWidth="3" strokeLinecap="round" />
      ) : null}
    </g>
  );
}

/** Riya from behind: dark hair in two short pigtails, a pink dress. Feet at (0, 0). About 120 tall. */
export function Riya({ left = "down", right = "down", kneel, raise }: { left?: RiyaArm; right?: RiyaArm; kneel?: boolean; raise?: number }) {
  return (
    <g>
      {kneel ? (
        // Kneeling: we see the soles of her sandals behind her
        <g>
          <ellipse cx="-10" cy="-4" rx="7" ry="5" fill={SANDAL} stroke={SANDAL_LINE} strokeWidth="2" />
          <ellipse cx="10" cy="-4" rx="7" ry="5" fill={SANDAL} stroke={SANDAL_LINE} strokeWidth="2" />
        </g>
      ) : (
        <g>
          <rect x="-11" y="-32" width="7" height="28" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
          <rect x="4" y="-32" width="7" height="28" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
          <ellipse cx="-8" cy="-4" rx="8.5" ry="5" fill={SANDAL} stroke={SANDAL_LINE} strokeWidth="2" />
          <ellipse cx="8" cy="-4" rx="8.5" ry="5" fill={SANDAL} stroke={SANDAL_LINE} strokeWidth="2" />
        </g>
      )}
      <g transform={kneel ? "translate(0 24)" : undefined}>
        <RiyaArmPath side={-1} arm={left} />
        {raise === undefined ? (
          <RiyaArmPath side={1} arm={right} />
        ) : (
          // The right arm swings up from her side at `raise` seconds. It turns at the shoulder.
          <Step from={{ rotate: 125 }} to={{ rotate: 0 }} at={raise} dur={0.7} ease="backOut" origin="0% 100%">
            <RiyaArmPath side={1} arm={right} />
          </Step>
        )}
        {/* Dress with little yellow dots */}
        <path d="M-12 -78 Q0 -82 12 -78 L29 -30 Q0 -22 -29 -30 Z" fill={DRESS} stroke={DRESS_LINE} strokeWidth="2.5" strokeLinejoin="round" />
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
        <path d="M-22 -34 Q0 -28 22 -34" stroke="#fff" strokeWidth="2" fill="none" opacity="0.5" />
        {/* Neck */}
        <rect x="-5" y="-84" width="10" height="8" rx="3" fill={SKIN} />
        {/* Two short pigtails with yellow ties */}
        <g fill={HAIR} stroke={HAIR_LINE} strokeWidth="2">
          <path d="M-16 -106 Q-30 -108 -36 -96 Q-40 -86 -34 -80 Q-30 -90 -16 -96 Z" />
          <path d="M16 -106 Q30 -108 36 -96 Q40 -86 34 -80 Q30 -90 16 -96 Z" />
        </g>
        {/* The back of her head */}
        <circle cx="0" cy="-98" r="19" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
        <path d="M0 -116 V-82" stroke="#5a3b2e" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="-7" cy="-108" rx="6" ry="3" fill="#fff" opacity="0.25" />
        {/* Yellow ties at the top of each pigtail */}
        <ellipse cx="-19" cy="-101" rx="3.4" ry="5" fill={TIE} stroke="#ca8a04" strokeWidth="1.5" transform="rotate(-20 -19 -101)" />
        <ellipse cx="19" cy="-101" rx="3.4" ry="5" fill={TIE} stroke="#ca8a04" strokeWidth="1.5" transform="rotate(20 19 -101)" />
      </g>
    </g>
  );
}

type PapaArm = "down" | "reach" | "hold";
const PAPA_HAND: Record<PapaArm, [number, number]> = { down: [38, -80], reach: [72, -166], hold: [44, -86] };

function PapaArmPath({ side, arm }: { side: -1 | 1; arm: PapaArm }) {
  const [hx, hy] = PAPA_HAND[arm];
  const x = hx * side;
  const sx = 24 * side;
  const sy = -146;
  // Elbow: a little past the middle, pushed out a bit.
  const ex = sx + (x - sx) * 0.45 + 6 * side;
  const ey = sy + (hy - sy) * 0.45;
  return (
    <g>
      <path d={`M${ex} ${ey} L${x} ${hy}`} stroke={SKIN} strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d={`M${sx} ${sy} L${ex} ${ey}`} stroke={SHIRT_LINE} strokeWidth="17" strokeLinecap="round" fill="none" />
      <path d={`M${sx} ${sy} L${ex} ${ey}`} stroke={SHIRT} strokeWidth="13" strokeLinecap="round" fill="none" />
      <circle cx={x} cy={hy} r="6.5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
    </g>
  );
}

/** Papa from behind: short dark hair, a teal shirt, grey trousers. Feet at (0, 0). About 200 tall. */
export function Papa({ left = "down", right = "down" }: { left?: PapaArm; right?: PapaArm }) {
  return (
    <g>
      {/* Legs */}
      <rect x="-19" y="-92" width="17" height="88" rx="6" fill={PANTS} stroke={PANTS_LINE} strokeWidth="2" />
      <rect x="2" y="-92" width="17" height="88" rx="6" fill={PANTS} stroke={PANTS_LINE} strokeWidth="2" />
      <ellipse cx="-11" cy="-4" rx="12" ry="6" fill={SHOE} />
      <ellipse cx="11" cy="-4" rx="12" ry="6" fill={SHOE} />
      <PapaArmPath side={-1} arm={left} />
      <PapaArmPath side={1} arm={right} />
      {/* Shirt */}
      <path d="M-25 -150 Q0 -158 25 -150 L29 -84 Q0 -78 -29 -84 Z" fill={SHIRT} stroke={SHIRT_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M0 -150 V-82" stroke={SHIRT_LINE} strokeWidth="1.5" opacity="0.5" />
      <path d="M-18 -146 Q-6 -140 -4 -128" stroke="#fff" strokeWidth="3" fill="none" opacity="0.25" strokeLinecap="round" />
      {/* Neck and collar */}
      <rect x="-7" y="-164" width="14" height="14" rx="4" fill={SKIN} />
      <path d="M-12 -152 Q0 -146 12 -152 L10 -158 Q0 -154 -10 -158 Z" fill={SHIRT_LINE} />
      {/* Ears and the back of his head */}
      <ellipse cx="-21" cy="-178" rx="4.5" ry="7" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <ellipse cx="21" cy="-178" rx="4.5" ry="7" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <circle cx="0" cy="-180" r="21" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <path d="M-21 -180 Q-23 -205 0 -203 Q23 -205 21 -180 Q19 -165 0 -164 Q-19 -165 -21 -180 Z" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
      <ellipse cx="-7" cy="-194" rx="7" ry="3" fill="#fff" opacity="0.2" />
    </g>
  );
}

// ---------------- Small things ----------------

/** A shining raindrop. Middle on (0, 0). */
function Drop({ x, y, s = 1, move = "rb-twinkle", delay = 0 }: { x: number; y: number; s?: number; move?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move={move} delay={delay}>
        <path d="M0 -9 Q7 2 0 7 Q-7 2 0 -9 Z" fill="#bfe6ff" stroke="#3b8fd0" strokeWidth="1.4" />
        <circle cx="-2" cy="1" r="1.8" fill="#fff" />
      </Move>
    </g>
  );
}

/** A grey rain cloud going away. */
function RainCloud({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move="a-drift" delay={delay}>
        <g fill="#cbd5e1">
          <circle cx="-40" cy="8" r="24" />
          <circle cx="0" cy="-6" r="32" />
          <circle cx="40" cy="8" r="24" />
          <rect x="-64" y="8" width="128" height="24" rx="12" />
        </g>
        <ellipse cx="-6" cy="-18" rx="18" ry="7" fill="#fff" opacity="0.4" />
      </Move>
    </g>
  );
}

/** A little house far away. Stands on (0, 0). */
function House({ wall, roof }: { wall: string; roof: string }) {
  return (
    <g>
      <rect x="-30" y="-48" width="60" height="48" rx="3" fill={wall} stroke="#7a4a22" strokeWidth="2.5" />
      <path d="M-38 -44 L0 -76 L38 -44 Z" fill={roof} stroke="#7a4a22" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-8 0 V-22 H8 V0 Z" fill="#8a5a2c" />
      <rect x="12" y="-38" width="12" height="12" fill="#bfe6ff" stroke="#7a4a22" strokeWidth="2" />
      <rect x="-24" y="-38" width="12" height="12" fill="#bfe6ff" stroke="#7a4a22" strokeWidth="2" />
    </g>
  );
}

/** A shiny puddle with a soft ripple. */
function Puddle({ x, y, w = 60 }: { x: number; y: number; w?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx={w} ry={w * 0.2} fill="#9fd8f5" stroke="#5fae45" strokeWidth="2" />
      <ellipse cx={-w * 0.3} cy={-w * 0.05} rx={w * 0.3} ry={w * 0.05} fill="#fff" opacity="0.6" />
      <Move move="rb-ripple">
        <ellipse rx={w * 0.45} ry={w * 0.09} fill="none" stroke="#fff" strokeWidth="2" />
      </Move>
    </g>
  );
}

/** A wet tree. Drops fall from its leaves. */
function WetTree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g>
      <Tree x={x} y={y} s={s} delay={-0.4} />
      <g fill="#bfe6ff" stroke="#3b8fd0" strokeWidth="1.2">
        {[
          [-42, -52, 0],
          [36, -56, 0.5],
          [-16, -46, 0.9],
          [50, -40, 0.3],
        ].map(([dx, dy, d]) => (
          <g key={dx} transform={`translate(${x + dx * s} ${y + dy * s})`}>
            <Move move="a-drip" delay={d}>
              <path d="M0 0 q-5 9 0 12 q5 -3 0 -12 z" />
            </Move>
          </g>
        ))}
      </g>
    </g>
  );
}

/** Sky after rain, a rainbow, hills, little houses and wet grass. */
function AfterRain({ cx, r, w, draw, sky }: { cx: number; r: number; w: number; draw?: number; sky?: ReactNode }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`rbsky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc4f2" />
          <stop offset="1" stopColor="#e9f7ff" />
        </linearGradient>
        <linearGradient id={`rbgrass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#86cc62" />
          <stop offset="1" stopColor="#57a63f" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#rbsky${id})`} />
      {/* No sun in this sky: a rainbow shows up only when the sun is BEHIND you.
          The long shadows on the grass show where the sun is. */}
      <Rainbow cx={cx} cy={292} r={r} w={w} draw={draw} />
      <RainCloud x={690} y={48} s={0.8} delay={-4} />
      <RainCloud x={250} y={40} s={0.6} delay={-9} />
      {/* Extra sky things that go in front of the rainbow, like rain clouds going away */}
      {sky}
      {/* Far hills */}
      <path d="M0 262 Q150 226 320 254 T640 244 T800 256 V400 H0 Z" fill="#a8db88" />
      <Place x={cx - r * 0.62} y={262} s={0.62}>
        <House wall="#fde68a" roof="#e0483e" />
      </Place>
      <Place x={cx - r * 0.25} y={258} s={0.7}>
        <House wall="#fecaca" roof="#3b82f6" />
      </Place>
      <Place x={cx + r * 0.22} y={256} s={0.66}>
        <House wall="#e9d5ff" roof="#16a34a" />
      </Place>
      <Place x={cx + r * 0.62} y={260} s={0.6}>
        <House wall="#fed7aa" roof="#7c3aed" />
      </Place>
      {/* Near wet grass */}
      <path d="M0 302 Q200 286 400 300 T800 298 V400 H0 Z" fill={`url(#rbgrass${id})`} />
    </g>
  );
}

// ---------------- The window room ----------------

const SILL = 236;
const GLASS_X = 170;

/** A clear glass of water. Its base sits on (0, 0). */
export function WaterGlass({ fill }: { fill?: number }) {
  const water = (
    <g>
      <path d="M-17 -40 L-15 -3 H15 L17 -40 Z" fill="#7cc8f2" opacity="0.65" />
      <ellipse cx="0" cy="-40" rx="17" ry="3.5" fill="#bfe6ff" />
    </g>
  );
  return (
    <g>
      {/* With `fill`, the water rises from the bottom from that second */}
      {fill === undefined ? (
        water
      ) : (
        <Step from={{ scaleY: 0.02, opacity: 0 }} to={{ scaleY: 1, opacity: 1 }} at={fill} dur={2} ease="easeOut" origin="50% 100%">
          {water}
        </Step>
      )}
      <path d="M-19 -52 L-16 0 H16 L19 -52" fill="#e0f2fe" fillOpacity="0.25" stroke="#7aa9c9" strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="0" cy="-52" rx="19" ry="4" fill="none" stroke="#7aa9c9" strokeWidth="2" />
      <path d="M-11 -44 L-9 -8" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

/** A room with a sunny window on the left. */
function Room() {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`rbwin${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc4f2" />
          <stop offset="1" stopColor="#e9f7ff" />
        </linearGradient>
        <clipPath id={`rbclip${id}`}>
          <rect x="40" y="60" width="200" height={SILL - 60} />
        </clipPath>
      </defs>
      {/* Wall and floor */}
      <rect width={W} height="300" fill="#fdf1dc" />
      <rect y="300" width={W} height="100" fill="#d9a46b" />
      {[330, 362].map((y) => (
        <path key={y} d={`M0 ${y} H${W}`} stroke="#b9844f" strokeWidth="2" opacity="0.6" />
      ))}
      {[120, 300, 480, 660].map((x, i) => (
        <path key={x} d={`M${x + (i % 2) * 60} 300 V330 M${x + 40} 330 V362 M${x - 30} 362 V400`} stroke="#b9844f" strokeWidth="2" opacity="0.6" />
      ))}
      <rect y="292" width={W} height="10" fill="#b07a45" />
      {/* The view outside */}
      <g clipPath={`url(#rbclip${id})`}>
        <rect x="40" y="60" width="200" height={SILL - 60} fill={`url(#rbwin${id})`} />
        <Sun x={88} y={100} />
        <path d={`M40 200 Q120 178 240 196 V${SILL} H40 Z`} fill="#a8db88" />
      </g>
      {/* Window frame */}
      <rect x="40" y="60" width="200" height={SILL - 60} fill="none" stroke="#fff" strokeWidth="10" />
      <rect x="34" y="54" width="212" height={SILL - 48} fill="none" stroke="#c9a77a" strokeWidth="2.5" />
      <path d={`M140 60 V${SILL} M40 150 H240`} stroke="#fff" strokeWidth="7" />
      {/* Sill */}
      <rect x="22" y={SILL} width="236" height="14" rx="3" fill="#e9cfa0" stroke="#b9844f" strokeWidth="2" />
      {/* Curtains */}
      <path d="M8 40 Q30 140 14 250 H46 Q36 140 50 40 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
      <path d="M272 40 Q250 140 266 250 H234 Q244 140 230 40 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
      <rect x="0" y="34" width="282" height="8" rx="4" fill="#8a5a2c" />
      {/* A little plant on the sill */}
      <g transform={`translate(74 ${SILL})`}>
        <path d="M-8 -12 Q-16 -28 -6 -34 M0 -12 Q0 -34 6 -40 M6 -12 Q16 -24 14 -32" stroke="#3f7f2c" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M-10 0 L-12 -14 H12 L10 0 Z" fill="#c2410c" stroke="#7c2d12" strokeWidth="2" />
      </g>
      {/* A shelf with books */}
      <g transform="translate(600 130)">
        <rect x="0" y="0" width="160" height="8" rx="2" fill="#8a5a2c" />
        {[
          [8, 40, "#3b82f6"],
          [24, 46, "#ef4444"],
          [40, 36, "#22c55e"],
          [54, 44, "#facc15"],
          [70, 40, "#8b5cf6"],
        ].map(([x, h, c]) => (
          <rect key={x} x={x as number} y={-(h as number)} width="14" height={h as number} rx="2" fill={c as string} stroke="#334155" strokeWidth="1.5" />
        ))}
        <circle cx="120" cy="-16" r="16" fill="#93c5fd" stroke="#1e40af" strokeWidth="2" />
        <path d="M108 -22 Q120 -12 132 -20 M112 -6 Q122 -14 130 -4" stroke="#16a34a" strokeWidth="3" fill="none" />
        <rect x="116" y="0" width="8" height="6" fill="#8a5a2c" />
      </g>
    </g>
  );
}

/** The white sunbeam coming in at the window and going to the glass. */
function SunBeam({ toGlass }: { toGlass?: boolean }) {
  const end = toGlass ? `${GLASS_X - 6} ${SILL - 46} ${GLASS_X - 14} ${SILL - 14}` : `330 300 230 300`;
  return (
    <Move move="rb-beam">
      <polygon points={`58 70 118 70 ${end}`} fill="#fffbe6" opacity="0.55" />
      <polygon points={`76 70 104 70 ${end}`} fill="#fff" opacity="0.35" />
    </Move>
  );
}

/**
 * The fan of colours that comes out of the glass and lands on the floor. Red goes farthest.
 * With `at`, the seven rays draw themselves one by one from that second, then the floor patch shows.
 */
function Spectrum({ at = 0 }: { at?: number }) {
  const apexX = GLASS_X + 16;
  const top = 350;
  return (
    <g>
      {/* Seven coloured rays come out of the glass, one after another */}
      {BANDS.map((c, i) => {
        const ay = SILL - 36 + i * 3;
        const xm = 460 - i * 20;
        return <Draw key={c} d={`M${apexX} ${ay + 1.5} L${xm} ${top}`} stroke={c} width={9} cap="butt" opacity={0.42} at={at + i * 0.16} dur={0.9} />;
      })}
      {/* Then the soft fan fills in */}
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={at + 1.3} dur={0.8}>
        <Move move="rb-beam">
          <g opacity="0.28">
            {BANDS.map((c, i) => {
              const xR = 470 - i * 20;
              const xL = xR - 20;
              const ay = SILL - 36 + i * 3;
              return <polygon key={c} points={`${apexX} ${ay} ${apexX} ${ay + 3} ${xL} ${top} ${xR} ${top}`} fill={c} />;
            })}
          </g>
        </Move>
      </Step>
      {/* The little rainbow on the floor */}
      <Step from={{ opacity: 0, scaleX: 0.2 }} to={{ opacity: 1, scaleX: 1 }} at={at + 1.1} dur={0.7} ease="backOut" origin="50% 50%">
        <Move move="rb-glow">
          {BANDS.map((c, i) => {
            const xR = 470 - i * 20;
            const xL = xR - 20;
            return <polygon key={c} points={`${xL} ${top} ${xR} ${top} ${xR + 14} ${top + 20} ${xL + 14} ${top + 20}`} fill={c} opacity="0.9" />;
          })}
        </Move>
      </Step>
    </g>
  );
}

/** A steel jug, tipped to pour. Its middle is on (0, 0); the spout is on the left. */
function Jug() {
  return (
    <g>
      <path d="M16 -20 Q32 -18 30 2 Q28 16 14 14" stroke="#64748b" strokeWidth="5" fill="none" />
      <path d="M-16 -28 L-22 -32 L-14 -24 L-16 20 Q0 26 16 20 L16 -28 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-8 -20 V12" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </g>
  );
}

/**
 * A long shadow that points away from us, up the grass and toward the rainbow.
 * It shows the sun is behind the people, which is the only way to see a rainbow.
 */
export function LongShadow({ w = 16, len = 70 }: { w?: number; len?: number }) {
  // The sun is behind and a little to the left, so the shadow leans right as it goes away from us.
  const dx = len * 1.1;
  return (
    <path
      d={`M${-w} 0 L${w} 0 L${w * 0.45 + dx} ${-len} L${-w * 0.45 + dx} ${-len} Z`}
      fill="#2f5a1f"
      opacity="0.25"
    />
  );
}

// ---------------- Story-step helpers ----------------

/** A last raindrop that falls and is gone. It starts at (x, y). */
function LastDrop({ x, y, at }: { x: number; y: number; at: number }) {
  return (
    <Place x={x} y={y}>
      <Step from={{ y: 0, opacity: 1 }} to={{ y: 170, opacity: 0 }} at={at} dur={1.1} ease="easeIn">
        <path d="M0 -10 Q6 0 0 6 Q-6 0 0 -10 Z" fill="#bfe6ff" stroke="#3b8fd0" strokeWidth="1.4" />
      </Step>
    </Place>
  );
}

/** A dark rain cloud. It drifts away by dx and fades out at `at` seconds. */
function PartingCloud({ x, y, s = 1, dx, at }: { x: number; y: number; s?: number; dx: number; at: number }) {
  return (
    <Place x={x} y={y} s={s}>
      <Step from={{ x: 0, opacity: 1 }} to={{ x: dx, opacity: 0 }} at={at} dur={2} ease="easeIn">
        <g fill="#94a3b8">
          <circle cx="-44" cy="8" r="26" />
          <circle cx="0" cy="-8" r="36" />
          <circle cx="44" cy="6" r="28" />
          <rect x="-70" y="8" width="140" height="26" rx="13" />
        </g>
        <ellipse cx="-8" cy="-22" rx="20" ry="7" fill="#fff" opacity="0.3" />
      </Step>
    </Place>
  );
}

/** A round thought bubble with a "?" or a light bulb inside. Middle on (0, 0). */
function Bubble({ children }: { children: ReactNode }) {
  return (
    <g>
      <circle cx="-16" cy="34" r="4" fill="#fff" stroke="#94a3b8" strokeWidth="1.5" />
      <circle cx="-8" cy="24" r="6" fill="#fff" stroke="#94a3b8" strokeWidth="1.5" />
      <circle r="22" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
      {children}
    </g>
  );
}

const Question = () => (
  <text y="10" textAnchor="middle" fontSize="30" fontWeight="900" fill="#7c3aed" fontFamily="system-ui, sans-serif">
    ?
  </text>
);

/** A light bulb: "I have an idea!" */
function Bulb() {
  return (
    <g>
      <Move move="rb-shine">
        <g stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round">
          {[-60, -30, 0, 30, 60].map((a) => (
            <path key={a} d="M0 -20 V-26" transform={`rotate(${a} 0 -2)`} />
          ))}
        </g>
      </Move>
      <circle cy="-4" r="11" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
      <ellipse cx="-4" cy="-8" rx="3" ry="4" fill="#fff" opacity="0.7" />
      <rect x="-6" y="6" width="12" height="8" rx="2" fill="#94a3b8" stroke="#64748b" strokeWidth="1.5" />
    </g>
  );
}

// ---------------- The scenes ----------------

/** 1. After the rain, Riya sees a big rainbow over the houses. */
function SeesRainbow() {
  return (
    <Art label="The last raindrops fall and the grey clouds move away. The sun is out behind Riya. Her shadow points to a big rainbow that shows up band by band over the houses, red on the outside. Riya, a girl with two pigtails and a pink dress, points up at it and wonders how it got there.">
      <AfterRain
        cx={540}
        r={210}
        w={11}
        draw={1.9}
        sky={
          <g>
            <PartingCloud x={420} y={70} s={1.1} dx={-260} at={0.7} />
            <PartingCloud x={640} y={86} s={1.2} dx={240} at={0.9} />
            <PartingCloud x={530} y={40} s={0.9} dx={60} at={1.1} />
          </g>
        }
      />
      <WetTree x={92} y={306} s={1.05} />
      <Puddle x={420} y={360} w={56} />
      <Puddle x={650} y={378} w={44} />
      {/* The last drops of rain fall, then the rain stops */}
      {[
        [320, 70, 0],
        [400, 110, 0.15],
        [470, 60, 0.3],
        [540, 120, 0.1],
        [600, 70, 0.4],
        [680, 120, 0.25],
        [740, 80, 0.5],
        [360, 150, 0.55],
        [640, 160, 0.65],
      ].map(([x, y, t]) => (
        <LastDrop key={`${x}${y}`} x={x} y={y} at={t} />
      ))}
      <Place x={230} y={352} s={1.3}>
        <LongShadow w={14} len={46} />
        <Move move="rb-bob">
          <Riya right="up" raise={3.3} />
        </Move>
      </Place>
      {/* "Where do rainbows come from?" */}
      <Place x={274} y={156}>
        <Appear at={4.2} dur={0.6}>
          <Move move="rb-float">
            <Bubble>
              <Question />
            </Bubble>
          </Move>
        </Appear>
      </Place>
      <Appear at={3.6}>
        <Drop x={360} y={150} s={1.1} delay={-0.4} />
        <Drop x={700} y={150} s={0.9} delay={-1.3} />
        <Drop x={470} y={220} s={0.8} delay={-2} />
      </Appear>
    </Art>
  );
}

/** 2. Papa fills a glass with water and puts it on the sunny window. */
function FillsGlass() {
  return (
    <Art label="Inside the house. Papa tips a steel jug and pours water into a clear glass on the sunny window sill. The water in the glass goes up and up. Then the sunbeam shines brighter on the glass. Riya watches.">
      <Room />
      {/* The sunbeam gets brighter once the glass is full */}
      <Step from={{ opacity: 0.45 }} to={{ opacity: 1 }} at={3.6} dur={1.2}>
        <SunBeam />
      </Step>
      {/* A soft glow on the glass in the sun */}
      <Place x={GLASS_X} y={SILL - 26}>
        <Appear at={4} dur={0.8}>
          <Move move="rb-glow">
            <ellipse rx="34" ry="34" fill="#fff7c2" opacity="0.6" />
          </Move>
        </Appear>
      </Place>
      <g transform={`translate(${GLASS_X} ${SILL})`}>
        <WaterGlass fill={1.2} />
        {/* Little bubbles go up in the new water */}
        <Appear at={3.2}>
          {[
            [-7, -8, 0],
            [5, -14, -0.8],
            [0, -4, -1.6],
          ].map(([x, y, d]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <Move move="rb-bubble" delay={d}>
                <circle r="2" fill="none" stroke="#fff" strokeWidth="1.2" />
              </Move>
            </g>
          ))}
        </Appear>
      </g>
      {/* The water pours from the spout into the glass, then stops */}
      <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={3.2} dur={0.3}>
        <Draw d={`M179 169 Q172 180 172 ${SILL - 38}`} stroke="#7cc8f2" width={4} at={1} dur={0.35} />
      </Step>
      {/* Papa tips the jug, pours, and tips it back */}
      <Place x={214} y={176}>
        <Step from={{ rotate: 0 }} to={{ rotate: 26 }} at={3.2} dur={0.6} origin="41% 55%">
          <Step from={{ rotate: -6 }} to={{ rotate: -40 }} at={0.3} dur={0.7} origin="41% 55%">
            <Jug />
          </Step>
        </Step>
      </Place>
      <Place x={300} y={330}>
        <ellipse cx="0" cy="2" rx="40" ry="7" fill="#7a4a22" opacity="0.2" />
        <Move move="a-breathe">
          <Papa left="reach" />
        </Move>
      </Place>
      <Place x={450} y={352} s={1.1}>
        <ellipse cx="0" cy="2" rx="30" ry="6" fill="#7a4a22" opacity="0.2" />
        <Move move="rb-bob">
          <Riya />
        </Move>
      </Place>
    </Art>
  );
}

/** 3. The sunbeam goes through the glass and makes a little rainbow on the floor. */
function FloorRainbow() {
  return (
    <Art label="White sunlight comes in at the window and goes into the glass of water. On the other side the light spreads out into red, orange, yellow, green, blue, indigo and violet. A small rainbow lands on the floor. Riya jumps for joy. Papa stands nearby.">
      <Room />
      {/* White light travels in through the window to the glass */}
      <Draw d={`M88 74 L${GLASS_X - 8} ${SILL - 30}`} stroke="#fffbe6" width={16} opacity={0.85} at={0.3} dur={1} />
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={1} dur={0.8}>
        <SunBeam toGlass />
      </Step>
      {/* It bends in the water and spreads into seven colours */}
      <Spectrum at={1.6} />
      <g transform={`translate(${GLASS_X} ${SILL})`}>
        <WaterGlass />
      </g>
      <Place x={680} y={342}>
        <ellipse cx="0" cy="2" rx="40" ry="7" fill="#7a4a22" opacity="0.2" />
        <Move move="a-breathe">
          <Papa />
        </Move>
      </Place>
      <Place x={560} y={372} s={1.1}>
        <ellipse cx="0" cy="0" rx="30" ry="6" fill="#7a4a22" opacity="0.2" />
        {/* "We made a rainbow!" Riya jumps for joy */}
        <Step from={{ y: 0 }} to={{ y: -22 }} at={3.4} dur={0.32} ease="easeOut" loop rest={0.45}>
          <Riya left="up" right="up" />
        </Step>
      </Place>
    </Art>
  );
}

/** A raindrop that catches one colour of sunlight at `at` seconds. */
function ColourDrop({ x, y, colour, at, delay }: { x: number; y: number; colour: string; at: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="rb-float" delay={delay}>
        {/* A quick bright flash, then a soft glow of that colour stays */}
        <Step from={{ opacity: 1 }} to={{ opacity: 0.7 }} at={at + 0.45} dur={0.5}>
          <Step from={{ opacity: 0, scale: 0.2 }} to={{ opacity: 1, scale: 1 }} at={at} dur={0.35} ease="backOut">
            <circle r="16" fill={colour} opacity="0.3" />
            <circle r="11" fill={colour} opacity="0.65" />
          </Step>
        </Step>
        <path d="M0 -9 Q7 2 0 7 Q-7 2 0 -9 Z" fill="#bfe6ff" stroke="#3b8fd0" strokeWidth="1.4" />
        <circle cx="-2" cy="1" r="1.8" fill="#fff" />
      </Move>
    </g>
  );
}

/** 4. Outside again: a big rainbow, shining raindrops, and Riya and Papa together. */
function TogetherRainbow() {
  const s = 1.2;
  const rx = 420;
  // Higher drops send red light to our eyes, lower drops send violet. Like the bands.
  const drops: [number, number][] = [
    [380, 80],
    [560, 76],
    [300, 116],
    [520, 112],
    [610, 156],
    [260, 172],
    [450, 186],
    [340, 206],
    [640, 226],
    [230, 246],
  ];
  return (
    <Art label="Outside again. The sun is behind Riya and Papa, and their shadows point to the sky. Raindrops in the air catch the sunlight, and each one shines with a colour. Then the big rainbow appears. Riya holds Papa's hand and gets an idea: each raindrop is like a tiny glass of water.">
      <AfterRain cx={470} r={250} w={13} draw={3} />
      <WetTree x={730} y={310} s={0.95} />
      <Puddle x={180} y={372} w={60} />
      <Puddle x={600} y={366} w={50} />
      {/* Each raindrop catches the light, one after another */}
      {drops.map(([x, y], i) => (
        <ColourDrop key={`${x}${y}`} x={x} y={y} colour={BANDS[Math.min(6, Math.round(((y - 76) / 170) * 6))]} at={0.4 + i * 0.22} delay={-i * 0.4} />
      ))}
      <Place x={rx - 72 * s} y={350} s={s}>
        <LongShadow w={18} len={60} />
        <Move move="a-breathe">
          <Papa right="hold" />
        </Move>
      </Place>
      <Place x={rx} y={350} s={s}>
        <LongShadow w={13} len={42} />
        <Move move="rb-bob">
          <Riya left="hold" right="up" />
        </Move>
      </Place>
      {/* "Each raindrop is like a tiny glass of water!" */}
      <Place x={rx + 34} y={176}>
        <Appear at={5} dur={0.6}>
          <Move move="rb-float">
            <Bubble>
              <Bulb />
            </Bubble>
          </Move>
        </Appear>
      </Place>
      <g transform="translate(150 230)">
        <Butterfly color="#fbbf24" delay={-1} />
      </g>
    </Art>
  );
}

export const RAINBOW_ART: Record<string, ComponentType> = {
  "rainbow-1": SeesRainbow,
  "rainbow-2": FillsGlass,
  "rainbow-3": FloorRainbow,
  "rainbow-4": TogetherRainbow,
};
