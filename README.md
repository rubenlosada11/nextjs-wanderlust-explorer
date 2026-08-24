# Wanderlust Explorer

**Live demo:** [wanderlust.rubenlosada.com](http://wanderlust.rubenlosada.com/)

## Overview

Wanderlust Explorer is a travel-tech discovery app for browsing, searching, filtering, and
saving curated travel experiences — think adventure treks, cultural walks, food tours, wellness
retreats, and nature expeditions from destinations around the world. It's built as a portfolio
piece: a single Next.js App Router codebase with no backend, no auth, and no external state
libraries, focused on clean architecture, shareable URL-driven search, and an editorial,
photography-led visual design.

## Features

- **Home** — auto-rotating hero image carousel, value proposition, category shortcuts, and a
  top-rated experiences preview.
- **Experiences explorer** — search by title, filter by category and destination, live result
  count, responsive card grid, and a helpful empty state.
- **Shareable URL state** — every search/filter combination lives in the URL query string, so
  any filtered view can be copied, bookmarked, or shared.
- **Experience detail pages** — full-bleed imagery, rating/duration/price, full description, a
  fake-review pull-quote, an embedded location map, and a favorite toggle. Unknown IDs render a
  proper not-found page.
- **Map view** — `/experiences` has a Grid/Map toggle; Map plots every filtered result as a pin
  on a Leaflet + OpenStreetMap world map (no API key), popup includes a link to the detail page.
- **Favorites** — save/unsave any experience from its card or detail page; reflected instantly in
  the nav badge, the Favorites page, and the Profile page.
- **Profile** — a simulated profile with stats and a live favorites count.
- **Scroll-to-top** — a small floating button appears bottom-right after scrolling and smooth-
  scrolls back to the top.
- **Sarcastic copy** — all 100 experience titles/descriptions are written in a deadpan, self-aware
  tone (fake reviews, deadpan image captions included) instead of straight travel-brochure copy.
- **Fully responsive** — one column on mobile, two on tablet, three–four on desktop.

## Tech Stack

- [Next.js](https://nextjs.org) 16 (App Router, Turbopack)
- React 19
- TypeScript (strict)
- Tailwind CSS 4
- ESLint (flat config, `eslint-config-next`)
- [Leaflet](https://leafletjs.com) + [react-leaflet](https://react-leaflet.js.org) with
  OpenStreetMap tiles for the map view (free, no API key)
- Native React state (`useState`, `useContext`, `useMemo`, `useEffect`) — no Redux, no Zustand,
  no `localStorage`, no backend

## Design References

Real products researched before designing the UI, and how each idea was adapted:

1. **[Airbnb Experiences](https://www.airbnb.com/s/experiences)** — Marketplace listings use
   generous photography, rounded-corner image clipping (not heavy shadows), and a pill-shaped
   search control. *Applied to:* `ExperienceCard`'s image-first layout with softly rounded
   corners (`rounded-2xl`) and a subtle ring instead of a drop shadow, plus the pill-shaped
   `SearchBar` on `/experiences`.
2. **[GetYourGuide](https://www.getyourguide.com)** — Activity cards keep title, rating, and
   price scannable at a glance, and filters (category, price, etc.) sit directly above the
   results with a live "applied filters" state. *Applied to:* the card's bottom row (`★ rating`
   left, `$price` right) and the `FilterBar` + result-count + "Clear filters" pattern that sits
   directly above the grid on `/experiences`.
3. **[Atlas Obscura](https://www.atlasobscura.com)** — Editorial, discovery-first tone: strong
   serif headlines, generous whitespace, and a sense of "wonder" over dense e-commerce chrome.
   *Applied to:* the `Fraunces` display serif for all headings, the warm off-white/terracotta
   palette, and the longer-form, story-driven descriptions on experience detail pages.

No interface was copied directly — these informed layout patterns and tone only.

## Project Structure

```
src/
  app/
    page.tsx                    Home
    experiences/
      page.tsx                  Explorer (wraps ExperiencesView in <Suspense>)
      [id]/page.tsx              Detail page (Server Component, notFound() on miss)
      [id]/not-found.tsx         Branded 404 for a missing experience
    favorites/page.tsx           Favorites list
    profile/page.tsx             Simulated profile
    layout.tsx                   Root layout: fonts, FavoritesProvider, Navbar
  components/
    Navbar.tsx, SearchBar.tsx, FilterBar.tsx, ExperienceCard.tsx,
    ExperienceGrid.tsx, EmptyState.tsx, FavoriteButton.tsx
    experiences/ExperiencesView.tsx, ExperienceDetailView.tsx   (Client Components)
    favorites/FavoritesView.tsx, profile/ProfileView.tsx        (Client Components)
  context/FavoritesContext.tsx    Wiring for the single useState<string[]> favorites store
  hooks/useExperienceFilters.ts   URL-state-driven search/filter logic
  data/experiences.ts             100 generated Experience records
  types/experience.ts             Experience / Category types
```

Pages stay thin Server Components that fetch/compute data (dataset lookups, `notFound()`,
`generateMetadata`); interactive UI is pushed down into dedicated `*View` Client Components.

## Running Locally

Try it live first at [wanderlust.rubenlosada.com](http://wanderlust.rubenlosada.com/), or run it
yourself:

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## URL Filters

The `/experiences` route is fully driven by its query string — there's no second, competing
source of truth. Examples:

```
/experiences?search=vela
/experiences?category=Adventure
/experiences?destination=Croatia
/experiences?search=vela&category=Adventure&destination=Split%2C%20Croatia
```

Loading any of these URLs directly pre-fills the search input and both filter selects, and the
grid renders the matching results immediately — no client-only state needs to "catch up." The
`useExperienceFilters` hook reads `useSearchParams()`, filters the local dataset, and writes
changes back with `router.replace()` (preserving unrelated params, dropping empty ones, no
scroll jump, no full page reload).

## Decisions

- **URL as the single source of truth for search/filters** — `useExperienceFilters` derives
  `search`, `category`, and `destination` straight from `useSearchParams()` on every render
  instead of mirroring them into local state. This is what makes filtered views shareable and
  keeps the UI and the address bar impossible to desync.
- **Favorites: `useState` + Context, not `localStorage`/Redux/Zustand** — the actual state is a
  single `useState<string[]>([])`, exactly as scoped. It has to be reachable from `/experiences`,
  `/favorites`, and `/profile`, which are separate routed pages in the App Router (not children
  of one another), so plain prop-drilling can't reach across them and persistence was explicitly
  ruled out. `FavoritesContext` is used only as the transport for that one `useState` value across
  that routing boundary — not as a general app-wide store.
- **One custom hook, not several** — `useExperienceFilters` is the one place that reads the URL,
  runs the regex-based title search, and applies both filters together, so `ExperiencesView` stays
  declarative UI code.
- **`useEffect` used once, deliberately** — `ExperiencesView` sets `document.title` from the live
  result count, a real browser side effect that can't be computed during render.
- **Server vs. Client split** — every `page.tsx` is a Server Component (metadata, dataset lookups,
  `notFound()`); only the pieces that need `useState`, `useSearchParams`, `usePathname`, or click
  handlers (`Navbar`, `FavoriteButton`, the `*View` components) are marked `"use client"`.
- **Deterministic dataset generation** — `src/data/experiences.ts` is generated by mapping 20
  destinations × 5 categories into 100 unique records with formula-based (not `Math.random()`)
  price/rating, so the data is stable across server and client renders and every rebuild. Each
  title bundles a parenthetical joke (`splitTitle` in `src/lib`) that cards hide and the detail
  page reveals as a tagline.
- **Maps loaded client-only** — Leaflet touches `window` at import time, so `LocationMap` and
  `ExperiencesMap` are pulled in via `next/dynamic(..., { ssr: false })` rather than imported
  directly, keeping the rest of those pages server-rendered.
