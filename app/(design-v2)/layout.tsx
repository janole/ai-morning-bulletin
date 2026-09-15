import type { Metadata } from "next";
import type { ReactNode } from "react";

import { sharedMetadata } from "../../site.config";
import styles from "./v2.module.css";

export const metadata: Metadata = {
    ...sharedMetadata,
    title: "Design variant 2",
};

/**
 * Root layout for design variant 2.
 *
 * A variant owns everything visual — this layout, its stylesheet and its MDX blocks —
 * and shares only `app/(article)/article-source.ts`, which is data. That split is what
 * lets two designs exist at once: nothing here can reach the shipped one, and deleting
 * this folder removes the variant entirely.
 */
export default function DesignV2Layout({ children }: { children: ReactNode })
{
    return (
        <html lang="en" dir="ltr">
            <body className={styles.body}>
                {children}
            </body>
        </html>
    );
}
