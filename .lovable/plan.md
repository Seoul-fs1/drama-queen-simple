
# Birthday Site for Riddhi — Build Plan

A cozy, chaotic-bestie-energy site. Soft blue / white / pastel sky palette, glassmorphism-lite, lots of whitespace, rounded corners, smooth transitions. No neon, no jumpscare autoplay, no animation overload.

## Vibe & Design System

- Palette: white background, soft blue (#dbeafe-ish), light gray, pastel sky-blue accent. All defined as oklch tokens in `src/styles.css`.
- Type: warm rounded sans (Quicksand or Nunito for body, Fraunces or Instrument Serif for emotional headings) — adds the "soft underneath" feel.
- Components: rounded-2xl cards, soft shadows, frosted-glass panels at low opacity, gentle fade/scale transitions only.
- Tiny floating particles on intro/loading (CSS-only, very subtle).
- Mobile-first; nothing heavy.

## Routes (TanStack Start, file-based)

```
src/routes/
  __root.tsx              -> shell + music toggle + hidden Coke can floating button
  index.tsx               -> loading screen -> intro flow
  stats.tsx               -> chaotic stats cards
  memories.tsx            -> categorized: Certified Chaos / Therapy Sessions / Delulu Archives (seasons)
  interactive.tsx         -> mood generator, "things you say", personality result
  finale.tsx              -> soft closer
  secret.tsx              -> hidden page (reached via Coke can easter egg)
```

A persistent bottom nav (or "next →" button at the end of each page) walks her through the flow in order. She can also free-navigate.

## Page-by-page

**1. Loading screen (on `/`)**
- Full white, soft blue glow center, ~12 floating particles.
- Cycles two lines: "Loading the most dramatic person alive…" → "Please wait while we collect all the 😭😭 messages…"
- ~3s, then fades into intro section on the same route.

**2. Intro (`/`)**
- Blurred sky gradient bg, subtle clouds (CSS), soft stars.
- "Happy Birthday, drama queen."
- Sub: "Ek din Coke reh jayegi, tu khtm ho jayegi."
- Button: "achaa 😭😭" → routes to `/stats`.

**3. Chaotic stats (`/stats`)**
Bento grid of glass cards, hover lift + tilt:
- Times said "achaa 😭😭" → 9,382
- Times said "areee" → uncountable
- "Ohoooo 😜" deployments → weekly
- Emotional breakdowns survived → classified
- Reels sent per day → illegal amount
- Crush obsession duration → 4 business years
- Braincells remaining → 0.5
- "Nhi yaar usse mein ni psnd" — said → 47 times (lying)

**4. Memories (`/memories`)**
Three tabbed categories, NOT chronological:
- **Certified Chaos** — placeholder cards for screenshots/reels (image slots she/you can drop in later).
- **Therapy Sessions** — chat-bubble UI (iMessage-ish). Bubbles use her real lines: "achaa 😭😭", "areeee", "abeyyyyy", "nhi yaar usse mein ni psnd", "HE REPLIED", "bro listen". This is the nostalgic anchor.
- **Delulu Archives** — Netflix-style season cards: Season 1 / Season 2 / Final Rejection Arc. Affectionate captions, no harsh mocking.

**5. Interactive (`/interactive`)**
Three big soft buttons:
- "Things you say too much" → random phrase from her catchphrase pool.
- "Your current mood" → random from: crying, overthinking, stalking, sleepy, dramatic, sending reels, saying "ohoooo".
- "What type of person are you?" → always returns "emotionally unstable but cute 🩵".

**6. Finale (`/finale`)**
- Soft sky bg, floating polaroid placeholders.
- "Anyways happy birthday."
- "Try not to cry for 48 hours challenge."
- "And thanks for existing ig."
- Tiny heart. No more CTAs.

**7. Secret easter egg (`/secret`)**
- Tiny Coke can icon floats in a corner across all pages (very subtle, ~24px, low opacity, gentle bob animation).
- Click → routes to `/secret` (unlisted in nav).
- Layout: warmer, more genuine. Cream-tinted bg, serif heading.
- Content: heartfelt placeholder note from you (clearly marked `EDIT ME` so you can rewrite) + photo gallery grid with 6 image slots ready for her photos. You drop them into `src/assets/secret/` later and I'll wire imports.
- Closing line about "I stayed" energy — the emotional anchor, not romantic.

## Music

- Floating "🎵 play background music" toggle in `__root.tsx`, bottom-right.
- NOT autoplay. Off by default. Persists across routes.
- `<audio>` element points to `/music/bg.mp3` — you upload the MP3 later and drop it into `public/music/`. Toggle works regardless; shows "no track loaded" tooltip if missing.

## Technical notes

- Pure frontend; no backend needed.
- All copy lives in a single `src/content/riddhi.ts` so you can tweak lines fast without hunting through components.
- Each route gets its own `head()` meta (title + description) per project conventions.
- Animations: Tailwind `animate-fade-in` / `animate-scale-in` + a few custom keyframes (float, bob, drift-cloud). No heavy libs.
- Accessibility: music toggle is a real button with aria-label; secret can has aria-label "secret"; reduced-motion media query disables float/particles.

## What I will NOT do

- No autoplay audio.
- No neon / RGB / heavy particles.
- No 3D, no shaders.
- No mocking-her tone in Delulu Archives — affectionate only.
- No backend, no auth, no database (Lovable Cloud not needed).

## After you approve

I'll build all 7 routes, the design tokens, the floating Coke can, the music toggle, and the content file in one pass. You then:
1. Upload her photos → I'll wire them into `/secret`.
2. Upload the MP3 → drop into `public/music/bg.mp3`.
3. Edit `src/content/riddhi.ts` for any line tweaks.
