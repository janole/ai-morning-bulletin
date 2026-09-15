import type { ReactNode } from "react";

import { assetPath } from "../../site.config";

/**
 * The MDX blocks for variant 2.
 *
 * An article's MDX calls `<PullQuote>`, `<Figure>` and `<Note>` by name, so every
 * variant must supply all three — but each supplies its own. Duplicated from
 * `app/(article)/article-blocks.tsx` on purpose: variants are meant to diverge, and
 * a shared component would make the first design's choices binding on the second.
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

/** The components variant 2 exposes to article MDX. */
export const v2Components = { Figure, Note, PullQuote };
