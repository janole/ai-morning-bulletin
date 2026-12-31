import fs from "node:fs";
import path from "node:path";

import { ImageResponse } from "next/og";

import { site } from "../site.config";
import { AI_PILL } from "./ai-label";

const SIZE = { width: 1200, height: 630 };
const PADDING = 72;

/* The dark side of the theme's tokens (`theme/swiss/tokens.css`), which the renderer cannot read. */
const GROUND = "#0a0a0c";
const INK = "#f4f3f0";
const INK_SOFT = "#b9b7b2";
const ACCENT = "#f2542d";

/**
 * The site's display face as one static file. The renderer reads neither the variable font
 * nor the woff2 that `next/font` gives the pages.
 */
const FONT_FILE = "theme/swiss/inter-tight-600.ttf";

let font: Buffer | undefined;

/** The most characters a headline may take: what fits four lines at the smallest size. */
const HEADLINE_MAX = 120;

/** What a card shows: the site itself, or one edition's date and headline. */
export type SocialCard = { kind: "site" } | { kind: "edition"; date: string; headline: string };

/** The headline's size in px: three steps, the smallest of which fits 117 characters, the archive's longest, in four lines. */
export function headlineSize(headline: string): number
{
    if (headline.length <= 55)
    {
        return 96;
    }

    return headline.length <= 85 ? 82 : 70;
}

/**
 * The headline cut at a word to `HEADLINE_MAX`, with an ellipsis. The limit is on length
 * because the renderer's `lineClamp` breaks under `textWrap: "balance"`: it cuts headlines
 * that would have fitted.
 */
export function fitHeadline(headline: string): string
{
    if (headline.length <= HEADLINE_MAX)
    {
        return headline;
    }

    return `${headline.slice(0, HEADLINE_MAX).replace(/[\s,;:—–-]*\s\S*$/, "")}…`;
}

/** The EU's "AI generated" pill at `height` px, in the white version meant for dark grounds. */
function Pill({ height }: { height: number })
{
    return (
        <svg height={height} viewBox={AI_PILL.viewBox} width={Math.round(height * AI_PILL.aspect)}>
            <path d={AI_PILL.ground} fill="#fff" />
            {AI_PILL.letters.map((letter) => <path d={letter} fill="#1d1d1b" key={letter} />)}
        </svg>
    );
}

/**
 * A 1200 × 630 social card, drawn at build time. The site's card and the editions' share this
 * one template, and both carry the AI label inside the picture, so that it is still there when
 * somebody shares the link again without the page around it.
 */
export function socialCard(card: SocialCard): ImageResponse
{
    font ??= fs.readFileSync(path.join(process.cwd(), FONT_FILE));

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: PADDING,
                    background: GROUND,
                    color: INK,
                    fontFamily: "Inter Tight",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ fontSize: 36, letterSpacing: "-0.02em" }}>{card.kind === "edition" ? site.name : ""}</div>
                    <Pill height={48} />
                </div>
                {card.kind === "edition"
                    ? (
                        <div style={{ display: "flex", flexDirection: "column" }}>
                            <div style={{ fontSize: 32, color: ACCENT }}>{card.date}</div>
                            <div
                                style={{
                                    marginTop: 20,
                                    fontSize: headlineSize(card.headline),
                                    letterSpacing: "-0.035em",
                                    lineHeight: 1.02,
                                    textWrap: "balance",
                                }}
                            >
                                {fitHeadline(card.headline)}
                            </div>
                        </div>
                    )
                    : (
                        <div style={{ display: "flex", flexDirection: "column" }}>
                            <div style={{ fontSize: 112, letterSpacing: "-0.045em", lineHeight: 1 }}>{site.name}</div>
                            <div style={{ marginTop: 28, fontSize: 36, lineHeight: 1.35, color: INK_SOFT }}>{site.description}</div>
                        </div>
                    )}
            </div>
        ),
        { ...SIZE, fonts: [{ name: "Inter Tight", data: font, weight: 600, style: "normal" }] },
    );
}
