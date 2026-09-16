import "../../theme/swiss/tokens.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import { sharedMetadata } from "../../site.config";
import { fontVariables } from "../../theme/swiss/fonts";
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
 * `data-theme="swiss"` scopes the token layer (`theme/swiss/tokens.css`); the body
 * primitive is composed into `styles.body` from `theme/swiss/primitives.module.css`.
 */
export default function SwissLayout({ children }: { children: ReactNode })
{
    return (
        <html lang="en" dir="ltr" className={fontVariables}>
            <body className={styles.body} data-theme="swiss">
                {children}
            </body>
        </html>
    );
}
