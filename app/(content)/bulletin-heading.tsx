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

    const dateline = new Intl.DateTimeFormat("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    }).format(parsed);

    return (
        <>
            <div className={`${primitives.grid} ${bands.meta} ${styles.dateline}`}>
                <span className={`${bands.metaLabel} ${bands.kicker}`}>Briefing</span>
                <time className={bands.metaLabel} dateTime={iso}>{dateline}</time>
            </div>
            <h1 {...props} className={[styles.headline, className].filter(Boolean).join(" ")} data-bulletin-heading="">
                {headline}
            </h1>
        </>
    );
}
