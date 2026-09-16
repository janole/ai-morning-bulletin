import { Inter, Inter_Tight } from "next/font/google";

/**
 * The two faces the Swiss theme is built on.
 *
 * `next/font/google` downloads these at build time and emits them into the app's own
 * static output — there is no request to Google at runtime, which is what makes them
 * usable on a static export with no third-party dependency and no consent question.
 *
 * Both are variable fonts, so the whole weight axis costs one file each.
 *
 * This file belongs to the theme rather than to a surface because `tokens.css` reads
 * `--font-display` and `--font-text` by name. Leave it behind when copying the theme
 * and the tokens still resolve — silently, to the system sans fallback.
 */
export const interTight = Inter_Tight({
    subsets: ["latin"],
    variable: "--font-display",
    display: "swap",
});

export const inter = Inter({
    subsets: ["latin"],
    variable: "--font-text",
    display: "swap",
});

/** Both font variables, for the `className` of the element that scopes them. */
export const fontVariables = `${interTight.variable} ${inter.variable}`;
