/**
 * Ambient declaration for esbuild's text loader: styles are imported as
 * strings and concatenated into the plugin stylesheet.
 */

declare module "*.css" {
    const css: string
    export default css
}
