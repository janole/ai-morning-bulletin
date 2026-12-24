"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/** The key a history entry's id sits under in `history.state`, beside the router's own. */
const ENTRY_KEY = "ambScroll";
const PREFIX = "amb:scroll:";

/** How long a restored offset is defended against iOS, unless the reader takes over sooner. */
const HOLD_MS = 2000;

/** What a reader scrolls or navigates with; the first of these ends the hold. */
const READER_EVENTS = ["touchstart", "pointerdown", "wheel", "keydown"] as const;

/**
 * Puts the page back where the reader left it on Back and Forward.
 *
 * Browsers restore the scroll offset themselves, but on a client-side Back iOS Safari does it
 * only some frames after the router has swapped the page. Until then, or for good when that
 * late restore is lost, the shorter page shows the offset of the page just left, clamped to
 * its bottom. This restores the offset in the commit that swaps the page, before it paints,
 * and leaves the browser's own restore on: both aim at the same place.
 *
 * After an edge swipe that is not enough. When the swipe's animation ends, about half a
 * second after the page was swapped, iOS writes the offset of the page just left onto the new
 * one. So a restored offset is held for {@link HOLD_MS}: a scroll that comes with no input
 * from the reader is undone.
 *
 * The offset is kept in sessionStorage per history entry rather than per URL, since one tab
 * can hold the front page twice at two offsets. A link opens a new entry with no id yet, so
 * it still starts at the top. A full page load is left to the browser.
 */
export function ScrollKeeper()
{
    const pathname = usePathname();
    const shown = useRef<string | null>(null);
    const hold = useRef<{ top: number; until: number } | null>(null);

    useLayoutEffect(() =>
    {
        const firstLoad = shown.current === null;

        shown.current = window.location.pathname;

        const top = firstLoad ? null : readOffset();

        hold.current = top === null ? null : { top, until: performance.now() + HOLD_MS };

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
            if (window.location.pathname !== shown.current)
            {
                return;
            }

            const held = hold.current;

            if (held && performance.now() < held.until && Math.abs(window.scrollY - held.top) > 1)
            {
                window.scrollTo({ top: held.top, behavior: "instant" });

                return;
            }

            writeOffset(window.scrollY);
        };
        const release = () =>
        {
            hold.current = null;
        };

        // Once unprompted: a page left without scrolling has an offset to return to as well.
        save();
        window.addEventListener("scroll", save, { passive: true });
        READER_EVENTS.forEach((name) => window.addEventListener(name, release, { capture: true, passive: true }));

        return () =>
        {
            window.removeEventListener("scroll", save);
            READER_EVENTS.forEach((name) => window.removeEventListener(name, release, { capture: true }));
        };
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
