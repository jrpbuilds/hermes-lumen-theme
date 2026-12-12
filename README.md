# Lumen

<div align="center">

<a href="https://www.jrpbuilds.co.uk/projects/lumen/"><img src="https://raw.githubusercontent.com/jrpbuilds/hermes-lumen-theme/main/docs/lumen-banner.webp" alt="Lumen" width="100%"></a>

**A brighter, clearer, more spacious theme for [Hermes Desktop](https://github.com/NousResearch/hermes-agent) — in the native app and the Webapp.**

[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/jrpbuilds/hermes-lumen-theme/ci.yml?branch=main&label=CI)](https://github.com/jrpbuilds/hermes-lumen-theme/actions/workflows/ci.yml)
[![Hermes Desktop](https://img.shields.io/badge/Hermes%20Desktop-theme-6558D9)](https://github.com/NousResearch/hermes-agent)
[![Colors only](<https://img.shields.io/badge/scope-colors%20only%20(no%20font%20overrides)-444>)](README.md#what-it-changes)

</div>

Lumen makes Hermes Desktop easier to scan: clearer surfaces, readable controls
and thoughtfully tuned light and dark palettes, without changing how Hermes
works. The same plugin brightens the Hermes Webapp — the desktop workspace
served in a browser tab (Hermes v0.23.0+).

> Built and tested against Hermes Desktop **v0.23.x** — see
> [COMPATIBILITY.md](./docs/COMPATIBILITY.md) for what that covers and what can
> break on app updates.

## Install

Install the managed Hermes package:

```bash
hermes plugins install jrpbuilds/hermes-lumen-theme
```

Lumen is not in the Hermes catalog, so Hermes will ask you to review and
approve its security scan before installing this custom source.

Restart Hermes Desktop so it materializes the desktop half into
`desktop-plugins/lumen`. The desktop half ships off until you turn it on:
**Capabilities → Plugins → Lumen**, enable the desktop switch. Then pick
**Lumen** in the theme picker (Cmd/Ctrl-K → theme, Appearance settings, or
`/skin`). You can also choose the bundled Lumen workspace layout in the layout
picker.

`hermes plugins enable` does not paint the theme — that switch covers the
agent half, and Lumen has none. The clarity layer activates whenever the Lumen
skin is active and stays inert otherwise.

Theme choice is stored in `ui-preferences.json` in the Hermes home, so the
native app and every Webapp tab on that computer share it.

After a future release, update it with:

```bash
hermes plugins update lumen
```

Managed Lumen installs use the release-only `stable` branch. If you installed
an earlier managed copy while it tracked `main`, reinstall it after the
repository default changes so later `hermes plugins update lumen` commands
stay on the stable channel.

### Webapp (including headless hosts)

The same install lands in the host's `desktop-plugins/` folder. On a headless
host, turn the Webapp on and open it:

```bash
hermes config set webapp.enabled true
hermes gateway restart
hermes webapp
```

Enable the desktop switch if needed, then pick Lumen. No native app is
required.

### Checkout / development

From a checkout, build and sync with:

```bash
./install.sh
```

A release install without Node (curl the tagged `install.sh`) is documented in
[DEVELOPMENT.md](./docs/DEVELOPMENT.md).

## What it changes

- **Clearer visual hierarchy** — tuned palettes, terminal ANSI colours and
  stronger text contrast at the app's own native scale.
- **Better dense-work surfaces** — refined sessions and Bots panels, sidebar
  search, controls and capability pages.
- **At home in the redesign** — the new desktop shell's brand accents, chrome
  hovers and page cards follow Lumen's palette in both modes.
- **Useful interaction polish** — visible focus states, better dropdowns and a
  full clickable area for sidebar search.
- **A ready-to-use workspace** — a Lumen layout in the layout picker for
  sessions, terminal, workspace, files and review.

<p align="center">
  <img
    src="https://www.jrpbuilds.co.uk/images/projects/lumen/screenshots/bot-session-dark.webp"
    alt="Lumen Bots view in Hermes Desktop"
    width="49%"
  />
  <img
    src="https://www.jrpbuilds.co.uk/images/projects/lumen/screenshots/kanban-dark.webp"
    alt="Lumen Kanban board in Hermes Desktop"
    width="49%"
  />
</p>

See [more screenshots on the Lumen website](https://www.jrpbuilds.co.uk/projects/lumen/#screenshots).

## License

MIT — see [LICENSE](./LICENSE) and [THIRD_PARTY_NOTICES.md](./docs/THIRD_PARTY_NOTICES.md).
