# Finish installing Lumen

Restart Hermes Desktop (or reload desktop plugins in the Webapp) so Hermes can
materialize Lumen's `desktop/` package half into
`~/.hermes/desktop-plugins/lumen`.

The desktop half ships off until you turn it on: open **Capabilities → Plugins**,
find **Lumen**, and enable the desktop switch. Then pick **Lumen** in the theme
picker (Cmd/Ctrl-K → theme, Appearance settings, or `/skin`).

`hermes plugins enable lumen` alone does not paint the theme — that switch
only covers the agent half, and Lumen has none.

## Migrating from the curl installer

If you previously installed Lumen with `curl`, first move the old standalone
copy out of the way. Hermes intentionally will not overwrite a marker-less
Desktop plugin folder with a managed package.

```bash
mv ~/.hermes/desktop-plugins/lumen ~/.hermes/desktop-plugins/lumen.legacy
```

Then restart Hermes Desktop, enable the desktop switch, and choose **Lumen**
in the theme picker.
