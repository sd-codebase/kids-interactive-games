# Folder 2 Games — Plan (2 Dec 2026)

This plan turns the PDFs in `activity-book/literature/2/` into screen games.
All 5 steps were built and tested on 2 Dec 2026.

Rules we keep:
- No voice. Games work with pictures, letters and text. Short ding and oops sounds are fine.
- Pictures are emojis from 2020 or older. If no emoji fits, we draw an SVG, or we drop the word.
- If a page cannot become an easy game, we leave it out.

All 15 PDFs are read.

## 1. What the 15 PDFs have

| PDF | Pages | What is in it |
|-----|------|---------------|
| Beginning Blends | 32 | Posters: 31 blends (bl, cr, sh, str…) with 5 picture words each |
| CVC Words | 33 | Flash cards of 3-letter words (cat, pen, pig, fox, sun), grouped by vowel |
| Beginning Sounds | 25 | Match a letter to a picture, circle the first letter, write the first letter |
| Circle the Letter | 79 | One letter and about 30 mixed letters. Circle every match. Big, small, then both. |
| Fill In Missing Letters | 50 | Write the missing letters in A–Z grids, paths and short runs |
| Learn to Write | 33 | Trace lines, curves and zigzags. Trace a path that takes an animal home. Trace A–Z. |
| Nursery Rhymes | 23 | 22 rhymes to read aloud (Humpty Dumpty, Twinkle Twinkle…). No tasks. |
| Missing Letter | 21 | First letter gaps, A–Z clouds, sight words with 1–2 letters missing |
| Opposites | 26 | 75 picture pairs: hot and cold, big and small, day and night… |
| Rhyming Words | 31 | 31 rhyme pairs with pictures: cat and hat, box and fox… |
| Trace 100 Sight Words | 36 | Trace each sight word in dots |
| Unscramble | 26 | Mixed-up letters and a picture. Write the word. 50 words. |
| Vowels | 25 | Missing vowels (k_y), circle the vowel, colour the vowels, long or short vowel |
| Word Families | 23 | Posters: 22 word families (-at, -ig, -op…) with pictures |
| Word Recognition | 31 | Match a sight word to its picture, missing first letter |

## 2. New games (7)

| # | Game | Shelf | What the child does | From |
|---|------|-------|---------------------|------|
| 1 | **Opposites** | Words & Stories | See 🔥 hot. Tap its opposite: 🧊 cold, out of 3 pictures. | Opposites |
| 2 | **Rhyme Time** | Words & Stories | See 🐱 cat. Tap the one that rhymes: 🎩 hat. The ending "at" is coloured. | Rhyming Words |
| 3 | **Vowel Hunt** | Letters | Letters float around. Tap every vowel: a, e, i, o, u. | Vowels (colour the vowels) |
| 4 | **Vowel Gap** | Letters | See 🦊 and "f_x". Tap the right vowel from a e i o u. | Vowels (missing vowels) |
| 5 | **Blend Start** | Letters | See 🦀 and "__ab". Tap "cr" out of 3 blends. | Beginning Blends |
| 6 | **Trace the Path** | Puzzles | Trace lines, curves and zigzags. Then trace a path to take 🐝 home to the 🌸. | Learn to Write |
| 7 | **Word Families** | Words & Stories | Two houses: "_at" and "_ig". Drag 🦇 bat, 🐷 pig, 🎩 hat… into the right house. | Word Families |

### Levels

| Game | Easy (1–3) | Middle (4–7) | Hard (8–10) |
|------|-----------|--------------|-------------|
| Opposites | Clear pairs (hot/cold, big/small, day/night). Pictures only. 3 choices. | Picture and word. 4 choices. | Words only, with a small picture hint. |
| Rhyme Time | Same ending in spelling (cat/hat). 3 choices. | 4 choices. | Drag to match 4 rhyme pairs at once. |
| Vowel Hunt | Small letters, 12 tiles | Big and small, 16 tiles | 20 tiles |
| Vowel Gap | 3-letter words (cat, sun, pot) | 4-letter words (drum, frog) | Longer words (rocket, pencil) |
| Blend Start | 2 blends to choose: sh, ch | 3 choices: bl, cl, cr, fl, fr… | 4 choices, 3-letter blends (str, spr, thr) |
| Trace the Path | Straight lines | Curves, zigzags, loops | Animal goes home on a long wiggly path |
| Word Families | 2 houses with different vowels (_at, _ig) | 2 houses, same vowel (_at, _an) | 3 houses |

## 3. More words for games (2)

| Game | What we add | From |
|------|-------------|------|
| Mixed-up Words | The 50 Unscramble words that have emojis (dinosaur, penguin, rainbow…) | Unscramble |
| Vowel Gap (new) and Mixed-up Words | 3-letter words with a clear emoji (cat, pen, pig, fox, sun…) | CVC Words |

## 4. What we leave out, and why

| Page | Why |
|------|-----|
| Long or short vowel (cake vs cat) | You must hear the word in your head. Too hard with no voice. |
| Opposites like kind/cruel, whole/part, alike/different | No clear picture. We use only the clear pairs. |
| Blend words like scared, smart, science, brain | No clear emoji. We use only words with a clear picture. |
| Trace 100 Sight Words | Tracing words with no picture means little to a 5-year-old. We can add it later inside Trace a Letter. |
| Circle the Letter | Letter Hunt already does this, with big and small letters and look-alikes. |
| Beginning Sounds, Word Recognition, Missing Letter, Fill In Missing Letters | First Sound, Starts With, Sight Words, Missing Letter, ABC Gaps and ABC Path already do these. |
| Posters, charts and flash cards | Nothing to do on them. We use their word lists. |
| Nursery Rhymes | They must be read or sung aloud. A 5-year-old cannot read them alone. |

## 5. Pictures

- Most words have an emoji. Examples: 🔥 hot, 🧊 cold, 🐢 slow, 🐇 fast, 🦀 crab, 👑 crown, 🥄 spoon.
- Some emojis are too new (2021 or later). Examples: 🫙 jar, 🪭 fan, 🛝 slide, 🛞 wheel. We drop those words.
- I expect few or no new SVGs. A test checks every word has a picture that old phones can show.

## 6. Build order

Each step ends with tests and a check on http://localhost:5199. I deploy only when you say so. Deploys skip `activity-book/` (`npm run deploy:copy`).

| Step | What |
|------|------|
| 1 ✅ | Opposites and Rhyme Time. Word lists and pictures. |
| 2 ✅ | Vowel Hunt and Vowel Gap |
| 3 ✅ | Blend Start and Word Families |
| 4 ✅ | Trace the Path (reuses the Trace a Letter engine) |
| 5 ✅ | The new Mixed-up Words list |

After this the app would have 45 games.

## 7. What was built (2 Dec 2026)

| Game | Notes |
|------|-------|
| Opposites | 20 clear pairs. Look-alike pairs (happy/sad, laughing/crying) never show in the same round. |
| Rhyme Time | 25 rhyme groups. The ending is coloured up to level 7. Levels 8–10 use 4 choices with no colour (not the drag-to-match idea). |
| Vowel Hunt | Reuses the Letter Hunt screen. No y, no big I, no small l. |
| Vowel Gap | 79 words: 3-letter, 4-letter and longer. The first vowel is the gap. |
| Blend Start | 25 blends, from sh/ch/th/wh up to str and squ. Only the right blend fits the word. |
| Word Families | 7 families (at, an, og, ock, ed, en, ug), each with 3–4 pictures. Drag into houses. |
| Trace the Path | 12 paths. Levels 7–10: an animal goes home (bee to flower, rabbit to carrot…). |
| Mixed-up Words | Now also uses 48 Unscramble words and the easy emoji words. |
