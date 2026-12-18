import { useId, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { Art, Butterfly, GROUND, Heart, Move, Place, Shadow, Sun, Tree, W, H } from "./kit";
import { Appear, Step } from "./play";
import "./leaf.css";

/**
 * "One Leaf for Two": a little rabbit shares his big leaf with a wet squirrel in the rain.
 * Science in the pictures: rain falls straight down, runs off the leaf and drips from its tips,
 * makes puddles with ripples, and the sky is light again when the clouds move away.
 */

// ---------------- Colours ----------------

const RB = "#c9a27e"; // rabbit fur
const RB_DARK = "#b08861";
const RL = "#7a5536"; // rabbit line
const SQ = "#e0813f"; // squirrel fur
const SQ_WET = "#c96d33";
const SQ_LIGHT = "#f4a868";
const SL = "#8a4317"; // squirrel line
const CREAM = "#fff3e2";
const BLUSH = "#ff8fab";
const EYE = "#3a2e39";
const RAIN = "#a9dcff";

/** A tiny random number list that is the same every time (so the rain does not jump between renders). */
function seq(n: number, seed: number) {
  let s = seed;
  return Array.from({ length: n }, () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  });
}

const cssVars = (v: Record<string, string>) => v as CSSProperties;

// ---------------- Background ----------------

/** Sky, far hills, trees and grass. `wet` makes it a grey rainy day. */
function Woods({ wet = true, trees = true }: { wet?: boolean; trees?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wet ? "#9fb2c6" : "#8fd3ff"} />
          <stop offset="1" stopColor={wet ? "#d9e3ec" : "#e6f6ff"} />
        </linearGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wet ? "#7fbf5e" : "#8fd16a"} />
          <stop offset="1" stopColor={wet ? "#4f9440" : "#5fae45"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#sky${id})`} />
      <path d="M0 250 Q120 175 260 230 T520 215 T800 225 V400 H0 Z" fill={wet ? "#a5c99a" : "#b8e39a"} />
      <path d="M0 270 Q160 218 330 262 T640 250 T800 262 V400 H0 Z" fill={wet ? "#93c182" : "#a3d982"} />
      {trees && (
        <>
          <Tree x={60} y={280} s={0.85} delay={0} />
          <Tree x={720} y={272} s={1} delay={-1.2} />
          <Tree x={790} y={288} s={0.75} delay={-2} />
        </>
      )}
      <path d={`M0 ${GROUND - 14} Q200 ${GROUND - 30} 400 ${GROUND - 16} T800 ${GROUND - 18} V400 H0 Z`} fill={`url(#grass${id})`} />
      {/* Tufts of grass and little flowers */}
      {[
        [40, 360],
        [180, 382],
        [610, 372],
        [740, 352],
      ].map(([x, y]) => (
        <path key={x} d={`M${x - 8} ${y} q4 -14 6 -2 q3 -16 6 0 q4 -12 6 2`} stroke="#3f8a32" strokeWidth="3" fill="none" strokeLinecap="round" />
      ))}
      {[
        [120, 350, "#ff7aa8"],
        [660, 390, "#ffd23f"],
        [560, 352, "#ffffff"],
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

/** A fat grey rain cloud. */
export function RainCloud({ x, y, s = 1, delay = 0, color = "#8e9cad" }: { x: number; y: number; s?: number; delay?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move="a-drift" delay={delay}>
        <g fill={color}>
          <circle cx="-52" cy="10" r="30" />
          <circle cx="-8" cy="-10" r="42" />
          <circle cx="40" cy="0" r="34" />
          <circle cx="74" cy="14" r="24" />
          <rect x="-82" y="10" width="180" height="32" rx="16" />
        </g>
        <ellipse cx="-14" cy="-26" rx="22" ry="10" fill="#fff" opacity="0.18" />
      </Move>
    </g>
  );
}

// ---------------- Rain ----------------

/** Where the top of the leaf is, so drops above it stop there. Leaf middle at (cx, cy), size s. */
type LeafSpot = { cx: number; cy: number; s: number };

function leafTop(x: number, leaf: LeafSpot) {
  const dx = (x - leaf.cx) / (128 * leaf.s);
  if (Math.abs(dx) > 1) return null;
  return leaf.cy + leaf.s * (8 - 66 * (1 - dx * dx));
}

/** Falling rain. Drops over the leaf stop on the leaf, so it stays dry underneath. */
export function Rain({ n = 60, x0 = 0, x1 = W, top = -20, ground = GROUND + 30, leaf, seed = 7 }: { n?: number; x0?: number; x1?: number; top?: number; ground?: number; leaf?: LeafSpot; seed?: number }) {
  const r = seq(n * 3, seed);
  return (
    <g stroke={RAIN} strokeWidth="3" strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + r[i * 3] * (x1 - x0);
        const y = top + r[i * 3 + 1] * 40;
        const stop = leaf ? leafTop(x, leaf) : null;
        const end = (stop ?? ground - r[i * 3 + 2] * 40) - y - 14;
        return (
          <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
            <g className="anim leaf-rain" style={{ ...cssVars({ "--fall": `${end.toFixed(0)}px` }), animationDelay: `${(-r[i * 3 + 2] * 0.8).toFixed(2)}s` }}>
              <path d="M0 0 l-2 14" />
            </g>
          </g>
        );
      })}
    </g>
  );
}

/** A little splash crown where a drop hits. */
function Splash({ x, y, delay = 0, s = 1 }: { x: number; y: number; delay?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move="leaf-splash" delay={delay}>
        <path d="M-9 0 q-3 -7 -7 -9 M0 -2 v-10 M9 0 q3 -7 7 -9" stroke="#e6f6ff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </Move>
    </g>
  );
}

/** A puddle with rings that spread when drops land in it. */
function Puddle({ x, y, w = 60, rings = true }: { x: number; y: number; w?: number; rings?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx={w} ry={w * 0.22} fill="#8fc6e8" opacity="0.85" />
      <ellipse cx={-w * 0.3} cy={-w * 0.06} rx={w * 0.3} ry={w * 0.05} fill="#fff" opacity="0.5" />
      {rings &&
        [0, -0.7, -1.3].map((d, i) => (
          <g key={i} transform={`translate(${(i - 1) * w * 0.4} 0)`}>
            <Move move="leaf-ripple" delay={d}>
              <ellipse rx={w * 0.35} ry={w * 0.08} fill="none" stroke="#e6f6ff" strokeWidth="2" />
            </Move>
          </g>
        ))}
    </g>
  );
}

/** A drop that hangs at a leaf tip and falls. `fall` is how far it drops. */
function Drip({ x, y, fall, delay = 0 }: { x: number; y: number; fall: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="anim leaf-drip" style={{ ...cssVars({ "--fall": `${fall}px` }), animationDelay: `${delay}s` }}>
        <path d="M0 -6 q-6 9 0 12 q6 -3 0 -12 z" fill={RAIN} stroke="#6fb6e6" strokeWidth="1.2" />
      </g>
    </g>
  );
}

// ---------------- The big leaf ----------------

/**
 * One big leaf on a tall stem, bent over like an umbrella.
 * (0, 0) is where the stem meets the ground. The middle of the leaf is at (0, -190).
 * `drips` shows water running off the two tips.
 */
export function BigLeaf({ drips = true, ground = 0 }: { drips?: boolean; ground?: number }) {
  const id = useId().replace(/:/g, "");
  const fall = 190 - 22 + ground;
  return (
    <g>
      <defs>
        <linearGradient id={`blade${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7ed35a" />
          <stop offset="0.7" stopColor="#4fa83a" />
          <stop offset="1" stopColor="#3c8a2e" />
        </linearGradient>
      </defs>
      {/* The stem comes up from behind and bends into the leaf */}
      <path d="M74 0 C 84 -80 60 -160 4 -186" stroke="#3f8a32" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M74 0 C 84 -80 60 -160 4 -186" stroke="#6cc04f" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.6" />
      <g transform="translate(0 -190)">
        <Move move="a-sway-slow">
          {/* Underside, a darker green */}
          <path d="M-134 22 C -100 0 -60 -4 0 -4 C 60 -4 100 0 134 22 C 100 12 60 8 0 8 C -60 8 -100 12 -134 22 Z" fill="#2f7426" />
          {/* Top of the leaf */}
          <path d="M-134 22 C -122 -36 -64 -60 0 -58 C 64 -60 122 -36 134 22 C 100 0 60 -4 0 -4 C -60 -4 -100 0 -134 22 Z" fill={`url(#blade${id})`} stroke="#2f7426" strokeWidth="3" strokeLinejoin="round" />
          {/* The middle vein and side veins */}
          <path d="M-128 16 C -80 -40 80 -40 128 16" stroke="#a8e58a" strokeWidth="3" fill="none" opacity="0.8" />
          {[-96, -60, -24, 24, 60, 96].map((x) => {
            const ym = -26 + 42 * (x / 128) ** 2;
            const k = x < 0 ? -1 : 1;
            return <path key={x} d={`M${x} ${ym.toFixed(1)} q${k * 6} -12 ${k * 20} -18`} stroke="#a8e58a" strokeWidth="2" fill="none" opacity="0.6" strokeLinecap="round" />;
          })}
          <ellipse cx="-40" cy="-40" rx="34" ry="7" fill="#fff" opacity="0.22" transform="rotate(-12 -40 -40)" />
          {/* Beads of rain resting on the leaf */}
          {[
            [-70, -38],
            [10, -50],
            [60, -40],
          ].map(([x, y]) => (
            <g key={x}>
              <circle cx={x} cy={y} r="3.4" fill="#d6f0ff" />
              <circle cx={x - 1} cy={y - 1.2} r="1.1" fill="#fff" />
            </g>
          ))}
        </Move>
      </g>
      {drips && (
        <>
          <Drip x={-132} y={-164} fall={fall} delay={0} />
          <Drip x={132} y={-164} fall={fall} delay={-0.75} />
        </>
      )}
    </g>
  );
}

// ---------------- The two friends ----------------

/** The little rabbit (a boy, in a blue scarf), sitting and facing right. */
export function Rabbit({ happy = true, look = 0, lookAt = 0.6 }: { happy?: boolean; look?: number; lookAt?: number }) {
  return (
    <g>
      <circle cx="-30" cy="-26" r="11" fill="#fff" stroke={RL} strokeWidth="2.5" />
      <ellipse cx="-8" cy="-24" rx="26" ry="22" fill={RB_DARK} stroke={RL} strokeWidth="3" />
      <Move move="a-breathe">
        <ellipse cx="4" cy="-46" rx="28" ry="36" fill={RB} stroke={RL} strokeWidth="3" />
        <ellipse cx="14" cy="-42" rx="15" ry="24" fill={CREAM} />
      </Move>
      <ellipse cx="-4" cy="-6" rx="26" ry="8" fill={RB} stroke={RL} strokeWidth="2.5" />
      <ellipse cx="24" cy="-9" rx="10" ry="8" fill={RB} stroke={RL} strokeWidth="2.5" />
      <path d="M-10 -76 q24 14 44 -2" stroke="#3b82f6" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M-4 -72 l-6 16 l12 -4 z" fill="#3b82f6" />
      <Step from={{ rotate: 0 }} to={{ rotate: look }} at={lookAt} dur={0.6} origin="30% 90%">
        <Move move="a-nod">
          {/* Long ears */}
          <Move move="leaf-ears">
            <g transform="rotate(-14 -2 -112)">
              <ellipse cx="-2" cy="-140" rx="10" ry="30" fill={RB} stroke={RL} strokeWidth="2.5" />
              <ellipse cx="-2" cy="-138" rx="4.5" ry="21" fill="#ffc2d1" />
            </g>
            <g transform="rotate(10 18 -112)">
              <ellipse cx="18" cy="-142" rx="10" ry="30" fill={RB} stroke={RL} strokeWidth="2.5" />
              <ellipse cx="18" cy="-140" rx="4.5" ry="21" fill="#ffc2d1" />
            </g>
          </Move>
          <ellipse cx="14" cy="-96" rx="28" ry="25" fill={RB} stroke={RL} strokeWidth="3" />
          <ellipse cx="6" cy="-110" rx="12" ry="5" fill="#fff" opacity="0.3" />
          <Move move="a-blink">
            <ellipse cx="25" cy="-101" rx="4.5" ry="5.5" fill={EYE} />
          </Move>
          <circle cx="26.5" cy="-103" r="1.5" fill="#fff" />
          <circle cx="20" cy="-88" r="6" fill={BLUSH} opacity="0.45" />
          <ellipse cx="40" cy="-95" rx="4.5" ry="3.4" fill="#f48fb1" />
          {happy ? (
            <path d="M38 -89 q-3 6 -10 3" stroke={RL} strokeWidth="2.4" fill="none" strokeLinecap="round" />
          ) : (
            <path d="M36 -88 h-7" stroke={RL} strokeWidth="2.4" strokeLinecap="round" />
          )}
          <path d="M36 -92 l14 -4 M36 -90 l14 2" stroke={RL} strokeWidth="1.2" opacity="0.6" />
        </Move>
      </Step>
    </g>
  );
}

/** The squirrel (a girl, with a pink bow), facing right. `wet` darkens her fur and makes drops fly off. */
export function Squirrel({ wet, cold, tailUp = true }: { wet?: boolean; cold?: boolean; tailUp?: boolean }) {
  const fur = wet ? SQ_WET : SQ;
  return (
    <g>
      {/* The big bushy tail */}
      <g transform={tailUp ? undefined : "rotate(18 -10 -36)"}>
        <Move move="a-sway-slow">
          <path
            d="M-6 -36 C -58 -26 -78 -86 -56 -122 C -38 -150 4 -146 -2 -116 C -6 -96 -36 -100 -32 -74 C -28 -54 -16 -48 -2 -44 Z"
            fill={fur}
            stroke={SL}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M-46 -112 C -34 -134 -10 -134 -12 -118" stroke={SQ_LIGHT} strokeWidth="6" fill="none" strokeLinecap="round" opacity={wet ? 0.5 : 0.9} />
          <path d="M-52 -64 C -56 -82 -54 -96 -48 -104" stroke={SQ_LIGHT} strokeWidth="5" fill="none" strokeLinecap="round" opacity={wet ? 0.5 : 0.8} />
          {wet && (
            <path d="M-60 -100 l-6 -4 M-58 -80 l-7 0 M-44 -130 l-4 -6" stroke={SL} strokeWidth="2.4" strokeLinecap="round" />
          )}
        </Move>
      </g>
      <ellipse cx="6" cy="-36" rx="22" ry="30" fill={fur} stroke={SL} strokeWidth="3" />
      <ellipse cx="14" cy="-32" rx="12" ry="20" fill={CREAM} />
      <ellipse cx="2" cy="-5" rx="18" ry="6" fill={fur} stroke={SL} strokeWidth="2.5" />
      <ellipse cx="24" cy="-6" rx="9" ry="6" fill={fur} stroke={SL} strokeWidth="2.5" />
      <ellipse cx="25" cy="-46" rx="7" ry="9" fill={fur} stroke={SL} strokeWidth="2.5" />
      <Move move="a-nod">
        <path d="M4 -94 l-3 -22 l15 13 z" fill={fur} stroke={SL} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M2 -112 l-4 -8 M6 -112 l0 -9" stroke={SL} strokeWidth="2" strokeLinecap="round" />
        <circle cx="18" cy="-80" r="22" fill={fur} stroke={SL} strokeWidth="3" />
        <ellipse cx="28" cy="-74" rx="13" ry="10" fill={CREAM} />
        {/* Pink bow */}
        <g transform="translate(-1 -97) rotate(-20)">
          <path d="M0 0 l-12 -7 v14 z M0 0 l12 -7 v14 z" fill="#ff6fa8" stroke="#d63f7f" strokeWidth="1.8" strokeLinejoin="round" />
          <circle r="3.4" fill="#d63f7f" />
        </g>
        <Move move="a-blink">
          <ellipse cx="26" cy="-86" rx="4.2" ry="5.2" fill={EYE} />
        </Move>
        <circle cx="27.4" cy="-88" r="1.4" fill="#fff" />
        <circle cx="20" cy="-72" r="5" fill={BLUSH} opacity="0.5" />
        <ellipse cx="40" cy="-78" rx="3.6" ry="3" fill="#5a2a14" />
        {cold ? (
          <path d="M30 -68 q2 -3 4 0 q2 3 4 0" stroke={SL} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M38 -71 q-4 6 -10 2" stroke={SL} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        )}
        {wet && <path d="M8 -100 q-3 6 0 8 q3 -2 0 -8 z" fill={RAIN} />}
      </Move>
      {wet && (
        <g>
          {[
            [-60, -100, -26, -14, 0],
            [-70, -70, -30, 6, -0.3],
            [-44, -132, -16, -24, -0.55],
            [-20, -40, -18, 16, -0.2],
            [36, -60, 18, 6, -0.65],
          ].map(([x, y, dx, dy, d], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <g className="anim leaf-fling" style={{ ...cssVars({ "--dx": `${dx}px`, "--dy": `${dy}px` }), animationDelay: `${d}s` }}>
                <path d="M0 -4 q-4 6 0 8 q4 -2 0 -8 z" fill={RAIN} />
              </g>
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

/** A round speech bubble. (0, 0) is the tip of its tail. */
function Bubble({ children, w = 64, flip }: { children: ReactNode; w?: number; flip?: boolean }) {
  return (
    <g>
      <rect x={-w / 2} y={-78} width={w} height="56" rx="26" fill="#fff" stroke="#9aa6b2" strokeWidth="3" />
      <path d={flip ? "M6 -24 L0 0 L-14 -24" : "M-6 -24 L0 0 L14 -24"} fill="#fff" stroke="#9aa6b2" strokeWidth="3" strokeLinejoin="round" />
      <path d={flip ? "M8 -25 H-16" : "M-8 -25 H16"} stroke="#fff" strokeWidth="4" />
      <g transform="translate(0 -50)">{children}</g>
    </g>
  );
}

const Say = ({ text, size = 30 }: { text: string; size?: number }) => (
  <text x="0" y={size * 0.36} textAnchor="middle" fontSize={size} fontWeight="800" fill="#4a5563" fontFamily="inherit">
    {text}
  </text>
);

// ---------------- The scenes ----------------

const LEAF_X = 330;
const LEAF: LeafSpot = { cx: LEAF_X, cy: GROUND - 190, s: 1 };

/** 1. A rabbit sits under a big leaf. The rain begins: a few drops, then more and more. */
function RainStarts() {
  return (
    <Art label="A little rabbit sits under a big green leaf as the rain starts to fall">
      <Woods />
      <Step from={{ x: -120, opacity: 0.4 }} to={{ x: 0, opacity: 1 }} at={0} dur={2.4} ease="easeOut">
        <RainCloud x={250} y={50} s={1} delay={-3} />
      </Step>
      <Step from={{ x: 140, opacity: 0.4 }} to={{ x: 0, opacity: 1 }} at={0} dur={2.4} ease="easeOut">
        <RainCloud x={590} y={66} s={0.85} delay={-8} color="#9aa8b8" />
      </Step>
      {/* Puddles grow as the rain goes on */}
      <Step from={{ scale: 0, opacity: 0 }} to={{ scale: 1, opacity: 1 }} at={2.2} dur={1.6} ease="easeOut">
        <Puddle x={LEAF_X - 132} y={GROUND + 18} w={42} />
      </Step>
      <Step from={{ scale: 0, opacity: 0 }} to={{ scale: 1, opacity: 1 }} at={2.6} dur={1.6} ease="easeOut">
        <Puddle x={LEAF_X + 140} y={GROUND + 22} w={40} />
      </Step>
      <Step from={{ scale: 0, opacity: 0 }} to={{ scale: 1, opacity: 1 }} at={3} dur={1.8} ease="easeOut">
        <Puddle x={640} y={GROUND + 40} w={64} />
      </Step>
      <Place x={LEAF_X}>
        <BigLeaf drips={false} />
      </Place>
      <Place x={LEAF_X - 6}>
        <Shadow w={60} />
        <Place x={0} y={0} s={0.9}>
          <Rabbit look={-12} lookAt={0.9} />
        </Place>
      </Place>
      {/* Drip, drop: drips from the leaf tips start once the leaf is wet */}
      <Appear at={1.6}>
        <Drip x={LEAF_X - 132} y={GROUND - 164} fall={168} delay={0} />
        <Drip x={LEAF_X + 132} y={GROUND - 164} fall={168} delay={-0.75} />
      </Appear>
      {/* First a few drops... */}
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={0.4} dur={0.4}>
        <Rain n={8} leaf={LEAF} seed={3} />
      </Step>
      {/* ...then more... */}
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={1.3} dur={0.6}>
        <Rain n={22} leaf={LEAF} seed={11} />
        <Splash x={LEAF_X - 40} y={GROUND - 246} delay={-0.2} />
        <Splash x={LEAF_X + 50} y={GROUND - 244} delay={-0.6} />
      </Step>
      {/* ...then lots of rain */}
      <Step from={{ opacity: 0 }} to={{ opacity: 1 }} at={2.2} dur={0.8}>
        <Rain n={40} leaf={LEAF} seed={29} />
        <Splash x={LEAF_X - 90} y={GROUND - 228} delay={-0.4} s={0.8} />
        <Splash x={LEAF_X + 6} y={GROUND - 250} delay={-0.1} />
        <Splash x={560} y={GROUND + 30} delay={-0.3} />
        <Splash x={170} y={GROUND + 44} delay={-0.7} />
      </Step>
      {/* "Drip, drop!" */}
      <Place x={112} y={GROUND - 56}>
        <Appear at={1.2}>
          <text x="0" y="0" fontSize="22" fontWeight="800" fill="#ffffff" stroke="#5b7a95" strokeWidth="1" fontFamily="inherit" paintOrder="stroke">
            drip, drop
          </text>
        </Appear>
      </Place>
    </Art>
  );
}

/** 2. A wet, cold squirrel runs up, shaking. "Can I sit with you?" */
function WetSquirrel() {
  return (
    <Art label="A wet squirrel runs up shaking in the rain and asks if she can sit under the leaf">
      <Woods />
      <RainCloud x={250} y={50} s={1} delay={-3} />
      <RainCloud x={600} y={66} s={0.85} delay={-8} color="#9aa8b8" />
      <Puddle x={LEAF_X - 132} y={GROUND + 18} w={42} />
      <Puddle x={LEAF_X + 140} y={GROUND + 22} w={40} />
      <Puddle x={640} y={GROUND + 40} w={64} />
      <Place x={LEAF_X}>
        <BigLeaf />
      </Place>
      <Place x={LEAF_X - 6}>
        <Shadow w={60} />
        <Place x={0} y={0} s={0.9}>
          <Rabbit look={6} lookAt={1.4} />
        </Place>
      </Place>
      {/* The squirrel runs in from the right, then stops and shivers */}
      <Place x={560} y={GROUND + 6}>
        <Step from={{ x: 300 }} to={{ x: 0 }} at={0.2} dur={1.5} ease="easeOut">
          <Shadow w={44} />
          <Place x={0} y={0} s={0.9} flip>
            <Move move="leaf-shiver">
              <Squirrel wet cold />
            </Move>
          </Place>
          {/* Splashes from her running feet */}
          <Appear at={1.5} dur={0.3}>
            <Splash x={-20} y={4} delay={0} />
            <Splash x={24} y={6} delay={-0.4} />
          </Appear>
          {/* "Can I sit with you?" */}
          <Place x={-30} y={-142}>
            <Appear at={1.9}>
              <Bubble w={60} flip>
                <Say text="?" size={34} />
              </Bubble>
            </Appear>
          </Place>
          {/* Shivers */}
          <Appear at={1.7}>
            <path d="M44 -86 q6 -4 0 -8 q-6 -4 0 -8 M54 -60 q6 -4 0 -8 q-6 -4 0 -8" stroke="#7fa3c2" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </Appear>
        </Step>
      </Place>
      <Rain n={70} leaf={LEAF} seed={41} />
      <Splash x={LEAF_X - 40} y={GROUND - 246} delay={-0.2} />
      <Splash x={LEAF_X + 50} y={GROUND - 244} delay={-0.6} />
      <Splash x={LEAF_X + 6} y={GROUND - 250} delay={-0.1} />
      <Splash x={170} y={GROUND + 44} delay={-0.7} />
      <Splash x={700} y={GROUND + 50} delay={-0.35} />
    </Art>
  );
}

/** 3. The rabbit moves over. The squirrel slides in. A tight fit, but they both fit. */
function MoveOver() {
  return (
    <Art label="The rabbit moves over and the squirrel squeezes in under the leaf, both smiling">
      <Woods />
      <RainCloud x={250} y={50} s={1} delay={-3} />
      <RainCloud x={600} y={66} s={0.85} delay={-8} color="#9aa8b8" />
      <Puddle x={LEAF_X - 132} y={GROUND + 18} w={42} />
      <Puddle x={LEAF_X + 140} y={GROUND + 22} w={40} />
      <Puddle x={640} y={GROUND + 40} w={64} />
      <Place x={LEAF_X}>
        <BigLeaf />
      </Place>
      {/* The rabbit shuffles left */}
      <Place x={LEAF_X - 52}>
        <Step from={{ x: 46 }} to={{ x: 0 }} at={0.5} dur={0.9} ease="easeInOut">
          <Shadow w={56} />
          <Place x={0} y={0} s={0.86}>
            <Rabbit look={4} lookAt={1.4} />
          </Place>
        </Step>
      </Place>
      {/* "Come in, friend!" */}
      <Place x={LEAF_X - 130} y={GROUND - 88}>
        <Step from={{ opacity: 0, scale: 0.6 }} to={{ opacity: 1, scale: 1 }} at={0.2} dur={0.4} ease="backOut">
          <Bubble w={118}>
            <Say text="Come in!" size={22} />
          </Bubble>
        </Step>
      </Place>
      {/* The squirrel slides in from the rain, under the leaf */}
      <Place x={LEAF_X + 66} y={GROUND + 2}>
        <Step from={{ x: 190 }} to={{ x: 0 }} at={1.3} dur={1.1} ease="easeOut">
          <Shadow w={42} />
          <Place x={0} y={0} s={0.86} flip>
            <Squirrel wet />
          </Place>
        </Step>
      </Place>
      {/* Warm hearts once they sit close */}
      <Place x={LEAF_X + 4} y={GROUND - 112}>
        <Appear at={2.7}>
          <Heart />
          <g transform="translate(-26 10) scale(0.7)">
            <Heart delay={-0.9} />
          </g>
          <g transform="translate(24 6) scale(0.6)">
            <Heart delay={-1.7} />
          </g>
        </Appear>
      </Place>
      <Rain n={60} leaf={LEAF} seed={53} />
      <Splash x={LEAF_X - 40} y={GROUND - 246} delay={-0.2} />
      <Splash x={LEAF_X + 50} y={GROUND - 244} delay={-0.6} />
      <Splash x={170} y={GROUND + 44} delay={-0.7} />
      <Splash x={700} y={GROUND + 50} delay={-0.35} />
    </Art>
  );
}

/** 4. The rain stops, the clouds move away, the sun comes out, and the two friends play. */
function SunnyPlay() {
  const id = useId().replace(/:/g, "");
  return (
    <Art label="The rain stops, the sun comes out, and the rabbit and the squirrel play chase on the grass">
      <Woods wet={false} />
      {/* The grey sky fades away */}
      <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={0.6} dur={2.2}>
        <rect width={W} height={H} fill={`url(#grey${id})`} />
        <defs>
          <linearGradient id={`grey${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9fb2c6" />
            <stop offset="0.65" stopColor="#c9d6e0" stopOpacity="0.85" />
            <stop offset="1" stopColor="#5f7f58" stopOpacity="0.35" />
          </linearGradient>
        </defs>
      </Step>
      {/* The sun comes out from behind the clouds */}
      <Step from={{ y: 60, opacity: 0, scale: 0.7 }} to={{ y: 0, opacity: 1, scale: 1 }} at={1.2} dur={1.8} ease="easeOut">
        <Sun x={420} y={86} />
      </Step>
      {/* The clouds part and turn white */}
      <Step from={{ x: 0 }} to={{ x: -260 }} at={0.6} dur={2.6} ease="easeInOut">
        <RainCloud x={360} y={70} s={1} delay={-3} color="#ffffff" />
        <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={0.6} dur={2}>
          <RainCloud x={360} y={70} s={1} delay={-3} />
        </Step>
      </Step>
      <Step from={{ x: 0 }} to={{ x: 240 }} at={0.6} dur={2.6} ease="easeInOut">
        <RainCloud x={480} y={80} s={0.85} delay={-8} color="#ffffff" />
        <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={0.6} dur={2}>
          <RainCloud x={480} y={80} s={0.85} delay={-8} color="#9aa8b8" />
        </Step>
      </Step>
      {/* The last of the rain stops */}
      <Step from={{ opacity: 1 }} to={{ opacity: 0 }} at={0.2} dur={0.9}>
        <Rain n={30} seed={61} />
      </Step>
      {/* Puddles shine in the sun */}
      <Puddle x={250} y={GROUND + 30} w={50} rings={false} />
      <Puddle x={660} y={GROUND + 44} w={60} rings={false} />
      {[
        [236, GROUND + 26, 0],
        [646, GROUND + 40, -1.2],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Appear at={2.6}>
            <Move move="leaf-shine" delay={d}>
              <path d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="#fff" />
            </Move>
          </Appear>
        </g>
      ))}
      {/* The big leaf, now in the sun, on the left */}
      <Place x={120} y={GROUND + 4} s={0.78}>
        <BigLeaf drips={false} />
      </Place>
      {/* The friends come out and play chase */}
      <Place x={300} y={GROUND + 20}>
        <Step from={{ x: -150, opacity: 0 }} to={{ x: 0, opacity: 1 }} at={1.6} dur={1} ease="easeOut">
          <g className="anim leaf-chase" style={{ animationDelay: "0s" }}>
            <Shadow w={40} />
            <Move move="a-hop" delay={-0.3}>
              <Place x={0} y={0} s={0.8}>
                <Squirrel />
              </Place>
            </Move>
          </g>
        </Step>
      </Place>
      <Place x={190} y={GROUND + 26}>
        <Step from={{ x: -120, opacity: 0 }} to={{ x: 0, opacity: 1 }} at={1.9} dur={1} ease="easeOut">
          <g className="anim leaf-chase" style={{ animationDelay: "-0.25s" }}>
            <Shadow w={46} />
            <Move move="a-hop">
              <Place x={0} y={0} s={0.8}>
                <Rabbit />
              </Place>
            </Move>
          </g>
        </Step>
      </Place>
      {/* Butterflies come out too */}
      <g transform="translate(560 190)">
        <Appear at={2.8}>
          <Butterfly color="#f472b6" />
        </Appear>
      </g>
      <g transform="translate(690 150)">
        <Appear at={3.2}>
          <Butterfly color="#facc15" delay={-2} />
        </Appear>
      </g>
      <g transform="translate(150 120)">
        <Appear at={3.6}>
          <Butterfly color="#a78bfa" delay={-3.4} />
        </Appear>
      </g>
    </Art>
  );
}

export const LEAF_ART: Record<string, ComponentType> = {
  "leaf-1": RainStarts,
  "leaf-2": WetSquirrel,
  "leaf-3": MoveOver,
  "leaf-4": SunnyPlay,
};
