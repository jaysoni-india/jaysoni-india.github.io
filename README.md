# jaysoni.dev

Personal portfolio of Jay Soni — AI/ML Platform Engineer. Astro (v7) + Tailwind CSS (v4), deployed to GitHub Pages (jaysoni.dev).

## Tooling

This project is managed with [Bun](https://bun.sh).

```bash
bun install          # install deps
bun run dev          # dev server
bun run build        # production build → dist/
bun run preview      # serve dist/ on :4321
```

### Quality gates

```bash
bun run lint         # ESLint (astro + typescript)
bun run lint:astro   # astro check (types)
bun run test         # unit tests (bun test)
bun run e2e:install  # one-time: playwright chromium + system deps
bun run test:e2e     # e2e tests (playwright, builds + previews the site)
```

For e2e locally you can reuse system Chrome instead of downloading chromium:

```bash
PLAYWRIGHT_CHANNEL=chrome bun run test:e2e
```

### Regenerating the recruiter résumé PDF

Edit `src/pages/resume-print.astro`, then:

```bash
bun run build
# with the preview server on :4321:
playwright pdf ...   # or: google-chrome --headless --print-to-pdf=public/resume.pdf
                     #      "http://localhost:4321/resume-print"
npx astro build      # copies public/resume.pdf into dist/
```

## CI/CD

### GitHub Actions (primary — this repo is on GitHub)

`.github/workflows/deploy.yml` runs: **lint → unit tests → e2e tests → build → deploy**.
Deployment to GitHub Pages (jaysoni.dev) happens only when every gate passes.
No extra secrets required (GitHub Pages deploy uses the built-in
`GITHUB_TOKEN` + `id-token` permissions).

### GitLab CI (only if this repo is mirrored on GitLab)

`.gitlab-ci.yml` runs the same: **setup → lint → unit tests → e2e tests →
build → deploy**. It only ever runs on a GitLab-hosted copy — on GitHub,
`.gitlab-ci.yml` is inert. Its deploy job pushes `dist/` to the `gh-pages`
branch and requires a `GITHUB_TOKEN` CI/CD variable with write access to this
repo.

## Structure

```
src/pages/       # routes: /, /about, /resume, /projects, /stats,
                 #         /contact, /work, /book, /resume-print, 404
src/lib/         # data: projects, resume, social links
src/components/  # sidebar, mobile nav, theme toggle, icons, logo
src/content/     # about.md
e2e/             # Playwright e2e specs
test/unit/       # bun unit tests
public/resume.pdf  # generated résumé for recruiters
```
