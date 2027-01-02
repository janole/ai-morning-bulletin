import { assetPath, site } from "../site.config";
import bands from "../theme/swiss/bands.module.css";
import styles from "./furniture.module.css";

/**
 * The colophon: the AI disclosure, the name, the ways to follow the site, the copyright
 * line. At the root of `app/` for the masthead's reason — any route group's layout may
 * render it, and a copy in each layout is how they would drift.
 *
 * The feed link is a plain `<a>` with the base path written in: it points at a file, which
 * `next/link` would try to route to and prefetch as a page.
 */
export function Colophon()
{
    return (
        <div className={`${bands.metaLabel} ${bands.colophon}`}>
            <p className={styles.disclosure}>{site.disclosure}</p>
            <span>{site.name}</span>
            <span className={styles.colophonLinks}>
                <a href={assetPath("/impressum/")} hrefLang="de" lang="de">Impressum</a>
                <a href={assetPath("/datenschutz/")} hrefLang="de" lang="de">Datenschutz</a>
                <a href={assetPath("/feed.xml")} type="application/atom+xml">Subscribe</a>
            </span>
            <span>{site.footer}</span>
        </div>
    );
}
