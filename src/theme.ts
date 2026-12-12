/**
 * The theme contribution. This object is what the app validates
 * (`isValidTheme`) and paints with (`applyTheme`); everything visual beyond
 * the palette lives in the clarity layer (src/styles/).
 */

import { DARK, DARK_TERMINAL, LIGHT, LIGHT_TERMINAL } from "./palettes"
import type { DesktopTheme } from "./types/desktop-theme"

export const THEME_NAME = "lumen"

export const theme: DesktopTheme = {
    name: THEME_NAME,
    label: "Lumen",
    description: "A brighter, clearer, more spacious Hermes",

    // Colors only: no typography, no scale knobs, no font pins anywhere in
    // the clarity layer — the app renders its own stock faces (system UI
    // sans, JetBrains-Mono-first mono, the redesign's Mona Sans/Oswald).
    colors: LIGHT,
    darkColors: DARK,

    terminal: LIGHT_TERMINAL,
    darkTerminal: DARK_TERMINAL,
}
