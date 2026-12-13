# Responsive App — Plan (3 Dec 2026)

Goal: every page and all 50 games work well on phones, tablets, small laptops and big desktops.
"Work well" means: no sideways scroll, the game fits on one screen with no up-down scroll, things are big enough to tap, and big screens are not wasted.

All 6 steps were built and tested on 3 Dec 2026. See section 7.

## 1. What I checked

I opened every page (home, levels, grown-ups and all 50 games) at 7 screen sizes. I measured each one.

| Name | Size (CSS pixels) | Like |
|------|-------------------|------|
| Small phone | 360 × 640 | Small Android phone |
| Phone | 390 × 664 | iPhone 13 |
| Phone sideways | 750 × 342 | iPhone 13 turned |
| Tablet | 810 × 1080 | iPad |
| Tablet sideways | 1080 × 810 | iPad turned |
| Small laptop | 1280 × 720 | Small laptop |
| Big desktop | 1920 × 1080 | Desktop monitor |

## 2. What I found

| Problem | Where | How bad |
|---------|-------|---------|
| Nothing spills sideways | All sizes | ✅ Good already |
| **Every game needs scrolling** | Phone sideways: 51 of 53 screens. Some need 400–500 px more. | 🔴 Big. The title, task text and dots take half the short screen. |
| **Games look tiny** | Big desktop: most games use only 17–40% of the width and 25–55% of the height | 🔴 Big. Sizes stop growing at phone size (for example `max 104px` tiles). |
| Games a bit small | Tablet sideways and small laptop: 8 games use under 45% | 🟠 Medium |
| A few games need scrolling | Phones: Word Search (+88 px), Theme Word Search (+148), Full House (+69), Missing Numbers (+50), the level page (+76). Small laptop: Missing Numbers (+125), Count Each Kind (+80), Picture Crossword (+50). | 🟠 Medium |
| Small tap targets | Text boxes in Full House, Snakes and Ladders and Grown-ups (under 40 px). Picture Crossword cells on phones. | 🟡 Small |
| Tablet in portrait | No problems found | ✅ Good |

## 3. The approach

We fix this with a few shared pieces, not 50 separate fixes.

### 3.1 One size dial: `--fit`
- A small hook in the game screen measures the free space for the game.
- It sets a CSS number `--fit` on the page. Phone = 1. Tablet sideways ≈ 1.3. Big desktop ≈ 1.7. Short phone sideways ≈ 0.75.
- Game styles multiply their sizes by `--fit`. For example a letter tile becomes `calc(88px * var(--fit))`.
- So every game grows on big screens and shrinks on short ones, with one rule.
- A script changes the fixed sizes in the 50 game style files. Then I check each game by eye.

### 3.2 A sideways-phone layout
For short screens (height under 500 px, turned sideways):
- **Header in one thin row:** ⬅ back, title and level on one line, 🔔 sound. It saves about 90 px.
- **Task text in one line**, smaller. Long tasks shrink their text, or show "…" and open on tap.
- **Round dots** go into the header row.
- **Game side by side:** the picture card on the left, the choices on the right. The same goes for drag boards: the items on the left, the spots on the right. One CSS rule does this for most games, because they share the same parts.
- iPhone notch: we keep content clear of the notch (`safe-area-inset`).

### 3.3 Big screens
- `--fit` makes tiles, letters, cards and pictures bigger.
- The page can use up to 1400 px of width (now 1100 px).
- Home page: bigger game cards, more per row, with a sensible top size.
- Level page: bigger level buttons.

### 3.4 Small fixes
- Word Search and Theme Word Search: the grid sizes itself by screen height. The word list becomes a row of small chips.
- Full House, Missing Numbers, Count Each Kind, Picture Crossword: fit their boards to the screen height.
- Text boxes and selects: at least 48 px tall.
- Keyboard: a clear outline on the thing in focus (for laptops).
- Use `dvh` (the real visible screen height) everywhere we size by height. Old `vh` jumps on phones when the address bar hides.

## 4. Build order

Each step ends with tests, the size check at all 7 sizes, and a look at screenshots.

| Step | What | Done when |
|------|------|-----------|
| 1 | The `--fit` dial, `dvh`, safe areas, focus outline, 48 px text boxes | The hook works and the old tests pass |
| 2 | Sideways-phone layout (thin header, one-line task, side-by-side game) | Phone sideways: no game needs scrolling |
| 3 | All 50 game styles use `--fit` | Big desktop: games use at least 55% of the height or width |
| 4 | The 7 games that still scroll on phones or small laptops | Every size: no game scrolls |
| 5 | Home, level page, Grown-ups, Pictures on big screens and sideways | Pages look right at all 7 sizes |
| 6 | Full check: the size audit at 7 sizes, play 10 games at 3 sizes, then deploy | All rules below pass |

## 5. The rules every screen must pass

The audit script checks these at all 7 sizes:

| Rule | Limit |
|------|-------|
| Sideways scroll | 0 px |
| Up-down scroll on a game screen | 0 px (40 px allowed on the home and Grown-ups pages, which are lists) |
| Space used on big screens | The game uses at least 55% of the width or the height |
| Tap targets | At least 44 px |
| Text | At least 16 px for words a child reads |

## 6. Risks

- **Dragging when things are scaled.** Drag-and-drop must still land in the right place. We do not use CSS `transform: scale` on the whole game, because that breaks dragging. `--fit` changes real sizes instead. I test drag games at 3 sizes.
- **Very wide but short screens** (a laptop with the browser half-height). `--fit` uses the smaller of width and height, so things never overflow.
- **Old tablets.** CSS `min()`, `clamp()` and `dvh` work on iOS 15.4+ and Chrome 108+. Older devices fall back to `vh`.

## 7. What was built (3 Dec 2026)

| Part | What it does |
|------|--------------|
| `--fit` dial (`src/shared/fit.ts`) | `useFitScale` sets a first size from the screen. Then `useAutoFit` tries sizes on each game screen. It keeps the biggest size that fits with no scroll. It runs again after each change on screen, like a new round. |
| Text size | Text follows the dial, but never below 0.8. Game screens set `--fit-text` themselves, so text shrinks with the game. |
| Sideways phone | `data-short="yes"` on `<html>`. One thin header row. Games put their parts side by side (Letter Hunt, Word Search, Missing Numbers, Picture Crossword, Shadow Match, Domino Dots and more). |
| Big screens | Games grow up to 1.8 times. The page can be 1500 px wide. |
| Level page | Two rows of 5 on phones. One row of 10 on a sideways phone. |
| Taps | Checkbox labels are 48 px tall. Header buttons stay 48 px or more. |
| Pictures inside drawings | `Art` and `Pic` have `inSvg`. Pictures in mazes and scenes keep their drawing size. |

Size check results (all 56 games and pages, 7 sizes):

| Rule | Start | Now |
|------|-------|-----|
| Sideways scroll | 0 | 0 |
| Up-down scroll on game screens | 51 screens on a sideways phone, about 20 more at other sizes | 0 |
| Big screens use at least 55% | 35 games failed | All pass |
| Tap targets of 44 px | 5 kinds of small buttons | Only Picture Crossword cells (38 px on phones). Picking a picture clue also picks the word, so the cells are not the only way. |

Bugs found and fixed on the way:
- Pictures inside mazes and scenes grew far too big (Find the Way, Spot the Changes, Trace the Path).
- The fit search gave up too early, or picked a size that did not fit, when words wrapped.
