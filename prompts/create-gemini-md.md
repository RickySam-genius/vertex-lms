# Implementation Prompt: Create Tailored `GEMINI.md` for Vertex

## Goal
Create a tailored `GEMINI.md` at the repository root (`c:\Users\Akshat\Desktop\Typescript projects\Portfolio projects\Vertex\vertex\GEMINI.md`) that gives Gemini / Antigravity agents a concise, actionable, project-specific instruction file aligned with `AGENTS.md` and the actual workspace setup.

## Skills Read
- `C:\Users\Akshat\.gemini\antigravity\builtin\skills\agy-customizations\SKILL.md` (verified `GEMINI.md` and `AGENTS.md` role as project-level Rules files).
- Project rulebook `AGENTS.md` (read in full).

## Code & Config Inspected
- `AGENTS.md`: Canonical engineering spec, workflow loop (`prompts/` -> approval -> implement -> checks), architecture boundaries, data model, search behavior, and gotchas.
- `package.json`: Next.js `16.4.6`, React `19.3.0`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), TypeScript `^5`, ESLint `^9` (`eslint-config-next` `16.4.6`). Scripts: `dev`, `build`, `start`, `lint`.
- `next.config.ts`: `experimental.agentFeedback: true`, `cacheComponents: true`, `partialPrefetching: true`, Turbopack CSS loader config.
- `tsconfig.json`: Strict TypeScript, `@/*` path alias to `./*`.
- `app/layout.tsx`, `README.md`, `.gitignore`: Standard Next.js App Router scaffold.
- `.agents/skills/`, `.claude/skills/`, `agent/skills/`: Local skill directories (including `sanity-best-practices`, `sanity-migration`, `create-agent-with-sanity-context`, `dial-your-context`, `shape-your-agent`, `clerk`, `clerk-nextjs-patterns`, `portable-text-serialization`, `portable-text-conversion`, etc.).
- `design/vertex-designsystem.png`: Design system reference asset.

## Decisions & Assumptions
- `GEMINI.md` complements `AGENTS.md` rather than duplicating all 194 lines verbatim; it summarizes the non-negotiable Vertex architecture, points to `AGENTS.md` as the full spec, and adds Gemini/Antigravity-specific guidance (accurate local `.agents/skills/` paths, Next.js 16.4.6 `node_modules/next/dist/docs/` requirement, Windows PowerShell command notes, and strict server/client/token boundaries).
- No application source code, dependencies, or Next.js config files will be modified.

## Files Expected to Touch
- Create: `GEMINI.md`

## Requirements
`GEMINI.md` must clearly cover:
1. **Project Identity & Core Loop**: Vertex (Sanity + Next.js AI-powered learning platform with timestamped video-moment search). Reference `AGENTS.md` and its mandatory workflow loop (inspect -> `prompts/<name>.md` -> user approval -> implement -> run checks -> concise 3-heading report).
2. **Workspace & Tech Stack Reality**:
   - Current Next.js `16.4.6` / React `19.3.0` / Tailwind `4.3.3` (`@tailwindcss/turbopack`) app in the root; separate standalone Sanity Studio workspace (never embedded in Next.js).
   - Mandatory check of `node_modules/next/dist/docs/` before writing Next.js code (especially for `cacheComponents` and `partialPrefetching`).
   - Windows PowerShell environment note (use `Select-String` / `Get-ChildItem` rather than `rg`).
3. **Skill Routing (Verified Local Paths)**:
   - Point to `.agents/skills/<name>/SKILL.md` for Sanity, Context MCP, Clerk, Portable Text, and SEO/content skills.
4. **Architecture, Search & Data Boundaries**:
   - Server-only Sanity client (private dataset + read token), Clerk auth via Next.js middleware, server routes for writes (progress keyed by Clerk user ID), PostHog public key in browser / private key on server, offline video ingestion pipeline.
   - Search via Sanity Context MCP + Vercel AI SDK (OpenAI), rendered as ranked structured cards (video moments + lessons), 2-stage timestamp resolution (chapters first, transcript chunks fallback), on-site embeds (YouTube, Vimeo, Bunny).
   - Grounded output only; never return whole transcripts/chunks arrays to the LLM.
5. **UI Fidelity**:
   - Match provided desktop references (e.g., `design/`) and prompts exactly; responsive down to mobile without restyling.
6. **Verification Checks**:
   - Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` (when routes/config/server code change); never report unverified passes.

## Security Considerations
- Explicitly reinforce keeping Sanity read/write tokens, Clerk secret key, OpenAI API key, and private PostHog API key strictly on the server, with `.env.example` as the canonical env template.

## Acceptance Criteria
- `GEMINI.md` exists at the repository root.
- Content is accurate to the inspected repo (`package.json`, `next.config.ts`, `.agents/skills/`, `AGENTS.md`) with zero fabricated paths, scripts, or dependencies.
- `GEMINI.md` is concise, scannable, and tailored for Gemini/Antigravity sessions on Vertex.

## Checks to Run
- Verify `GEMINI.md` exists and is readable.
- Run `npm run lint` to confirm no lint regressions in the repo.

## Manual Test Steps
1. Open `GEMINI.md` at the repository root.
2. Confirm all referenced paths (`.agents/skills/...`, `node_modules/next/dist/docs/`, `design/`, `prompts/`) and scripts (`npm run lint`, `npm run build`, `npm run dev`) match the repository.
