import { findTopic, spreadMotifs, spreadTones } from "../story-art";
import type { DirectoryFind } from "./finds-directory";

/** How looks A and B set a find: the poster, a wide card with a drawing, a coloured one, or (none) a white one. */
export type FindLook = {
    role?: "lead" | "wide" | "full";
    /** Which of its shelf's drawings it shows, if it shows one. */
    motif?: number;
    /** Which shade of its shelf's colour it is set in, if it is set in one. */
    tone?: number;
};

/** What a find is known by on this page: its id can come back in a later edition. */
export function findKey(find: Pick<DirectoryFind, "date" | "id">)
{
    return `${find.date}-${find.id}`;
}

/** Under a poster the wide cards start two rows down; any other month opens with one. */
function roleAt(index: number, poster: boolean): FindLook["role"]
{
    if (poster && index === 0)
    {
        return "lead";
    }

    if (index % 9 === (poster ? 7 : 0))
    {
        return "wide";
    }

    return index % 3 === 2 ? "full" : undefined;
}

/**
 * The look of every find in the list as it stands, month by month.
 *
 * It goes by place and not by find, so any filter gets the same rhythm of wide, coloured and
 * white cards. Drawings and shades are dealt out over the whole list, because under a shelf
 * filter all of it is one colour.
 */
export function findLooks(months: readonly (readonly DirectoryFind[])[], leads: boolean): Map<DirectoryFind, FindLook>
{
    const placed = months.flatMap((finds, month) => finds.map((find, index) => ({
        find,
        id: findKey(find),
        role: roleAt(index, leads && month === 0),
        topic: findTopic(find.category),
    })));
    const motifs = spreadMotifs(placed.filter(({ role }) => role === "lead" || role === "wide"));
    const tones = spreadTones(placed.filter(({ role }) => role === "wide" || role === "full"), 2);

    return new Map(placed.map(({ find, id, role }) => [find, { motif: motifs.get(id), role, tone: tones.get(id) }]));
}
