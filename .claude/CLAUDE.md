# Personal website

Michael Hong's portfolio: Next.js 16 (App Router), React 19, TypeScript, Tailwind v4, Framer Motion.

- All personal and resume content lives in `config/content.ts`. Edit it there, not in components.
- There is no test suite. After UI changes, run `npx tsc --noEmit` and `npm run lint`, then check the page in a browser at desktop and phone widths. Playwright is installed for screenshots.
- Next.js 16 changed some APIs. If unsure about one, check `node_modules/next/dist/docs/`.
- Projects is only visible in local development (`showProjects` in `config/content.ts`). Don't publish it unless asked.
- Layout, styling, animation and image conventions are in `.claude/rules/`.
