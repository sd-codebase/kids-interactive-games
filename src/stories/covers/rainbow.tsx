import { useId } from "react";
import { LongShadow, Papa, Rainbow, Riya } from "../art/rainbow";
import { Move } from "../art/kit";
import { CoverArt } from "./frame";
import "./covers-rainbow.css";

/**
 * Cover for "Riya Makes a Rainbow".
 * After the rain, Riya and Papa stand under a big rainbow and hold hands.
 * Riya points up at it. Raindrops shine. Both are seen from behind, so no faces.
 * The rainbow goes red on the outside to violet on the inside.
 * It draws itself band by band when the cover shows. Drops twinkle and Riya bobs.
 */

/** A shining raindrop. Middle on (x, y). */
function Drop({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move="cov-rb-twinkle" delay={delay}>
        <path d="M0 -9 Q7 2 0 7 Q-7 2 0 -9 Z" fill="#bfe6ff" stroke="#3b8fd0" strokeWidth="1.4" />
        <circle cx="-2" cy="1" r="1.8" fill="#fff" />
      </Move>
    </g>
  );
}

export function RainbowCover() {
  const id = useId().replace(/:/g, "");
  const s = 0.86;
  const rx = 172;
  return (
    <CoverArt label="After the rain, a girl called Riya and her Papa hold hands under a big rainbow. Riya points up at it. Little raindrops shine.">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc4f2" />
          <stop offset="0.7" stopColor="#d9f0ff" />
          <stop offset="1" stopColor="#f2fbff" />
        </linearGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#86cc62" />
          <stop offset="1" stopColor="#57a63f" />
        </linearGradient>
      </defs>

      {/* Calm sky, a soft cloud going away */}
      <rect width="300" height="400" fill={`url(#sky${id})`} />
      <g fill="#e2e8f0" opacity="0.85">
        <g transform="translate(232 70)">
          <Move move="a-drift" delay={-5}>
            <ellipse cx="0" cy="0" rx="36" ry="11" />
            <ellipse cx="-12" cy="-8" rx="17" ry="11" />
            <ellipse cx="10" cy="-10" rx="19" ry="13" />
          </Move>
        </g>
      </g>

      {/* No sun in the sky: it is behind Riya and Papa. A rainbow only shows up then. */}

      {/* The big rainbow: red on the outside, violet on the inside */}
      <Rainbow cx={150} cy={300} r={150} w={11} draw={0.3} />

      {/* Hills and wet grass */}
      <path d="M0 278 Q80 258 160 272 T300 266 V400 H0 Z" fill="#a8db88" />
      <path d="M0 312 Q90 300 170 310 T300 306 V400 H0 Z" fill={`url(#grass${id})`} />
      <g transform="translate(232 372)">
        <ellipse rx="52" ry="10" fill="#9fd8f5" stroke="#5fae45" strokeWidth="2" />
        <ellipse cx="-14" cy="-2" rx="16" ry="2.5" fill="#fff" opacity="0.6" />
        <Move move="cov-rb-ripple">
          <ellipse rx="24" ry="4.5" fill="none" stroke="#fff" strokeWidth="2" />
        </Move>
      </g>

      {/* Shining raindrops */}
      <Drop x={70} y={214} delay={-0.2} />
      <Drop x={226} y={190} s={1.1} delay={-1.1} />
      <Drop x={150} y={176} s={0.9} delay={-1.8} />
      <Drop x={262} y={250} s={0.8} delay={-0.7} />
      <Drop x={40} y={262} s={0.8} delay={-2.2} />
      <Drop x={110} y={130} s={0.7} delay={-1.5} />
      <Drop x={196} y={232} s={0.75} delay={-0.4} />

      {/* Papa and Riya hold hands */}
      {/* Long shadows point to the rainbow: the sun is behind them */}
      <g transform={`translate(${rx - 72 * s} 384) scale(${s})`}>
        <LongShadow w={18} len={60} />
      </g>
      <g transform={`translate(${rx} 384) scale(${s})`}>
        <LongShadow w={13} len={42} />
      </g>
      <g transform={`translate(${rx - 72 * s} 384) scale(${s})`}>
        <Papa right="hold" />
      </g>
      <g transform={`translate(${rx} 384) scale(${s})`}>
        <Move move="cov-rb-bob">
          <Riya left="hold" right="up" />
        </Move>
      </g>
    </CoverArt>
  );
}
