import fs from "node:fs";
import path from "node:path";

import { bulletinMarkdown } from "../../../markdown-source";

export const dynamic = "force-static";
export const dynamicParams = false;

const BULLETINS = path.join(process.cwd(), "bulletins");
const SOURCE = /^ai-morning-bulletin-(\d{4}-\d{2}-\d{2})\.md$/;

/** One source file per edition, emitted by the static export as `bulletins/<date>.md`. */
export function generateStaticParams()
{
    return fs.readdirSync(BULLETINS)
        .map((file) => SOURCE.exec(file)?.[1])
        .filter((date): date is string => date !== undefined)
        .map((date) => ({ file: `${date}.md` }));
}

/**
 * An edition's authored body from `bulletins/`, not the escaped MDX in `content/`, and
 * without the frontmatter, which is written for the next run rather than a reader.
 *
 * Under `/bulletins/` rather than beside the page at `/<date>/`, because the bulletin pages
 * are a required catch-all and nothing can be nested after one. Only the params listed
 * above ever reach this: an unknown date is a missing file on Pages, and a 500 from
 * `next dev`, which enforces `output: "export"` before the handler runs.
 */
export async function GET(_request: Request, props: { params: Promise<{ file: string }> })
{
    const { file } = await props.params;
    const source = fs.readFileSync(path.join(BULLETINS, `ai-morning-bulletin-${file}`), "utf8");

    return new Response(bulletinMarkdown(source), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
