import Link from "next/link";

import { site } from "../site.config";
import bands from "../theme/swiss/bands.module.css";
import { listBulletins } from "./(site)/bulletin-list";
import styles from "./furniture.module.css";
import { NavMenu } from "./nav-menu";

/**
 * The masthead `(site)` and `(article)` share: wordmark, section links, narrow-width menu.
 *
 * It sits at the root of `app/` for the same reason `furniture.module.css` does — two route
 * groups use it, and a route group owns its layout, not its vocabulary. It was a copy in each
 * layout until the menu arrived; two copies of a disclosure is how the two would drift.
 *
 * Async because the menu prints the edition count, which only the page map knows. That makes
 * this the third caller of `listBulletins` on the front page's build, and the cost is a map
 * already in memory — the alternative is threading a number through two root layouts.
 */
export async function Masthead()
{
    const editions = (await listBulletins()).length;

    return (
        <nav className={`${bands.masthead} ${styles.mastheadShell}`}>
            <Link className={bands.wordmark} href="/">{site.name}</Link>
            <span className={`${bands.metaLabel} ${bands.mastheadLinks} ${styles.wideNav}`}>
                <Link href="/archive/">Archive</Link>
                <Link href="/articles/">Articles</Link>
                <Link href="/finds/">Finds</Link>
            </span>
            <NavMenu editions={editions} />
        </nav>
    );
}
