"use client";

import { type ReactNode, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import styles from "./deck.module.css";
import { positionIndex, positionKey, storedPosition } from "./deck-position";
import { parseSeen, seenKey, staleSeenKeys } from "./deck-seen";

/** How long a card has to sit in the phone row, fully in view, before it counts as read. */
const SETTLE_MS = 1200;

/** What the reader needs to know about the deck it wraps. */
export type DeckReaderProps = {
    date: string;
    /** Every counted card's `data-story`, in deck order: the story ids, then `finds`. */
    ids: string[];
    /** What each of those cards is marked seen under, its `data-mark`, in the same order. */
    marks: string[];
    /** What the deck holds, "5 stories and 3 finds": the meter line's lead, shown without JavaScript too. */
    tally: string;
    /** The server-rendered `<ol>` of cards. */
    children: ReactNode;
};

/**
 * The deck's reading state: which cards the reader has seen, and on a phone where in the
 * row they are.
 *
 * Progressive enhancement over a deck that works without it. The cards are server-rendered
 * and passed in as children; this adds a "3 of 7 seen" meter to the tally line above them, a tick on each
 * seen card, and below 44rem the dots and arrows of a swipeable row. Without JavaScript
 * none of it renders, and the deck is the same snap row and grid.
 *
 * A card is seen when it is opened (any link in it), and on a phone also once it has
 * settled fully in view for {@link SETTLE_MS}: swiping past a card is not reading it, but
 * stopping on it is. On the grid every card is in view at once, so only opening counts.
 * Marks are per edition, kept in localStorage, and a card the wire rewrites loses its mark;
 * see `deck-seen.ts`. The row's front card is
 * kept per edition in sessionStorage and restored on mount, so Back from a story page
 * returns to the card the reader left; see `deck-position.ts`.
 */
export function DeckReader({ children, date, ids, marks, tally }: DeckReaderProps)
{
    const box = useRef<HTMLDivElement>(null);
    const mounted = useSyncExternalStore(subscribeNothing, () => true, () => false);
    const stored = useSyncExternalStore(subscribeMarks, () => readMarks(seenKey(date)), () => null);
    const seen = useMemo(() => parseSeen(stored, marks), [stored, marks]);
    const [current, setCurrent] = useState(0);
    const [scrollable, setScrollable] = useState(false);

    const mark = useCallback((id: string) =>
    {
        const known = parseSeen(readMarks(seenKey(date)), marks);

        if (!known.has(id))
        {
            writeMarks(seenKey(date), JSON.stringify([...known.add(id)]));
        }
    }, [date, marks]);

    // Sweep the marks of editions nobody will reopen.
    useEffect(() =>
    {
        try
        {
            const keys = Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index) ?? "");

            for (const key of staleSeenKeys(keys, new Date().toISOString().slice(0, 10)))
            {
                localStorage.removeItem(key);
            }
        }
        catch
        {
            // Storage refused (a private window, a blocked origin): nothing was kept to sweep.
        }
    }, []);

    // The cards belong to the server render; the mark is an attribute React does not own,
    // so setting it here is not undone by a re-render.
    useEffect(() =>
    {
        for (const card of cardsIn(box.current))
        {
            card.toggleAttribute("data-seen", seen.has(card.dataset.mark ?? ""));
        }
    }, [seen]);

    // Opening a card: any link inside it, including the stretched headline link.
    useEffect(() =>
    {
        const element = box.current;

        if (!element)
        {
            return;
        }

        const onClick = (event: MouseEvent) =>
        {
            const target = event.target as Element | null;
            const card = target?.closest<HTMLElement>("[data-story]");

            if (card?.dataset.mark && target?.closest("a"))
            {
                mark(card.dataset.mark);
            }
        };

        element.addEventListener("click", onClick);

        return () => element.removeEventListener("click", onClick);
    }, [mark]);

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

    // The phone row: which card is in front, and which have settled long enough to count.
    useEffect(() =>
    {
        const row = box.current?.querySelector("ol");

        if (!row)
        {
            return;
        }

        const timers = new Map<Element, number>();
        const cards = cardsIn(box.current);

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

        const observer = new IntersectionObserver((entries) =>
        {
            for (const entry of entries)
            {
                const id = (entry.target as HTMLElement).dataset.mark;
                const isRow = row.scrollWidth > row.clientWidth + 1;

                if (entry.intersectionRatio >= 0.9 && isRow && id && !timers.has(entry.target))
                {
                    timers.set(entry.target, window.setTimeout(() => mark(id), SETTLE_MS));
                }
                else if (entry.intersectionRatio < 0.9 && timers.has(entry.target))
                {
                    window.clearTimeout(timers.get(entry.target));
                    timers.delete(entry.target);
                }
            }
        }, { root: row, threshold: [0, 0.9] });

        cards.forEach((card) => observer.observe(card));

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
            observer.disconnect();
            timers.forEach((timer) => window.clearTimeout(timer));
            cancelAnimationFrame(frame);
            row.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [date, mark]);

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

    const count = marks.filter((id) => seen.has(id)).length;
    const total = ids.length;

    return (
        <>
            <p className={styles.meter}>
                <span className={styles.meterText}>{mounted ? `${tally} · ${count === total ? `all ${total} seen` : `${count} of ${total} seen`}` : tally}</span>
                {mounted && (
                    <span aria-hidden="true" className={styles.meterTrack}>
                        <span className={styles.meterFill} style={{ width: `${(count / Math.max(total, 1)) * 100}%` }} />
                    </span>
                )}
            </p>

            <div ref={box}>{children}</div>

            {mounted && scrollable && (
                <div className={styles.rowNav}>
                    <span aria-hidden="true" className={styles.dots}>
                        {marks.map((id, index) => (
                            <span
                                className={`${styles.dot} ${seen.has(id) ? styles.dotSeen : ""} ${index === current ? styles.dotOn : ""}`}
                                key={id}
                            />
                        ))}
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

function cardsIn(element: HTMLElement | null): HTMLElement[]
{
    return element ? Array.from(element.querySelectorAll<HTMLElement>("[data-story]")) : [];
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

/* The marks as an external store: localStorage, with this page's own writes mirrored in
   memory so they still count where storage refuses them (a private window, a blocked
   origin). Another tab's write arrives as a `storage` event, which drops the mirror. */

const mirror = new Map<string, string>();
const listeners = new Set<() => void>();

function readMarks(key: string): string | null
{
    if (mirror.has(key))
    {
        return mirror.get(key) ?? null;
    }

    try
    {
        return localStorage.getItem(key);
    }
    catch
    {
        return null;
    }
}

function writeMarks(key: string, value: string)
{
    mirror.set(key, value);

    try
    {
        localStorage.setItem(key, value);
    }
    catch
    {
        // Kept in the mirror for this page only.
    }

    listeners.forEach((listener) => listener());
}

function subscribeMarks(listener: () => void): () => void
{
    const onStorage = (event: StorageEvent) =>
    {
        if (event.key)
        {
            mirror.delete(event.key);
        }
        else
        {
            mirror.clear();
        }

        listener();
    };

    listeners.add(listener);
    window.addEventListener("storage", onStorage);

    return () =>
    {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
    };
}

/** For the "has this mounted" snapshot, which never changes once it is true. */
function subscribeNothing(): () => void
{
    return () => undefined;
}
