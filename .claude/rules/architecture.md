# Architecture

## Content
- `config/content.ts` is the single source of truth for bio, education, experience, leadership, skills, interests, builds and music projects.
- `content.interests` and the experience entries also generate the detail pages `app/about/[slug]` and `app/experience/[slug]`. Slugs come from `lib/slugs.ts`, so renaming an entry changes its URL.
- `content.projects` entries stay hidden until they have an `audioSrc` (file in `public/`), `embedUrl` or `link`.

## Pages
- `app/layout.tsx` renders the skip link, background, `Navbar`, `<main>` and `Footer` once. Pages render only their own content.
- About, Experience, Projects and Contact are thin files in `app/` that render the matching component in `components/`. Home is built in `app/page.tsx`.

## Shared pieces
- `GlassCard` / `cardSurface`: the panel surface. `ui.tsx`: button styles and small icons. `Collapse`: accordions.
- `cn()` in `lib/utils.ts`: merges class names.
