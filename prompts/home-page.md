# Implementation Prompt: Vertex Home Page

## Goal
Implement the Vertex home page (`app/page.tsx`) to match `design/vertex-home.png` exactly on desktop while adapting cleanly down to mobile, reusing existing design tokens and UI primitives.

## Skills & Rules Read
- `AGENTS.md` (mandatory workflow, UI fidelity, server/client boundaries)
- `GEMINI.md` (workspace config, Next.js 16, verification checks)

## Inspected Code
- `app/layout.tsx`: Configures `Inter` (`--font-inter`) and `Playfair_Display` (`--font-playfair-display`), sets `bg-surface-canvas` (`#fff7f2`) and `text-neutral-900`.
- `app/globals.css`: Defines `--surface-canvas`, `--color-primary-*`, `--color-neutral-*`, `--font-sans`, `--font-serif`, and typography/shadow utilities.
- `components/ui/navigation.tsx`: `TopNav` component with `VertexLogo` and nav links.
- `components/ui/cards.tsx`: `CourseCard` component.
- `components/ui/input.tsx`: `SearchInput` component with `⌘ K` shortcut hint.
- `components/ui/icons.tsx`: `BellIcon`, `SearchIcon`, `ClockIcon`, `LevelBarsIcon`, `ModulesIcon`, `ChevronRightIcon`, etc.

## Decisions & Assumptions
- **Static / Presentational Data for Home**: Sanity Studio and data fetching are not yet set up in this repo, so the 3 featured courses (`Next.js for Production`, `Docker Essentials`, `TypeScript Deep Dive`) will be rendered from a typed local array in `app/page.tsx` matching `design/vertex-home.png`.
- **Navigation & Search**:
  - Top header reuses `VertexLogo` and links (`Courses` -> `/courses`, `My Learning` -> `/my-learning`), plus a presentational notification bell (`BellIcon`) and user avatar on the right.
  - Hero CTA `Explore Courses →` links to `/courses`.
  - Hero search bar (`Ask anything about your learning...` with `⌘ K` hint) is a client component (`components/home/hero-search.tsx`) that focuses on `⌘K` / `Ctrl+K` and navigates to `/search?q=<query>` on submit.
- **Course Card Layout**: `design/vertex-home.png` shows the course icon stacked above the title/description. We will render this vertical card layout cleanly while reusing the existing `LevelBarsIcon`, `ClockIcon`, and `ModulesIcon` and design tokens.
- **Decorative Bottom Bars**: Pure CSS gradient bars at the bottom of the page matching the warm orange/peach fade in `design/vertex-home.png`.

## Files to Touch
- `app/page.tsx` — Replace starter Next.js page with the Vertex home page.
- `components/home/hero-search.tsx` — Client component for the hero search bar with `⌘K`/`Ctrl+K` focus shortcut and `/search?q=...` form submission.

## Requirements
1. **Header**: Full-width top bar with `VertexLogo`, `Courses` and `My Learning` links on the left; notification bell button and circular user avatar on the right.
2. **Hero**:
   - `INTELLIGENT LEARNING` pill badge.
   - Serif display heading: `Search your learning in plain English.`
   - Subtitle: `Vertex understands what you want to learn and finds the exact lessons across all your courses.`
   - Primary orange CTA button: `Explore Courses →`.
   - Centered search input (`Ask anything about your learning...`) with `⌘ K` badge.
3. **All Courses Section**:
   - Section header `All Courses` (serif) on the left and `View all courses →` link on the right.
   - 3-column responsive grid (`grid-cols-1 md:grid-cols-3`) with the 3 courses, custom brand icons (Next.js, Docker, TypeScript), descriptions, and metadata footer (`level`, `duration`, `modules`).
4. **Footer Callout & Background**:
   - Divider + `New courses and lessons added every week.` with star icon.
   - Subtle warm gradient vertical bars at the bottom.
5. **Responsiveness**: Stack cards to 1 column on mobile, keep padding/typography balanced, and preserve desktop layout.

## Security Considerations
- No secrets, tokens, or client-side data mutations. Purely public UI + client-side route navigation.

## Acceptance Criteria
- `app/page.tsx` visually matches `design/vertex-home.png` on desktop.
- `⌘K` / `Ctrl+K` focuses the hero search input; submitting navigates to `/search?q=...`.
- Responsive down to mobile without horizontal overflow.
- `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass with zero errors.

## Checks to Run
- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`

## Manual Test Steps
1. Run `npm run dev` and open `http://localhost:3000`.
2. Verify header, hero badge, serif headline, CTA button, search bar, 3 course cards, and bottom callout match `design/vertex-home.png`.
3. Press `⌘K` (or `Ctrl+K`) to confirm the search input focuses, type a query, and press Enter to confirm navigation to `/search?q=...`.
4. Resize viewport to mobile width (~375px) and verify clean stacking with no overflow.
