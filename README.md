# Wedding Invitation · دعوة زفاف

A cinematic, bilingual (Arabic + English, shown together) wedding invitation built with Angular 20, GSAP, Lenis and Tailwind.

Opening doors → monogram → the couple's names → a full-screen hero with the real photo → invitation card → live countdown → gallery with lightbox → (optional) film → parallax quote → details with map → closing message. Optional background music, floating controls, reduced-motion support, mobile-first.

---

## 1. Run it

```bash
npm install
npm start          # http://localhost:4200
```

Production build (static files, ready to upload anywhere):

```bash
npm run build      # output: dist/wedding/browser/
```

Requires Node 20.19+ or 22.12+ and npm.

---

## 2. Everything you edit is in ONE file

**`src/app/config/wedding.config.ts`**

| What                     | Where in the file                                           |
| ------------------------ | ----------------------------------------------------------- |
| Bride & groom names      | `couple.groom` / `couple.bride` (English + Arabic)          |
| Wedding time             | `event.time` → `'19:30'` (24-hour). Empty = not shown, countdown targets midnight |
| Date                     | `event.date` (`'2027-01-25'`) plus the display strings `dayName`, `dateLong`, `dateFull`, `dateNumeric` |
| Venue, city, Maps links  | `venue.*` — `mapsUrl` is the "Get Directions" link, `mapEmbedUrl` is the embedded map, `showEmbeddedMap` hides it |
| Hero photo               | `media.hero.landscape` (desktop) and `media.hero.portrait` (phones) |
| Gallery photos           | `media.gallery[]` — add or remove entries freely            |
| Quote-band photo         | `media.interlude`                                           |
| Film                     | `media.film` — set `enabled: true` once your own video is in place |
| Music                    | `music.src`, `music.credit`, `music.startOnOpen`, `music.volume` |
| All wording (EN/AR)      | `copy.*`                                                    |
| Skip the opening doors   | `intro.enabled: false`                                      |

The names are set to Ahmed & Amira (أحمد و أميرة). The monogram initials are derived automatically from the first letter of each English name.

---

## 3. Replace photos

Photos live in **`public/assets/photos/`**. Each photo needs three files with the same base name:

```
my-photo.jpg        full-size JPEG (keep under ~1600px on the long side for fast loading)
my-photo.webp       WebP version (smaller, used by modern browsers)
my-photo-tiny.jpg   24px blurred placeholder shown while loading (gallery only)
```

Then reference it in the config **without** the extension, e.g. `src: '/assets/photos/my-photo'`, and give its real `width` and `height`.

Quick way to generate the three files with Python/Pillow:

```python
from PIL import Image
im = Image.open('original.jpg').convert('RGB'); im.thumbnail((1600, 1600))
im.save('public/assets/photos/my-photo.jpg', quality=86, optimize=True, progressive=True)
im.save('public/assets/photos/my-photo.webp', quality=82, method=6)
t = im.copy(); t.thumbnail((24, 24)); t.save('public/assets/photos/my-photo-tiny.jpg', quality=50)
```

---

## 4. Replace the video

1. Put your MP4 (H.264, upright, ideally under ~10 MB) in `public/assets/video/`.
2. Add a poster image next to it as `.jpg` **and** `.webp` (a nice frame from the video).
3. In the config set `media.film.src`, `media.film.poster` (no extension), `width`/`height`, and `enabled: true`.

The bundled `our-film.mp4` came with the first batch of photos and does not show the couple from the current photo, so the section is **off by default**.

---

## 5. Change the music

Drop your licensed MP3 in `public/assets/music/` and point `music.src` at it. Update `music.credit` (or set it to `''` to hide the footer credit line).

The bundled track is **"Heartwarming" by Kevin MacLeod (incompetech.com), CC BY 4.0** — if you keep it, keep the credit line.

Music never autoplays: it starts only when a guest taps **"Open the Invitation"** (set `music.startOnOpen: false` to change that) or the floating music button. It automatically fades down while the film plays.

---

## 6. Deploy & share the link

The build is a plain static site. Any static host works:

**Netlify (drag & drop)** — run `npm run build`, then drag the folder `dist/wedding/browser` onto https://app.netlify.com/drop. You get a link immediately; rename the site for a nicer URL.

**Vercel** — `npx vercel --prod` from the project root (framework: Angular, output `dist/wedding/browser`).

**GitHub Pages / Hostinger / any FTP host** — upload the *contents* of `dist/wedding/browser/`. Because the site has no routes, no special rewrite rules are needed. If you host it in a sub-folder (e.g. `example.com/wedding/`), build with `npx ng build --base-href /wedding/`.

**Share on WhatsApp** — paste the link. The preview uses `public/assets/og-image.jpg` and the title/description in `src/index.html` (update those two lines if you change names/date, since they are also used before the app loads).

---

## Project structure

```
src/app/config/wedding.config.ts   ← all content & settings
src/app/core/                      ← motion (GSAP/ScrollTrigger), smooth scroll (Lenis), music, intro state
src/app/shared/                    ← reveal directive, gold particles, ornaments, section heading
src/app/sections/                  ← intro (doors), hero, invitation, countdown, gallery, film, interlude, details, closing
src/app/ui/                        ← floating music control, back-to-top
src/styles.scss                    ← design tokens (palette, fonts), bilingual helpers, paper & gilded card styles
public/assets/                     ← photos, video, music, og-image
```

Palette: espresso `#140c09`, cocoa `#2a1812`, chocolate `#4a2c21`, mocha `#7a5240`, caramel `#b08252`, gold `#c9a66b`, champagne `#d9be8c`, ivory `#f6efe4`, cream `#efe4d2` — all defined as CSS variables at the top of `src/styles.scss`.
