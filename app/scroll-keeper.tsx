"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/** The key a history entry's id sits under in `history.state`, beside the router's own. */
const ENTRY_KEY = "ambScroll";
const PREFIX = "amb:scroll:";

/**
 * Puts the page back where the reader left it on Back and Forward.
 *
 * Browsers restore the scroll offset themselves, but on a client-side Back iOS Safari does it
 * only some frames after the router has swapped the page. Until then, or for good when that
 * late restore is lost, the shorter page shows the offset of the page just left, clamped to
 * its bottom. This restores the offset in the commit that swaps the page, before it paints,
 * and leaves the browser's own restore on: both aim at the same place.
 *
 * The offset is kept in sessionStorage per history entry rather than per URL, since one tab
 * can hold the front page twice at two offsets. A link opens a new entry with no id yet, so
 * it still starts at the top. A full page load is left to the browser.
 */
export function ScrollKeeper()
{
    const pathname = usePathname();
    const shown = useRef<string | null>(null);

    useLayoutEffect(() =>
    {
        const firstLoad = shown.current === null;

        shown.current = window.location.pathname;

        const top = firstLoad ? null : readOffset();

        if (top !== null)
        {
            window.scrollTo({ top, behavior: "instant" });
        }
    }, [pathname]);

    useEffect(() =>
    {
        const save = () =>
        {
            // Between popstate and the router's commit the URL already names the next page
            // while the old one is still on screen, perhaps still coasting.
            if (window.location.pathname === shown.current)
            {
                writeOffset(window.scrollY);
            }
        };

        // Once unprompted: a page left without scrolling has an offset to return to as well.
        save();
        window.addEventListener("scroll", save, { passive: true });

        return () => window.removeEventListener("scroll", save);
    }, [pathname]);

    return null;
}

/** The id of the current history entry, or undefined for one not stamped yet. */
function entryId(): string | undefined
{
    return (window.history.state as Record<string, string | undefined> | null)?.[ENTRY_KEY];
}

function readOffset(): number | null
{
    try
    {
        const id = entryId();
        const stored = id ? sessionStorage.getItem(PREFIX + id) : null;

        return stored === null ? null : Number(stored);
    }
    catch
    {
        return null;
    }
}

function writeOffset(offset: number)
{
    try
    {
        let id = entryId();

        if (!id)
        {
            // Not `crypto.randomUUID`, which a page served over plain http does not have.
            id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
            window.history.replaceState({ ...window.history.state, [ENTRY_KEY]: id }, "");
        }

        sessionStorage.setItem(PREFIX + id, String(Math.round(offset)));
    }
    catch
    {
        // Storage refused: Back relies on the browser's own restore.
    }
}
