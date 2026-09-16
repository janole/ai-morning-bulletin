import type { ReactNode } from "react";

import { assetPath } from "../../site.config";
import primitives from "../../theme/swiss/primitives.module.css";
import styles from "./swiss.module.css";

function classes(...values: (string | undefined | false)[]): string
{
    return values.filter(Boolean).join(" ");
}

/**
 * The MDX blocks for the Swiss variant.
 *
 * Article MDX calls `<PullQuote>`, `<Figure>` and `<Note>` by name, so all three must
 * exist or a page using one fails to render. Each is the same shape as a section
 * heading — a label in the rail, content beside it, a rule above — so the blocks read
 * as part of the page's structure rather than as objects placed on top of it.
 */
export function PullQuote({ children, cite }: { children: ReactNode; cite?: string })
{
    return (
        <figure className={classes(styles.block, styles.pullQuote)}>
            {cite && (
                <figcaption className={classes(primitives.label, styles.blockLabel, primitives.paren)}>{cite}</figcaption>
            )}
            <blockquote className={styles.pullQuoteText}>{children}</blockquote>
        </figure>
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

const NOTE_LABELS = { default: "Note", key: "Key point", caution: "Caution" } as const;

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

/** The components the Swiss variant exposes to article MDX. */
export const swissComponents = { Figure, Note, PullQuote };
