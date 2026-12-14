# Technical Specification: Marvel Multiverse Screen Archive

## 1. Project Overview
Build an interactive, informative web encyclopedia focused on **Marvel Films & Series** (both released and upcoming), mapping how separate studio universes (**MCU, Fox, Sony, Defenders**) converge toward *Avengers: Doomsday* and *Avengers: Secret Wars*.

The application must deliver a **distinct Adaptive UI** for Desktop and Mobile (not just stacked responsive layouts) and feature rich, purposeful animations representing Marvel's comic-to-cinema identity.

---

## 2. Content Scope (MVP)

### 2.1 Multiverse Branches (Universes)
Every movie, series, and character must be tagged with an origin universe:
1. **MCU (`earth-616`)** — Main Sacred Timeline (Phase 1–6, including *Thunderbolts\**, *Avengers: Doomsday*, *Secret Wars*).
2. **Fox Universe (`earth-10005`)** — Legacy *X-Men*, *Deadpool*, *Logan*, classic *Fantastic Four*.
3. **Sony Spider-Verse (`sony-verse`)** — Tobey Maguire trilogy, Andrew Garfield duology, *Venom* universe, *Spider-Verse* animations.
4. **Defenders / Standalone (`defenders-legacy`)** — Netflix-era series (*Daredevil*, *Punisher*) and legacy titles (*Blade*).

### 2.2 Core Modules / Pages
- **Home (`/`):** Interactive "Marvel Flipbook" hero intro, featured upcoming countdown (*Road to Doomsday*), and quick-access universe portals.
- **Sacred Timeline (`/timeline`):** Interactive branching timeline showing how MCU, Fox, and Sony converge at *Doomsday* & *Secret Wars*.
- **Catalog (`/catalog`):** Filterable archive of Movies & Series with **Released vs. Upcoming** toggles, universe filters, and production status badges (`Released`, `Upcoming`, `In Production`, `Announced`).
- **Movie/Series Detail (`/movies/[slug]`):** Synopsis, release info, universe badge, connected titles/crossovers, and featured characters.
- **Character Detail (`/characters/[slug]`):** Quick facts, origin universe, team affiliation, filmography, and a visual **Power Grid** (Intelligence, Strength, Speed, Durability, Energy, Fighting Skills).

### 2.3 MVP Data Target
- Full catalog metadata for key movies/series across the 4 universe branches (15–25 curated entries to start, extensible).
- 10–15 key characters connected to the Multiverse Saga & *Doomsday*.

---

## 3. Design System: "Marvel Signature" (Comic-to-Cinema)

### 3.1 Color Palette (CSS Variables)
- **Background Primary:** `#0D0D12` (Deep Charcoal/Obsidian)
- **Surface / Card:** `#16161F` with subtle halftone dot texture overlay
- **Primary Accent (Marvel Red):** `#E62429`
- **Universe Color-Coding:**
  - `earth-616` (MCU): `#E62429` (Marvel Red)
  - `earth-10005` (Fox X-Men): `#FACC15` (Classic Yellow) / `#2563EB` (Blue)
  - `sony-verse` (Sony): `#9333EA` (Electric Purple) / `#06B6D4` (Cyan)
  - `upcoming-doomsday` (Road to Doomsday): `#10B981` (Emerald Glow)

### 3.2 Typography
- **Display / Headings:** `Bebas Neue` or `Oswald` (bold, condensed comic/poster feel, uppercase).
- **Body / UI:** `Plus Jakarta Sans` or `Inter` (high readability).
- **Metadata / Universe Codes:** `JetBrains Mono` (e.g., `EARTH-616`, `PHASE 6`, `IN PRODUCTION`).

### 3.3 Visual Motifs
- Sharp or chamfered card corners (`clip-path` or `rounded-sm`) inspired by comic panels and TVA/Stark HUDs.
- Subtle `halftone` background patterns and glowing border highlights on active universe states.

---

## 4. Adaptive UI Architecture (Desktop vs. Mobile)

Do **not** rely solely on CSS `hidden` classes for heavy interactive modules. Use a `useIsMobile()` hook (breakpoint `< 768px`) to conditionally render optimized components for each device class:

| Feature | Desktop Experience (`>= 768px`) | Mobile Experience (`< 768px`) |
| :--- | :--- | :--- |
| **Navigation** | Top Navbar + Command Palette (`Ctrl+K`) for instant search. | Fixed **Bottom Navigation Bar** (Home, Timeline, Catalog, Search) for thumb reach. |
| **Catalog & Filters** | Persistent left sidebar filter + multi-column grid with 3D hover tilt cards. | Filter button triggering a **Bottom Sheet** (`vaul`) + horizontal swipeable carousels or compact 2-column grid. |
| **Detail Pages** | Split-screen: sticky poster/visual on left, scrollable lore/connections on right. | Full-bleed header image + compact tabs (`Info`, `Connections`, `Timeline`) and accordions. |
| **Sacred Timeline** | **Horizontal Scroll-Pinned SVG Map** (left-to-right). MCU center line, Fox above, Sony below, converging on the right. Floating hover cards on nodes. | **Vertical Metro-Map Stepper** (top-to-bottom). Parallel colored rails on the left, movie cards on the right. Tapping a node opens a **Bottom Sheet** preview. |

---

## 5. Animation & Interaction Spec

Strictly separate responsibilities between animation libraries to avoid conflicts:

- **Framer Motion (`motion/react`):**
  - Page transitions & shared-element poster transitions (`layoutId`).
  - **3D Tilt & Holo/Foil Effect** on movie/character cards (Desktop only).
  - Spring-physics tap feedback and swipeable card stacks (Mobile).
  - Hero "Marvel Flipbook" rapid frame-reveal intro.
- **GSAP + ScrollTrigger:**
  - **Sacred Timeline (`/timeline`):** SVG `stroke-dashoffset` scroll-to-draw animation for the branching universe lines.
  - Horizontal scroll pinning on Desktop (`ScrollTrigger` + `pin: true`).
  - **Universe Focus (Trace Mode):** Clicking a universe filter dims non-selected SVG paths (`opacity: 0.15`) and highlights the active branch all the way to *Doomsday*.
- **Performance Rule:** Disable heavy 3D tilt, parallax, and smooth-scroll wrappers on mobile devices; stick to GPU-accelerated `transform` and `opacity` for smooth 60fps performance.

---

## 6. Tech Stack & Dependencies

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Animations:** `motion` (Framer Motion), `gsap` (with `ScrollTrigger`)
- **UI Primitives:** `vaul` (Mobile Bottom Sheet), `lucide-react` (Icons), `cmdk` (Desktop `Ctrl+K` Search)
- **Data Layer (MVP):** Local relational TypeScript/JSON files in `src/data/` (structured for easy future migration to TMDB API or Sanity CMS).

---

## 7. Core Data Schema (`src/types/archive.ts`)

```typescript
export type UniverseId = 'earth-616' | 'earth-10005' | 'sony-verse' | 'defenders-legacy';
export type ReleaseStatus = 'released' | 'upcoming' | 'in-production' | 'announced';

export interface Universe {
  id: UniverseId;
  name: string;
  code: string; // e.g., "EARTH-616"
  color: string;
  description: string;
}

export interface MovieOrSeries {
  id: string;
  slug: string;
  title: string;
  type: 'movie' | 'series';
  universeId: UniverseId;
  releaseYear: number;
  releaseDate?: string;
  status: ReleaseStatus;
  phase?: string;
  posterUrl: string;
  backdropUrl?: string;
  synopsis: string;
  isCrossover?: boolean;
  connectedMovieIds: string[]; // For crossover/incursion links
  characterIds: string[];
  timelineOrder: number; // Position on the Sacred Timeline
}

export interface Character {
  id: string;
  slug: string;
  name: string;
  alias: string;
  universeId: UniverseId;
  affiliation: string[];
  status: 'alive' | 'deceased' | 'unknown';
  imageUrl: string;
  bio: string;
  powerGrid: {
    intelligence: number; // 1-7
    strength: number;
    speed: number;
    durability: number;
    energy: number;
    fightingSkills: number;
  };
  movieIds: string[];
}