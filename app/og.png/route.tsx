import { socialCard } from "../social-card";

export const dynamic = "force-static";

/**
 * The site's own social card, emitted by `output: "export"` as a literal `out/og.png`. Every
 * page uses it but the editions and the stories with a card.
 *
 * A route handler named `og.png` rather than the `app/opengraph-image` file
 * convention: that convention never reaches pages in a route group with no root
 * `app/layout.tsx`, and it emits an extensionless file that most static hosts
 * serve as `application/octet-stream`, which scrapers drop.
 */
export function GET()
{
    return socialCard({ kind: "site" });
}
