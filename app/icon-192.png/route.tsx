import { appIcon } from "../app-icon";

export const dynamic = "force-static";

/** The 192 px home-screen icon the manifest lists. */
export function GET()
{
    return appIcon(192, "tile");
}
