# Clock Games — Plan (3 Dec 2026)

Goal: children learn to read a clock with hands (analog) and a clock with numbers (digital).
They match one to the other, both ways.

All 3 steps were built and tested on 3 Dec 2026. See section 6.

## 1. What I found (research)

| What | What it means for us |
|------|----------------------|
| Teachers go in this order: o'clock, then half past, then quarter past and quarter to, then 5 minutes. | Our levels follow the same order. |
| The most common mistake is mixing up the two hands. | Hands get different colours and sizes. Wrong choices use swapped hands on purpose. |
| Children read the hour hand at the nearest number. At 3:30 they say "4". | The hour hand moves the right way between numbers. Wrong choices include this mistake. |
| Children count every small mark, one by one. | Easy levels show 5, 10, 15… round the outside, so they count in fives. |
| Teaching both hands at once is hard. | Level 1 shows o'clock only. The minute hand always points at 12. |
| Grade 1 is hours and half hours. Grade 2 is 5 minutes. | Levels 1–6 are grade 1. Levels 7–10 are grade 2. |
| Good apps link the hands to the digital numbers by colour. One app review said its hour hand did not move with the minute hand, and children noticed. | Hour hand and hour digits are both red. Minute hand and minute digits are both blue. The hour hand always moves with the minutes. |
| Good apps also let children drag the hands to set a time. | A second game: Set the Clock. |

## 2. New games (2)

Both go on the Numbers shelf.

| # | Game | What the child does |
|---|------|---------------------|
| 1 | **Clock Match** | Round A: see a clock with hands. Tap the digital time that matches, out of 3 or 4. Round B: see a digital time like `3:30`. Tap the clock with hands that matches, out of 3 or 4. Rounds take turns: A, B, A, B, A. |
| 2 | **Set the Clock** | See a digital time. Drag the hands to show it. Tap the tick. If the hands are wrong, a note says which hand to fix. |

### Levels

| Level | Times | Help on screen | Choices |
|-------|-------|----------------|---------|
| 1–2 | O'clock (3:00) | 5, 10, 15… round the outside. Words under the digital time ("3 o'clock"). | 3 |
| 3–4 | Half past (3:30) | Same help | 3 |
| 5–6 | Quarter past and quarter to (3:15, 3:45), mixed with the times before | Same help | 4 |
| 7–8 | Any 5 minutes (3:25) | The 5, 10, 15… ring is faint | 4 |
| 9–10 | Any 5 minutes | No ring and no words | 4, all close (see below) |

Set the Clock uses the same levels. On levels 1–4 the minute hand snaps to 12 or 6. On levels 5–10 it snaps to every 5 minutes. The hour hand moves by itself when you move the minute hand. So a child cannot make a clock that is not real.

### Wrong choices that teach

Wrong choices are not random. Each one is a mistake children really make:

| Kind | Example for 3:30 |
|------|------------------|
| Hands swapped | 6:15 |
| Hour read at the nearest number | 4:30 |
| One hour off | 2:30 |
| Minutes read as the number pointed at (6 → 6 minutes) | 3:06, only from level 7 |

## 3. How the clocks look

- **Analog:** a round wristwatch face drawn in SVG ⌚. It has 12 big numbers and small marks for each minute.
  - The hour hand is short, thick and red.
  - The minute hand is long, thin and blue.
- **Digital:** a watch screen with big numbers.
  - The hour digits are red, like the hour hand.
  - The minute digits are blue, like the minute hand.
- No AM or PM. Times are 1:00 to 12:55. That suits ages 5–7.
- After a right answer, a note shows the time in words: "3:30 is half past 3."
- Clocks are drawn, not emoji. Clock emojis only show o'clock and half past, and they look different on each phone.

## 4. Ideas for later (not in this plan)

| Idea | Why later |
|------|-----------|
| **My Day**: put pictures in time order (🥣 breakfast 8:00, 🏫 school 9:00, 🛏️ bed 8:00 at night) | Needs morning and night. That brings in AM and PM. |
| Minutes to 1 (3:27) | Grade 3 work. Too hard for most 5–7 year olds. |
| 24-hour time (15:30) | Same reason. |

## 5. Build order

Each step ends with tests and a check on http://localhost:5199 at phone, sideways phone and desktop size.
I deploy only when you say so. Deploys skip `activity-book/`.

| Step | What |
|------|------|
| 1 | The time maths and the clock drawings: analog face, digital screen, hour hand that moves with the minutes. Tests for every level and every wrong choice. ✅ |
| 2 | Clock Match, both ways ✅ |
| 3 | Set the Clock, with dragging hands that snap ✅ |

After this the app would have 58 games.

## 6. What was built (3 Dec 2026)

| Part | Notes |
|------|-------|
| `src/games/clock-match/time.ts` | Times, words ("quarter to 4"), hand angles, levels, and wrong choices from real mistakes. |
| `src/games/clock-match/Clock.tsx` | `AnalogClock` (red hour hand, blue minute hand, minute ring) and `DigitalClock` (red hours, blue minutes). The watch strap shows only when the ring is gone, so it never hides the ring. |
| Clock Match | 6 rounds that take turns. Hands to digital, then digital to hands. |
| Set the Clock | 4 times. Drag a hand, or use the − and + buttons. Near the middle you grab the hour hand. Past 12 the hour changes, like a real clock. A wrong answer says which hand to fix. |

Tested: 8 new unit tests. Both games played to the end at 3 levels on desktop, iPhone and iPhone sideways. Dragging the hands lands on the exact time.

## 7. Sources

- [Third Space Learning: teaching time step by step](https://thirdspacelearning.com/us/blog/teach-telling-time/)
- [Oxford Owl: learning to tell the time](https://home.oxfordowl.co.uk/?p=5266)
- [Boddle: telling time for kids](https://www.boddlelearning.com/article/telling-time-for-kids)
- [Education World: teaching the quarter hour](https://www.educationworld.com/a_lesson/Time-Flies-Teaching-the-Quarter-Hour)
- [CPALMS: grade 1 time standard](https://www.cpalms.org/PreviewStandard/PrintStandard/5323)
- [Virginia DOE: grade 2 time plan](https://doe.virginia.gov/home/showpublisheddocument/16762/638037095502200000)
- [Education.com: match the clocks](https://www.education.com/worksheet/article/times-up-match-the-clocks/)
- [Kid Klok Easy (App Store)](https://apps.apple.com/us/app/kid-klok-easy/id1164897386)
- [Clockwiser (App Store)](https://apps.apple.com/lb/app/clockwiser/id6749213816)
- [Tech Advisor: best telling time apps](https://www.techadvisor.com/feature/software/best-telling-time-app-reviews-3460037)
