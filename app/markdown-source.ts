/**
 * An edition as a reader gets it: the authored body without its frontmatter.
 *
 * Everything up there is written for the next morning's run — the `coverage` ledger, the
 * `description` memory, the vault tags — and the body already opens with its own dated
 * heading, so nothing a reader needs goes with it.
 */
export function bulletinMarkdown(source: string): string
{
    return source.replace(/^---\n[\s\S]*?\n---\n/, "").replace(/^\n+/, "");
}
