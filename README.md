# dongilbert.net

A simple, dark-themed static site. No framework — just Markdown posts
converted to HTML by a small Node build script.

## Layout

- `posts/` — current blog posts (Markdown, deployed to the site)
- `about.md` — the About page source
- `archive/` — old posts from 2013–2014 (from the `master` branch's `_posts/`),
  browsable on GitHub only, not deployed
- `templates/` — HTML templates (`{{PLACEHOLDER}}` substitution, no templating engine)
- `css/style.css` — the dark theme
- `build.js` — renders everything into `_site/`
- `.github/workflows/deploy.yml` — builds and deploys to GitHub Pages on push to `main`

## Local development

```sh
npm install
npm run build   # renders _site/
npm run serve   # builds and serves http://localhost:8000
```

## Post format

Posts live in `posts/` as `YYYY-MM-DD_slug.md` with front matter:

```markdown
---
title: Post title
date: YYYY-MM-DD
---

Body in Markdown (GFM enabled).
```