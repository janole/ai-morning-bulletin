import type { ComponentProps, ReactNode } from "react";

import { assetPath } from "../../site.config";
import primitives from "./primitives.module.css";
import styles from "./prose.module.css";

function classes(...values: (string | undefined | false)[]): string
{
    return values.filter(Boolean).join(" ");
}

/** Two square bowls and circular tails: a geometric opening quote, decorative only. */
function QuoteMark({ className }: { className?: string })
{
    return (
        <svg aria-hidden="true" className={className} focusable="false" viewBox="0 0 40 32" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 16A16 16 0 0 1 16 0V6A10 10 0 0 0 6 16H16V32H0Z" />
            <path d="M24 16A16 16 0 0 1 40 0V6A10 10 0 0 0 30 16H40V32H24Z" />
        </svg>
    );
}

/**
 * The MDX blocks for the Swiss variant.
 *
 * Article MDX calls `<PullQuote>`, `<Figure>` and `<Note>` by name, so all three must
 * exist or a page using one fails to render. Each is the same shape as a section
 * heading — a label in the rail, content beside it, a rule above — so the blocks read
 * as part of the page's structure rather than as objects placed on top of it.
 *
 * A pull quote is that same shape with the quote mark in the rail: it shares the
 * structure, the rules and the width of a plain markdown quote and differs only in
 * size, so the two read as one device set louder rather than as two.
 */
export function PullQuote({ children, cite }: { children: ReactNode; cite?: string })
{
    return (
        <figure className={classes(styles.block, styles.quote, styles.pullQuote)}>
            <QuoteMark className={styles.quoteMark} />
            <div className={styles.quoteBody}>
                <blockquote className={styles.pullQuoteText}>{children}</blockquote>
            </div>
            {/* A `figcaption` is only the figure's caption while it is the figure's first
                or last child, so it cannot join the quote inside `quoteBody`; it is placed
                onto the reading column by the grid instead. */}
            {cite && <figcaption className={classes(primitives.label, styles.quoteCite)}>{cite}</figcaption>}
        </figure>
    );
}

/**
 * A plain markdown `>` quote, given the same block shape as a pull quote.
 *
 * Every native attribute is passed through, `cite` above all: it is the URL a quote was
 * taken from and the only machine-readable provenance a markdown quote can carry.
 *
 * The children are wrapped, never inspected. A quote may hold several paragraphs, a
 * nested quote, a list or a link, and flattening it to a string — the tempting way to
 * size the type off its length — would throw all of that away.
 */
export function BlockQuote({ children, className, ...props }: ComponentProps<"blockquote">)
{
    return (
        <blockquote className={classes(styles.block, styles.quote, className)} {...props}>
            <QuoteMark className={styles.quoteMark} />
            <div className={styles.quoteBody}>{children}</div>
        </blockquote>
    );
}

/**
 * An illustration with a caption, numbered in the rail.
 *
 * A plain `<img>`, not `next/image`: the site is a static export with the optimizer
 * off, so the component would emit the same tag behind an API that implies more.
 */
export function Figure({ src, alt, caption, credit }: {
    src: string;
    alt: string;
    caption?: ReactNode;
    credit?: string;
})
{
    return (
        <figure className={classes(styles.block, styles.figure)}>
            <span className={classes(primitives.label, styles.blockLabel, primitives.paren)}>
                Fig.<span className={styles.figureNumber} />
            </span>
            <img className={styles.figureImage} src={src.startsWith("/") ? assetPath(src) : src} alt={alt} />
            {(caption || credit) && (
                <figcaption className={styles.figureCaption}>
                    {caption}
                    {credit && <span className={styles.figureCredit}> {credit}</span>}
                </figcaption>
            )}
        </figure>
    );
}

/** The label a `Note` prints when the author gives none. */
export const NOTE_LABELS = { default: "Note", key: "Key point", caution: "Caution" } as const;

/** An aside set off by rules alone; `kind` decides what the top rule weighs. */
export function Note({ children, label, kind = "default" }: {
    children: ReactNode;
    label?: string;
    kind?: "default" | "key" | "caution";
})
{
    return (
        <aside
            className={classes(
                styles.block,
                styles.note,
                kind === "key" && styles.noteKey,
                kind === "caution" && styles.noteCaution,
            )}
        >
            <span className={classes(primitives.label, styles.blockLabel, primitives.paren)}>{label ?? NOTE_LABELS[kind]}</span>
            <div className={styles.noteBody}>{children}</div>
        </aside>
    );
}

/**
 * The authored blocks alone — the three an article's MDX calls by name.
 *
 * Separate from `swissComponents` because these are safe as a *base* set under any
 * design: a variant that maps its own `PullQuote` replaces them, and one that does not
 * would not have compiled anyway. The element mappings below are not safe that way.
 */
export const swissBlocks = { Figure, Note, PullQuote };

/**
 * The full Swiss MDX mapping — the authored blocks plus the elements the theme styles
 * with a component rather than a rule.
 *
 * Only `blockquote` needs one: the quote mark is an SVG in the rail, which no CSS rule
 * on the element can produce. Everything else MDX emits is still a plain tag styled by
 * `prose.module.css` by element.
 */
export const swissComponents = { ...swissBlocks, blockquote: BlockQuote };
