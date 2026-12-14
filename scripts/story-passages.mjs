/**
 * The edition's own prose about a story: the passages of its body that cite the story's link.
 *
 * An edition's body is not tagged by story, but each passage cites its sources inline, and a
 * story's `coverage` entry names the one link that identifies it. So a passage that cites that
 * link is about that story: its section under 💻 AI & Coding, its bullet in the Big Picture,
 * its item in 📰 Notable context, with the insider take that follows each. The strategic read
 * cites nothing and so is never found; that layer is what a card's `analysis` field carries
 * from 2026-12-15 (`docs/bulletin-task.md`).
 *
 * Pure, so the site and its tests share one reading of an edition.
 */

/**
 * Sections whose passages are never a story's depth: the TL;DR is the card, Still developing
 * a carried story's one-line reminder, the finds are not news, and What to watch looks ahead
 * by story rather than reporting one.
 */
const SKIPPED_SECTIONS = /^(TL;DR|Still developing|Finds|What to watch)/i;

const LIST_ITEM = /^(?:[-*]|\d+\.)\s+/;
const LEADING_EMOJI = /^(?:[\p{Extended_Pictographic}\p{Emoji_Modifier}️‍]+\s*)+/u;
const TAKE = /^\*\*(Insider take[^*]*?)\.?\*\*\s*/;

/**
 * @typedef {object} PassageBlock
 * @property {"text" | "take"} kind a paragraph or bullet of reporting, or an insider take
 * @property {string} text its inline markdown: links, bold, italics and code
 * @property {string} [label] an insider take's own heading, "Insider take — …"
 */

/**
 * @typedef {object} Passage
 * @property {string} section the edition section it sits in, emoji stripped
 * @property {string} [heading] its `###` heading, when it is a whole subsection
 * @property {PassageBlock[]} blocks what it says, in order
 */

/**
 * The edition's elements in order, each with the section and subsection it sits under.
 *
 * A list's items are elements of their own, so one Big Picture bullet can be one story's
 * passage while its neighbours are another's.
 */
function elements(body)
{
    const out = [];
    let section = "";
    let heading;
    let fenced = false;
    let current;

    const close = () =>
    {
        if (current)
        {
            out.push(current);
            current = undefined;
        }
    };

    for (const raw of body.split("\n"))
    {
        const line = raw.trimEnd();

        if (line.startsWith("```"))
        {
            fenced = !fenced;
            close();
            continue;
        }

        if (fenced)
        {
            continue;
        }

        const h = /^(#{1,6})\s+(.*)$/.exec(line);

        if (h)
        {
            close();

            if (h[1].length === 2)
            {
                section = h[2].replace(LEADING_EMOJI, "").trim();
                heading = undefined;
            }
            else if (h[1].length >= 3)
            {
                heading = h[2].replace(LEADING_EMOJI, "").trim();
            }

            continue;
        }

        if (line.trim() === "" || /^-{3,}$/.test(line.trim()))
        {
            close();

            if (line.trim() !== "")
            {
                heading = undefined;
            }

            continue;
        }

        const kind = line.startsWith("|") ? "table" : line.startsWith(">") ? "quote" : LIST_ITEM.test(line) ? "item" : "para";

        if (kind === "item" || !current || current.kind !== kind && !(current.kind === "item" && kind === "para"))
        {
            close();
            current = { kind, section, heading, text: "" };
        }

        const text = kind === "quote" ? line.replace(/^>+\s?/, "") : kind === "item" ? line.replace(LIST_ITEM, "") : line.trim();

        current.text = current.text === "" ? text : `${current.text} ${text.trim()}`;
    }

    close();

    return out.map((element) => ({ ...element, text: element.text.trim() }));
}

/** An element as a block of a passage: an insider take keeps its label apart from its text. */
function block(element)
{
    if (element.kind === "quote")
    {
        const text = element.text.replace(LEADING_EMOJI, "");
        const take = TAKE.exec(text);

        if (take)
        {
            return { kind: "take", label: take[1].trim(), text: text.slice(take[0].length).trim() };
        }

        return { kind: "text", text };
    }

    return { kind: "text", text: element.text };
}

/** Whether markdown cites `url` as a link target. */
function cites(text, url)
{
    return text.includes(`](${url})`);
}

/** A passage's first sentence, links and punctuation dropped: two sections that open alike are telling the same story. */
function opening(passage)
{
    const prose = (passage.blocks[0]?.text ?? "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");

    return prose.split(/(?<=[.!?])\s/)[0].replace(/[^\p{L}\p{N} ]/gu, "").toLowerCase();
}

/**
 * Every passage of an edition's body that cites one of `urls`, keyed by that URL.
 *
 * A `###` subsection is taken whole when any of its blocks cites the link. Outside one, a
 * bullet or paragraph is taken with the insider take that follows it, when one does: that
 * take is the edition's comment on it. A passage that opens like one already taken is the
 * same story told twice (an edition can run a launch under Models on the move and again
 * under New apps), and is dropped.
 *
 * @param {string} body an edition's markdown, frontmatter removed or not
 * @param {string[]} urls the links that identify the stories asked for
 * @returns {Map<string, Passage[]>}
 */
export function editionPassages(body, urls)
{
    const text = body.replace(/^---\n[\s\S]*?\n---\n/, "");
    const all = elements(text).filter((element) => !SKIPPED_SECTIONS.test(element.section) && element.kind !== "table");
    const out = new Map();

    for (const url of new Set(urls.filter((entry) => entry !== "")))
    {
        const passages = [];
        const taken = new Set();
        const openings = new Set();

        for (const [index, element] of all.entries())
        {
            if (taken.has(index))
            {
                continue;
            }

            let members;

            if (element.heading !== undefined)
            {
                const sub = all.flatMap((other, at) => other.section === element.section && other.heading === element.heading ? [at] : []);

                if (!sub.some((at) => cites(all[at].text, url)))
                {
                    continue;
                }

                members = sub;
            }
            else
            {
                if (element.kind === "quote" || !cites(element.text, url))
                {
                    continue;
                }

                const next = all[index + 1];

                members = next?.kind === "quote" && next.heading === undefined && next.section === element.section ? [index, index + 1] : [index];
            }

            members.forEach((at) => taken.add(at));

            const passage = { section: element.section, ...element.heading !== undefined ? { heading: element.heading } : {}, blocks: members.map((at) => block(all[at])) };
            const key = opening(passage);

            if (!openings.has(key))
            {
                openings.add(key);
                passages.push(passage);
            }
        }

        if (passages.length > 0)
        {
            out.set(url, passages);
        }
    }

    return out;
}
