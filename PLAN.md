# Sunloop — sunloopband.com

Plan for the band website. Implementer: build exactly this, nothing more.

## Stack

- **Astro** (static output, zero client JS except the YouTube embed). Chosen over TanStack Start: the site is pure content, no server rendering needed, and static HTML is the fastest thing Netlify can serve.
- Plain CSS (one global stylesheet + scoped styles). No Tailwind, no UI libs, no CMS.
- Deploy: **Netlify**, custom domain **sunloopband.com** (already purchased).

## Language

Site is in **Spanish** (band is Madrid-based, bio is in Spanish). No i18n framework — single language.

## Design system (derive from `assets/logo.png`)

Retro 60s/70s soul/funk poster aesthetic, straight from the logo:

- **Colors** (sample exact values from `assets/logo.png`):
  - Orange base: ~`#F27405` (edges) with radial glow to yellow ~`#FFE600` (sunburst effect)
  - Off-white/cream `#FFFDF5` for the lettering/text
  - A deep brown `#3D2200`-ish for dark sections/footer (classic 70s pairing, keeps contrast accessible)
- **Typography** (Google Fonts, free):
  - Headings: a chunky groovy display face matching the logo lettering — try **Shrikhand** or **Bowlby One**; pick whichever sits better next to the logo.
  - Tagline/accents: a casual script like **Caveat** to echo "Unwind yourself".
  - Body: a warm humanist sans, e.g. **Nunito Sans** or system stack.
- **Texture/motifs**: radial sunburst gradients (CSS only), rounded/pill shapes, thick borders, slight grain overlay is optional — skip if it costs a JS lib; a CSS `radial-gradient` + `filter` noise SVG is fine.
- Mobile-first, generous type sizes. This is a poster, not a dashboard.

## Pages

Two pages only.

### 1. `/` — Home (single scrolling page)

1. **Hero**: logo (`assets/logo.png`, export a trimmed/transparent version if easy), tagline "Unwind yourself", sunburst background, one CTA button → next concert ("9 jul · El Intruso, Madrid") linking to `/conciertos`.
2. **Música**: links to streaming platforms as retro pill buttons — Spotify, Apple Music, YouTube (`TODO: URLs below`).
3. **Video**: embedded YouTube video. Use lazy facade (`lite-youtube-embed` or a plain thumbnail+click that swaps in the iframe) so the homepage stays fast — do NOT load the iframe on page load.
4. **Bio + banda**: the bio text below, plus the three member photos (`assets/*.jpeg`) as cards:
   - Álvaro Leal — guitarra y voz (`AlvaroLeal.jpeg`)
   - James Belcher — bajo (`JamesBelcher.jpeg`)
   - Luis Altuve — batería (`LuisAltuna.jpeg`)
   Use Astro's `<Image>` for responsive/optimized output; the source JPEGs are large.
5. **Footer**: social links (`TODO`), contact email (`TODO`), © Sunloop.

Bio (verbatim):

> Sunloop es una banda de funk y soul con base en Madrid, formada por Álvaro Leal (guitarra y voz), James Belcher (bajo) y Luis Altuve (batería); músicos de trayectorias diversas. Influenciados por las ricas tradiciones del género (Tower of Power, Lee Dorsey) y por artistas contemporáneos (Charles Bradley, P.J. Morton). Combinan material original con interpretaciones frescas de canciones que les apasionan. La banda ofrece un sonido cálido, centrado en el ritmo y enraizado en el soul, con una voz potente y dinámica.

### 2. `/conciertos` — Concerts

- Data lives in `src/data/concerts.json` (array: `date`, `venue`, `city`, `address?`, `ticketsUrl?`, `description?`). No CMS — editing the JSON and pushing triggers a Netlify rebuild.
- Split into **Próximos** and **Anteriores** at build time (compare against build date; site rebuilds on every push so this is fine).
- Seed with:
  ```json
  {
    "date": "2026-07-09",
    "venue": "El Intruso",
    "city": "Madrid",
    "description": "Únete a nosotros para una noche de funk, soul y buenas vibras en El Intruso."
  }
  ```
- Each upcoming concert renders as a retro gig-poster card: big date, venue, city, optional tickets button.
- Add `MusicEvent` JSON-LD per upcoming concert.

## SEO / meta

- Per-page `<title>` + description, OG tags, OG image generated from the logo (a 1200×630 crop is fine, make it once as a static asset).
- `MusicGroup` JSON-LD on home (name, genre "funk, soul", members, links).
- `robots.txt` + sitemap via `@astrojs/sitemap`.

## Project structure

```
src/
  pages/index.astro
  pages/conciertos.astro
  layouts/Base.astro        # head, meta, fonts, footer
  components/ConcertCard.astro
  data/concerts.json
  data/links.json           # streaming + social URLs, single source of truth
  styles/global.css
public/                     # favicon (from logo), og.png, robots.txt
assets/                     # source images (already present) → move into src/assets for <Image>
netlify.toml                # only if needed; Netlify auto-detects Astro
```

## Deployment

1. `npm create astro@latest` (minimal template) in this directory, git init, push to a new GitHub repo.
2. Connect repo to Netlify (auto-detected: build `astro build`, publish `dist`).
3. Add custom domain sunloopband.com in Netlify, point DNS (Netlify DNS or ALIAS/CNAME at the registrar), HTTPS auto via Let's Encrypt.

## Verification

- Lighthouse on the deployed preview: performance ≥ 95 mobile (static + lazy video embed should make this trivial).
- Check the concert JSON-LD with Google's Rich Results test.

## TODO — needs input from Álvaro (placeholders until then)

- [ ] YouTube video URL
- [ ] Spotify artist URL
- [ ] Apple Music URL (and any others: Bandcamp, Amazon…)
- [ ] Instagram / social URLs
- [ ] Contact email
- [ ] El Intruso: ticket link, showtime
