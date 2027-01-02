"use client";

import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";

import styles from "./deck.module.css";
import { positionIndex, positionKey, storedPosition } from "./deck-position";

/** What the reader needs to know about the deck it wraps. */
export type DeckReaderProps = {
    date: string;
    /** Every counted card's `data-story`, in deck order: the story ids, then `finds`. */
    ids: string[];
    /** What the deck holds, "5 stories and 3 finds": the meter line's lead, shown without JavaScript too. */
    tally: string;
    /** What ends the meter line: the wire's "Updated 18:07" link, on a day that has one. */
    note?: ReactNode;
    /** The server-rendered `<ol>` of cards. */
    children: ReactNode;
};

/**
 * Where the reader is in the phone's row of cards.
 *
 * Progressive enhancement over a deck that works without it. The cards are server-rendered
 * and passed in as children; below 44rem this adds the dots and arrows of a swipeable row.
 * Without JavaScript the deck is the same snap row and grid. The row's front card is kept per
 * edition in sessionStorage and restored on mount, so Back from a story page returns to the
 * card the reader left; see `deck-position.ts`.
 */
export function DeckReader({ children, date, ids, note, tally }: DeckReaderProps)
{
    const box = useRef<HTMLDivElement>(null);
    const [current, setCurrent] = useState(0);
    const [scrollable, setScrollable] = useState(false);

    // Before the first paint, put the row back on the card the reader left. On a full load
    // the inline script in `deck.tsx` has already done it, and this finds nothing to move.
    useLayoutEffect(() =>
    {
        const row = box.current?.querySelector("ol");

        if (row)
        {
            restoreRow(row, readPosition(positionKey(date)), ids);
        }
    }, [date, ids]);

    // The phone row: which card is in front.
    useEffect(() =>
    {
        const row = box.current?.querySelector("ol");

        if (!row)
        {
            return;
        }

        const update = () =>
        {
            const isRow = row.scrollWidth > row.clientWidth + 1;

            setScrollable(isRow);

            if (isRow)
            {
                const index = frontIndex(row);
                const item = row.children[index] as HTMLElement | undefined;

                setCurrent(index);
                writePosition(positionKey(date), storedPosition(index, item?.dataset.story));
            }
        };

        let frame = 0;
        const onScroll = () =>
        {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(update);
        };

        onScroll();
        row.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () =>
        {
            cancelAnimationFrame(frame);
            row.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [date]);

    const step = (delta: number) =>
    {
        const row = box.current?.querySelector("ol");
        const items = row ? Array.from(row.children) as HTMLElement[] : [];
        const target = items[Math.max(0, Math.min(items.length - 1, current + delta))];

        if (row && target)
        {
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

            row.scrollTo({ left: leftOf(row, target) - snapPadding(row), behavior: reduce ? "auto" : "smooth" });
        }
    };

    return (
        <>
            <div className={styles.meter}>
                <span>{tally}</span>
                {note}
            </div>

            <div ref={box}>{children}</div>

            {scrollable && (
                <div className={styles.rowNav}>
                    <span aria-hidden="true" className={styles.dots}>
                        {ids.map((id, index) => <span className={`${styles.dot} ${index === current ? styles.dotOn : ""}`} key={id} />)}
                    </span>
                    <span className={styles.arrows}>
                        <button aria-label="Previous card" disabled={current === 0} onClick={() => step(-1)} type="button">‹</button>
                        <button aria-label="Next card" disabled={current >= ids.length} onClick={() => step(1)} type="button">›</button>
                    </span>
                </div>
            )}
        </>
    );
}

/** Where an item starts along the row's scrolled content, in px. */
function leftOf(row: HTMLElement, item: HTMLElement): number
{
    return item.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft;
}

function snapPadding(row: HTMLElement): number
{
    return parseFloat(getComputedStyle(row).scrollPaddingInlineStart) || 0;
}

/** Scrolls the row, at once, to the item a stored position names; a row at its front, or the grid, is left alone. */
function restoreRow(row: HTMLElement, stored: string | null, ids: readonly string[])
{
    const target = row.children[positionIndex(stored, ids)] as HTMLElement | undefined;

    if (target && target !== row.firstElementChild && row.scrollWidth > row.clientWidth + 1)
    {
        row.scrollTo({ left: leftOf(row, target) - snapPadding(row), behavior: "instant" });
    }
}

function readPosition(key: string): string | null
{
    try
    {
        return sessionStorage.getItem(key);
    }
    catch
    {
        return null;
    }
}

function writePosition(key: string, id: string | null)
{
    try
    {
        if (id === null)
        {
            sessionStorage.removeItem(key);
        }
        else if (sessionStorage.getItem(key) !== id)
        {
            sessionStorage.setItem(key, id);
        }
    }
    catch
    {
        // Storage refused: the row starts at the front next time, as it always did.
    }
}

/**
 * The index of the card whose leading edge sits nearest the row's snap line.
 *
 * At the end of the row the last card cannot reach the line, so a row scrolled as far as it
 * goes is on its last card, whatever the distances say.
 */
function frontIndex(row: HTMLElement): number
{
    const items = Array.from(row.children) as HTMLElement[];

    if (row.scrollLeft >= row.scrollWidth - row.clientWidth - 2)
    {
        return items.length - 1;
    }

    const line = row.scrollLeft + snapPadding(row);
    let best = 0;
    let bestDistance = Infinity;

    items.forEach((item, index) =>
    {
        const distance = Math.abs(leftOf(row, item) - line);

        if (distance < bestDistance)
        {
            best = index;
            bestDistance = distance;
        }
    });

    return best;
}
