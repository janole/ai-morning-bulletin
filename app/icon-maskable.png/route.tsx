import { appIcon } from "../app-icon";

export const dynamic = "force-static";

/** The manifest's maskable icon: full bleed, for Android to crop to its own shape. */
export function GET()
{
    return appIcon(512, "maskable");
}
