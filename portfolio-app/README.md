# Meet Kothari — personal site

Three pages and the posts inside one of them:

- **/** — who I am, right now, where I’ve worked, selected work, a taste of the other pages
- **/after-hours** — the best of what I build outside work
- **/ledger** — The Ledger, my writing; each post lives at **/ledger/&lt;slug&gt;**

React 18 + TypeScript + Vite. No router library, no UI framework, no backend.

## Run it

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # -> dist/
    npm run preview    # serve the build locally

## Where things live

    src/
      content/          ← all copy and data. Edit here first.
        site.ts         name, tagline, right now, selected work, toolkit, links
        experience.ts   companies, roles and bullets (dates as 'YYYY-MM')
        builds.ts       After hours builds + what's on the workbench
        ledger.ts       The Ledger: entries and their bodies
      pages/            Home, Builds, Ledger, Post, NotFound
      components/       Nav, Footer, Clock, CompanyEntry, Invite, Demos
      lib/router.tsx    the 40-line router
      styles/           tokens.css (colors, fonts) · site.css (everything visible)

## Common edits

- **Publish a post** — in `content/ledger.ts`, give the entry a `body`, a `date`, and set
  `published: true`. Unpublished posts with a body are readable while running `npm run dev`
  and show as “coming soon” on the live site.
- **Add a build** — append to `builds` in `content/builds.ts`. Keep it to the best two or three.
- **Change “Right now”** — `rightNow` in `content/site.ts`.
- **Resume** — replace `public/Meet-Kothari-Resume.pdf`, or set `VITE_RESUME_URL`.

## Theme

Light/dark is one attribute on `<html>` (`data-theme="dark"`), set by `src/hooks/useTheme.ts`
and remembered per visitor. Dark values live at the bottom of `src/styles/tokens.css`.

## Deploy

Static build: build command `npm run build`, publish `dist`. The site uses real paths
(`/ledger`), so the host must send unknown paths to `index.html`:

- **Netlify** — create `public/_redirects` containing the one line `/*  /index.html  200`.
- **Vercel** — `vercel.json` already does it.
- **Cloudflare Pages** — works out of the box.
- **GitHub Pages** — copy `dist/index.html` to `dist/404.html` after building, and add
  `base: '/<repo-name>/'` to `vite.config.ts`.
