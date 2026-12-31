/**
 * How many words of an edition's body a reader reads.
 *
 * A markdown link counts its text, never its URL, so a story with five citations does not
 * read as longer than one with one. Pure, so `pnpm run edition-stats` and `/2026/` agree on
 * what a word is.
 *
 * @param {string} body an edition's markdown, without its frontmatter
 * @returns {number}
 */
export function proseWords(body)
{
    const prose = body
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/https?:\/\/\S+/g, " ");

    return (prose.match(/[\p{L}\p{N}][\p{L}\p{N}'’.,%$-]*/gu) ?? []).length;
}
