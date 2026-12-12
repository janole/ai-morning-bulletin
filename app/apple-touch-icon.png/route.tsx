import { appIcon } from "../app-icon";

export const dynamic = "force-static";

/**
 * iOS's "Add to Home Screen" icon, which it reads from a link tag and never from the
 * manifest. A route at a literal `.png` name, not the `apple-icon` file convention, which
 * emits an extensionless file that GitHub Pages serves as `application/octet-stream`.
 */
export function GET()
{
    return appIcon(180, "apple");
}
