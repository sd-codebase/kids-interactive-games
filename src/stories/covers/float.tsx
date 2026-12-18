import { useId } from "react";
import { Butterfly, Cloud, Move, Place } from "../art/kit";
import { Coin, Kabir, Leaf, Ripples, Tub, waterTop, Zoya } from "../art/float";
import { Step } from "../art/play";
import { CoverArt } from "./frame";

/**
 * Cover for "Sink or Float?".
 * Zoya and Kabir (seen from behind, no faces) stand by a clear tub of water.
 * The big leaf floats on top. The small coin lies on the bottom, and bubbles rise.
 */
export function FloatCover() {
  const id = useId().replace(/:/g, "");
  const th = 116;
  const wy = waterTop(th);
  return (
    <CoverArt label="Zoya and Kabir stand by a clear tub of water. A big leaf floats on top. A small coin lies on the bottom.">
      <defs>
        <linearGradient id={`csky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc4f2" />
          <stop offset="0.7" stopColor="#d9f0ff" />
          <stop offset="1" stopColor="#f2fbff" />
        </linearGradient>
        <linearGradient id={`cgrass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd16a" />
          <stop offset="1" stopColor="#5fae45" />
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill={`url(#csky${id})`} />
      <Cloud x={70} y={150} s={0.55} />
      <Cloud x={240} y={130} s={0.45} delay={-4} />
      <path d="M0 236 Q80 200 160 228 T300 222 V400 H0 Z" fill="#b8e39a" />
      <g>
        <rect x="0" y="246" width="300" height="6" fill="#e6cf9f" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${i * 28 + 2} 274 V244 l7 -8 l7 8 V274 Z`} fill="#f7e8c4" stroke="#d6b77d" strokeWidth="1.5" />
        ))}
      </g>
      <path d="M0 272 Q150 262 300 272 V400 H0 Z" fill={`url(#cgrass${id})`} />
      <Place x={150} y={342}>
        <Tub
          w={176}
          h={th}
          inside={
            <>
              <Place x={-28} y={wy}>
                <Ripples rx={30} />
              </Place>
              <Place x={-28} y={wy + 1}>
                <Step from={{ y: -60, opacity: 0 }} to={{ y: 0, opacity: 1 }} at={0.3} dur={0.8} ease="easeIn">
                  <Move move="float-bob">
                    <g transform="scale(1.15 0.46)">
                      <Leaf />
                    </g>
                  </Move>
                </Step>
              </Place>
              <Place x={38} y={-18}>
                <g transform="scale(1 0.5)">
                  <Coin />
                </g>
              </Place>
              <g transform="translate(38 -28)">
                {[0, 0.8, 1.6].map((d, i) => (
                  <Move key={d} move="float-bubble" delay={d}>
                    <circle cx={(i - 1) * 4} r={2.6 - i * 0.3} fill="#e6f8ff" stroke="#fff" strokeWidth="1" />
                  </Move>
                ))}
              </g>
            </>
          }
        />
      </Place>
      <Place x={40} y={402} s={1.25}>
        <Zoya left="down" right="reach" />
      </Place>
      <Place x={262} y={402} s={1.25}>
        <Kabir left="reach" right="down" />
      </Place>
      <Place x={150} y={170}>
        <Butterfly color="#f472b6" />
      </Place>
    </CoverArt>
  );
}
