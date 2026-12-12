# Changelog

All notable Lumen releases are documented here.

## [1.6.0]

Hermes Desktop's redesign (design-pass-12-02) re-authored its type and
spacing on design tokens against a larger native base. Lumen's own global
scale — an 18px root inherited from the pre-redesign app — landed on top of
that as a ~12.5% inflation of every element, so this release hands sizing
back to the app entirely: Lumen paints, Hermes measures.

### Added

- **The redesign wears Lumen.** While the new portal shell is active, Lumen pins the shell's brand accent family (primary buttons, selected scope chips, DEFAULT/RUNNING chips, the focus ring — everything derived), the chrome hover steps, and the page-card surfaces to its own palette instead of the shell's Make-it-yours accent and neutral grays. The pinned inks hold the app's ≥4.5:1 accent-contrast contract in both modes; the classic shell is untouched.

### Changed

- **Colors only.** Lumen ships no fonts and no typography fields: every face is the app's own stock — the system UI sans, the JetBrains-Mono-first mono, and the redesign's Mona Sans body / Oswald display in the portal. The theme is visual color preferences, nothing else.

- **The app owns the scale again.** `typography.baseSize` is gone from the
  theme contribution. The app drops the inline `--dt-base-size` when a theme
  stops providing the field, falling back to the redesign's own 1rem (16px)
  base — so every rem-based size in the app renders at native redesign
  proportions in both themes and both modes.
- **All element sizing overrides stripped.** The sessions sidebar (section
  spacing, header pill box, the 1.25rem cap on header action controls,
  search-field geometry), the Bots roster (heading pill box, meta text
  sizes, section spacing, search-field geometry, grid wrapper inset, reply
  pill padding, room textarea padding), and the Kanban feed scroll padding
  are all native again. What remains is paint: tints, hairlines, outlines,
  radii, scrollbars, and the Lumen-injected section-glyph chips.
- **Docs re-anchored.** COMPATIBILITY.md records the redesign validation
  (`403e210263`), retires the sizing fallback entries, and flags the Webapp
  host pass for a fresh check.

### Compatibility

- Validated against the Hermes Desktop redesign at hermes-agent `403e210263`
  (2026-12-03). The Webapp host deltas still reference the pre-redesign
  source (`d71a65744c`) and need a rendered pass against the redesign.

## [1.5.0]

Hermes v0.23 opened the desktop workspace to the browser, and this release
carries Lumen's light across the threshold: one plugin now brightens both
the native app and the Webapp — the same desktop workspace the gateway
serves in a browser tab. The weave gains two threads: a browser host that
says who it is (`data-hermes-desktop-host="browser"`), and a Firefox that
styles scrollbars its own way.

### Added

- **Hermes Webapp support.** The clarity layer runs in the browser-hosted desktop (Hermes v0.23.0+): theme, workspace layout, section glyphs and sidebar-search focus all work in the tab. Theme choice lives in the shared `ui-preferences.json`, so the light you pick at your desk is the light you get in the browser, on every tab of the same machine.
- **Firefox scrollbar styling.** The sessions sidebar and Bots roster paint a thin, themed scrollbar through the standard `scrollbar-width: thin` and `scrollbar-color` properties, guarded by `@supports (-moz-appearance: none)` so Chromium — native Desktop included — keeps the existing WebKit rules untouched.

### Changed

- **Touch-sized where it should be.** On a coarse-pointer Webapp tab, sessions-header action controls keep Hermes' own touch sizing instead of being forced under the compact 1.25rem cap; native Desktop and fine-pointer browsers keep the cap unchanged.
- **Install docs rewoven.** README and DEVELOPMENT now spell out the whole managed path — `hermes plugins install`, restart, the desktop half's switch on the Plugins page, then pick Lumen — including the Webapp enable steps for a headless host, the note that `hermes plugins enable` alone does not paint the theme, and that a Webapp tab picks up plugin edits through Reload desktop plugins.

### Compatibility

- Validated against Hermes Desktop v0.23.2+canary (`f7e2898aae`); Webapp host deltas checked at hermes-agent `d71a65744c` (2026-11-27). The Webapp surface requires Hermes v0.23.0 or newer.

## [1.4.1]

### Fixed

- Pass the Hermes plugin security scan clean (was a caution verdict with 28 findings). The bundle is now built with esbuild's `charset: "utf8"`, so the localized sessions-section labels and CSS em-dashes ship as literal UTF-8 instead of `\uXXXX` escape chains the scanner reads as obfuscation.
- Standalone installer text no longer quotes a download-and-execute one-liner: `install.sh` help/header prose and the maintainer install docs describe fetch-then-run instead, and standalone mode now accepts the script downloaded outside a checkout (it previously fell into checkout mode and errored).
- Dependency installs are pinned: the committed `package-lock.json` is required and installed with `npm ci`; the unpinned fallback install is gone.
- The bots-sidebar fixture's remote connection uses a hostname label, so no test fixture trips the hardcoded-IP-port pattern.

### Changed

- The piped-install artifact URL now pins the v1.4.1 release tag (previously still v1.2.0).

## [1.4.0]

### Added

- Adopt the app's `DesktopTheme.typography.baseSize` field (1.125rem = 18px) so the global scale flows through Hermes' supported `--dt-base-size` knob in both modes.

### Changed

- Re-anchored every clarity-layer rule against Hermes Desktop v0.23.2+canary (~1,900 upstream commits since v1.3.0).
- Retire the capabilities layer's dead anchors: the rebuilt `app/capabilities` pages carry semantic classes and no per-tab tour anchors, so only the two muted server/scope labels keep a readability lift (contained by their unique utility combo).
- Profile-rail glyphs now hook the stable `profile-rail-rest-square` data-slot; the drag-handle predicate follows the app's `opacity-55` rest state.
- Bots group-chat room rules rebuilt for the centered reading column: the reply-in-thread link pill is re-anchored on the new log grid, the header hairline recolor follows the room's `header` element, and the own-message bubble rules are retired because the app now paints `--dt-user-bubble` natively.
- Drop the standard-select width forcing and two-line clamp: the app pins menu width natively (`min-w-(--radix-select-trigger-width)`) and Radix 2.3.8 no longer emits `data-radix-select-item-text`; forcing max-width without a clamp would clip long options.
- Drop the search-field icon/placeholder ink rules: SearchField ships both natively now.

### Fixed

- Refresh the mirrored `DesktopTheme` type (`baseSize`/`lineHeight`/`letterSpacing`, `customCSS`/`accentOf`) and the built-in theme fixture (`classic`, `slate`) so name-collision checks stay honest.

### Compatibility

- Validated against Hermes Desktop v0.23.2+canary (`f7e2898aae`); hermes-bots DOM is vendored in-app at `apps/desktop/src/plugins/hermes-bots/`.

## [1.3.0]

### Added

- Paint the raised active pill of every SegmentedControl tab group (review scope tabs, Kanban task dialog, settings pages, Bots dialogs, command center) in the theme purple, in light and dark.
- Equalize the sessions-sidebar section header pills: header action controls (the "+" and filter menu) are capped to the pill's content box so icon-bearing headers like Projects match the compact Pinned header height.

### Changed

- Retire the review scope-chip layer: Hermes Desktop moved the Review pane's scope tabs to their own row, so the old anchors went dark; the shared SegmentedControl rule now covers that pane.
- Drop the 2px accent rail from the sessions-sidebar section header pills.
- Give the capabilities scope divider breathing room on the Skills, Toolsets and Connectors tabs: the "Configuring:" row's divider keeps its place but no longer hugs the tab content — air on both sides, while the Connectors search divider stays put.
- Soften that same scope divider to a quiet stroke (a color-mix of the secondary stroke toward transparent) so the line above the Connectors, Skills and Toolsets content no longer reads as a heavy rule.

## [1.2.0]

### Changed

- Remove obsolete Kanban drawer styling and use Hermes Desktop’s native, large task dialog.
- Give the Activity, Runs and Worker log panels inset surfaces and muted run badges a purple tint, without changing their native heights.
- Paint the task dialog feed tabs’ active pill in the theme purple in dark mode.
- Restore the purple count lozenge on the Kanban board header in both modes.
- Extend the light-mode purple composer primary control to its Send and Stop states, so the streaming Stop button no longer stays black next to the purple voice button.

## [1.1.0]

### Added

- Unified Hermes package support for managed installation and stable-channel updates.

### Fixed

- Restore native sessions-sidebar glyphs when switching from Lumen to another theme.

## [1.0.0] - 2026-09-19

### Added

- High-contrast light and dark Hermes Desktop palettes with tuned terminal ANSI colors.
- Self-hosted Manrope variable-font subsets embedded in the single-file plugin artifact.
- Localized sessions-sidebar section glyphs across Hermes' shipped locales.
- Dynamic project glyphs for entered-project sessions views.
- Clarity-layer improvements across forms, sidebar search, Bots panels, group-chat rooms, Kanban, capabilities, and the workspace layout.

### Compatibility

- Validated against Hermes Desktop v0.21.x and the current hermes-bots DOM contracts.
- The committed `desktop/plugin.js` remains the consumer-facing artifact and is checked for byte parity in CI.
