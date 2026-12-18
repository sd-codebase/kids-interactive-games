import { useCallback, useEffect, useRef, useState } from "react";
import NARRATION from "./narration.json";
import { loadSettings } from "../shared/settings";
import { clipAudio, onSpeed, stopSpeaking } from "../shared/speak";
import type { Story } from "./data";

/**
 * "Read to me": Mary reads the whole story, one sentence at a time.
 * The clips are made once on a Mac: npm run make-story-audio -- <story id>
 *   public/audio/stories/<story id>/<part>-<sentence>.mp3   (both counted from 1)
 *   src/stories/narration.json   { "<story id>": [sentences in part 1, sentences in part 2, ...] }
 */

/** Gap after each sentence, and a longer one after each part. In ms. */
const GAP = 350;
const PART_GAP = 750;

/**
 * Which sentence each word of a text is in, counted from 0.
 * Same rule as sentences_of() in scripts/tts/make_story.py:
 * a word ends a sentence if it ends with . ! or ? (maybe then a closing quote),
 * and the next word does not start with a small letter. So "Help!" she cried. stays one sentence.
 */
export function sentenceOfWords(text: string): number[] {
  const words = text.split(/\s+/).filter(Boolean);
  let s = 0;
  return words.map((w, i) => {
    const mine = s;
    const next = words[i + 1] ?? "";
    if (/[.!?]["'”]?$/.test(w) && !/^["'“]?[a-z]/.test(next)) s++;
    return mine;
  });
}

/** The sentences of a text. */
export function sentencesOf(text: string): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const of = sentenceOfWords(text);
  const out: string[][] = [];
  words.forEach((w, i) => (out[of[i]] ??= []).push(w));
  return out.map((s) => s.join(" "));
}

const COUNTS = NARRATION as Record<string, number[]>;

/** What Mary reads, in order: each part, then the moral if it has clips. Index = the clip folder's part number - 1. */
export function narratedTexts(story: Story): string[] {
  const c = COUNTS[story.id] ?? [];
  const texts = story.parts.map((p) => p.text);
  return c.length > story.parts.length ? [...texts, story.moral] : texts;
}

/** True if this story has "Read to me" clips that match its text. The moral's clips are optional. */
export function hasNarration(story: Story): boolean {
  const c = COUNTS[story.id];
  if (!c || (c.length !== story.parts.length && c.length !== story.parts.length + 1)) return false;
  return narratedTexts(story).every((t, i) => sentencesOf(t).length === c[i]);
}

export type Spot = { part: number; sentence: number };

/** Plays a story's clips in order. Returns what is playing now, and buttons to start and pause. */
export function useNarrator(story: Story | undefined) {
  const [playing, setPlaying] = useState(false);
  const [spot, setSpot] = useState<Spot | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const at = useRef<Spot>({ part: 0, sentence: 0 });
  const ok = !!story && hasNarration(story);

  const halt = useCallback(() => {
    window.clearTimeout(timer.current);
    audio.current?.pause();
    audio.current = null;
  }, []);

  const pause = useCallback(() => {
    halt();
    setPlaying(false);
  }, [halt]);

  const stop = useCallback(() => {
    halt();
    setPlaying(false);
    setSpot(null);
    at.current = { part: 0, sentence: 0 };
  }, [halt]);

  // Leave the story, or open a new one: stop and go back to the start.
  useEffect(() => stop, [story?.id, stop]);

  // A new speed changes the sentence playing now too.
  useEffect(
    () =>
      onSpeed((n) => {
        if (audio.current) audio.current.playbackRate = n;
      }),
    [],
  );

  const playFrom = useCallback(
    (from: Spot) => {
      if (!story) return;
      const counts = COUNTS[story.id];
      halt();
      at.current = from;
      setSpot(from);
      const a = clipAudio(`/audio/stories/${story.id}/${from.part + 1}-${from.sentence + 1}.mp3`);
      audio.current = a;
      a.onended = () => {
        if (audio.current !== a) return;
        const lastInPart = from.sentence + 1 >= counts[from.part];
        const next: Spot = lastInPart ? { part: from.part + 1, sentence: 0 } : { part: from.part, sentence: from.sentence + 1 };
        if (next.part >= counts.length) {
          // The end. Leave the last sentence lit for a moment, then clear.
          timer.current = window.setTimeout(stop, 900);
          return;
        }
        timer.current = window.setTimeout(() => playFrom(next), lastInPart ? PART_GAP : GAP);
      };
      a.play().catch(() => pause());
    },
    [story, halt, stop, pause],
  );

  /** Start, or go on from where it paused. Returns false if sound is off. */
  const start = useCallback((): boolean => {
    if (!ok) return false;
    if (!loadSettings().soundOn) return false;
    stopSpeaking(); // stop a tapped word first
    setPlaying(true);
    playFrom(at.current);
    return true;
  }, [ok, playFrom]);

  return { available: ok, playing, spot, start, pause, stop };
}
