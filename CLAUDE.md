# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

This is a monorepo root at `c:\CODE\Personal_Homepage`. The `ai-hook-lab/` subdirectory is the active project — a standalone Next.js app. All work happens inside `ai-hook-lab/`.

## Commands

All commands run from `ai-hook-lab/`:

```bash
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Production build
npm run start        # Start production server (must build first)
npx tsc --noEmit     # TypeScript type-check (strict mode)
npm run lint         # ESLint (extends next/core-web-vitals)
```

## Architecture

**State management**: React Context + `useReducer` in `context/AppContext.tsx`. 15 action types covering topic, platform, contentType, results, generating state, errors, favorites, history, drawer toggle, and API key status. No external state library.

**Data flow**:
1. `page.tsx` mounts → `useCheckKey()` fetches `/api/check-key` → dispatches `SET_HAS_API_KEY`
2. `useEffect` hydrates favorites + history from localStorage via `lib/storage.ts` → dispatches `RESTORE_FROM_STORAGE`
3. User fills InputPanel → state updates via dispatch
4. `useGenerate().generate()` POSTs to `/api/generate` → dispatches `SET_RESULTS` + `ADD_HISTORY`
5. `useEffect` hooks in `page.tsx` persist favorites + history back to localStorage on every change

**API routes** (Next.js App Router):
- `POST /api/generate` — validates input, calls `generateHooks()` from `lib/deepseek.ts`, maps errors to Chinese messages. Error codes: 400 (invalid input), 401 (missing/invalid key), 429 (quota), 502 (JSON parse failure), 504 (timeout), 500 (unknown)
- `GET /api/check-key` — returns `{ hasKey: boolean }` based on `DEEPSEEK_API_KEY` env var

**AI integration** (`lib/deepseek.ts`):
- Uses `@ai-sdk/openai`'s `createOpenAI()` pointed at `https://api.deepseek.com/v1`
- Model: `deepseek.chat('deepseek-chat')` — `.chat()` forces Chat Completions API (NOT Responses API)
- Uses `generateText` (NOT `generateObject`) because DeepSeek doesn't support `response_format: json_schema`
- JSON parsing is manual with field-name normalization: maps `hook`→`text`, `style`→`styleLabel`, `click_score`→`clickbaitScore`, wraps bare arrays into `{ hooks: [...] }`
- System prompt in `lib/prompts.ts` combines platform tone + content type + 10 style variations + exact JSON format spec

**Persistence** (`lib/storage.ts`):
- `loadFavorites/saveFavorites` and `loadHistory/saveHistory` with `typeof window === 'undefined'` SSR guards
- History capped at 50 entries
- Silent fail on localStorage full or parse errors

**Color palette** (hardcoded in Tailwind classes, no CSS variables):
- Background: `#F8F7F4`
- Accent: `#E17055`
- Score-high: `#2D8A6E`
- Text: `#1A1A1A`
- Secondary text: `#8E8A82`
- Border: `#EBE7E0`

**Visual style**: Glassmorphism — `backdrop-blur-xl`, `bg-white/70`, `border-white/80`. Custom `@keyframes` in `globals.css`: shimmer (skeleton), fadeInUp (card stagger `index * 80ms`), bounce (favorite button). Focus ring: `#E17055`.

## Key constraints

- **Tailwind CSS 3** (not v4) — `tailwind.config.ts` must stay v3-compatible
- **No UI component libraries** — all components hand-built with Tailwind
- **No `.env.local`** — never commit this file; API keys go here only
- **ESLint**: `next/core-web-vitals` only — no Prettier, no custom rules
- **TypeScript strict**: `"strict": true`
- **Path alias**: `@/*` maps to project root

## Known quirks

- `@ai-sdk/openai@^3.0.73` defaults to Responses API (`/responses`). Must use `.chat()` on the provider to route to `/chat/completions`.
- DeepSeek returns arrays `[{...}]` instead of `{ hooks: [...] }` and uses different field names (`hook`, `style`, `click_score`). The `extractJson` + field-normalization fallback in `lib/deepseek.ts` handles this.
- DeepSeek does not support `response_format: json_schema`. Do not use `generateObject` with DeepSeek — use `generateText` and parse manually.
