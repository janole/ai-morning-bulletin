import Link from "next/link";

import { site } from "../site.config";
import bands from "../theme/swiss/bands.module.css";
import { listBulletins } from "./(site)/bulletin-list";
import { AiLabel } from "./ai-label";
import styles from "./furniture.module.css";
import { NavMenu } from "./nav-menu";

/**
 * The masthead: wordmark, the EU's "AI generated" label, section links, narrow-width menu.
 *
 * It sits at the root of `app/` for the same reason `furniture.module.css` does — a route
 * group owns its layout, not its vocabulary, so a second group (a design competition) would
 * render this one. It was a copy in each layout while `(article)` had its own; two copies of
 * a disclosure is how they would drift.
 *
 * Async because the menu prints the edition count, which only the page map knows. That makes
 * this the third caller of `listBulletins` on the front page's build, and the cost is a map
 * already in memory — the alternative is threading a number through the root layout.
 */
export async function Masthead()
{
    const editions = (await listBulletins()).length;

    return (
        <nav className={`${bands.masthead} ${styles.mastheadShell}`}>
            <span className={styles.brand}>
                <Link className={bands.wordmark} href="/">{site.name}</Link>
                <AiLabel />
            </span>
            <span className={`${bands.metaLabel} ${bands.mastheadLinks} ${styles.wideNav}`}>
                <Link href="/archive/">Archive</Link>
                <Link href="/finds/">Finds</Link>
                <Link href="/search/">Search</Link>
            </span>
            <NavMenu editions={editions} />
        </nav>
    );
}
