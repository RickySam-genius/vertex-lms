# Implementation Prompt: Implement Vertex Design System

## Goal
Implement the Vertex Design System from `design/vertex-designsystem.png` into the Next.js (`16.4.6`) + Tailwind CSS v4 (`4.3.3`) web workspace:
1. Configure Google Fonts (`Playfair Display` and `Inter`) via `next/font/google` in `app/layout.tsx`.
2. Define all color, typography, spacing, radius, and shadow design tokens in `app/globals.css`.
3. Build reusable, typed UI primitive components under `components/ui/` matching the exact visual specs in `design/vertex-designsystem.png`.
4. Create a responsive `/design-system` showcase page (`app/design-system/page.tsx`) reproducing all 14 sections of `design/vertex-designsystem.png` so every token and component can be visually verified.

## Skills & Docs Read
- `AGENTS.md` and `GEMINI.md` (mandatory workflow, UI fidelity, Next.js 16 rules).
- `node_modules/next/dist/docs/01-app/01-getting-started/13-fonts.md` (Next.js 16 `next/font/google` usage in `app/layout.tsx`).
- `design/vertex-designsystem.png` (visual source of truth).

## Code & Config Inspected
- `package.json`: Next.js `16.4.6`, React `19.3.0`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), TypeScript `^5`, ESLint `^9`.
- `app/layout.tsx`: Currently loads `Geist` and `Geist_Mono`.
- `app/globals.css`: Currently has `@import "tailwindcss";` with basic `--background`/`--foreground` variables and dark mode media query.
- `tsconfig.json`: Strict TypeScript with `@/*` path alias mapped to `./*`.

## Decisions & Assumptions
- **Fonts**: Replace/supplement root fonts with `Playfair_Display` (`--font-playfair-display`) and `Inter` (`--font-inter`) via `next/font/google`, applying both CSS variables to `<html>` and setting `Inter` as the default sans font.
- **Light-mode-first palette**: `design/vertex-designsystem.png` defines a light-mode design system (`#FFFFFF` surfaces, `#FAFAFC` neutral-50, `#0F172A` neutral-900 ink, `#F97316` primary-500). Remove the `prefers-color-scheme: dark` override in `app/globals.css` so surfaces stay faithful to the design system.
- **Showcase route**: Place the full 14-section design system showcase at `/design-system` (`app/design-system/page.tsx`) so `components/ui/*` are immediately verifiable without overwriting `app/page.tsx`.
- **Icons**: Implement crisp inline SVG icons in `components/ui/icons.tsx` on a `24x24px` viewBox with `2px` stroke width and rounded line caps (`strokeLinecap="round"`, `strokeLinejoin="round"`) for both outline and filled variants, avoiding extra icon-library dependencies.
- **No overbuilding**: Build only the tokens, reusable `components/ui/` primitives, and the `/design-system` showcase page. No backend, auth, or Sanity wiring in this task.

## Files Expected to Touch
- Modify: `app/layout.tsx` (load `Inter` and `Playfair_Display`, set metadata title `"Vertex — Design System"`, apply font variables).
- Modify: `app/globals.css` (define Vertex color, font, type-scale, radius, and shadow tokens in `@theme inline` and utility classes).
- Create: `components/ui/logo.tsx` (Vertex orange triangle/V mark + wordmark).
- Create: `components/ui/icons.tsx` (24x24 outline & filled icons + UI/status icons).
- Create: `components/ui/button.tsx` (`primary`, `secondary`, `tertiary`, `text` variants; `44px` height, `12px` radius, `lg`/`md` padding, disabled & hover states).
- Create: `components/ui/input.tsx` (`SearchInput` with `⌘ K` shortcut badge and `SelectInput`; `44px` height, `12px` radius, `#E2E8F0` border, `#FB923C` focus border).
- Create: `components/ui/badge.tsx` (`video`, `lesson`, `popular` badges).
- Create: `components/ui/status-indicator.tsx` (`in-progress`, `completed`, `now-playing`, `locked`).
- Create: `components/ui/progress-bar.tsx` (progress track, `#F97316` fill, `% complete` label).
- Create: `components/ui/cards.tsx` (`CourseCard`, `LessonVideoCard`, `LessonCard`, `ResourceCard`).
- Create: `components/ui/navigation.tsx` (`TopNav`, `Breadcrumbs`, `Pagination`).
- Create: `app/design-system/page.tsx` (all 14 sections matching `design/vertex-designsystem.png`, responsive down to mobile).

## Requirements
1. **01 Colors**:
   - Primary: `500 #F97316`, `400 #FB923C`, `300 #FDBA74`, `200 #FED7AA`, `100 #FFEEE5`.
   - Neutral: `900 #0F172A`, `700 #334155`, `500 #64748B`, `300 #CBD5E1`, `200 #E2E8F0`, `100 #F1F5F9`, `50 #FAFAFC`, `white #FFFFFF`.
2. **02 Typography & 03 Type Scale**:
   - `Display 1`: Playfair Display `48px / 56px` Bold (`700`)
   - `Display 2`: Playfair Display `36px / 44px` Bold (`700`)
   - `Heading 1`: Inter `28px / 36px` SemiBold (`600`)
   - `Heading 2`: Inter `22px / 30px` SemiBold (`600`)
   - `Heading 3`: Inter `18px / 26px` Medium (`500`)
   - `Body Large`: Inter `16px / 24px` Regular (`400`)
   - `Body`: Inter `14px / 20px` Regular (`400`)
   - `Small`: Inter `12px / 16px` Regular (`400`)
3. **04 Spacing System**: Base `4px`; steps `4, 8, 12, 16, 24, 32, 40, 48, 64` (`0.25rem` to `4rem`).
4. **05 Radius & Shadows**:
   - Radius: `4px (xs)`, `8px (sm)`, `12px (md)`, `16px (lg)`, `24px (xl)`, `9999px (full)`.
   - Shadows: `sm`, `md`, `lg`, `xl` using `rgba(15, 23, 42, ...)` values from the design image.
5. **06–14 Components & Showcase**:
   - Implement all icons, buttons, inputs, badges, status indicators, progress bar, 4 card types, navigation (header, breadcrumbs, pagination), and 4 principles (`Clarity First`, `Consistency`, `Focus & Calm`, `Accessible`).
   - Desktop layout matches `design/vertex-designsystem.png` cleanly; mobile stacks multi-column grids sensibly.

## Security Considerations
- No secrets, tokens, or external network API calls are involved; fonts are self-hosted at build time by `next/font/google`.

## Acceptance Criteria
- `app/globals.css` and `app/layout.tsx` expose all Vertex design tokens and fonts.
- All `components/ui/*` primitives are strongly typed, accessible (semantic HTML, focus rings, `aria-label`s where appropriate, `disabled` attributes), and reusable across upcoming catalog/course/lesson/search pages.
- `/design-system` renders all 14 sections cleanly on desktop and mobile with zero console or hydration errors.
- `npm run lint`, `npx tsc --noEmit`, and `npm run build` all pass.

## Checks to Run
- `npx tsc --noEmit`
- `npm run lint`
- `npm run build`

## Manual Test Steps
1. Run `npm run dev`.
2. Open `http://localhost:3000/design-system` in the browser.
3. Compare sections `01` through `14` against `design/vertex-designsystem.png` on desktop and resize to mobile (`375px`) to verify responsive stacking.
