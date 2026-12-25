/** The six kinds a story card may carry, as `docs/bulletin-task.md` lists them. */
export const CARD_KINDS = ["launch", "coding", "research", "policy", "business", "security"] as const;

/** A story card ready to print: the card's own words joined to its coverage entry. */
export type StoryCard = {
    story: string;
    kind: (typeof CARD_KINDS)[number];
    headline: string;
    why: string;
    /** From the coverage entry, never from the card: the contract keeps them in one place. */
    url?: string;
    status: "new" | "escalating";
    /** What the edition or the wire makes of the story; its story page prints it, the deck does not. */
    analysis?: string;
};

/** What a card's kind prints as, on a card and on the story page it opens. */
export const CARD_KIND_LABELS: Record<StoryCard["kind"], string> = {
    launch: "Launch",
    coding: "Coding",
    research: "Research",
    policy: "Policy",
    business: "Business",
    security: "Security",
};

/**
 * What a card's status prints as: whether the story is new today or moving again.
 * "Developing" rather than the ledger's "Escalating", which is the pipeline's word for it,
 * not a reader's.
 */
export const CARD_STATUS_LABELS: Record<StoryCard["status"], string> = { new: "New", escalating: "Developing" };

type CoverageEntry = { id?: unknown; url?: unknown; status?: unknown };
type CardEntry = { story?: unknown; kind?: unknown; headline?: unknown; why?: unknown; analysis?: unknown };

const KINDS = new Set<string>(CARD_KINDS);

/**
 * An edition's story cards, in deck order, each joined to the coverage entry it opens into.
 *
 * Reads frontmatter as unknown YAML. A card that would print half-empty, or whose story is
 * missing from `coverage` or carried over, is dropped rather than rendered: `pnpm run doctor`
 * is what fails an edition for it, and a page is the wrong place to discover it. Editions
 * before 2026-12-13 have no `cards` and return an empty deck, which the page reads as
 * "render the edition as it was written".
 */
export function storyCards(frontMatter: Record<string, unknown>): StoryCard[]
{
    const coverage = new Map<string, CoverageEntry>();

    for (const entry of asList<CoverageEntry>(frontMatter.coverage))
    {
        if (typeof entry.id === "string")
        {
            coverage.set(entry.id, entry);
        }
    }

    const cards: StoryCard[] = [];
    const seen = new Set<string>();

    for (const card of asList<CardEntry>(frontMatter.cards))
    {
        const { analysis, story, kind, headline, why } = card;

        if (typeof story !== "string" || seen.has(story) || typeof kind !== "string" || !KINDS.has(kind) || !nonEmpty(headline) || !nonEmpty(why))
        {
            continue;
        }

        const entry = coverage.get(story);

        if (!entry || (entry.status !== "new" && entry.status !== "escalating"))
        {
            continue;
        }

        seen.add(story);
        cards.push({
            story,
            kind: kind as StoryCard["kind"],
            headline: headline.trim(),
            why: why.trim(),
            url: typeof entry.url === "string" ? entry.url : undefined,
            status: entry.status,
            ...nonEmpty(analysis) ? { analysis: analysis.trim() } : {},
        });
    }

    return cards;
}

function asList<T>(value: unknown): T[]
{
    return Array.isArray(value) ? value.filter((entry): entry is T => typeof entry === "object" && entry !== null) : [];
}

function nonEmpty(value: unknown): value is string
{
    return typeof value === "string" && value.trim().length > 0;
}

/**
 * How many columns the finds card spans to close the deck's last row, on the two- and the
 * three-column grid. On two columns the lead takes a row of its own; on three it takes two
 * rows of two columns, beside which the second and third stories stack. A full row left over
 * means the stories closed theirs, and the finds card takes a row of its own.
 */
export function findsSpans(stories: number): { two: number; three: number }
{
    const two = (stories - 1) % 2 === 0 ? 2 : 1;
    const three = stories < 3 ? 1 : 3 - ((stories - 3) % 3);

    return { three, two };
}
