# AI Studio prompt: Qurbat-e-Dil homepage in React

Paste everything below the line into Google AI Studio, Build mode. Attach the 2 files first (see "Files to attach").

## Files to attach

1. `Qurbat-e-Dil-homepage-source.html.txt` : full source of approved design. Single source of truth.
2. `qde-assets.zip` : logo PNGs and sample photo. Unzip, attach the PNGs individually if zip not accepted.

---

## PROMPT (copy from here)

Build a React 18 + Vite + TypeScript single-page app: the homepage of **Qurbat-e-Dil**, a premium Pakistani matrimonial platform.

The attached file `Qurbat-e-Dil-homepage-source.html.txt` is the approved design. Recreate it **pixel-for-pixel**. Do NOT redesign, restyle, re-pick fonts, or add sections.

### How to convert (mechanical, not creative)
1. Copy the whole `<style>` block inside `<helmet>` **verbatim** into `src/styles.css` and import it in `main.tsx`. Plain CSS only. No Tailwind, no CSS-in-JS, no UI library. Keep every class name, CSS variable, media query (1180px, 1000px, 640px) and keyframe.
2. Add the Google Fonts link to `index.html`:
   `https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@400;500;600;700&family=Noto+Nastaliq+Urdu:wght@400;600&display=swap`
3. Convert markup section by section, in the same order, into components under `src/components/`:
   `AnnouncementBar, Header, Hero, TrustStrip, HowItWorks, Matchmaking, FamilyInvolvement, Privacy, Membership, SuccessStories, Faq, FinalCta, Footer`. `App.tsx` renders them in that order inside `<div className="page" id="top">`, with `<main>` wrapping everything between Header and Footer.
4. JSX rules: `class`→`className`, `for`→`htmlFor`, inline `style="a: b"` → style objects, self-close void tags, SVG attributes camelCase (`strokeWidth`, `strokeLinecap`, `strokeLinejoin`, `fillRule`). Keep all SVG icons inline exactly as in source.
5. The source uses a template syntax. Translate it:
   - `<sc-for list="{{x}}" as="i">` → `x.map(i => …)` with `key`.
   - `<sc-if value="{{x}}">` → `{x && …}`.
   - `{{path}}` → JSX expression.
   - The `renderVals()` function at the bottom of the file holds all data and state. Move into React:
     - `useState` for: `faq` (open index, default 0, `-1` = all closed), `nav` (mobile menu open), `sel` (selected profile index, default 0), `sw` (3 privacy switches, default `[true, true, false]`).
     - Data arrays (`P` profiles, `F` FAQ, `SW` switches) into `src/data.ts`.
     - Same helper `level(n)`: >=85 Strong, >=65 Good, else Partial.
6. Keep behaviours: sticky header, burger menu with `aria-expanded`, FAQ accordion (`aria-expanded`, `aria-controls`, region), selectable profile cards (`aria-pressed`) driving the compatibility breakdown bars, privacy `role="switch"` toggles (`aria-checked`), smooth anchor scroll (`html{scroll-behavior:smooth}` already in CSS), CSS-only reveal animations.
7. Images: the source references `/_blob/<id>` URLs. Map them to files in `public/assets/`:
   - `17164852d6311f922529d4d9a101b79d` → `/assets/lockup-color.png` (footer logo)
   - `f1e2f53ed8cebac9404daf41bfa875de` → `/assets/mark-color.png` (header mark)
   - `480a34f39d11accb8929b35535ea562e` → `/assets/word-color.png` (header wordmark)
   - `3eed2dc569353692cb8fcc908dc5e234` → `/assets/mark-ivory.png` (final CTA watermark)
   - `d333014245dda0a6f9e8ad43bbd51090` → `/assets/family-photo.png` (sample photo used in hero, family section, stories with different `object-position` per slot)
   Never redraw, recolor, or distort the logo.
8. Photo slots (`data-picture-slot` divs) become a small `<PhotoSlot src alt position aspect radius />` component so a real photo can be swapped later by changing one prop.
9. Keep all copy exactly as in source (headings, CTAs, pricing dummy values, dummy story names, FAQ answers). Do not rewrite or "improve" text.
10. Language switcher (EN / اردو) is UI only for now. Keep layout RTL-ready: keep the logical CSS properties already used (`margin-inline-*`, `inset-inline-*`, `padding-inline`, `border-inline-*`). Do not hardcode left/right.

### Design tokens (already in the CSS variables, do not change)
Deep Teal `#073B40` · Sage `#64816E` · Copper `#C48750` · Ivory `#F5F0E6` · White `#FFFFFF` · Text `#292B29` · Secondary text `#707570` · Border `#E6E0D5` · Soft `#F8F6F1`.
Fonts: Cormorant Garamond (headings), Manrope (UI), Noto Nastaliq Urdu (Urdu only).
Corners: 2px everywhere. Only the hero image frame is arch-shaped (`border-radius: 999px 999px 0 0`).

### Output requirements
- Full file tree plus complete code for every file. No placeholders, no "rest unchanged".
- Must run with `npm install && npm run dev` and build with `npm run build`.
- Must look identical to the source at 1440px, 768px and 390px widths.
- Lighthouse-friendly: `alt` text on images, real `<button>` and `<a>` elements, visible focus outlines (already in CSS).
- After generating, list anything you could not reproduce exactly.

---

## Follow-up prompts (use one at a time after first build)

1. `Compare the app with the source at 390px width. Fix any difference in spacing, font size or wrapping. Change only what differs.`
2. `Split data.ts content and copy into src/content/en.ts so I can add src/content/ur.ts later. Do not change the UI.`
3. `Add Urdu (RTL) version: language state in context, dir="rtl" on .page, Noto Nastaliq Urdu for headings, mirrored layout. Provide Urdu copy for all sections.`
4. `Replace the sample photo with three separate images I will upload: hero.jpg, family.jpg, story.jpg.`
5. `Add react-router with routes for /, /membership, /how-it-works as stubs reusing the same Header and Footer.`

## After AI Studio finishes

1. Top right: **Download** (zip) or **Save to GitHub**.
2. Unzip, then: `npm install` → `npm run dev`.
3. If images are broken: put the PNGs from `qde-assets.zip` into `public/assets/`.
4. Deploy: push to GitHub, import repo in Vercel (framework Vite).
