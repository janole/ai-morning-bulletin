import type { Metadata } from "next";
import type { ReactNode } from "react";

import { sharedMetadata } from "../../site.config";
import { fontVariables } from "./fonts";
import styles from "./swiss.module.css";

export const metadata: Metadata = {
    ...sharedMetadata,
    title: "Design variant — Swiss",
};

/**
 * Root layout for the Swiss design variant.
 *
 * The font variables are set on `<html>` rather than `<body>` so they are in scope for
 * anything a portal or a future `<dialog>` renders outside the body element's subtree.
 */
export default function SwissLayout({ children }: { children: ReactNode })
{
    return (
        <html lang="en" dir="ltr" className={fontVariables}>
            <body className={styles.body}>
                {children}
            </body>
        </html>
    );
}
