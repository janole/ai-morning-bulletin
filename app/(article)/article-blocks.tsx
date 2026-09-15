import type { ReactNode } from "react";

import { assetPath } from "../../site.config";
import layout from "./article.module.css";
import blocks from "./article-blocks.module.css";

/** Opt a block out of the text column and into one of the article grid's wider tracks. */
type Width = "text" | "wide" | "full";

function widthClass(width: Width): string | undefined
{
    return width === "wide" ? layout.wide : width === "full" ? layout.full : undefined;
}

function classes(...values: (string | undefined | false)[]): string
{
    return values.filter(Boolean).join(" ");
}

/**
 * A display quote lifted out of the flow.
 *
 * For emphasis, not attribution — a `>` blockquote is still the right element for
 * quoting a source in line, and the two are styled so they do not compete.
 */
export function PullQuote({ children, cite, width = "wide" }: { children: ReactNode; cite?: string; width?: Width })
{
    return (
        <figure className={classes(blocks.pullQuote, widthClass(width))}>
            <blockquote className={blocks.pullQuoteText}>{children}</blockquote>
            {cite && <figcaption className={blocks.pullQuoteCite}>{cite}</figcaption>}
        </figure>
    );
}

/**
 * An illustration with a caption.
 *
 * A plain `<img>`, not `next/image`: the site is a static export with the optimizer
 * off, so the component would emit the same tag behind an API that implies more.
 */
export function Figure({ src, alt, caption, credit, width = "wide" }: {
    src: string;
    alt: string;
    caption?: ReactNode;
    credit?: string;
    width?: Width;
})
{
    return (
        <figure className={classes(blocks.figure, widthClass(width))}>
            <img className={blocks.figureFrame} src={src.startsWith("/") ? assetPath(src) : src} alt={alt} />
            {(caption || credit) && (
                <figcaption className={blocks.figureCaption}>
                    {caption}
                    {credit && <span className={blocks.figureCredit}> {credit}</span>}
                </figcaption>
            )}
        </figure>
    );
}

/** A set-off panel for an aside, a definition, or the claim the piece turns on. */
export function Note({ children, label, kind = "default", width = "text" }: {
    children: ReactNode;
    label?: string;
    kind?: "default" | "key" | "caution";
    width?: Width;
})
{
    return (
        <aside
            className={classes(
                blocks.note,
                kind === "key" && blocks.noteKey,
                kind === "caution" && blocks.noteCaution,
                widthClass(width),
            )}
        >
            {label && <span className={blocks.noteLabel}>{label}</span>}
            {children}
        </aside>
    );
}

/** The components an article's MDX can use without importing anything. */
export const articleComponents = { Figure, Note, PullQuote };
