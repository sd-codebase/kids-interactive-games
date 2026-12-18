import { useId } from "react";
import { Cloud, Move, Place, Tree } from "../art/kit";
import { Aarav, HotSun, IceCube, Puddle, Shimmer } from "../art/ice";
import { Step } from "../art/play";
import { CoverArt } from "./frame";
import "../art/ice.css";

/** Cover: one ice cube melts into a puddle in the hot sun, one stays cool in the shade. Aarav watches. */
export function IceCover() {
  const id = useId().replace(/:/g, "");
  const u = (n: string) => `url(#${n}${id})`;
  return (
    <CoverArt label="Aarav watches two ice cubes: one melts in the hot sun, the other stays cool in the shade of a tree">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fcdfc" />
          <stop offset="0.6" stopColor="#d8f1ff" />
          <stop offset="1" stopColor="#fff4d6" />
        </linearGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd16a" />
          <stop offset="1" stopColor="#4f9d3a" />
        </linearGradient>
        <radialGradient id={`warm${id}`}>
          <stop offset="0" stopColor="#ffe066" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffe066" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.6" stopColor="#0c3a5a" stopOpacity="0" />
          <stop offset="1" stopColor="#0c3a5a" stopOpacity="0.28" />
        </radialGradient>
      </defs>

      <rect width="300" height="400" fill={u("sky")} />
      <Cloud x={190} y={128} s={0.35} delay={-4} />
      <HotSun x={58} y={150} />

      {/* Hills and grass */}
      <path d="M0 250 Q70 222 150 240 T300 236 V400 H0 Z" fill="#b8e39a" />
      <path d="M0 282 Q90 262 170 276 T300 272 V400 H0 Z" fill={u("grass")} />

      {/* The shady tree on the right */}
      <ellipse cx="226" cy="318" rx="80" ry="18" fill="#2f5a1f" opacity="0.35" />
      <Tree x={250} y={290} s={1.05} delay={-1} />

      {/* Sunny side: a shrinking cube and a growing puddle */}
      <ellipse cx="78" cy="318" rx="80" ry="34" fill={u("warm")} />
      <g transform="translate(78 322)">
        <Step from={{ scale: 0.4 }} to={{ scale: 1 }} at={0.3} dur={2.6} ease="easeOut">
          <Puddle w={42} />
        </Step>
      </g>
      <Place x={78} y={320} s={1.15}>
        <Step from={{ scale: 1 }} to={{ scale: 0.55 }} at={0.3} dur={2.6} ease="easeOut" origin="50% 100%">
          <IceCube mist={false} />
        </Step>
        <g transform="translate(14 -10)">
          <Move move="ice-fall">
            <path d="M0 -4 Q4 2 0 5 Q-4 2 0 -4 Z" fill="#7cc8f0" stroke="#3b9bd1" strokeWidth="1" />
          </Move>
        </g>
      </Place>
      <g transform="translate(78 280)">
        <Shimmer />
      </g>

      {/* Shady side: a cool cube with mist */}
      <Place x={222} y={322} s={1.15}>
        <IceCube />
      </Place>

      {/* Aarav, from behind, watching both */}
      <Place x={150} y={404} s={0.78}>
        <Move move="a-breathe">
          <Aarav left="down" right="down" />
        </Move>
      </Place>

      <rect width="300" height="400" fill={u("vig")} />
      <rect x="7" y="7" width="286" height="386" rx="16" fill="none" stroke="#f0fbff" strokeWidth="3" opacity="0.55" />
    </CoverArt>
  );
}
