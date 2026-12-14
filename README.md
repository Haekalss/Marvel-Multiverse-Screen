# Marvel Multiverse Screen

A comprehensive **Marvel Multiverse Encyclopedia** built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS**, and **Motion**. Designed in an **Official Marvel Handbook (Dark Collector's Edition)** aesthetic, it archives **92 films & series** and **248 canonical character & variant dossiers** across **Earth-616 (MCU)**, **Earth-10005 (Fox X-Men)**, **Sony Spider-Verse**, and **Defenders & Legacy**—complete with an interactive Sacred Timeline, bidirectional cross-universe variant links, and a Road to Doomsday Watch Guide.

---

## Key Features

- **248 Canonical Character & Variant Dossiers (`/characters/[slug]`)**
  - Strict separation of distinct multiverse entities and timeline variants (e.g., *Kang the Conqueror* vs *He Who Remains* vs *Victor Timely*; *Loki 616* vs *Loki Variant L1130*; *Vision* vs *White Vision*; *Gamora 616* vs *Gamora 2014*; *Earth-838* Illuminati vs *What If...?* variants).
  - Full 3-chapter lore history (*Comic Book Origins & Creators*, *Screen Chronicle & Key Appearances*, *Archival Status & Multiverse Connections*), Marvel Power Grid, insider trivia, quotes, and symmetric cross-universe counterpart links.
- **92 Films & Series Archive (`/movies/[slug]`)**
  - Covers MCU Phases 1–6 (including *The Fantastic Four: First Steps*, *Vision Quest*, *Spider-Man: Brand New Day*, *Avengers: Doomsday*, *Avengers: Secret Wars*), Fox *X-Men* & *Fantastic Four*, Sony *Spider-Man* / *Spider-Verse* / *SSU*, and *Defenders* / *Blade*.
  - Season/episode metadata for series, connected titles, and reality-accurate featured character rosters.
- **Interactive Sacred Timeline (`/timeline`)**
  - Multi-branch timeline visualization with zoom/pan controls, smooth space glide, and click-to-inspect node popovers.
- **Catalog & Command Search (`/catalog`)**
  - Filterable by universe, release status, media format, and A–Z index, plus global `Cmd/Ctrl + K` command palette.
- **Watch Guide (`/watch-guide`)**
  - Curated chronological & essential viewing order leading up to *Avengers: Doomsday* and *Avengers: Secret Wars*.
- **Adaptive Desktop & Mobile Layout**
  - Tailored navigation, filter drawers, and responsive layouts for both desktop and mobile viewports.

---

## Tech Stack

- **Framework**: Next.js `16.5.1` (App Router, `cacheComponents: true`)
- **UI & Styling**: React `19.3.1`, Tailwind CSS `4.3.3`, `lucide-react`
- **Animation**: `motion` (Framer Motion), `gsap`
- **Search & Drawers**: `cmdk`, `vaul`
- **Media / Posters**: TMDB API (`/api/tmdb/poster`) + curated local character portraits (`public/characters/portraits/*.webp`)

---

## Project Structure

```text
src/
├── app/
│   ├── api/tmdb/poster/     # TMDB poster lookup route
│   ├── catalog/             # Full films, series & characters catalog
│   ├── characters/[slug]/   # Dynamic character dossier pages (248 static routes)
│   ├── movies/[slug]/       # Dynamic film/series pages (92 static routes)
│   ├── timeline/            # Interactive multiverse timeline
│   ├── watch-guide/         # Essential viewing order guide
│   ├── layout.tsx           # Root layout & typography
│   └── globals.css          # Dark Collector's Edition theme tokens
├── components/              # AdaptiveShell, HomeClient, CatalogClient, Detail views, etc.
├── data/
│   ├── characters.ts        # 248 canonical character & variant dossiers
│   ├── movies.ts            # 92 films & series with bidirectional characterIds
│   ├── universes.ts         # Universe metadata & color tokens
│   └── index.ts             # Data selectors & helpers
└── types/
    └── archive.ts           # TypeScript interfaces
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and add your TMDB API key (optional, used by `/api/tmdb/poster`):

```bash
cp .env.example .env.local
```

```env
TMDB_API_KEY=your_tmdb_api_key_here
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build

```bash
npm run build
npm run start
```

---

## Data Attribution

Film posters and select metadata are powered by [The Movie Database (TMDB)](https://www.themoviedb.org/). This project is an unofficial fan-made encyclopedia and is not affiliated with Marvel Studios, Marvel Entertainment, or The Walt Disney Company.
