"use client";

import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";

import styles from "./story-look.module.css";
import { DEFAULT_LOOK } from "./story-look-default";

const KEY = "amb:story-look";
const LOOKS = { old: "Old", a: "A", b: "B" };

type Look = keyof typeof LOOKS;

/**
 * Puts the stored look on `<html>` before the first paint of a full page load, so a reader who
 * chose another one never sees the default flash. The root layout sets `DEFAULT_LOOK` there, which
 * is also what a page without JavaScript shows. The stylesheets read the attribute; the old look
 * is the page with none.
 */
const BEFORE_PAINT = `try{var l=localStorage.getItem("${KEY}");var d=document.documentElement;if(l==="old")delete d.dataset.storyLook;else if(l==="a"||l==="b")d.dataset.storyLook=l}catch(e){}`;

const listeners = new Set<() => void>();

/** The choice of a reader whose browser has storage switched off; it lasts until the next full load. */
let unstored: Look = DEFAULT_LOOK;

function readLook(): Look
{
    try
    {
        const stored = localStorage.getItem(KEY);

        return stored === "old" || stored === "a" || stored === "b" ? stored : DEFAULT_LOOK;
    }
    catch
    {
        return unstored;
    }
}

function chooseLook(look: Look)
{
    unstored = look;

    try
    {
        localStorage.setItem(KEY, look);
    }
    catch
    {
        // `unstored` holds it instead.
    }

    listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void)
{
    listeners.add(listener);

    return () => void listeners.delete(listener);
}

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
 * The switch between the designs under comparison: the old one, A and B. It sits on every page
 * that opens with a deck, on every story page and on the finds page.
 *
 * The designs are the same markup and differ only in the stylesheets, so switching keeps the
 * reader's place in the page. The choice is this browser's and holds for the whole site.
 */
export function StoryLookSwitch()
{
    const router = useRouter();
    const look = useSyncExternalStore<Look>(subscribe, readLook, () => DEFAULT_LOOK);

    // A click from another page runs no inline script, so the attribute is set here too.
    useLayoutEffect(() =>
    {
        const current = readLook();

        if (current === "old")
        {
            delete document.documentElement.dataset.storyLook;
        }
        else
        {
            document.documentElement.dataset.storyLook = current;
        }
    }, [look]);

    useLayoutEffect(() => arrived?.(), []);

    useEffect(() =>
    {
        if (look === "old" || !("startViewTransition" in document))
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
    }, [look, router]);

    return (
        <>
            <script dangerouslySetInnerHTML={{ __html: BEFORE_PAINT }} />
            <div aria-label="Page design" className={styles.looks} role="group">
                <span>Design</span>
                {(Object.keys(LOOKS) as Look[]).map((key) => <button aria-pressed={look === key} key={key} onClick={() => chooseLook(key)} type="button">{LOOKS[key]}</button>)}
            </div>
        </>
    );
}
