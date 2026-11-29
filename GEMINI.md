# GEMINI.md — Vertex

Project instructions for Gemini / Antigravity working on **Vertex**, an AI-powered learning platform built with **Sanity** and **Next.js (App Router)**.

`AGENTS.md` is the canonical engineering specification for this repository. Follow it alongside the workspace-specific rules below.

---

## 1. Mandatory Workflow (`AGENTS.md` §2)

1. Read `AGENTS.md`, any user-named skills, and the relevant project skills before acting.
2. Inspect existing code and config (`package.json`, `next.config.ts`, `tsconfig.json`, `app/`) before assuming structure.
3. Ask one focused question only if a requirement is genuinely ambiguous.
4. Write an implementation prompt in `prompts/<name>.md` (goal, skills read, inspected code, decisions, files, requirements, security, acceptance criteria, checks, manual test steps).
5. Ask for approval via the interactive question panel (`Yes` / `No`):
   `I prepared the implementation prompt at prompts/<name>.md. Is this good to execute?`
6. Implement strictly to the approved prompt, run checks, and close with a brief bulleted report under `What I did`, `Test`, and `Needs your attention`.

Do not write code before prompt approval unless the user explicitly says to skip the prompt.

---

## 2. Workspace & Environment

- **Web workspace (repo root)**: Next.js `16.4.6` (App Router), React `19.3.0`, TypeScript `^5`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), ESLint `^9` (`eslint-config-next`).
- **Next.js config**: `next.config.ts` enables `cacheComponents: true`, `partialPrefetching: true`, and `experimental.agentFeedback: true`.
- **Next.js 16 docs rule**: Before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/` instead of relying on training data. Keep the `<!-- BEGIN:nextjs-agent-rules -->` block in `AGENTS.md` intact.
- **Studio workspace**: Keep Sanity Studio as a **separate standalone workspace** in the repo. Never embed Studio inside Next.js.
- **Windows / PowerShell**: `rg` is not available in this environment; use PowerShell `Select-String` or `Get-ChildItem` for searching/listing files.

---

## 3. Project Skills (`.agents/skills/`)

Use the project's installed skills instead of guessing:

- **Sanity & Modeling**: `.agents/skills/sanity-best-practices/SKILL.md`, `.agents/skills/content-modeling-best-practices/SKILL.md`, `.agents/skills/sanity-migration/SKILL.md`
- **Search & Context MCP**: `.agents/skills/create-agent-with-sanity-context/SKILL.md`, `.agents/skills/dial-your-context/SKILL.md`, `.agents/skills/shape-your-agent/SKILL.md`
- **Portable Text**: `.agents/skills/portable-text-conversion/SKILL.md`, `.agents/skills/portable-text-serialization/SKILL.md`
- **Auth (Clerk)**: `.agents/skills/clerk/SKILL.md`, `.agents/skills/clerk-nextjs-patterns/SKILL.md`, `.agents/skills/clerk-setup/SKILL.md`
- **SEO**: `.agents/skills/seo-aeo-best-practices/SKILL.md`

---

## 4. Architecture & Security Boundaries

Never cross these boundaries:

- **Sanity data access**: Private dataset; read via a server-only Sanity client with a server-side token. Never expose tokens to the browser.
- **Auth (Clerk)**: Wired through Next.js middleware for protected routes. Keep `CLERK_SECRET_KEY` server-only; expose only the publishable key to the client.
- **Learner state & writes**: Progress (completed lessons, resume position) is keyed by Clerk user ID and written **only** through server routes with a server-side write token. Never write from the browser.
- **Search API**: Server route calling Sanity Context MCP over server-side HTTP + Vercel AI SDK (OpenAI provider) + Zod validation. Never call MCP or the LLM from the browser.
- **Analytics (PostHog)**: Browser uses the public project key for engagement events (`catalog`/`lesson` views, `search`, `video` play/watch progress, `lesson` completed). Keep any private PostHog API key server-only.
- **Video pipeline**: Offline ingestion tooling only (YouTube, Vimeo, Bunny). Never run ingestion in the request path.
- **Environment variables**: Keep secrets in `.env*` (gitignored) and maintain `.env.example` as the canonical list.

---

## 5. Search, Content & UI Rules

- **Search UX**: Full results page (not a chatbox or compact widget) with result count, sort control (defaulting to most relevant), and two card types: **video moments** (linked to `?t=`/`startSeconds` on the lesson page) and **lessons**.
- **Two-stage timestamp resolution**: Match `chapters` first; fall back to `chunks` only if no chapter matches. Never return full transcripts or entire `chunks` arrays to the LLM.
- **Grounding**: Return only real Sanity data (never invent courses, lessons, prices, durations, or timestamps). Keep `video` documents as internal lookups tied to their parent lesson.
- **GROQ & Context rules**: Use wildcarded keyword matching OR-ed across tokens (project Portable Text to plain text before matching). Mirror critical query/ranking rules in both the inline system prompt (escaping backticks in template literals) and the Sanity Context document.
- **Video playback**: On-site embeds only (YouTube, Vimeo, Bunny) using the provider's start parameter. Never build a custom player or send learners off-site.
- **UI fidelity**: Reproduce provided desktop reference images (e.g. `design/vertex-designsystem.png`) and prompts exactly; adapt cleanly down to mobile without restyling. Reuse existing components and Tailwind patterns.

---

## 6. Verification Checks

Run checks from the relevant workspace and report only observed results:

- **Web (`vertex` root)**:
  - `npm run lint`
  - `npx tsc --noEmit`
  - `npm run build` (required when routes, config, or server code change)
  - `npm run dev` (for local verification)
- **Studio (when added)**: Deploy the Studio application (required for Context MCP), deploy schema, and import content/config documents.
