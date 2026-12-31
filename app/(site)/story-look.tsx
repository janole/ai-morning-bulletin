"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

import styles from "./story.module.css";

const KEY = "amb:story-look";
const LOOKS = { old: "Old", a: "A", b: "B" };

type Look = keyof typeof LOOKS;

/**
 * Sets the stored look on `<html>` before the first paint of a full page load, so a reader who
 * chose A or B never sees the old page flash. `story.module.css` reads the attribute; with none,
 * or without JavaScript, the page is the old one.
 */
const BEFORE_PAINT = `try{var l=localStorage.getItem("${KEY}");if(l==="a"||l==="b")document.documentElement.dataset.storyLook=l}catch(e){}`;

const listeners = new Set<() => void>();

/** The choice of a reader whose browser has storage switched off; it lasts until the next full load. */
let unstored: Look = "old";

function readLook(): Look
{
    try
    {
        const stored = localStorage.getItem(KEY);

        return stored === "a" || stored === "b" ? stored : "old";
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

/**
 * The switch between the three designs of a story page under comparison: the old one, A and B.
 *
 * All three are the same markup and differ only in `story.module.css`, so switching keeps the
 * reader's place in the page. The choice is this browser's and holds for every story.
 */
export function StoryLookSwitch()
{
    const look = useSyncExternalStore<Look>(subscribe, readLook, () => "old");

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

    return (
        <>
            <script dangerouslySetInnerHTML={{ __html: BEFORE_PAINT }} />
            <div aria-label="Story page design" className={styles.looks} role="group">
                <span>Design</span>
                {(Object.keys(LOOKS) as Look[]).map((key) => <button aria-pressed={look === key} key={key} onClick={() => chooseLook(key)} type="button">{LOOKS[key]}</button>)}
            </div>
        </>
    );
}
