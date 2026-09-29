import type { ComponentProps } from "react";

import bands from "../../theme/swiss/bands.module.css";
import primitives from "../../theme/swiss/primitives.module.css";
import styles from "./bulletin.module.css";

/** An edition's dateline and news headline, without rewriting the imported MDX. */
export function BulletinHeading({ date, headline, children, className, ...props }: ComponentProps<"h1"> & {
    date?: unknown;
    headline?: unknown;
})
{
    const iso = typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined;
    const parsed = iso ? new Date(`${iso}T00:00:00Z`) : undefined;

    if (!parsed || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date || typeof headline !== "string" || !headline.trim())
    {
        return <h1 {...props} className={className}>{children}</h1>;
    }

    const format = (length: "long" | "short") => new Intl.DateTimeFormat("en-GB", {
        weekday: length,
        day: "numeric",
        month: length,
        year: "numeric",
        timeZone: "UTC",
    }).format(parsed);

    // Both forms are rendered and CSS shows one: the long date is 270px of tracked caps at
    // its longest ("Wednesday, 30 September 2026") and wraps the row onto a second line at
    // 390px, which drops the headline a line below where the front page's sits. The short
    // one is hidden from the search index so an edition's date is not indexed twice.

    return (
        <>
            <div className={`${primitives.grid} ${bands.meta} ${styles.dateline}`}>
                <span className={`${bands.metaLabel} ${bands.kicker}`}>Briefing</span>
                <time className={bands.metaLabel} dateTime={iso}>
                    <span className={styles.dateLong}>{format("long")}</span>
                    <span className={styles.dateShort} data-pagefind-ignore="">{format("short")}</span>
                </time>
            </div>
            <h1 {...props} className={[styles.headline, className].filter(Boolean).join(" ")} data-bulletin-heading="">
                {headline}
            </h1>
        </>
    );
}
