import type { ReactNode } from "react";

/* The inline markdown an edition's prose uses: a link, bold, italics, a code span. Earliest
   match wins, so a link inside bold is found by the bold's own pass over its contents. */
const TOKEN = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|\*([^*\s][^*]*?)\*/;

/**
 * A passage of an edition's prose as React nodes, for the story page.
 *
 * Not the MDX compiler: a passage is one paragraph lifted out of an edition, and the four
 * inline forms it can hold are all an edition writes. Everything else is printed as text,
 * which React escapes, so a passage can never inject markup.
 */
export function Inline({ text }: { text: string })
{
    return <>{inline(text)}</>;
}

/** The nodes for one run of inline markdown. */
function inline(text: string): ReactNode[]
{
    const out: ReactNode[] = [];
    let rest = text;

    while (rest !== "")
    {
        const match = TOKEN.exec(rest);

        if (!match)
        {
            out.push(rest);
            break;
        }

        if (match.index > 0)
        {
            out.push(rest.slice(0, match.index));
        }

        const [whole, code, label, href, bold, italic] = match;
        const key = out.length;

        if (code !== undefined)
        {
            out.push(<code key={key}>{code}</code>);
        }
        else if (label !== undefined)
        {
            out.push(href !== undefined && /^https?:\/\//.test(href) ? <a href={href} key={key}>{inline(label)}</a> : label);
        }
        else if (bold !== undefined)
        {
            out.push(<strong key={key}>{inline(bold)}</strong>);
        }
        else
        {
            out.push(<em key={key}>{inline(italic ?? "")}</em>);
        }

        rest = rest.slice(match.index + whole.length);
    }

    return out;
}
