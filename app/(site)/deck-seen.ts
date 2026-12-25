/* The reader's "seen" marks, kept in the browser and nowhere else (Plan 011,
   `responsive-surface`). The site is a static export with no accounts, so localStorage is
   the only place a mark can live; a reader who clears it starts the morning over. */

/** How many days of marks are kept; older editions' keys are swept on the next write. */
export const SEEN_KEEP_DAYS = 14;

const PREFIX = "amb:seen:";

/** The storage key for one edition's marks. */
export function seenKey(date: string): string
{
    return `${PREFIX}${date}`;
}

/**
 * What a card is marked under: its story, and once the day's wire has written its text, the
 * time it did. So a card that changes after it was seen counts as unseen again, while the
 * marks on every other card stay.
 */
export function seenId(story: string, changedAt?: string): string
{
    return changedAt ? `${story}@${changedAt}` : story;
}

/**
 * The cards a stored value marks as seen, limited to the ones this deck still
 * prints. `ids` are the deck's `seenId`s.
 *
 * Storage is the reader's and may hold anything: a stale shape, another tab's write, a
 * value edited by hand. Whatever does not parse to a list of known ids counts as nothing
 * seen rather than as an error.
 */
export function parseSeen(stored: string | null, ids: readonly string[]): Set<string>
{
    if (!stored)
    {
        return new Set();
    }

    let value: unknown;

    try
    {
        value = JSON.parse(stored);
    }
    catch
    {
        return new Set();
    }

    const known = new Set(ids);

    return new Set(Array.isArray(value) ? value.filter((id): id is string => typeof id === "string" && known.has(id)) : []);
}

/** The seen-mark keys older than {@link SEEN_KEEP_DAYS} before `today` (`YYYY-MM-DD`), for removal. */
export function staleSeenKeys(keys: readonly string[], today: string): string[]
{
    const cutoff = Date.parse(`${today}T00:00:00Z`) - SEEN_KEEP_DAYS * 86_400_000;

    return keys.filter((key) =>
    {
        if (!key.startsWith(PREFIX))
        {
            return false;
        }

        const time = Date.parse(`${key.slice(PREFIX.length)}T00:00:00Z`);

        return Number.isNaN(time) || time < cutoff;
    });
}
