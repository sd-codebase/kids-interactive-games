# Maths Folder 1 Games — Plan (3 Dec 2026)

This plan turns the 16 PDFs in `activity-book/maths/1/` into screen games.
All 5 steps were built and tested on 3 Dec 2026.

Rules we keep:
- No voice. Pictures, numbers and short words only. Short ding and oops sounds are fine.
- Pictures are emojis from 2020 or older. If no emoji fits, we draw an SVG, or we drop the idea.
- If we already have the game, we add to it. We do not make a copy.
- If a page cannot become an easy game, we leave it out.
- New games use the `--fit` size dial, so they work on phones, tablets and desktops.

## 1. What the 16 PDFs have

| PDF | Pages | What is in it |
|-----|------|---------------|
| Adding Fun | 51 | Sums to 10: "4 + 3 =" with numbers, with pictures (🐯🐯 + 🐯🐯 =), and both |
| Circle the Number | 22 | One number on top. Circle every match in a mixed grid (0–20). |
| Count and Match | 50 | Join a group of things to its number, dice, ten frame, domino or hands. Up to 20. |
| Count and Write | 25 | Count each box of pictures. Count each kind in a busy scene. |
| Counting Backwards | 25 | Fill the gaps from 10 to 1, 20 to 1 and 100 to 1 (flowers, eggs, apples, clouds) |
| Counting | 31 | Count fingers. Ten frames: count, fill with dots. Counting 1–20. Counting cards. |
| Dinosaur Math Activities | 37 | Count and trace 0–20, count and circle, count and match, a dinosaur number path 0–20 |
| Match Numbers | 30 | Count and match (dice, stars, fruit). Circle the matching number. Number to name. |
| Number Activities | 39 | Missing numbers, dot to dot, trace, number to word, colour by number, find and colour |
| Number Coloring | 11 | Colour pages 1–10 (1 sun, 2 children, 3 balloons…) |
| Number Flashcards | 18 | Cards 1–20 with the number word |
| Number Identification | 21 | Posters 0–20: big number, pictures and the word |
| Number Rhymes | 11 | Short rhymes 1–10 ("5 little ducks went for a swim") |
| Number Trace and Write | 10 | Trace 0–9 |
| Number Worksheets | 21 | One page per number 0–20: colour, trace, find and circle, count |
| Numbers 1-100 | 18 | A 1–100 chart and flash cards with words (Forty Three) |

## 2. New games (6)

All go on the Numbers shelf.

| # | Game | What the child does | From |
|---|------|---------------------|------|
| 1 | **Number Hunt** | Numbers float around. Tap every 7. Uses the Letter Hunt screen. | Circle the Number, Find and Circle, Circle Matching Number |
| 2 | **Number Names** | See 7. Tap the word "Seven" out of 3. Later: see "Forty Three", tap 43. | Match Number to Name, Flashcards, Numbers 1-100, Connect the Number to Its Word |
| 3 | **Trace a Number** | Trace 0–20 with a finger. Pictures above show how many (🦕🦕🦕 for 3). Uses the Trace a Letter engine. | Number Trace and Write, Count and Trace, Number Worksheets |
| 4 | **Ten Frames** | See a ten frame with dots. Tap how many. Or: the frame is empty, put in 7 dots, tap the tick. | Counting (ten frames), Count and Match |
| 5 | **Rocket Countdown** | Numbers sit on stars. Tap 10, 9, 8… down to 1. Then the 🚀 blasts off. | Counting Backwards |
| 6 | **Number Path** | A 🦖 walks along stones. Tap the number that comes next. Uses the ABC Path screen. | Dinosaur number path, Missing Numbers (tomatoes) |

### Levels

| Game | Easy (1–3) | Middle (4–7) | Hard (8–10) |
|------|-----------|--------------|-------------|
| Number Hunt | 0–9, 12 tiles | 0–20, 16 tiles | 0–20 with look-alikes (6 and 9, 12 and 21, 16 and 61), 20 tiles |
| Number Names | 0–10, number to word, 3 choices | 11–20, 4 choices | 21–100, word to number |
| Trace a Number | 0–5 | 6–9 | 10–20 (two digits), then a faint guide with no dots |
| Ten Frames | 1–5, one frame, tap the number | 6–10, one frame, sometimes fill it | 11–20, two frames |
| Rocket Countdown | 5 to 1 | 10 to 1, then 20 to 1 | Count back 10 steps from a bigger number (57 to 48) |
| Number Path | 1–10, 2 choices | Start anywhere up to 20, 3 choices | Up to 100, close wrong answers, some paths count back |

## 3. Add to games we have (3)

| Game | What we add | From |
|------|-------------|------|
| **Add and Take Away** | Picture sums: 🐯🐯 + 🐯 = ? at levels 1–3 (now only dots). Number-only sums "4 + 3 = ?" at levels 8–10. | Adding Fun (51 pages) |
| **Count and Tap** | Counts up to 20 at levels 8–10. Big groups sit in rows of 5, so they are easy to count. More things to count (dinosaurs, fruit, toys). | Counting 1–20, Count and Circle, Number Identification |
| **Number Cards** | New spot kinds: dice faces, ten frames and dominoes, as well as dots and pictures | Count and Match, Match Numbers |

These change the old games' puzzles. Stars already earned stay.

## 4. What we leave out, and why

| Page | Why |
|------|-----|
| Number Rhymes | They must be read or sung aloud. Like the poems, we leave them out. |
| Number Coloring | Big line drawings to colour. Colour by Number already covers colouring with numbers. |
| Dot to Dot | Join the Dots already does this. |
| Colour by Numbers, Find and Colour | Colour by Number already does this. |
| Count your fingers | There is no emoji for 3 or 4 fingers. We could draw hands later. |
| Count each kind in a busy scene | Count Each Kind already does this. |
| Missing numbers in a grid | Missing Numbers already does this, up to 100. |
| Cut and paste | Number Cards already does this with dragging. |
| Write your date of birth | Not a game. |

## 5. Pictures

- Counting pictures: emojis (🦕 🦖 🐯 🐥 🍓 🍌 🎈 ⭐ 🚗 🦋 🐞…).
- Ten frames, dice faces, dominoes and number stones: drawn with simple SVG shapes.
- Number words: plain text. No pictures needed.
- Number strokes for tracing 0–9: new stroke data, like the letter strokes.
- I expect no new picture SVGs.

## 6. Build order

Each step ends with tests and a check on http://localhost:5199 at phone, tablet and desktop size.
I deploy only when you say so. Deploys skip `activity-book/` (`npm run deploy:copy`).

| Step | What |
|------|------|
| 1 | Number Hunt and Number Names ✅ |
| 2 | Trace a Number (new strokes for 0–9) ✅ |
| 3 | Ten Frames ✅ |
| 4 | Rocket Countdown and Number Path ✅ |
| 5 | Add and Take Away, Count and Tap, Number Cards: the new parts ✅ |

After this the app would have 56 games.

## 7. What was built (3 Dec 2026)

| Game | Notes |
|------|-------|
| Number Hunt | Uses the Letter Hunt screen. 6 and 9 have a line under them. 20 tiles sit in rows of 5. |
| Number Names | Number words from 0 to 100 (`src/data/numbers.ts`). Wrong choices are close, like 34 for 43. |
| Trace a Number | New strokes for 0–9 (`src/games/trace-number/digits.ts`). Uses the shared `TraceBoard`. Up to 10 pictures show how many. 11–20 show the word. |
| Ten Frames | Shared `TenFrame` and `DiceFace` (`src/shared/TenFrame.tsx`). Count rounds and fill rounds. |
| Rocket Countdown | Round glowing stars. Tapping a wrong star says which number to find. |
| Number Path | Uses the shared `PathBoard` from ABC Path. A 🦖 walks to a 🌴. Levels 9–10 count back. |
| Add and Take Away | Levels 1–3 use pictures (🐯🐯 + 🐯). Levels 8–10 mix in sums with numbers only. |
| Count and Tap | Levels 8–10 count to 14, 17 and 20, in rows of 5. New things to count: dinosaurs, balloons, ducks. |
| Number Cards | Spots can be dice, ten frames or dominoes from level 4. |

Fixes found while testing:
- Ten Frames froze when the answer was 1. The puzzle maker could not find 3 wrong numbers. Fixed, and a test covers it.

The app now has 56 games.
