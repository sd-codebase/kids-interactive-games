import { useId } from "react";
import { Place, Shadow, Heart } from "../art/kit";
import { BigLeaf, RainCloud, Rabbit, Rain, Squirrel } from "../art/leaf";
import { Step } from "../art/play";
import { CoverArt } from "./frame";

/** Cover: the rabbit and the squirrel sit snug under one big leaf while the rain falls around them. */
export function LeafCover() {
  const id = useId().replace(/:/g, "");
  const u = (n: string) => `url(#${n}${id})`;
  const ground = 352;
  return (
    <CoverArt label="A little rabbit and a squirrel sit close together under one big green leaf in the rain">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9db4ca" />
          <stop offset="1" stopColor="#e0e9f0" />
        </linearGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#86c865" />
          <stop offset="1" stopColor="#4f9440" />
        </linearGradient>
        <radialGradient id={`warm${id}`}>
          <stop offset="0" stopColor="#fff1c2" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff1c2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.6" stopColor="#1f3a2a" stopOpacity="0" />
          <stop offset="1" stopColor="#1f3a2a" stopOpacity="0.28" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill={u("sky")} />
      <RainCloud x={70} y={120} s={0.5} delay={-2} />
      <RainCloud x={240} y={108} s={0.42} delay={-7} color="#9aa8b8" />
      <path d="M0 276 Q70 246 150 266 T300 258 V400 H0 Z" fill="#a5c99a" />
      <path d={`M0 ${ground - 10} Q80 ${ground - 24} 160 ${ground - 12} T300 ${ground - 14} V400 H0 Z`} fill={u("grass")} />
      {/* Puddles */}
      <ellipse cx="40" cy={ground + 22} rx="30" ry="7" fill="#8fc6e8" opacity="0.85" />
      <ellipse cx="262" cy={ground + 28} rx="28" ry="6" fill="#8fc6e8" opacity="0.85" />
      {/* A warm glow under the leaf */}
      <circle cx="150" cy={ground - 70} r="110" fill={u("warm")} />
      <Place x={150} y={ground} s={0.82}>
        <BigLeaf ground={6} />
      </Place>
      {/* The two friends, side by side */}
      <Place x={112} y={ground}>
        <Shadow w={42} />
        <Place x={0} y={0} s={0.66}>
          <Rabbit look={4} lookAt={0.8} />
        </Place>
      </Place>
      <Place x={190} y={ground + 2}>
        <Shadow w={34} />
        <Place x={0} y={0} s={0.66} flip>
          <Squirrel />
        </Place>
      </Place>
      <Place x={152} y={ground - 116}>
        <Step from={{ opacity: 0, scale: 0.5 }} to={{ opacity: 1, scale: 1 }} at={0.8} dur={0.6} ease="backOut">
          <g transform="scale(0.7)">
            <Heart delay={-0.6} />
          </g>
        </Step>
      </Place>
      <Rain n={34} x0={6} x1={294} top={110} ground={ground + 30} leaf={{ cx: 150, cy: ground - 190 * 0.82, s: 0.82 }} seed={17} />
      <rect width="300" height="400" fill={u("vig")} />
      <rect x="7" y="7" width="286" height="386" rx="16" fill="none" stroke="#f4fff4" strokeWidth="3" opacity="0.55" />
    </CoverArt>
  );
}
