import fs from "node:fs";
import path from "node:path";

import { ImageResponse } from "next/og";
import sharp from "sharp";

import { site } from "../site.config";
import { type ArtTopic, storyMotif } from "./(site)/story-art";
import { AI_PILL } from "./ai-label";

const SIZE = { width: 1200, height: 630 };
const PADDING = 64;

/* The dark side of the theme's tokens (`theme/swiss/tokens.css`), which the renderer cannot read. */
const GROUND = "#0a0a0c";
const INK = "#f4f3f0";
const INK_SOFT = "#b9b7b2";
const ACCENT = "#f2542d";

/** Where the drawings' colours are: in the page's stylesheet, which is read as text because the renderer has no CSS. */
const COLOUR_FILE = "app/(site)/story-look.css";

/**
 * The site's display face as one static file. The renderer reads neither the variable font
 * nor the woff2 that `next/font` gives the pages.
 */
const FONT_FILE = "theme/swiss/inter-tight-600.ttf";

const font = fs.readFileSync(path.join(process.cwd(), FONT_FILE));
const colours = fs.readFileSync(path.join(process.cwd(), COLOUR_FILE), "utf8");

/** The most characters a headline may take: what fits four lines at the smallest size. */
const HEADLINE_MAX = 120;

/**
 * What a card shows: the site itself, or the date and headline of an edition or a story.
 * `drawing` is the story drawn beside them: an edition's lead, if it has one. Its `motif` is the
 * one the story stands with elsewhere, when that is not its own.
 */
export type SocialCard = { kind: "site" } | { kind: "news"; date: string; headline: string; drawing?: { topic: ArtTopic; story: string; motif?: number } };

/** A topic's colours: its ground, its second colour, and the ground's hue as small text on black. */
type TopicColours = { ground: string; second: string; mark: string };

/** The row along the foot of the site's card: one drawing per story topic, by its place among the topic's motifs. */
const SITE_DRAWINGS: { topic: ArtTopic; motif: number }[] = [
    { topic: "business", motif: 0 },
    { topic: "security", motif: 1 },
    { topic: "research", motif: 0 },
    { topic: "launch", motif: 1 },
    { topic: "policy", motif: 0 },
    { topic: "coding", motif: 1 },
];

/** A topic's plain shade out of `story-look.css`. Throws when it is not there, so that a renamed rule fails the build. */
export function topicColours(css: string, topic: ArtTopic): TopicColours
{
    const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
    const body = rules.find(([, selector = ""]) => selector.includes(`[data-topic="${topic}"]`) && !selector.includes("data-tone"))?.[2] ?? "";
    const ground = /--ground: (#\w+)/.exec(body)?.[1];
    const second = /--second: (#\w+)/.exec(body)?.[1];
    const mark = /--mark: light-dark\(#\w+, (#\w+)\)/.exec(body)?.[1];

    if (!ground || !second || !mark)
    {
        throw new Error(`${COLOUR_FILE} has no colours for the topic "${topic}"`);
    }

    return { ground, second, mark };
}

/** The headline's size in px. Beside a drawing it has half the card, and the step for 85 characters still fits five lines. */
export function headlineSize(headline: string, beside: boolean): number
{
    const [large, medium, small] = beside ? [74, 64, 54] : [96, 82, 70];

    if (headline.length <= (beside ? 50 : 55))
    {
        return large;
    }

    return headline.length <= 85 ? medium : small;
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

/** A drawing as the lead card's disc shows it, but square: the middle of its field, its colours written in. */
function drawing(topic: ArtTopic, story: string, motif?: number)
{
    const { ground, second } = topicColours(colours, topic);
    const shapes = `<rect width="400" height="220" fill="${ground}"/>${storyMotif(topic, story, motif, true)}`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="90 0 220 220">${shapes}</svg>`
        .replaceAll("var(--ground)", ground)
        .replaceAll("var(--second)", second);

    return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/** The site's card: its name, its tagline, and a row of the drawings. */
function siteCard()
{
    const width = SIZE.width / SITE_DRAWINGS.length;

    return (
        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column", padding: `${PADDING}px ${PADDING}px 0` }}>
                <Pill height={44} />
                <div style={{ marginTop: 44, fontSize: 112, letterSpacing: "-0.045em", lineHeight: 1 }}>{site.name}</div>
                <div style={{ marginTop: 20, fontSize: 34, color: INK_SOFT }}>{site.description}</div>
            </div>
            <div style={{ display: "flex" }}>
                {SITE_DRAWINGS.map(({ topic, motif }) => <img alt="" height={width} key={topic} src={drawing(topic, topic, motif)} width={width} />)}
            </div>
        </div>
    );
}

/** An edition's or a story's card: the words on the left, and the drawing in a disc that runs off the right edge. */
function newsCard({ date, drawing: drawn, headline }: Extract<SocialCard, { kind: "news" }>)
{
    return (
        <div style={{ position: "relative", width: "100%", height: "100%", display: "flex" }}>
            {drawn && <img alt="" height={570} src={drawing(drawn.topic, drawn.story, drawn.motif)} style={{ position: "absolute", top: 30, right: -66, borderRadius: "50%" }} width={570} />}
            <div
                style={{
                    width: drawn ? 740 : "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: PADDING,
                }}
            >
                <div style={{ display: "flex", alignItems: "center" }}>
                    <div style={{ marginRight: 20, fontSize: 36, letterSpacing: "-0.02em" }}>{site.name}</div>
                    <Pill height={42} />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ fontSize: 30, color: drawn ? topicColours(colours, drawn.topic).mark : ACCENT }}>{date}</div>
                    <div
                        style={{
                            marginTop: 18,
                            fontSize: headlineSize(headline, drawn !== undefined),
                            letterSpacing: "-0.035em",
                            lineHeight: 1.02,
                            textWrap: "balance",
                        }}
                    >
                        {fitHeadline(headline)}
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * A 1200 × 630 social card, drawn at build time. Every card comes from this one template, and all
 * carry the AI label inside the picture, so that it is still there when
 * somebody shares the link again without the page around it.
 *
 * The renderer writes full-colour PNGs. A card has a handful of flat colours, so a palette of 256
 * makes the file about two thirds smaller with no difference to see.
 */
export async function socialCard(card: SocialCard): Promise<Response>
{
    const drawn = new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", background: GROUND, color: INK, fontFamily: "Inter Tight" }}>
                {card.kind === "site" ? siteCard() : newsCard(card)}
            </div>
        ),
        { ...SIZE, fonts: [{ name: "Inter Tight", data: font, weight: 600, style: "normal" }] },
    );
    const png = await sharp(await drawn.arrayBuffer()).png({ palette: true, colours: 256, effort: 7 }).toBuffer();

    return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
