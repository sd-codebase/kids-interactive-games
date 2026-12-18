import { createContext, useContext, type ReactNode } from "react";
import { motion, useReducedMotion, type Easing } from "motion/react";

/**
 * Step-by-step story animation, built on `motion`.
 *
 * A scene is "live" while it is on screen. Steps then play in order, once.
 * When the scene leaves the screen they reset, so they play again next time.
 * Phones set to "reduce motion" see the finished picture with no movement.
 *
 * Small endless loops (bobbing, blinking) still use <Move> from ./kit.
 */

/** True while the scene is on screen. SceneView and the shelf set it. */
export const LiveContext = createContext(true);

function useRun() {
  const live = useContext(LiveContext);
  const still = useReducedMotion() ?? false;
  return { live, still };
}

type Look = Record<string, number | string>;

type StepProps = {
  /** How it looks before the step. */
  from: Look;
  /** How it looks after the step. */
  to: Look;
  /** Start time in seconds after the scene comes on screen. */
  at?: number;
  /** How long the step takes, in seconds. */
  dur?: number;
  /** Keep playing it back and forth after the first time. */
  loop?: boolean;
  /** Wait between loops, in seconds. */
  rest?: number;
  ease?: Easing;
  /** Where it turns or grows from, like "50% 100%" for the bottom middle. */
  origin?: string;
  children: ReactNode;
};

/** One timed step: a group goes from one look to another. */
export function Step({ from, to, at = 0, dur = 1, loop, rest = 0, ease = "easeInOut", origin = "50% 50%", children }: StepProps) {
  const { live, still } = useRun();
  return (
    <motion.g
      initial={still ? to : from}
      animate={still ? to : live ? to : from}
      transition={
        live && !still
          ? { delay: at, duration: dur, ease, ...(loop ? { repeat: Infinity, repeatType: "reverse" as const, repeatDelay: rest } : {}) }
          : { duration: 0 }
      }
      style={{ transformBox: "fill-box", transformOrigin: origin }}
    >
      {children}
    </motion.g>
  );
}

type DrawProps = {
  d: string;
  stroke: string;
  width?: number;
  at?: number;
  dur?: number;
  opacity?: number;
  cap?: "round" | "butt";
};

/** A line that draws itself, like a rainbow band or a sun ray. */
export function Draw({ d, stroke, width = 6, at = 0, dur = 1.2, opacity = 1, cap = "round" }: DrawProps) {
  const { live, still } = useRun();
  const done = still || live;
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap={cap}
      initial={{ pathLength: still ? 1 : 0, opacity: still ? opacity : 0 }}
      animate={{ pathLength: done ? 1 : 0, opacity: done ? opacity : 0 }}
      transition={live && !still ? { delay: at, duration: dur, ease: "easeInOut" } : { duration: 0 }}
    />
  );
}

/** Shows a group at a time, with a fade. Handy for "then this appears". */
export function Appear({ at = 0, dur = 0.5, children }: { at?: number; dur?: number; children: ReactNode }) {
  return (
    <Step from={{ opacity: 0, scale: 0.6 }} to={{ opacity: 1, scale: 1 }} at={at} dur={dur} ease="backOut">
      {children}
    </Step>
  );
}
