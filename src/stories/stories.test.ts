import { STORY_ART } from "./art";
import { STORY_COVERS } from "./covers";
import { describe, expect, it } from "vitest";
import { hasPic } from "../art/Pic";
import { STORIES } from "./data";
import { cleanWord, clipFor } from "../shared/speak";
import CLIP_LIST from "./word-audio.json";
import NARRATION from "./narration.json";
import { hasNarration, sentenceOfWords, sentencesOf } from "./narrate";

/** Every word a child sees in a story: title, all parts and the moral. */
const allText = (s: (typeof STORIES)[number]) => [s.title, ...s.parts.map((p) => p.text), s.moral].join(" ");
const wordsOf = (text: string) => text.toLowerCase().match(/[a-z']+/g) ?? [];

/** Family rule 1: no God or religion in any story. */
const RELIGION = [
  "god", "gods", "goddess", "bhagwan", "bhagavan", "ishwar", "allah", "jesus", "lord", "heaven", "hell",
  "pray", "prayed", "prayer", "prays", "angel", "angels", "devil", "demon", "holy", "bless", "blessed",
  "blessing", "worship", "temple", "church", "mosque", "soul", "spirit", "spirits", "puja", "mantra",
];
/** Family rule 2: no superstition, magic or luck. */
const SUPERSTITION = [
  "magic", "magical", "luck", "lucky", "unlucky", "curse", "cursed", "ghost", "ghosts", "witch", "wizard",
  "fairy", "fairies", "jinx", "omen", "omens", "fate", "destiny", "horoscope", "astrology", "karma",
  "miracle", "charm", "charms", "haunted", "superstition",
];

describe("story library", () => {
  it("has no God or religion (family rule)", () => {
    for (const s of STORIES) {
      const bad = wordsOf(allText(s)).filter((w) => RELIGION.includes(w));
      expect(bad, s.id).toEqual([]);
    }
  });

  it("has no superstition, magic or luck (family rule)", () => {
    for (const s of STORIES) {
      const bad = wordsOf(allText(s)).filter((w) => SUPERSTITION.includes(w));
      expect(bad, s.id).toEqual([]);
    }
  });

  it("every story ends with a short moral (family rule)", () => {
    for (const s of STORIES) {
      expect(s.moral?.trim(), `${s.id} needs a moral`).toBeTruthy();
      const sentences = sentencesOf(s.moral);
      expect(sentences.length, `${s.id}: keep the moral to 1 or 2 sentences`).toBeLessThanOrEqual(2);
      for (const line of sentences) expect(line.split(/\s+/).length, `${s.id}: ${line}`).toBeLessThanOrEqual(12);
      // The moral sits in its own box. It should not also be the last line of the story.
      expect(s.parts.at(-1)!.text.includes(s.moral), `${s.id}: moral is said twice`).toBe(false);
    }
  });

  it("every picture exists", () => {
    for (const s of STORIES) {
      expect(hasPic(s.pic), s.id).toBe(true);
      for (const p of s.parts) for (const a of p.scene.actors) expect(hasPic(a.pic), `${s.id}: ${a.pic}`).toBe(true);
    }
  });

  it("ids are unique and both shelves have books", () => {
    expect(new Set(STORIES.map((s) => s.id)).size).toBe(STORIES.length);
    expect(STORIES.filter((s) => s.shelf === "short").length).toBeGreaterThanOrEqual(3);
    expect(STORIES.filter((s) => s.shelf === "long").length).toBeGreaterThanOrEqual(3);
  });

  it("sentences are short and plain", () => {
    for (const s of STORIES)
      for (const p of s.parts)
        for (const line of p.text.split(/(?<=[.!?]["]?)\s+/)) expect(line.split(/\s+/).length, `${s.id}: ${line}`).toBeLessThanOrEqual(12);
  });

  it("each word can be said", () => {
    for (const s of STORIES) for (const w of [...s.parts.map((p) => p.text), s.moral].join(" ").split(/\s+/)) expect(cleanWord(w), w).not.toBe("");
  });

  it("cleans marks off a word before it is said", () => {
    expect(cleanWord("ball.")).toBe("ball");
    expect(cleanWord("\"Please")).toBe("Please");
    expect(cleanWord("go,\"")).toBe("go");
    expect(cleanWord("Dad's")).toBe("Dad's");
  });

  it("every title and story word has a clip in Mary's voice", () => {
    const missing = new Set<string>();
    for (const s of STORIES)
      for (const text of [s.title, ...s.parts.map((p) => p.text), s.moral])
        for (const w of text.split(/\s+/)) if (!clipFor(w)) missing.add(cleanWord(w).toLowerCase());
    // Fix: run `npm run make-word-audio`
    expect([...missing]).toEqual([]);
  });

  it("each clip in the list is a real file", () => {
    // The keys of this list are the real clip files. Nothing is loaded.
    const files = new Set(Object.keys(import.meta.glob("../../public/audio/words/*.mp3")).map((f) => f.replace(/^.*\//, "").replace(/\.mp3$/, "")));
    for (const w of CLIP_LIST) expect(files.has(w), w).toBe(true);
  });

  it("every drawn picture id has a drawing", () => {
    for (const s of STORIES) for (const p of s.parts) if (p.art) expect(STORY_ART[p.art], `${s.id}: ${p.art}`).toBeDefined();
  });

  it("every story has a drawn book cover", () => {
    for (const s of STORIES) expect(STORY_COVERS[s.id], s.id).toBeDefined();
  });

  it("splits a story into sentences like the clip script does", () => {
    expect(sentencesOf('Oh no! She fell. "Help!" she cried. The end.')).toEqual(["Oh no!", "She fell.", '"Help!" she cried.', "The end."]);
    expect(sentenceOfWords('"I want it," he said. Woof!')).toEqual([0, 0, 0, 0, 0, 1]);
  });

  it('every "Read to me" story has all its sentence clips', () => {
    const counts = NARRATION as Record<string, number[]>;
    // Every "Read to me" clip on disk. Vite finds them. Nothing is loaded.
    const files = new Set(Object.keys(import.meta.glob("../../public/audio/stories/**/*.mp3")).map((f) => f.replace("../../public/", "")));
    for (const [id, parts] of Object.entries(counts)) {
      const story = STORIES.find((s) => s.id === id);
      expect(story, id).toBeDefined();
      expect(hasNarration(story!), `${id}: the text changed. Run npm run make-story-audio -- ${id}`).toBe(true);
      parts.forEach((n, p) => {
        for (let i = 1; i <= n; i++) expect(files.has(`audio/stories/${id}/${p + 1}-${i}.mp3`), `${id} ${p + 1}-${i}`).toBe(true);
      });
    }
  });
});
