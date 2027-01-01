"use client";

import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";

/** How long the old page may stay on screen, frozen, while a story page is fetched. */
const FREEZE_MS = 800;

/** Set while a card is opening: tells the transition that the story page is in place. */
let arrived: (() => void) | undefined;

/** Opens a story from its card, the card growing into the page's opening block. */
function growInto(card: HTMLElement, open: () => void)
{
    card.style.setProperty("view-transition-name", "opened-story");

    const transition = document.startViewTransition(() => new Promise<void>((resolve) =>
    {
        arrived = resolve;
        window.setTimeout(resolve, FREEZE_MS);
        open();
    }));

    // Rejected when the browser skips the transition; the page has changed all the same.
    transition.ready.catch(() => undefined);
    void transition.finished.finally(() =>
    {
        arrived = undefined;
        card.style.removeProperty("view-transition-name");
    });
}

/** Whether a click should follow its link in place, rather than open a tab or a window. */
function isPlainClick(event: MouseEvent)
{
    return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

/**
 * Makes a story open out of its card: the card that is clicked grows into the coloured block at
 * the top of the story page. It draws nothing itself, and sits on every page with a deck, where
 * it takes the click, and on every story page, where it says that the page is in place.
 *
 * A browser without view transitions, and a reader who asks for reduced motion, get the plain
 * page change.
 */
export function StoryOpening()
{
    const router = useRouter();

    useLayoutEffect(() => arrived?.(), []);

    useEffect(() =>
    {
        if (!("startViewTransition" in document))
        {
            return;
        }

        const onClick = (event: MouseEvent) =>
        {
            const link = (event.target as Element | null)?.closest<HTMLElement>("a[data-opens]");
            const card = link?.closest("li");

            if (!link || !card || !isPlainClick(event) || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            {
                return;
            }

            // The link's own handler leaves a prevented click alone; the seen mark still counts it.
            event.preventDefault();
            growInto(card, () => router.push(`/stories/${link.dataset.opens}/`));
        };

        document.addEventListener("click", onClick, { capture: true });

        return () => document.removeEventListener("click", onClick, { capture: true });
    }, [router]);

    return null;
}
