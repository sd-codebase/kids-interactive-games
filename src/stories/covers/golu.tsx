import { useId } from "react";
import { Bunty, Golu, MangoTree } from "../art/golu";
import { Heart, Move, Place } from "../art/kit";
import { CoverArt } from "./frame";

/**
 * Cover for "Golu and Bunty Say Sorry".
 * Friends again: Golu the elephant and Bunty the monkey share two mangoes
 * under a mango tree by the river. Bunty sits on Golu's back.
 * The top of the cover stays calm sky, for the title ribbon.
 */
export function GoluCover() {
  const id = useId().replace(/:/g, "");
  const xs = Array.from({ length: 6 }, (_, i) => -100 + i * 100);
  return (
    <CoverArt label="Golu the grey elephant and Bunty the brown monkey share two mangoes under a mango tree by the river. Hearts float up.">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3ff" />
          <stop offset="1" stopColor="#e6f6ff" />
        </linearGradient>
        <linearGradient id={`water${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6cc4ee" />
          <stop offset="1" stopColor="#3b9bd4" />
        </linearGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd16a" />
          <stop offset="1" stopColor="#5fae45" />
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill={`url(#sky${id})`} />
      <path d="M0 250 Q80 210 160 240 T300 232 V300 H0 Z" fill="#b8e39a" />
      <path d="M0 268 Q150 260 300 266 V290 H0 Z" fill="#8fd16a" />
      {/* River */}
      <rect x="0" y="276" width="300" height="40" fill={`url(#water${id})`} />
      <Move move="golu-flow">
        <g stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6">
          {xs.map((x) => (
            <path key={`a${x}`} d={`M${x} 288 q8 -4 16 0 t16 0`} />
          ))}
          {xs.map((x) => (
            <path key={`b${x}`} d={`M${x + 50} 302 q10 -4 20 0 t20 0`} />
          ))}
        </g>
      </Move>
      <path d="M0 312 Q150 302 300 310 V400 H0 Z" fill={`url(#grass${id})`} />
      {/* Mango tree */}
      <Place x={236} y={330} s={0.72}>
        <MangoTree
          fruits={[
            [-40, -150],
            [50, -170],
            [10, -214],
          ]}
        />
      </Place>
      {/* Golu with a mango */}
      <Place x={112} y={382} s={0.6}>
        <Move move="golu-laugh">
          <Golu mood="laugh" trunk="hold" />
        </Move>
      </Place>
      {/* Bunty sits on Golu's back with his mango */}
      <Place x={100} y={298} s={0.72}>
        <Move move="golu-laugh" delay={0.25}>
          <Bunty mood="laugh" pose="hold" sit mango />
        </Move>
      </Place>
      <Place x={160} y={200} s={0.9}>
        <Heart />
      </Place>
      <Place x={60} y={210} s={0.7}>
        <Heart delay={1.2} />
      </Place>
      {/* Flowers */}
      {(
        [
          [30, 370, "#ff7aa8"],
          [262, 382, "#ffd23f"],
          [200, 392, "#fff"],
        ] as const
      ).map(([x, y, c]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx="0" cy="-5" r="4" fill={c} transform={`rotate(${r})`} />
          ))}
          <circle r="3.4" fill="#f59e0b" />
        </g>
      ))}
    </CoverArt>
  );
}
