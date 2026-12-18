import { useId } from "react";
import { Heart, Move, Place } from "../art/kit";
import { Step } from "../art/play";
import { Glow, KavyaSide, Lamp, Moon, PapaSitting, SteelGlass } from "../art/papa";
import { CoverArt } from "./frame";
import "../art/papa.css";

/** Cover: Kavya brings a glass of cool water to tired Papa in his chair, under a warm lamp. */
export function PapaCover() {
  const id = useId().replace(/:/g, "");
  return (
    <CoverArt label="Kavya brings a glass of cool water to tired Papa, who sits in his armchair under a warm lamp">
      <defs>
        <linearGradient id={`wall${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6e2c2" />
          <stop offset="1" stopColor="#f0cfa0" />
        </linearGradient>
        <linearGradient id={`night${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e2a5a" />
          <stop offset="1" stopColor="#4c4f93" />
        </linearGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.6" stopColor="#3a1a0a" stopOpacity="0" />
          <stop offset="1" stopColor="#3a1a0a" stopOpacity="0.3" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill={`url(#wall${id})`} />
      {/* A small night window */}
      <rect x="22" y="130" width="78" height="74" fill={`url(#night${id})`} />
      <g transform="translate(74 156)">
        <Moon r={11} />
      </g>
      <rect x="22" y="130" width="78" height="74" fill="none" stroke="#fff" strokeWidth="5" />
      <path d="M61 130 V204 M22 167 H100" stroke="#fff" strokeWidth="4" />
      <rect x="16" y="202" width="90" height="7" rx="2" fill="#e9cfa0" stroke="#b9844f" strokeWidth="1.5" />
      {/* Floor and rug */}
      <rect y="330" width="300" height="70" fill="#d9a46b" />
      <rect y="324" width="300" height="8" fill="#b07a45" />
      <ellipse cx="150" cy="370" rx="140" ry="18" fill="#f59e0b" opacity="0.35" />
      {/* Lamp and its warm glow */}
      <Glow x={262} y={200} r={150} id={`c${id}`} />
      <Place x={268} y={330}>
        <rect x="-22" y="-60" width="44" height="60" rx="3" fill="#b77a43" stroke="#7a4a22" strokeWidth="2" />
        <Place x={0} y={-60} s={0.8}>
          <Lamp />
        </Place>
      </Place>
      {/* Papa in his chair, facing left */}
      <Place x={214} y={378} s={0.86} flip>
        <PapaSitting />
      </Place>
      {/* Kavya brings the water */}
      <Place x={96} y={382} s={0.96}>
        <Step from={{ x: -60, opacity: 0 }} to={{ x: 0, opacity: 1 }} at={0.2} dur={1.2} ease="easeOut">
          <Move move="a-breathe">
            <KavyaSide hold={<SteelGlass />} />
          </Move>
        </Step>
      </Place>
      <g transform="translate(150 196)">
        <Heart delay={0.5} />
      </g>
      <rect width="300" height="400" fill={`url(#vig${id})`} />
      <rect x="7" y="7" width="286" height="386" rx="16" fill="none" stroke="#fff8ec" strokeWidth="3" opacity="0.55" />
    </CoverArt>
  );
}
