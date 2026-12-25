"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./deck.module.css";

/**
 * The quiet mark on a card that led the page earlier in the day: an arrow down from a bar,
 * which says "Led until 13:02" on hover, tap or keyboard focus.
 *
 * The words are the button's text at all times, so a screen reader hears them without opening
 * anything. The stylesheet shows them on hover and focus, without JavaScript too; the state is
 * for a tap, which gives a button neither in every browser.
 */
export function LedMark({ until }: { until: string })
{
    const button = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);

    useEffect(() =>
    {
        if (!open)
        {
            return;
        }

        const onPointer = (event: PointerEvent) =>
        {
            if (!button.current?.contains(event.target as Node))
            {
                setOpen(false);
            }
        };
        const onKey = (event: KeyboardEvent) =>
        {
            if (event.key === "Escape")
            {
                setOpen(false);
            }
        };

        document.addEventListener("pointerdown", onPointer);
        document.addEventListener("keydown", onKey);

        return () =>
        {
            document.removeEventListener("pointerdown", onPointer);
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);

    return (
        <button className={styles.ledMark} data-open={open || undefined} onBlur={() => setOpen(false)} onClick={() => setOpen(!open)} ref={button} type="button">
            <svg aria-hidden="true" fill="none" height="12" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 12 12" width="12">
                <path d="M1.5 1.25h9M6 3.5v7M3 7.75l3 3 3-3" />
            </svg>
            <span className={styles.ledText}>{`Led until ${until}`}</span>
        </button>
    );
}
