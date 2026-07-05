# Sunloop — sunloopband.com

Static Astro site. Funk & soul, Madrid.

## Dev

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
```

## Editing content (no code needed)

- **Concerts** — `src/data/concerts.json`. Add an object; it auto-sorts into
  *Próximos* / *Anteriores* by date on the next build. Fields: `date`
  (`YYYY-MM-DD`), `venue`, `city`, optional `address`, `ticketsUrl`, `description`.
- **Links** — `src/data/links.json`. `youtubeVideoId` drives the video player in
  the Música section (just the ID, e.g. `EreuByrJc3Y`). Fill in `streaming.*`
  URLs to show the platform pills, and `social.*` for the footer links.
- **Band photos** — `src/assets/*.jpeg`, referenced in `src/pages/index.astro`.

Every push to the repo triggers a Netlify rebuild, so editing JSON and pushing
updates the live site.

## Deploy (Netlify)

1. Push repo to GitHub.
2. Netlify → Add site → import repo. Build settings auto-detected
   (`netlify.toml`: `npm run build` → `dist`).
3. Domains → add `sunloopband.com`, point DNS, HTTPS is automatic.

## Contact form

The `#contacto` form uses **Netlify Forms** — zero backend code. Two things to
set once in the Netlify dashboard after the first deploy:

1. **Email delivery** — Forms → `contacto` → Settings & notifications → add an
   *email notification* to **pursuance@gmail.com**. (The destination lives in
   Netlify, not in the repo.)
2. **Captcha** — the form has `data-netlify-recaptcha`, so a reCAPTCHA widget
   renders automatically on the deployed site (invisible in local `dev`; that's
   expected). A hidden honeypot (`bot-field`) adds a second spam guard.

Submissions redirect to `/gracias`. All entries are also visible under Forms in
the Netlify dashboard.

## Still needed (placeholders in `links.json`)

Spotify / Apple Music / Bandcamp URLs · Instagram/socials · El Intruso ticket link.
