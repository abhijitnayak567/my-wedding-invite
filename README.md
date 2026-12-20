# শুভ বিবাহ | Abhijit & Amrita — Bengali Wedding Web Invitation

A mobile-first, bilingual (**Bengali & English**) single-page web wedding invitation built with **React** and **Vite** for the wedding (*Subho Bibaha*) and reception (*Bodhuporichiti*) of **Abhijit** and **Amrita**.

---

## Project Description

This application presents a traditional Bengali wedding invitation (*Patrika*) as an interactive, richly illustrated web experience combining cultural motifs with modern responsive web design:

- **Theatrical Curtain Reveal (`CurtainIntro`)**: Opens to closed crimson-and-gold pleated velvet curtains with a *Mangalghat* & *Alpona* crest. Tapping, clicking, scrolling, swiping up, or pressing `Enter` / `Space` / `ArrowDown` smoothly parts the curtains to unveil the invitation. Guests can replay the curtain intro anytime from the top bar or footer.
- **Hero & Live Countdown (`HeroSection`, `CountdownTimer`)**: Features a swaying *Genda Phool* (marigold) & mango-leaf *Toran*, rotating *Alpona Mandala*, *Mangalghat*, *Topor & Mukut* emblem, event dates summary, and a live countdown timer (Days, Hours, Minutes, Seconds) rendered in Bengali digits (`০–৯`) when Bengali is active and Western digits in English mode.
- **Couple & Family Introductions (`CoupleAndFamiliesSection`)**: Showcases portraits of the couple together, the groom (*Abhijit*), the bride (*Amrita*), and both families (*Groom's Family* and *Bride's Family — Sri Shibabrata Das & Smt. Rupa Das Marik, Naihati*), complete with a click-to-zoom lightbox preview.
- **Formal Invitation & Schedule (`InvitationSection`)**: Displays the traditional Bengali invitation message alongside an English translation, plus ceremony cards for **Subho Bibaha** (*28th Magh, 1433 / Friday, 12 February 2027*) and **Bodhuporichiti & Preetibhoj** (*1st Falgun, 1433 / Sunday, 14 February 2027 Evening*) with one-click `.ics` calendar file downloads.
- **Reception Venue & Map (`VenueSection`)**: Provides the address for **Sushama Bhavan** (near Baranagar Municipality), metro/rail/bus/car directions (highlighting Dakshineswar, Baranagar Road, and Bonhoogly), an embedded Google Map, and a direct Google Maps navigation link.
- **Closing Message & Bilingual Switch (`ClosingSection`, `TopBar`)**: Heartfelt closing blessing from both families and a persistent `বাংলা | EN` toggle that switches all copy, `<html lang>`, document title, numerals, and font families.

---

## Intended Use

- **Audience & Sharing**: Designed primarily for sharing digitally (e.g., via WhatsApp, SMS, or email links) with wedding and reception guests on smartphones, while adapting cleanly to tablets and desktop monitors.
- **Customization**:
  - **Copy, Dates, & Venue**: All bilingual text (`bn` and `en`), event timestamps (`WEDDING_ISO`, `RECEPTION_ISO`), photo paths (`PHOTOS`), and map links (`VENUE_CONFIG`) are centralized in `src/data/weddingData.js`.
  - **Portraits**: Replace the image files inside `public/images/` (referenced by `PHOTOS` in `src/data/weddingData.js`) with your preferred couple and family photographs.

---

## Technical Details

### Tech Stack
- **Framework**: React `19.3.1` (`react`, `react-dom`)
- **Build Tool**: Vite `8.4.3` with `@vitejs/plugin-react`
- **Linting**: ESLint `10.17.0` (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- **Styling & Graphics**: Vanilla CSS (`src/index.css`) and inline vector SVG artwork (`src/components/bengali-art/BengaliMotifs.jsx`) — zero external UI, icon, or animation library dependencies.

### Directory Structure

```text
├── index.html                          # Entry HTML, metadata & Google Fonts links
├── public/
│   ├── favicon.svg                     # Custom Bengali mandala favicon
│   └── images/                         # Couple & family portrait assets
└── src/
    ├── main.jsx                        # React root mount
    ├── App.jsx                         # Language state, curtain state & section layout
    ├── index.css                       # Theme variables, responsive grid & animations
    ├── data/
    │   └── weddingData.js              # Bilingual copy, dates, photos & venue config
    ├── hooks/
    │   ├── useCountdown.js             # Live 1-second interval phase & countdown hook
    │   └── useReveal.js                # IntersectionObserver scroll-reveal hook
    └── components/
        ├── CurtainIntro.jsx            # Interactive curtain overlay (click/scroll/swipe/keys)
        ├── TopBar.jsx                  # Sticky header with nav, replay & বাংলা|EN toggle
        ├── HeroSection.jsx             # Hero artwork, responsive name layout & countdown
        ├── CountdownTimer.jsx          # Localized countdown cards & event-phase messages
        ├── CoupleAndFamiliesSection.jsx# Portrait cards & accessible modal lightbox
        ├── InvitationSection.jsx       # Patrika card, event schedule & .ics export
        ├── VenueSection.jsx            # Address, directions & embedded Google Map
        ├── ClosingSection.jsx          # Closing blessings, back-to-top & replay controls
        └── bengali-art/
            └── BengaliMotifs.jsx       # Custom SVG motifs & floating petals layer
```

### Notable Implementation Details
- **Typography & Indic Script Legibility**: Uses `Noto Serif Bengali` and `Noto Sans Bengali` for Bengali mode, and `Cinzel Decorative`, `Cormorant Garamond`, and `Plus Jakarta Sans` for English mode. In `.lang-bn`, `letter-spacing` is reset to `0` so Bengali vowel signs (*matras*) and conjuncts render cleanly without splitting.
- **Responsive Hero Name Wrapping**: `HeroSection` uses `ResizeObserver` and `document.fonts.ready` to measure whether `Groom & Bride` fits on a single line; when narrow mobile screens cannot fit all three inline, it switches cleanly to a centered three-line stack (`Abhijit` / `&` / `Amrita`).
- **Calendar Export**: `InvitationSection` generates standard `VCALENDAR` (`.ics`) blobs in the browser (`Asia/Kolkata` timezone) for both the wedding and reception events.
- **Accessibility & Motion**: Supports keyboard navigation (`Enter`/`Space`/`ArrowDown` on the curtain intro, `Escape` to close the photo lightbox), `aria-live="polite"` on the countdown, and `@media (prefers-reduced-motion: reduce)` to disable ambient animations.

---

## Scripts & Local Development

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Run ESLint
npm run lint

# Build production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

> **Windows PowerShell note**: If script execution policy blocks `npm`, run `npm.cmd run dev`, `npm.cmd run lint`, or `npm.cmd run build`.
