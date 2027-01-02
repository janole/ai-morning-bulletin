import type { Metadata } from "next";
import type { ReactNode } from "react";

import { noindex } from "../../../site.config";

// Keep all four notices out of search results even after the rest of the site launches.
export const metadata: Metadata = { robots: { index: false, follow: !noindex } };

export default function LegalLayout({ children }: { children: ReactNode })
{
    return children;
}
