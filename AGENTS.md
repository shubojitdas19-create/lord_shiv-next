<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Lord Shiv Collection — Design & Build Workflow

When the user asks to **"follow step X"** or **"perform step X"** (for example, `follow step 2`):
1. **Always read `DESIGN_PLAN.md` in full first** so you follow the bright light-mode palette, `Outfit` + `Plus Jakarta Sans` typography, mobile-first layout, centered original WhatsApp logo in the bottom nav, punchy Live Sale banner, and anti-AI-slop rules.
2. Read the requested step file in `docs/steps/step-X.md`.
3. Import real client data from `src/data/store.ts`, `src/data/products.ts`, and `src/data/socialFeed.ts`, and use the logo at `public/images/logo.jpg`.
4. After implementing the step, verify TypeScript/build with `npm run build` (or `npm.cmd run build` in PowerShell).
