import type { ReactNode } from "react";

import { assetPath } from "../../site.config";

/**
 * The MDX blocks for the Swiss variant.
 *
 * Article MDX calls `<PullQuote>`, `<Figure>` and `<Note>` by name, so all three must
 * exist or a page using one fails to render. Placeholder implementations, pending the
 * design pass — in this idiom they should be built from rules and labels, not tinted
 * panels or rounded cards.
 */
export function PullQuote({ children, cite }: { children: ReactNode; cite?: string })
{
    return (
        <figure>
            <blockquote>{children}</blockquote>
            {cite && <figcaption>{cite}</figcaption>}
        </figure>
    );
}

export function Figure({ src, alt, caption, credit }: {
    src: string;
    alt: string;
    caption?: ReactNode;
    credit?: string;
})
{
    return (
        <figure>
            <img src={src.startsWith("/") ? assetPath(src) : src} alt={alt} style={{ width: "100%" }} />
            {(caption || credit) && <figcaption>{caption} {credit}</figcaption>}
        </figure>
    );
}

export function Note({ children, label }: { children: ReactNode; label?: string; kind?: string })
{
    return (
        <aside>
            {label && <strong>{label}</strong>}
            {children}
        </aside>
    );
}

/** The components the Swiss variant exposes to article MDX. */
export const swissComponents = { Figure, Note, PullQuote };
