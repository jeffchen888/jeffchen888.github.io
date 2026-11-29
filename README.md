# jeffchen888.github.io

Source for [jeffchen888.github.io](https://jeffchen888.github.io), the personal site of Jeffrey Chen, Ph.D. student in Computer Science at the University of Virginia.

Built with [Astro](https://astro.build) as a fully static site and deployed to GitHub Pages with GitHub Actions. No analytics, and no third-party requests: fonts are self-hosted.

## Develop

Requires Node.js 22.23.4 or newer, which is Astro 7.4's minimum and is also set in `package.json` `engines`. `.nvmrc` pins **22.23.5**, the version the site is built and verified with locally and in CI. Run `nvm use` to switch to it, and keep it in sync with `node-version` in the deploy workflow.

The system Node on cral01 is currently 22.23.2, which is slightly too old, so Astro refuses to run. Use 22.23.5 instead, from nvm or from the official nodejs.org tarball with its `bin/` first on `PATH`.

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve dist/
npm run check    # type and template diagnostics
```

## Where things live

| Path | Contents |
|---|---|
| `src/data/profile.yaml` | Name, research thesis, role, introduction, bio, interests, research perspective, links |
| `src/data/news.yaml` | Recent updates; `order` sets the position, `[label](url)` makes a link |
| `src/data/experience.yaml` | Research experience and education |
| `src/content/publications/*.yaml` | One file per paper: title, authors, venue badge, links, BibTeX |
| `src/content/projects/*.md` | Featured research: summary, homepage media, and (for internal pages) experiments, results, figures; the Markdown body is the page lead |
| `src/content.config.ts` | Schemas; a missing or mistyped field fails the build |
| `src/styles/global.css` | Design tokens and all styles |
| `src/assets/` | Images optimized at build time (AVIF/WebP, responsive sizes) |
| `public/media/` | Videos and their poster frames, served as-is |
| `public/files/Jeffrey Chen CV.pdf` | The CV, at its long-standing URL |

## Common edits

**Add a publication.** Create `src/content/publications/<slug>.yaml` (copy an existing one). `year` and `order` set its place on `/publications/`; add `selected: <n>` to list it in the homepage Selected Publications.

**Give a paper a project page.** Create `src/content/projects/<slug>.md` with its summary, media and `page` section (see `livepoint.md`), put its media in `src/assets/<slug>/` or `public/media/<slug>/`, then set `project: <slug>` on the publication. Add `featured: <n>` to the project to show it in homepage Featured Research. Set `external: <url>` instead of `page` when the project page lives elsewhere.

**Replace research media.** Media frames keep a fixed aspect ratio (`ratio`, plus an optional `ratioCompact` for phones), so a better video or figure can replace `src` (and `poster`, `width`, `height` for video) without layout changes. Videos should be H.264 MP4 with `+faststart`; take the poster from a representative frame.

**Replace the CV.** Overwrite `public/files/Jeffrey Chen CV.pdf`; keep the file name so existing links keep working. The current file is a temporary placeholder.

## Deploy

`.github/workflows/deploy.yml` builds every push and deploys only `master`. Repository Settings → Pages → Source must be set to **GitHub Actions**.

Old URLs are kept: `/resume` redirects to `/cv/`, `/about/` and `/about.html` redirect to `/`, and the CV PDF stays at `/files/Jeffrey%20Chen%20CV.pdf`.
