import { ImageResponse } from "next/og";

/** The ground and glyph colours of `app/icon.svg`, which these PNGs redraw at size. */
export const ICON_GROUND = "#0a0a0c";
const ICON_INK = "#f4f3f0";

/**
 * The home-screen icon at `size` px, drawn at build time like `og.png`.
 *
 * The same "N" on near-black as the favicon `app/icon.svg`. A home screen wants PNGs: iOS
 * ignores an SVG `apple-touch-icon`, and Chrome's install check asks for 192 and 512 px.
 *
 * - `tile`: a rounded tile with transparent corners, as the favicon is. For a desktop
 *   install, where the icon is shown as drawn.
 * - `apple`: full bleed. iOS rounds the corners itself and paints transparency black.
 * - `maskable`: full bleed with the glyph inside the inner 80% safe zone, because Android
 *   crops a maskable icon to its own shape.
 */
export function appIcon(size: number, shape: "tile" | "apple" | "maskable"): ImageResponse
{
    const glyph = Math.round(size * (shape === "maskable" ? 0.5 : 0.62));

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: ICON_GROUND,
                    borderRadius: shape === "tile" ? Math.round(size * 0.22) : 0,
                }}
            >
                <svg height={glyph} viewBox="8 9 15 14" width={glyph}>
                    <path d="M9 22V10h3.1l7 8.4V10h2.9v12h-3.1l-7-8.4V22H9z" fill={ICON_INK} />
                </svg>
            </div>
        ),
        { width: size, height: size },
    );
}
