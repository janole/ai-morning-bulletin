"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import bands from "../theme/swiss/bands.module.css";
import styles from "./furniture.module.css";

/**
 * The masthead's narrow-width navigation: a disclosure holding the two section links.
 *
 * A `<details>` rather than a button and a state flag, because the disclosure is then the
 * browser's and the menu still opens with no JavaScript at all — which for a static export
 * is the difference between a working site and a wordmark. The client boundary buys exactly
 * one thing: closing the panel after a client-side navigation.
 *
 * Wide layouts hide this and show the masthead's own links; see `navMenu` in
 * `furniture.module.css`. Both are always in the DOM, which is what lets the swap be a media
 * query rather than a measurement — nothing here reads the viewport.
 */
export function NavMenu({ editions }: { editions: number })
{
    const menu = useRef<HTMLDetailsElement>(null);
    const pathname = usePathname();

    useEffect(() =>
    {
        // `(site)` and `(article)` are separate root layouts, so a link that crosses between
        // them loads a document and resets this on its own. `/` and `/archive/` are in the
        // same group and navigate on the client, where the panel would otherwise stay open
        // over the page it just opened.
        if (menu.current)
        {
            menu.current.open = false;
        }
    }, [pathname]);

    return (
        <details className={styles.navMenu} ref={menu}>
            {/* Three bars and no word: the masthead already spends its width on a 22px
                wordmark, and "MENU" beside the rule would be a third tier of caps in a band
                that has two. The name is on the element for anything not reading the page.
             *
             * THE OUTER TWO BARS ARE WRAPPED AND THE MIDDLE ONE IS NOT. The arm carries the
             * travel and the bar inside it carries the rotation, which is one transform each
             * and so one transition each to stagger — see `navArm` in `furniture.module.css`
             * for why the two cannot ride the same element. The middle bar has nowhere to go
             * and only fades, so it stays bare, and `.navToggle > .navRule` is what
             * distinguishes it. */}
            <summary aria-label="Menu" className={styles.navToggle}>
                <span className={styles.navArm}><span className={styles.navRule} /></span>
                <span className={styles.navRule} />
                <span className={styles.navArm}><span className={styles.navRule} /></span>
            </summary>

            {/* ARTICLES FIRST, matching the front page's columns: articles lead there on the
                argument that a preview is a whole page in miniature and a bulletin is an
                index entry. A menu that ordered them the other way would contradict it. */}
            <div className={styles.navPanel}>
                <Link className={styles.navItem} href="/articles/">Articles</Link>
                <Link className={styles.navItem} href="/archive/">
                    Archive
                    <span className={`${bands.metaLabel} ${styles.navCount}`}>{editions} editions</span>
                </Link>
                <Link className={styles.navItem} href="/finds/">Finds</Link>
            </div>
        </details>
    );
}
