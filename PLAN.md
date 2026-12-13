# Kids Game App — Plan

A web app of learning games for a 5-year-old.
It is built with React and Vite. It works on phone, tablet and laptop.
The ideas come from `activity-book/Activity-Book.pdf` (89 pages).

## 1. What the book has

The book has 19 kinds of activity. Each one becomes a game.

| # | Game | Book pages | What the child does |
|---|------|-----------|---------------------|
| 1 | Colour match | 4–8 | Drag each thing to its colour. Birds to houses. Bugs to flowers. |
| 2 | Colour by number | 9–13 | Pick a colour. Tap the parts with that number. |
| 3 | Missing letters A–Z | 14–16 | Drag letters into the empty boxes of an A–Z grid. |
| 4 | First sound | 17–18 | See a tiger. Tap the letter it starts with (T). |
| 5 | Missing letter in a word | 19–23 | See "_gloo". Tap the letter that fills the gap. |
| 6 | Mixed-up words | 24–28 | Tap letter tiles in order to fix "tac" → "cat". |
| 7 | Missing numbers | 29–31 | Fill gaps in 1–10, 1–20 or 1–100. |
| 8 | Domino dots | 32 | Add dots so the domino makes the number. |
| 9 | Count and tap | 33–38 | Count the apples. Tap the right number. |
| 10 | Count each kind | 39–43 | A mixed pile of things. Count each kind. |
| 11 | Add and take away | 44–48 | Dots plus dots. Tap the answer. |
| 12 | Find the way | 49–53 | Trace a path through a maze with a finger. |
| 13 | Spot 5 changes | 54–58 | Two pictures. Tap the 5 things that differ. |
| 14 | Join the dots | 59–63 | Tap dots 1, 2, 3… A picture shows up. Then colour it. |
| 15 | Shadow match | 64–68 | Drag each thing to its shadow. |
| 16 | Body parts | 69–73 | Drag labels like "Eye" and "Tail" onto an animal. |
| 17 | Board race | 74–78 | Roll a dice. Move along a track. Snakes and ladders too. |
| 18 | Word search | 79–83 | Swipe across letters to find hidden words. |
| 19 | Picture crossword | 84–88 | Pictures are the clues. Fill in the words. |

## 2. How each game picks its puzzles

You asked for both options. We do both.

- Each game has **10 fixed levels**. They go from easy to hard.
- Each game also has a **"Surprise me!"** button. It makes a new puzzle every time.

Both use the same code. A game has one **generator**.
A generator is a small function. It takes a number called a seed. It gives back a puzzle.

- Fixed level 3 always uses seed 3. So it is always the same puzzle.
- "Surprise me" uses a random seed. So it is new each time.

Here is how some games make new puzzles:

| Game | What changes each time |
|------|------------------------|
| Count and tap | Which thing, how many (1–10), the wrong answers |
| Add and take away | The numbers. The answer stays 10 or less. |
| Find the way | A new maze is built by code. The start and end animals change. |
| Spot 5 changes | We build a scene from parts. Code picks 5 parts to change. It can change a colour, remove a thing, or flip a thing. |
| Shadow match | Pick 4–5 things. Shadows come from the same picture filled black. |
| Word search | Pick words from a theme. Place them in a new grid. Fill the rest with letters. |
| Crossword | Pick 5–8 words from a theme. Code fits them in a grid. |
| Colour by number | Pick a picture. Code gives each part a number and a colour. |
| Join the dots | Pick a picture. Code puts dots along its outline. |
| Board race | New snakes and ladders each game. |

## 3. Pictures (SVG)

Yes. We make our own new pictures as SVG. An SVG is a picture drawn with code. It stays sharp at any size.

- We do **not** copy the book's pictures. We do not use the "Jumpstart" name. We draw our own.
- Style: flat, bright, round shapes. Big eyes and smiles.
- Each picture is a small React file. Its colours can change by code.

We need about 80 pictures. Here are the groups:

| Group | Examples |
|-------|----------|
| Animals | cat, dog, cow, pig, duck, lion, tiger, zebra, owl, fish, frog, bee |
| Fruit | apple, banana, pear, grapes, orange, strawberry, mango |
| Vegetables | carrot, broccoli, corn, onion, tomato, peas, pumpkin |
| Things | ball, kite, drum, cupcake, umbrella, pencil, rocket |
| Vehicles | car, bus, truck, boat, plane, train |
| Scene parts | sun, cloud, tree, flower, grass, house, wave |

Some games need special pictures:

- **Colour by number**: pictures split into parts. About 10 pictures. Butterfly, turtle, kite, ball, fish.
- **Join the dots**: pictures with one clear outline. About 10 pictures.
- **Body parts**: animals with marked spots for eye, tail, leg. About 6 animals.
- **Shadows**: free. We fill any picture with black.

## 4. Made for a 5-year-old

Most 5-year-olds cannot read well. So the app talks.

- **No voice** (since 2 Dec 2026): each game shows its task as text at the top. Short pop-up notes show right, wrong, warning and turn messages. Short sounds still play for right, wrong and win.
- **Big buttons**: every tap target is at least 64 px.
- **Few words**: pictures and icons say most things.
- **Kind feedback**: a wrong tap gives a soft wobble. No red X. No "wrong" sound.
- **Rewards**: a right answer gives a happy sound and stars. A done level gives a sticker.
- **Short games**: each level takes 1–3 minutes.
- **No ads. No links out. No sign-in.**
- **Grown-up lock**: settings sit behind a "hold for 3 seconds" button.

## 5. Tech

| Part | Choice | Why |
|------|--------|-----|
| Build | Vite + React + TypeScript | You asked for it. TypeScript catches mistakes. |
| Pages | `react-router` | One page per game. |
| Drag and drop | `@dnd-kit/core` | Works with touch and mouse. |
| Animation | `motion` (Framer Motion) | Bounces and stars. |
| Random | Own small seeded random function | Same seed gives same puzzle. |
| Sound | A few short sound effects (no voice) | No server needed. |
| Saving stars | `localStorage` | It keeps stars in the browser. No server. |
| Tests | Vitest | Checks that generators make good puzzles. |
| Offline | `vite-plugin-pwa` | The app works with no internet. It can be added to a tablet home screen. |

### Folder layout

```
src/
  app/            home screen, routes, layout
  games/
    count-tap/
      generator.ts   makes a puzzle from a seed
      levels.ts      the 10 fixed seeds and settings
      Game.tsx       the screen the child plays
    maze/
    ...one folder per game
  art/
    items/         one SVG React file per picture
    scenes/        parts for spot-the-changes
    outlines/      pictures for colour-by-number and join-the-dots
  shared/
    random.ts      seeded random
    notify.tsx     pop-up notes (right, wrong, warning, info)
    sounds.ts
    rewards.tsx    stars and stickers
    progress.ts    saves stars
  data/
    words.ts       word lists by theme (animals, fruit, sea…)
```

## 6. Build steps

We build in small steps. You can play each step when it is done.

| Step | What we build | Games ready after |
|------|---------------|-------------------|
| 1 | Project setup. Home screen. Shared tools. First 30 pictures. | none yet |
| 2 | Tap games | Count and tap, Add and take away, First sound, Missing letter in a word |
| 3 | Drag games | Colour match, Shadow match, Missing numbers, Missing letters A–Z, Body parts |
| 4 | Finger games | Find the way, Join the dots, Colour by number |
| 5 | Word games | Mixed-up words, Word search, Crossword |
| 6 | Hard ones | Spot 5 changes, Count each kind, Domino dots, Board race |
| 7 | Finish | Rest of the pictures, sounds, stickers, offline mode, phone and tablet checks |

After each step I will:

- run the tests,
- open the app in a browser,
- check it at phone, tablet and laptop size.

## 7. Choices I made for you

You can change any of these.

- **Both modes.** 10 fixed levels and a "Surprise me" button per game.
- **Own art.** New SVGs in a similar happy style. No copies from the book.
- **No voice.** The voice was removed on 2 Dec 2026. Tasks and messages are on screen.
- **No server.** Everything runs in the browser.
- **All 19 games.** Board race is a 2-player game for a child and a grown-up.

## 8. Decisions (1 Dec 2026)

- Voice: removed on 2 Dec 2026.
- One child per account.
- The app is online on Netlify: site `lsgs` on the personal team. The address is https://lsgs.netlify.app. (It was `little-stars-games` until 2 Dec 2026.)

## 9. Logins

Each grown-up logs in with a WhatsApp number and a one-time code (OTP).
Each account has its own child name and its own stars.

**Today the codes are fake.** No WhatsApp message is sent.

| Test number | Code |
|-------------|------|
| 90000 00001 | 123456 |
| 90000 00002 | 123456 |
| 90000 00003 | 123456 |

You can change these with the env vars `FAKE_OTP_PHONES` and `FAKE_OTP_CODE`.

### How it works

| Step | Route | What happens |
|------|-------|--------------|
| 1 | `POST /api/auth/request-otp` | The server checks the number. It makes a code. It stores a hash of the code for 5 minutes. |
| 2 | `POST /api/auth/verify-otp` | The server checks the code. 5 wrong tries locks it. It makes the user if new. It sets the `kg_session` cookie. |
| 3 | `GET /api/auth/me` | The app asks who is logged in. |
| 4 | `POST /api/auth/profile` | Saves the child's name. |
| 5 | `GET/POST /api/progress` | Loads stars. Saves one game result. The server keeps the best stars. |
| 6 | `POST /api/auth/logout` | Clears the cookie. |

- `kg_session` is a cookie. A cookie is a small note the browser keeps. This one is `HttpOnly`, so page code cannot read it. It lasts 30 days.
- The cookie is signed with `SESSION_SECRET`. That env var is set on Netlify.
- Data lives in Netlify Blobs. Blobs is Netlify's simple key-value store. There are three stores: `users`, `otps`, `progress`.

### Adding real WhatsApp later

Only one file changes: `netlify/lib/otp-provider.ts`.

1. Write a `WhatsAppOtpProvider` class. It has the same two methods as `FakeOtpProvider`.
2. `isAllowed()` returns true for any good number.
3. `send()` makes a random 6-digit code. It sends the code with the WhatsApp Business API. Then it returns the code.
4. Change `getOtpProvider()` to return the new class.
5. Add a limit on how many codes one number can ask for each hour.

## 10. Offline (2 Dec 2026)

The app works with no internet after the first login.

| Part | What happens offline |
|------|----------------------|
| Open the app | The service worker gives the app from the device. |
| Login | `kg_user` on the device remembers the child. The app uses it if the server cannot be reached. |
| Stars | `kg_progress:<userId>` keeps the stars. `kg_pending:<userId>` keeps results not sent yet. They go to the server when the internet comes back. |
| Font | The Baloo 2 font is kept in the `google-fonts-cache` and `gstatic-fonts-cache` caches. |
| Log out | Needs the internet. The button is off while offline. |

Still needs the internet: the first login, and changing the child's name.

## 11. Voice removed (2 Dec 2026)

You asked to remove the talking voice and keep the feedback.

| Before | Now |
|--------|-----|
| The voice read each task | The task shows as text under the title bar (`.game-instruction`) |
| The voice said "Too many", "Your turn!", "You found the way!" | A pop-up note shows it: ✅ right, ❌ wrong, ⚠️ warning, 👉 info (`src/shared/notify.tsx`) |
| The voice said words and letters on tap | Nothing. The screen shows them. |
| 🗣️ voice button | 🔔 sounds button. It turns the right, wrong and win sounds on or off. |
| Grown-ups: voice picker | Grown-ups: only the sounds checkbox |

`src/shared/speech.ts` and `src/app/VoiceToggle.tsx` are deleted.

## 12. How to deploy (2 Dec 2026)

The Netlify upload tool sends the whole folder. It does not read `.gitignore`.
So `activity-book/` (the PDFs) was sent too, and Netlify failed with a 500 error.

Now we always deploy a clean copy:

1. `npm run deploy:copy <folder>` makes the copy. It leaves out `activity-book/`, `.env`, `node_modules`, `dist`, `dev-dist` and `.netlify`.
2. Run the Netlify deploy command inside that folder.

The script stops if `activity-book` or `.env` ends up in the copy.
