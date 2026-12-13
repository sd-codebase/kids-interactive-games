# Letters and Words Games — Plan (2 Dec 2026)

This plan turns the 16 PDFs in `activity-book/literature/1/` into screen games.
It is a draft. Nothing is built yet.

## 1. What the PDFs have

| PDF | Pages | What is in it |
|-----|------|---------------|
| Alphabet Activities | 42 | Big-to-small match, missing letters, trace, circle the letter, first sound, dots A–Z, colour by letter |
| Alphabet Coloring | 27 | Colour "Aa" and a picture (Ant, Bat, Cat…) |
| Alphabet Flashcards | 24 | Letter cards with a picture and a word |
| Alphabet Fun Shapes | 53 | Each letter drawn 6 ways (plain, monster, balloon…) |
| Alphabet Identification | 34 | A–Z cards: Apple, Bee, Cat… |
| Alphabet Minibooks | 26 | One letter each: 3 pictures, colour, find and circle, trace |
| Alphabet Practice | 10 | Trace, write and colour A–Z and a–z |
| Alphabet Sentences | 27 | One sentence per letter: "Ducks swim in the pond." |
| Alphabet Trace and Write | 26 | Trace each letter with stroke arrows |
| Alphabet Worksheets | 26 | Colour, trace, find and circle, beginning sound |
| Animal Sounds | 25 | 24 animals and their sounds: Cow → Moo |
| Cursive Alphabet Trace and Write | 27 | Joined-up letters to trace |
| Limericks | 50 | 49 funny 5-line poems |
| Match Letters | 36 | Big to small, letter to picture, pick the small letter, letter cards |
| Sight Words | 22 | 106 common words: the, and, go, see… |
| Word Search | 26 | 10×10 grids in 17 themes |

No page needs phonics sounds. The app has no voice since 2 Dec 2026. So every game must work with only pictures, letters and text.

## 2. New games (15)

| # | Game | What the child does | From |
|---|------|---------------------|------|
| 1 | **Trace a Letter** | Drag a finger along a dotted letter in stroke order. Each stroke turns green. A–Z, then a–z. | Trace and Write, Practice, Worksheets, Minibooks |
| 2 | **Big and Small** | Drag each big letter to its small letter. 5 pairs a round. | Match Letters, Activities |
| 3 | **Letter Hunt** | About 20 letters float around. Tap every A and a. | Minibooks, Worksheets, Activities |
| 4 | **Pick the Small Letter** | See "B" and a bee. Tap the right one of b, d, p. | Match Letters p18–23 |
| 5 | **Letter Puzzle** | Drag "a" to the "A + apple" half. They snap into one card. | Match Letters p32–36 |
| 6 | **Same Letter, New Look** | One letter is drawn in 6 styles among other letters. Tap all the "A"s. | Fun Shapes |
| 7 | **Starts With** | A big letter shows. Tap all pictures that start with it. | Minibooks, Worksheets |
| 8 | **ABC Path** | Help the bee home. Tap the stones A, B, C… in order. | Activities p15–16 |
| 9 | **ABC Cards** | Swipe A–Z cards. Each shows "Aa", a picture and the word. No test. | Identification, Flashcards |
| 10 | **Letter Sentences** | ⚠️ Needs a rethink: it was a voice read-along. Idea: show the sentence and picture. Tap the word that starts with D. | Sentences |
| 11 | **Who Says That?** ✅ | A bubble shows "Moo!". Tap the cow out of 3 or 4 animals. | Animal Sounds |
| 12 | **Sight Words** ✅ | See a picture (🔴). Tap its word ("red") out of 3 or 4 cards. Uses the 29 picture words. | Sight Words |
| 13 | **Word Pairs** | Flip cards to find matching words. Picture words pair with their picture. | Sight Words |
| 14 | **Poem Time** | ⚠️ Needs a rethink: a 5-year-old cannot read the poems. A grown-up could read it, then the child taps who it is about. | Limericks |
| 15 | **Colour the Letter** | Pick a paint. Tap parts of a big "Aa" and its picture to fill them. | Coloring, Practice |

## 3. New levels for games we have (5)

| Game | What we add | From |
|------|-------------|------|
| Join the dots | Dots go A, B, C… and a, b, c… | Activities p35–37 |
| Colour by number | Colour by letter: F is red, G is blue | Activities p38–40 |
| Word search | 17 new themes: Fruits, Vegetables, Shapes, My Body, Sea, Wild, Farm, Beach, Space, Food… | Word Search |
| First sound | New words from the letter books | Activities, Worksheets |
| Full House (bingo) | A sight words card. The caller shows the word. | Sight Words |

That makes **15 new games and 5 new levels**. The app would have 36 games.

## 4. Things I will leave out

- **Cursive tracing.** Joined-up letters are hard at age 5. We can add it later as a level of Trace a Letter.
- **Free writing.** The phone cannot judge a letter drawn with no dots well. Trace a Letter fades the dots as a "now you try" step instead.
- **Plain posters and charts.** They have nothing to do. ABC Cards covers them.

## 5. Pictures: emojis first

- Each word gets an emoji. Examples: 🍎 apple, 🐝 bee, 🦄 unicorn, 🌋 volcano, 🎻 violin, 🧶 yarn.
- Emojis come with the phone. So they work offline and cost nothing to load.
- They look a bit different on iPhone and on Android. I will check both.
- Some emojis are new (2022 or later), like 🪼 jellyfish and 🩻 X-ray. Old phones show a box. I will avoid those or draw them.

**No emoji fits these. I will draw new SVGs:**

| Word | Letter |
|------|--------|
| igloo | I |
| xylophone | X |
| yak | Y |
| ostrich | O |
| walrus | W |
| zipper | Z |
| sea horse | (word search) |

Other words with no emoji get swapped for a word that has one. Example: "quail" becomes 👸 queen.

## 6. The home page

The home page already had shelves. Step 1 split "Letters & Words" in two:
- **Letters** — ABC Gaps, First Sound, Missing Letter, and the new letter games.
- **Words & Stories** (teal) — Mixed-up Words, Word Search, Picture Crossword, and the new word games.

## 7. Build order

Each step ends with tests and a check on http://localhost:5199.
I deploy to Netlify only when you say so.

| Step | What | Why first |
|------|------|-----------|
| 1 ✅ | Emoji picture helper, word lists, home page shelves. Done 2 Dec 2026. | All games need them |
| 2 ✅ | Big and Small, Pick the Small Letter, Letter Hunt, Who Says That?, Sight Words. Done 2 Dec 2026, with no voice. | Quick. They reuse the tap and drag parts we have. |
| 3 ✅ | Trace a Letter. Done 2 Dec 2026. | The biggest new skill. It needs stroke paths for 52 letters. |
| 4 ✅ | Letter Puzzle, Starts With, ABC Path, Same Letter New Look, ABC Cards. Done 2 Dec 2026. | Medium |
| 5 ✅ | Word Pairs and Colour the Letter. Done 2 Dec 2026. Letter Sentences and Poem Time wait: they need a new idea without the voice. | Need read-along and fill parts |
| 6 ✅ | The 5 new levels. Done 2 Dec 2026. | Small changes to games we have |

## 8. Stars

Every new game gives stars like the games we have now. Results save offline and sync later. ABC Cards gives a star for looking at all 26 cards.

## 9. Step 1 — what was built (2 Dec 2026)

| File | What it does |
|------|--------------|
| `src/data/pics.ts` | 180 pictures. Each is an emoji, or has no emoji and a drawn SVG. Only Emoji 13 (2020) or older. |
| `src/art/pics/*.tsx` | 8 drawn SVGs: igloo, xylophone, yak, ostrich, walrus, zipper, donkey, goose. |
| `src/art/Pic.tsx` | `<Pic id="apple" />` shows the emoji, the drawn SVG, or an older picture. |
| `src/data/alphabet.ts` | A–Z picture words, and look-alike small letters (b d p q). |
| `src/data/animal-sounds.ts` | 24 animals and their sounds. |
| `src/data/sight-words.ts` | All 106 sight words in 4 sets, plus 29 picture words. |
| `src/data/sentences.ts` | One short sentence per letter. Hard words made simple. |
| `src/app/Pictures.tsx` | Grown-ups → See pictures. Shows all 180 pictures to check on a phone. |

Old game cards keep their drawn pictures (`preferArt`).

## 10. Step 3 — Trace a Letter (2 Dec 2026)

- `src/games/trace-letter/strokes.ts` holds all 52 letters as numbered strokes, in the order children learn them.
- The child puts a finger on the green dot (it shows the stroke number). An orange arrow shows which way to go.
- The line turns green as the finger moves. An orange dot marks where to go on.
- Going backwards does nothing. Starting in the wrong place shows ⚠️ "Start at the green dot."
- Sliding far off the line shows ❌ "Oops! Go on from the orange dot." Two slips count as one mistake.

| Level | Letters |
|------|---------|
| 1 | Big, straight lines: E F H I L T |
| 2 | Big, slanted lines: A K M N V W X Y Z |
| 3 | Big, curves: B C D G J O P Q R S U |
| 4 | Any big letter |
| 5 | Small, easy: c i l o t v w x z |
| 6 | Small, round: a d e g k q s u y |
| 7 | Small, humps and tails: b f h j m n p r |
| 8 | A big letter, then its small letter (2 pairs) |
| 9 | Now you try: big letters with a faint guide, no dots |
| 10 | Now you try: small letters with a faint guide, no dots |

## 11. Step 4 — five more letter games (2 Dec 2026)

| Game | What the child does | Levels |
|------|---------------------|--------|
| ABC Cards | Swipe or tap ▶ through letter cards. Tap the picture to see the next word for that letter. | 1–5: A–E, F–J, K–O, P–T, U–Z. 6–10: 6 random letters. |
| ABC Path | Help the 🐝 to the 🌸. Tap the letter that comes next. | 1–2 start at A. 6+ wrong letters are close (C, E for D). 9–10 small letters. |
| Starts With | A letter shows. Tap every picture that starts with it. The word shows after a tap. | 6, 8 or 9 pictures. Uses only words a 5-year-old knows (`EASY_WORDS`). |
| Letter Puzzle | Drag the small letter piece onto its big letter card. | 1–3: the picture is on both halves. 8–10: look-alike letters (b d p q). |
| Same Letter, New Look | Tap the letter in 10 looks: balloon, box, monster, stripes, outline, serif… | 1–4 big, 5–7 small, 8–10 both. |

## 12. Step 5 — Word Pairs and Colour the Letter (2 Dec 2026)

| Game | What the child does | Levels |
|------|---------------------|--------|
| Word Pairs | A memory game. Turn two cards. Match a word with its picture, or with the same word. | 1–6: word + picture (3, 4, 6 pairs). 7–8: 4 pairs of the same word. 9–10: 6 pairs of look-alike words. |
| Colour the Letter | A big and small bubble letter, cut into parts, with a star, heart or ball. Pick a paint and tap a part. | 1–5: a dot shows the colour each part wants. 6–10: free colouring with 8 paints, then tap Done. |

Dropped on 2 Dec 2026: Letter Sentences and Poem Time. Both were read-alongs. Without the voice there is no easy game in them. You said to leave them out.

## 13. Step 6 — new ways to play old games (2 Dec 2026)

The old games keep their levels and stars. The new ways are new cards that reuse the old game code.

| New card | Built on | What is new |
|----------|----------|-------------|
| ABC Dots (Letters) | Join the Dots | Dots go A, B, C (levels 1–5) or a, b, c (6–10). Never more than 26 dots. |
| Colour by Letter (Letters) | Colour by Number | Parts show letters in a row, like H I J K. |
| Theme Word Search (Words) | Word Search | 17 themes from the PDF: Fruits, Space, Farm Animals… Words that hide inside a longer word are left out (sun in sunflower). |
| Word Bingo (Words) | Full House idea | 1–4 players. Each gets 9 sight words. A grown-up taps "Call a word". First full card wins. |
| First Sound (changed) | — | 40 more words: the easy emoji words. Old pictures stay the same. |

44 new emoji pictures were added for the themes (`src/data/pics.ts`). Theme lists are in `src/data/themes.ts`.
