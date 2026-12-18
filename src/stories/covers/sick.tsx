import { useId } from "react";
import { Move, Place } from "../art/kit";
import { Step } from "../art/play";
import { Bed, Bottle, Person, ROHAN, SideTable, SmallThermo, Window, Zzz } from "../art/sick";
import { CoverArt } from "./frame";

/** Cover: Rohan brings a glass of water to Amma, who rests in bed. Medicine and a thermometer wait on the table. */
export function SickCover() {
  const id = useId().replace(/:/g, "");
  return (
    <CoverArt label="Rohan carries a glass of water to Amma, who rests in bed. A thermometer and medicine sit on the bedside table">
      <defs>
        <linearGradient id={`wall${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde8cc" />
          <stop offset="1" stopColor="#f6d3a8" />
        </linearGradient>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3ff" />
          <stop offset="1" stopColor="#dff3ff" />
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill={`url(#wall${id})`} />
      {/* A soft window, under the title area */}
      <g transform="translate(150 0) scale(0.7) translate(-150 0)">
        <Window id={id} x={170} y={150} w={120} h={100} />
      </g>
      <rect x="0" y="300" width="300" height="100" fill="#d9a46c" />
      <rect x="0" y="296" width="300" height="8" fill="#b9814d" />
      <path d="M0 340 H300 M0 376 H300 M80 304 V340 M220 304 V340 M150 340 V376" stroke="#c48f5a" strokeWidth="2.5" />
      <ellipse cx="170" cy="380" rx="120" ry="14" fill="#fca5a5" opacity="0.55" />
      {/* Bedside table with a thermometer, medicine and a glass */}
      <Place x={38} y={344} s={0.8}>
        <SideTable>
          <g transform="translate(-14 -74)">
            <Bottle />
          </g>
          <g transform="translate(16 -78) rotate(-8)">
            <SmallThermo />
          </g>
        </SideTable>
      </Place>
      {/* Amma rests in bed */}
      <Place x={86} y={340} s={0.62}>
        <Bed />
      </Place>
      <Place x={136} y={252} s={0.8}>
        <Zzz />
      </Place>
      {/* Rohan walks in with a glass of water */}
      <Place x={200} y={392} s={0.78}>
        <Step from={{ x: 80, opacity: 0 }} to={{ x: 0, opacity: 1 }} at={0.2} dur={1.4} ease="easeOut">
          <Move move="sick-tiptoe">
            <Person
              look={ROHAN}
              left={[-40, -112]}
              over={
                <g transform="translate(-40 -112)">
                  <path d="M-16 -46 L-12 0 H12 L16 -46 Z" fill="#eef2f6" stroke="#64748b" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M-14 -36 L-11 -2 H11 L14 -36 Z" fill="#7cc8ff" opacity="0.85" />
                  <path d="M-9 -40 L-7 -6" stroke="#fff" strokeWidth="3" opacity="0.7" strokeLinecap="round" />
                </g>
              }
            />
          </Move>
        </Step>
      </Place>
      {/* A small pink heart over Rohan, for love and care */}
      <g transform="translate(232 230)">
        <Move move="sick-glow">
          <path d="M0 8 C-20 -6 -12 -22 0 -12 C12 -22 20 -6 0 8 Z" fill="#ff5d8f" />
        </Move>
      </g>
    </CoverArt>
  );
}

