# Styling

- Tailwind v4 has no config file. Colors and sizes are tokens in `app/globals.css`.
- **Page layout:** About, Experience, Projects and Contact share a `max-w-[90rem]` wrapper, a hero panel, then one `cardSurface` panel per section with `mt-6` between them. Keep new sections in this pattern.
- **Text sizes:** `text-display` / `text-display-s` (page title), `text-section`, `text-title`, `text-lead`. Michael found the earlier, larger sizes too big, so don't scale them up.
- **`cn()` gotcha:** it treats `text-section` and the other custom sizes as colors, and drops them when a text color like `text-ink` follows. Join those with a template string instead.
- **Text colors:** `text-ink`, `text-muted`, `text-subtle`. Dimmer grays and `white/40` are hard to read on this background.
- **Fonts:** Poppins for everything, Playfair for name and quote accents. Both load in `app/layout.tsx`.
- Keep visible focus rings, the skip link and reduced-motion support.
