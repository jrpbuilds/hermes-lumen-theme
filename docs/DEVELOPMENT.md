# Development

Everything a maintainer needs that isn't user-facing. For what can break on
Hermes Desktop updates, see [COMPATIBILITY.md](./COMPATIBILITY.md).

## Prerequisites

- Node >= 22.22.2, npm (as pinned by `engines` in `package.json`)
- A Hermes Desktop install to test against (`~/.hermes` by default; override
  with `HERMES_HOME`)

## Install options

The README shows the primary managed path. Release-download flags, checkout
sync, and the agent-enable caveat are documented here.

`hermes plugins install jrpbuilds/hermes-lumen-theme` is the consumer install:
it clones into `~/.hermes/plugins/lumen` from `plugin.yaml`'s `name:`, and the
desktop-half reconcile materializes `desktop/` into
`desktop-plugins/lumen` with a package marker. That leaves the desktop plugin
**off** until the desktop switch on the Plugins page is turned on.
`hermes plugins enable` alone does not paint the theme — Lumen has no agent
half. After a release, consumers update with `hermes plugins update lumen`
(managed installs track the release-only `stable` branch).

From a checkout, `./install.sh` builds and syncs into `desktop-plugins/lumen`
(no package marker — already on). It requires Node >= 22.22.2; `--no-build`
instead installs the committed artifact:

```bash
./install.sh
./install.sh --no-build
./install.sh --dir PATH
```

After a release tag is published, the standalone `install.sh` downloads that
release's committed `desktop/plugin.js` and installs it into
`$HERMES_HOME/desktop-plugins/lumen` (or `~/.hermes/desktop-plugins/lumen`
when `HERMES_HOME` is unset). It needs only `curl`, not Node or a checkout.
Download the script and run it (piped-in execution accepts the same flags).
Override the complete destination with either `--dir PATH` or
`LUMEN_INSTALL_DIR`:

```bash
curl -fsSL https://raw.githubusercontent.com/jrpbuilds/hermes-lumen-theme/main/install.sh -o /tmp/lumen-install.sh
bash /tmp/lumen-install.sh --dir PATH
LUMEN_INSTALL_DIR=PATH bash /tmp/lumen-install.sh
```

A headless host does not need the native app: enable the Webapp, run
`hermes webapp`, and the same `desktop-plugins/lumen` folder is what the tab
loads.

Do not symlink `plugin.js` into that folder. The Webapp reader refuses a
linked entry file.

## Getting started

```
npm install
npm run dev     # build --watch, synced into ~/.hermes/desktop-plugins/lumen
```

Hermes Desktop watches that file and hot-reloads the plugin on save, so
edits to `src/` appear in the running app within a couple of seconds. The
Webapp's file watch does not fire. After a save, run Command palette →
Reload desktop plugins in the Webapp tab. The visible-tab poll only picks up
new and removed plugin folders, not edits to one that is already loaded.

## Project structure

| Path                    | What it is                                                                          |
| ----------------------- | ----------------------------------------------------------------------------------- |
| `src/plugin.ts`         | Entry: registers theme + layout, injects the clarity-layer stylesheet               |
| `src/theme.ts`          | The `DesktopTheme` contribution (palette selection + typography)                    |
| `src/palettes.ts`       | Light/dark color sets and terminal ANSI palettes — single source of truth for color |
| `src/lumen-layout.ts`   | The workspace layout tree contributed to the `layouts` area                         |
| `src/behaviors/`        | DOM behaviors (sidebar search focus and section glyph injection)                    |
| `src/styles/tokens.css` | Design tokens; every value scoped to `[data-hermes-theme='lumen']`                  |
| `src/styles/*.css`      | Per-surface clarity layer (sidebar, forms, Bots, Kanban feed, …)                    |
| `src/types/`            | Vendored mirrors of the app's plugin/theme/layout contracts                         |
| `test/`                 | Vitest suites (see below)                                                           |
| `scripts/`              | build / sync / check-artifact plumbing                                              |

## Scripts

| Script           | What it does                                                              |
| ---------------- | ------------------------------------------------------------------------- |
| `./install.sh`   | Build + install in one step (see Install options above for flags)         |
| `npm run build`  | Bundle `src/` into the committed `desktop/plugin.js`                      |
| `npm run dev`    | `build --watch`, copying each build into the install dir                  |
| `npm run format` | Prettier-write the repo (artifact + lockfile are ignored)                 |
| `npm run sync`   | Copy the committed artifact into the install dir                          |
| `npm run check`  | format + lint + typecheck + tests + artifact-parity gate                  |
| `npm run test`   | Vitest (palette, layout, WCAG contrast, sidebar/Bots behaviors, artifact) |

## Why a committed build artifact

Hermes Desktop and the Webapp evaluate a desktop plugin as a single
self-contained ES module that may only import `@hermes/plugin-sdk` and
`react*` — so multi-file sources require bundling. Committing the built
`desktop/plugin.js` means `./install.sh` and the Webapp's desktop-plugin
install can use this repo with no build step on the consumer side;
`scripts/check-artifact.mjs` (run by `npm run check` and CI) fails if the
committed artifact drifts from `src/`.

## Checks and tests

`npm run check` runs the full gate used by CI:

- **format** — Prettier parity across the repo. `desktop/plugin.js` and
  `package-lock.json` are ignored (reformatting the artifact would break
  byte parity with esbuild's output).
- **lint** — ESLint with the Hermes workspace's shared rule set, so source
  style stays consistent with the app this plugin targets.
- **typecheck** — `tsc --noEmit` in strict mode against the vendored
  contracts in `src/types/`.
- **test** — ten Vitest suites:
    - `palettes.test.ts` — full-palette contract and no built-in-name collision
    - `contrast.test.ts` — WCAG floors for core and meta text in both modes
    - `lumen-layout.test.ts` — the layout tree satisfies the app's validator
    - `sidebar-search.test.ts` — the search focus behavior, under jsdom
    - `bots-sidebar.test.ts` — Bots pane selector contracts, under jsdom
    - `section-glyphs.test.ts` — localized sessions section glyphs, under jsdom
    - `plugin.test.ts` — entry-point registration and optional-layer containment
    - `build.test.ts` — sanity markers on the committed artifact
    - `theme-contracts.test.ts` — Lumen-only CSS scoping, representative
      sidebar/composer/Kanban/capabilities selector fixtures, and unreleased
      package/changelog version parity. This is a fast compatibility guard,
      not a rendered-pixel or real Hermes Desktop test.
    - `package.test.ts` — managed package identity (`plugin.yaml` ↔ package
      version), the Desktop plugin half, and README phrases for the managed
      install / update path plus the enable caveat.
- **artifact parity** — the committed `desktop/plugin.js` must byte-match a fresh
  build; rebuild and re-commit after any `src/` change.

## Updating against a new Hermes Desktop

1. Bump a dev install (`npm run dev`) against the new Hermes build.
2. Walk the fragile-anchor checklist and surface order in
   [COMPATIBILITY.md](./COMPATIBILITY.md), light **and** dark.
3. Refresh the vendored type mirrors and the built-ins fixture if the app's
   contracts changed (see the mirror table there).
4. Update the "Validated against" line at the top of that doc.

## Release

There is no release automation. Cut a release by hand:

1. Land the version bump as a complete `## [x.y.z]` section at the top of
   `CHANGELOG.md` (no open Unreleased block — the version-parity test requires
   `package.json`'s version to equal the topmost undated heading). Bump
   `package.json` / lock, `plugin.yaml`, and pin `install.sh`'s `ARTIFACT_URL`
   to the new tag. Rebuild `desktop/plugin.js` so artifact parity holds.
2. Run `npm run check`.
3. Commit the prep, then create an annotated tag `vX.Y.Z` whose message
   summarizes the release.
4. Push `main` and the tag.
5. Create a GitHub Release from the changelog section:
   `gh release create vX.Y.Z --title "Lumen X.Y.Z" --notes-file …`
6. Fast-forward the local `stable` branch to the new tag and push it, so the
   managed-update channel stays on the release line.

Do not force-push, amend older tags, or invent new release automation.
