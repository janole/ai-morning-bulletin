import { NOTE_LABELS } from "../theme/swiss/blocks";
import { type Article, formatArticleDate } from "./(article)/article-source";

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

/** `key="value"` pairs of one JSX opening tag. */
function attributes(tag: string): Record<string, string>
{
    return Object.fromEntries([...tag.matchAll(/(\w+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
}

/** Prefix every line with `>`, leaving blank lines as a bare `>` so the quote stays one block. */
function quote(text: string): string
{
    return text.trim().split("\n").map((line) => line ? `> ${line}` : ">").join("\n");
}

/**
 * The three Swiss blocks rewritten as the plain markdown nearest to what they render.
 *
 * Throws on any other capitalised tag: a new component should be taught here, not
 * shipped to a `.md` reader as raw JSX.
 */
function plainBlocks(body: string, siteUrl: string): string
{
    const plain = body
        .replace(/^<Note\b([^>]*)>\n([\s\S]*?)\n<\/Note>$/gm, (_match, tag: string, content: string) =>
        {
            const { kind, label } = attributes(tag);
            const heading = label ?? NOTE_LABELS[(kind ?? "default") as keyof typeof NOTE_LABELS];

            return quote(`**${heading}**\n\n${content}`);
        })
        .replace(/^<PullQuote\b([^>]*)>\n([\s\S]*?)\n<\/PullQuote>$/gm, (_match, tag: string, content: string) =>
        {
            const { cite } = attributes(tag);

            return quote(cite ? `${content}\n\n— ${cite}` : content);
        })
        .replace(/^<Figure\b([\s\S]*?)\/>$/gm, (_match, tag: string) =>
        {
            const { src = "", alt = "", caption, credit } = attributes(tag);
            const url = src.startsWith("/") ? `${siteUrl}${src}` : src;
            const line = [caption, credit].filter(Boolean).join(" ");

            return line ? `![${alt}](${url})\n\n*${line}*` : `![${alt}](${url})`;
        });

    const leftover = /^<([A-Z]\w*)/m.exec(plain);

    if (leftover)
    {
        throw new Error(`no plain-markdown form for <${leftover[1]}>`);
    }

    return plain;
}

/**
 * An article as a reader gets it: what the page prints above and below the body, in markdown.
 *
 * The frontmatter is not dropped but rendered, because the body has no heading of its own
 * and its footer citations exist only in `sources:`. `excerpt` and `tags` are left out:
 * the one is the body in brief, the other is navigation.
 */
export function articleMarkdown(article: Article, siteUrl: string): string
{
    const header = [
        `# ${article.title}`,
        article.subtitle && `*${article.subtitle}*`,
        formatArticleDate(article.date),
    ].filter(Boolean).join("\n\n");

    const sources = article.sources.map((source, index) =>
    {
        const by = [source.publisher, source.date].filter(Boolean).join(", ");

        return `${index + 1}. [${source.title}](${source.url})${by ? ` — ${by}` : ""}`;
    });

    const footer = sources.length > 0 ? `\n\n## Sources\n\n${sources.join("\n")}` : "";

    return `${header}\n\n${plainBlocks(article.body, siteUrl).trim()}${footer}\n`;
}
