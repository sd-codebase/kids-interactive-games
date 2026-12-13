# Quiet Book Games — Plan (3 Dec 2026)

Ideas from the screen recording of a "Montessori Quiet Book" (16 sticker pages).
On every page the child takes a sticker and sticks it on its matching spot.
All 6 steps were built and tested on 3 Dec 2026.

Rules we keep:
- No voice. Pictures, letters and short words only.
- Pictures are emojis from 2020 or older, or small drawn SVGs.
- If we already have the game, we extend it with new objects instead of making a copy.

## 1. What the book pages show

| Page | What the child does | What we have now |
|------|---------------------|------------------|
| Colours | Stick a smiley disc on the circle of the same colour: red, blue, green, yellow, purple, pink, brown, orange, black, white | Colour Match (8 colours, no black or white) |
| Shapes | Stick a shape with a face on its outline: heart, star, square, rectangle, triangle, semicircle, hexagon, pentagon, oval, diamond | Nothing for shapes |
| Fruits | Stick each fruit on its shadow: apple, banana, grapes, cherry, pear, mango, kiwi… | Shadow Match (mixed pictures, no themes) |
| Vegetables | Stick each vegetable on its shadow: onion, cabbage, pumpkin, tomato, carrot, potato, garlic… | Shadow Match |
| Birds | Stick each bird on its shadow: penguin, swan, eagle, parrot, owl, peacock, flamingo… | Shadow Match |
| Sea Animals | Stick each sea animal on its shadow: whale, dolphin, seal, shrimp, octopus, starfish, crab… | Shadow Match |
| Numbers | Stick number cards 1–10 (with the word, like "Three") on their spots | Count and Tap, Missing Numbers |
| Alphabet | Stick letter cards (A a + apple) on their spots | Letter Puzzle, Starts With, ABC Cards |
| Senses | Put things with the sense that uses them: eye, ear, nose, tongue, hand | Nothing |
| My Family | Stick family members on their spots: dad, mum, grandpa, grandma, brother, sister, baby | Nothing |
| Dress Up | Dress a boy and a girl: hat, glasses, bow, shirt, dress, shorts, shoes | Nothing |

## 2. Extend games we have (2)

| Game | What we add |
|------|-------------|
| **Shadow Match** | Theme pages like the book: Fruits, Vegetables, Birds, Sea Animals. Each page uses one theme. The name shows under each shadow from level 4. About 50 new emoji pictures. |
| **Colour Match** | 4 new colours: black, white, brown and pink. Book-style smiley discs. New objects for each colour (🍓 red, 🐳 blue, 🥦 green, 🍌 yellow, 🍇 purple, 🦩 pink, 🐻 brown, 🍊 orange, 🐧 black, ⛄ white). |

These change the old games' levels. So stars already earned stay, but the puzzles look new.

## 3. New games (5)

| # | Game | Shelf | What the child does |
|---|------|-------|---------------------|
| 1 | **Shape Match** | Colours & Shapes | Drag each smiling shape onto its outline. The shape name shows under the outline. 11 shapes. |
| 2 | **Five Senses** | Puzzles | Five boxes: 👁️ see, 👂 hear, 👃 smell, 👅 taste, ✋ touch. Drag 🌈 to see, 🔔 to hear, 🌸 to smell, 🍦 to taste, 🧸 to touch. |
| 3 | **My Family** | Words & Stories | A family picture with empty spots. Drag 👴 to "Grandpa", 👩 to "Mum", 👶 to "Baby". |
| 4 | **Number Cards** | Numbers | Spots show dots or things (🍎🍎🍎). Drag the card "3 Three" onto the spot with 3. Numbers 1–10. |
| 5 | **Dress Up** | Play Together | A boy and a girl. Drag a hat, glasses, bow, shirt, dress, shorts and shoes onto them. Any choice is fine. Tap Done to finish. |

### Levels

| Game | Easy (1–3) | Middle (4–7) | Hard (8–10) |
|------|-----------|--------------|-------------|
| Shape Match | 4 simple shapes (circle, square, triangle, star) | 6 shapes, with hexagon and oval | 8–11 shapes, outlines turned a little |
| Five Senses | 3 senses, 1 thing each | 5 senses, 1–2 things each | 5 senses, 2 things each |
| My Family | 4 people, picture shows the name too | 6 people | 7 people, names only |
| Number Cards | 1–5, dots | 1–10, dots | 1–10, mixed things, word only on the card |
| Dress Up | 1 child, 4 clothes | 2 children, 7 clothes | Free play, more clothes |

## 4. Already covered (no change)

| Page | Our game |
|------|----------|
| Alphabet | Letter Puzzle, Starts With and ABC Cards already match letters to pictures |
| Theme words (fruits, birds, sea…) | Theme Word Search already has these themes |

## 5. Pictures

- Fruits, vegetables, birds and sea animals: emojis (🍐 🥥 🥬 🧄 🫑 🦚 🦢 🦐 🦈 🐠…). Words with no emoji are left out (ginger, peas, jellyfish).
- Shapes: drawn SVGs with a smiling face, like the book. 11 shapes.
- Family: emojis (👴 👵 👨 👩 👦 👧 👶).
- Dress Up: a drawn SVG boy and girl, with emoji clothes placed on top (🧢 👓 🎀 👕 👗 🩳 👟).
- One risk: emoji shadows. Shadow Match turns pictures into dark shadows. I must check this works for emojis on iPhone and Android. I check it first, in step 1.

## 6. Build order

Each step ends with tests and a check on http://localhost:5199. Then I deploy (deploys skip `activity-book/`).

| Step | What |
|------|------|
| 1 | Shadow Match theme pages (check emoji shadows first) ✅ |
| 2 | Colour Match: 4 new colours and new objects ✅ |
| 3 | Shape Match ✅ |
| 4 | Five Senses and My Family ✅ |
| 5 | Number Cards ✅ |
| 6 | Dress Up ✅ |

After this the app would have 50 games.

## 7. What was built (3 Dec 2026)

| Game | Notes |
|------|-------|
| Shadow Match | Each puzzle is a page: Fruits, Vegetables, Birds, Sea Animals, or the old mixed page. Names show under shadows from level 4. Emoji shadows work on iPhone and Chrome. |
| Colour Match | Half the puzzles use book things: smiley discs and emojis in 10 colours, with black, white, brown and pink. |
| Shape Match | 11 smiling shapes. Levels 8–10 turn the outlines a little. |
| Five Senses | 5 senses with 3–4 clear things each. Uses the new shared `SortBoard`. |
| My Family | 7 family members. Level 1–3 spots show the picture; 4–7 a faint picture; 8–10 names only. |
| Number Cards | 1–5 then 1–10. Levels 8–10 use pictures (🍎🍎🍎) and word-only cards ("Three"). |
| Dress Up | A drawn boy and girl. 13 emoji clothes snap to head, eyes, body, legs or feet. Tap to take off. Done wakes up when each child wears 3 things. |

Fixes found while testing:
- Pop-up notes used to block taps under them. Now taps go through notes.
- Boards with many pairs (Shadow Match, Shape Match, My Family) were taller than a phone. They now shrink to fit.
