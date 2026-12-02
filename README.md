# MD Minhaj — Personal Portfolio

A cinematic, single-page personal portfolio for **MD Minhaj** (Class 11 · HSC batch 2028 ·
Gangni Pre Cadet and High School · Gangni, Meherpur, Bangladesh).

Built with React + Vite + Tailwind CSS v4. The whole site compiles into a single
`dist/index.html` (plus `dist/images/`).

---

## Sections

| # | Section | File |
|---|---------|------|
| — | Cinematic black-hole opening with **MD MINHAJ**, scroll indicator, scroll-through transition | `src/components/Hero.tsx`, `src/components/BlackHole.tsx` |
| 01 | About — Gangni, Gangni Pre Cadet and High School, Class 11, HSC 2028 | `src/components/About.tsx` |
| 02 | Interests — interactive selector (technology, space, digital creativity, gaming, science) | `src/components/Interests.tsx` |
| 03 | What I'm Exploring — direction-of-travel table, no fabricated skills | `src/components/Exploring.tsx` |
| 04 | Contact — name / email / message form | `src/components/Contact.tsx` |
| — | Ticker, telemetry rail, footer | `src/components/Footer.tsx` |

## Local preview

```bash
npm install
npm run dev      # http://localhost:5173
```

## Production build

```bash
npm run build    # → dist/index.html + dist/images/
npm run preview  # serves the production build
```

## Deploy

**GitHub Pages (matches the repo name `portfolio`)**

```bash
npm run build
git init # only if this folder is not a repo yet
git add .
git commit -m "minhaj224ict: MD Minhaj portfolio"
git remote add origin https://github.com/osamabinepstien911/minhaj224ict.git
git push -u origin main
```

Then in GitHub → *Settings → Pages → Source: Deploy from a branch → `main` / `root`*.
The site appears at `https://osamabinepstien911.github.io/minhaj224ict/`.
The canonical URL, Open Graph and Twitter tags in `index.html` already point at
`https://osamabinepstien911.github.io/minhaj224ict/` — adjust them if the site moves.

**Fastest path** — run the helper, which rewrites the metadata URLs, builds, commits and
pushes in one go:

```bash
./publish.sh <your-github-username>
```

Any static host works as well (Netlify, Vercel, Cloudflare Pages): the build output is
plain static files — publish the `dist` directory.

## Launching as `minhaj224ict`

1. Create an empty repo named **minhaj224ict** on GitHub (no README, no license — this
   project already has both).
2. Run `./publish.sh` (defaults to `osamabinepstien911`; pass another username to override).
3. Repo → **Settings → Pages → Source: GitHub Actions** (one time only).
4. Every push to `main` now builds and deploys automatically via
   `.github/workflows/deploy.yml`.

## Connecting the contact form

`src/components/Contact.tsx` POSTs `{ name, email, message }` as JSON to the endpoint in
`VITE_CONTACT_ENDPOINT`:

```bash
# .env
VITE_CONTACT_ENDPOINT=https://your-form-backend.example/messages
```

Without an endpoint the form validates the input and copies the message to the visitor's
clipboard, so nothing is ever lost. Replace the three placeholder values under
"Where to reach me" with real contact details before publishing.

## Customising content

Everything identity-related lives in a handful of plain objects:

- `index.html` — title, description, Open Graph/Twitter tags, JSON-LD
- `src/components/About.tsx` — biography + fact table
- `src/components/Interests.tsx` — `ITEMS` array
- `src/components/Exploring.tsx` — `ROWS` array
- `src/components/Footer.tsx` — `TICKER` array and footer copy
- `src/index.css` — palette (`--color-ember`, `--color-void`, …) and typography tokens

## Notes

- Motion respects `prefers-reduced-motion`.
- The black hole is a hand-written canvas (Keplerian accretion disk, gravitational
  lensing, photon ring) — no external services or runtime fetches.
- Images live in `public/images/` and are referenced with relative paths.
