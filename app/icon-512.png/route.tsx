import { appIcon } from "../app-icon";

export const dynamic = "force-static";

/** The 512 px home-screen icon the manifest lists, also the splash screen's. */
export function GET()
{
    return appIcon(512, "tile");
}
