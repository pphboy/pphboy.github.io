# PiDone website

English and Simplified Chinese product site for PiDone. The target location is
https://pphboy.github.io/pidone/ (English) and https://pphboy.github.io/pidone/zh/
(Simplified Chinese). This repository change does not push to `main` or publish the
site; the URLs become live only after an authorized Pages deployment.

The recorded [PiDone product repository](https://github.com/pphboy/pi-done) is separate; access requires appropriate permission and public availability is unverified.
See [SOURCES.md](SOURCES.md) for the inspected revisions, documentation, and release checks. Do not add download links or release claims without verifying them first.

## Development

Use Node.js 22+ and pnpm 10.29.2. From this directory:

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm preview
```

Development defaults to http://localhost:5173/pidone/; preview defaults to
http://localhost:4173/pidone/. Edit Markdown in `docs/` and the VitePress
configuration under `docs/.vitepress/`. English is the root locale; corresponding
Chinese pages live under `docs/zh/`. Keep both versions in sync. Use relative Markdown links for documents and root-relative asset links (for example `/screenshots/board.png`); VitePress adds the `/pidone/` base. Custom Vue components must use `withBase` for local URLs. The official logo is
`docs/public/logo.png`.

The task demo is a client-side simulation. Keep it explicitly labelled, never call
the PiDone CLI or a model, and never read real projects or local data from the
website.

## Tests

Run the checks before publishing:

```bash
pnpm test:content
pnpm test:deploy
pnpm build
pnpm test:content --built

```

`test:content` verifies both locales, links, and assets. `--built` also checks the generated site. `test:deploy` runs the shared publisher regression suite in temporary local Git repositories; it does not connect to the real `gh-pages` or GitHub.

For browser checks, start `pnpm preview --host 127.0.0.1` in one terminal. The test uses an existing Playwright installation (not a website runtime dependency). Install Playwright and its Chromium browser in a separate test directory if needed. For example, using POSIX shell syntax:

```sh
# Change this to the actual installed Playwright package directory.
PLAYWRIGHT_PATH=/path/to/node_modules/playwright \
BASE_URL=http://127.0.0.1:4173/pidone/ \
SCREENSHOT_DIR=/tmp/pidone-browser-check \
pnpm test:browser
```

This exercises the homepage simulation, lifecycle stages, navigation, search, real clipboard content, and responsive layouts. It writes screenshots outside the website build. Generated output, VitePress cache, and dependencies are ignored; never commit them.

## Build and deployment

Source: `main/pidone/`. Output: `docs/.vitepress/dist/`. Destination:
`gh-pages/pidone/`. The VitePress base is `/pidone/`.

The independent [workflow](../.github/workflows/pidone.yml) runs on changes under
`pidone/**`, the shared publisher and its tests, and the workflow file itself. Pull
requests install locked dependencies, run content/deployment checks, and build
without publishing. Pushes to `main` and manual runs on `main` build the same way,
then replace only `gh-pages/pidone/`. The workflow confirms the existing Pages source
is the branch-based `gh-pages` / configuration before publishing, explicitly requests
a Pages build because a `GITHUB_TOKEN` push does not trigger one, and waits for that
build. It never changes Pages settings.

To publish a reviewed local build with your existing Git credentials:

```bash
pnpm build
pnpm deploy
```

The shared publisher clones `gh-pages` into a temporary directory, replaces only the
`pidone/` subtree, rejects changes outside its scope, and refuses a missing build,
dirty checkout, wrong branch, or non-independent checkout. It uses a normal
non-force push and re-applies the owned subtree on the latest branch for up to three
attempts, so concurrent blog or Piwork publications are retained. The blog deployer
preserves `piwork/`, `pidone/`, `CNAME`, `.nojekyll`, and Git metadata.

Simultaneous Piwork and PiDone workflows publish independently through this scoped
publisher. Do not manually force-push `gh-pages`; the blog and both products share
that branch.

Run the deployment isolation tests without network access:

```bash
pnpm test:deploy
```

## Rollback

Revert the offending `main` commit (or restore the previous `pidone/` source) and let
the PiDone workflow rebuild and republish only `pidone/`. Re-running a failed job is
safe because an unchanged subtree produces no new commit. If a build itself is
broken, revert the site change rather than hand-editing or force-pushing `gh-pages`;
Piwork, the blog, `CNAME`, and `.nojekyll` must remain intact.

## Evidence and source records

[SOURCES.md](SOURCES.md) records the product facts and limitations. Product screenshots in `docs/public/screenshots/` have a separate [provenance record](screenshots.md); they use isolated synthetic test data, not live customer projects or model runs. Generate website viewport screenshots with `test:browser` and retain them with the delivery evidence outside the tracked website files. Keep every screenshot free of private project names, credentials, and local session data.
