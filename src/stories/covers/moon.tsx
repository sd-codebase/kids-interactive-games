import { useId } from "react";
import { Move } from "../art/kit";
import { Step } from "../art/play";
import { CoverArt } from "./frame";
import "../art/moon.css";

/**
 * Cover for "Meera Asks the Moon".
 * Meera (from behind) holds the white ball near a glowing lamp. The lit half of the ball faces the lamp.
 * A big moon shines in the night window.
 */

const SKIN = "#a8683f";
const SKIN_LINE = "#7a4526";
const HAIR = "#2a1a14";
const HAIR_LINE = "#120a07";
const FROCK = "#8b5cf6";
const FROCK_LINE = "#6d28d9";

const LAMP: [number, number] = [60, 262];
const BALL: [number, number] = [126, 232];

function Twinkle({ x, y, r, delay }: { x: number; y: number; r: number; delay: number }) {
  const k = r * 0.25;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="moon-twinkle" delay={delay}>
        <path d={`M0 ${-r} Q${k} ${-k} ${r} 0 Q${k} ${k} 0 ${r} Q${-k} ${k} ${-r} 0 Q${-k} ${-k} 0 ${-r} Z`} fill="#fffbe6" />
      </Move>
    </g>
  );
}

export function MoonCover() {
  const id = useId().replace(/:/g, "");
  const u = (n: string) => `url(#${n}${id})`;
  const dir = (Math.atan2(LAMP[1] - BALL[1], LAMP[0] - BALL[0]) * 180) / Math.PI;
  return (
    <CoverArt label="Meera holds a white ball on a stick near a glowing lamp. The side of the ball facing the lamp is lit. A big full moon shines in the window.">
      <defs>
        <linearGradient id={`wall${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4b3f86" />
          <stop offset="1" stopColor="#6b4f86" />
        </linearGradient>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#10154a" />
          <stop offset="1" stopColor="#3b3f8f" />
        </linearGradient>
        <radialGradient id={`moonglow${id}`}>
          <stop offset="0.4" stopColor="#fff6cc" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff6cc" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`lamp${id}`}>
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.25" stopColor="#ffe58a" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffd34d" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`win${id}`}>
          <rect x="130" y="96" width="150" height="150" rx="8" />
        </clipPath>
      </defs>

      <rect width="300" height="400" fill={u("wall")} />
      {/* Window with the night sky and a big moon */}
      <rect x="120" y="86" width="170" height="170" rx="12" fill="#e9d5b5" stroke="#b08b5a" strokeWidth="3" />
      <g clipPath={u("win")}>
        <rect x="130" y="96" width="150" height="150" fill={u("sky")} />
        <Twinkle x={150} y={112} r={4} delay={0} />
        <Twinkle x={266} y={214} r={3} delay={-1.1} />
        <Twinkle x={150} y={196} r={3} delay={-0.6} />
        <Twinkle x={268} y={112} r={4} delay={-1.8} />
        <g transform="translate(212 162)">
          <Move move="moon-glow">
            <circle r="80" fill={u("moonglow")} />
          </Move>
          <circle r="40" fill="#fff8dc" />
          <g fill="#e8ddb0">
            <circle cx="-15" cy="-13" r="8" />
            <circle cx="13" cy="11" r="10" />
            <circle cx="20" cy="-18" r="4.5" />
            <circle cx="-11" cy="22" r="5" />
          </g>
        </g>
        <path d="M130 236 h40 v-12 h30 v6 h40 v-16 h40 V246 H130 Z" fill="#1b1f45" />
      </g>
      <path d="M205 96 V246 M130 171 H280" stroke="#b08b5a" strokeWidth="5" />
      <rect x="112" y="250" width="186" height="12" rx="4" fill="#c79a63" stroke="#8a6232" strokeWidth="2" />

      {/* Floor and table */}
      <rect y="334" width="300" height="66" fill="#a96f3d" />
      <rect y="328" width="300" height="8" fill="#8a5a2c" />
      <rect x="10" y="288" width="104" height="12" rx="4" fill="#a0612b" stroke="#6b3f1a" strokeWidth="2" />
      <rect x="20" y="298" width="9" height="70" rx="3" fill="#7c4a1e" />
      <rect x="95" y="298" width="9" height="70" rx="3" fill="#7c4a1e" />

      {/* The lamp, glowing */}
      <g transform={`translate(${LAMP[0]} ${LAMP[1]})`}>
        <Move move="moon-glow">
          <circle r="110" fill={u("lamp")} />
        </Move>
      </g>
      <ellipse cx={LAMP[0]} cy="286" rx="20" ry="5" fill="#475569" />
      <rect x={LAMP[0] - 3} y="272" width="6" height="14" fill="#94a3b8" />
      <circle cx={LAMP[0]} cy={LAMP[1]} r="13" fill="#fff6bf" stroke="#fde68a" strokeWidth="2" />

      {/* Meera from behind, holding the ball up */}
      <g transform="translate(196 410) scale(1.45)">
        <rect x="-11" y="-32" width="7" height="28" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
        <rect x="4" y="-32" width="7" height="28" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
        <path d="M12 -74 L24 -44" stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
        <path d="M-12 -74 L-30 -104" stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
        <path d="M-12 -74 L-17 -83 M12 -74 L15 -66" stroke={FROCK} strokeWidth="10" strokeLinecap="round" />
        <circle cx="24" cy="-44" r="5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
        <path d="M-13 -80 Q0 -84 13 -80 L30 -30 Q0 -22 -30 -30 Z" fill={FROCK} stroke={FROCK_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M-26 -38 Q0 -31 26 -38" stroke="#fde68a" strokeWidth="3" fill="none" />
        <rect x="-5" y="-86" width="10" height="8" rx="3" fill={SKIN} />
        <ellipse cx="-19" cy="-98" rx="3.5" ry="5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
        <ellipse cx="19" cy="-98" rx="3.5" ry="5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2" />
        <circle cx="0" cy="-100" r="19" fill={HAIR} stroke={HAIR_LINE} strokeWidth="2" />
        <ellipse cx="-7" cy="-110" rx="6" ry="3" fill="#fff" opacity="0.25" />
        <g fill={HAIR} stroke={HAIR_LINE} strokeWidth="1.5">
          {[-84, -76, -68, -60].map((y, i) => (
            <ellipse key={y} cx={i % 2 ? 1.5 : -1.5} cy={y} rx="5.5" ry="5" />
          ))}
        </g>
        <path d="M0 -55 l-7 -4 v8 z M0 -55 l7 -4 v8 z" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.2" strokeLinejoin="round" />
      </g>
      {/* The stick and ball (lit half faces the lamp) */}
      <path d={`M${196 - 30 * 1.45} ${410 - 104 * 1.45} L${BALL[0] + 6} ${BALL[1] + 12}`} stroke="#a16207" strokeWidth="4" strokeLinecap="round" />
      <circle cx={196 - 30 * 1.45} cy={410 - 104 * 1.45} r="7" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      <g transform={`translate(${BALL[0]} ${BALL[1]})`}>
        <Step from={{ scale: 0.6, opacity: 0 }} to={{ scale: 1, opacity: 1 }} at={0.3} dur={0.7} ease="backOut">
          <circle r="17" fill="#4b5563" />
          <path d="M0 -17 A17 17 0 0 1 0 17 Z" fill="#fffef4" transform={`rotate(${dir.toFixed(1)})`} />
          <circle r="17" fill="none" stroke="#334155" strokeWidth="1.5" />
        </Step>
      </g>
      <rect x="7" y="7" width="286" height="386" rx="16" fill="none" stroke="#fff4fa" strokeWidth="3" opacity="0.5" />
    </CoverArt>
  );
}
