import { generateStaticParamsFor, importPage } from "nextra/pages";
import { useMDXComponents as getDocsMDXComponents } from "nextra-theme-docs";
import type { ComponentProps } from "react";

import bands from "../../../theme/swiss/bands.module.css";
import { swissComponents } from "../../../theme/swiss/blocks";
import primitives from "../../../theme/swiss/primitives.module.css";
import { Prose } from "../../../theme/swiss/prose";
import furniture from "../../furniture.module.css";
import styles from "../bulletin.module.css";
import { BulletinHeading } from "../bulletin-heading";

// A REQUIRED catch-all, not the optional `[[...mdxPath]]` Nextra's own starter uses:
// the optional form also matches "/", which would collide with the landing page in
// the sibling `(site)` root layout.
export const generateStaticParams = generateStaticParamsFor("mdxPath");

/** Per-page metadata taken from the MDX frontmatter. */
export async function generateMetadata(props: { params: Promise<{ mdxPath: string[] }> })
{
    const params = await props.params;
    const { metadata } = await importPage(params.mdxPath);

    return metadata;
}

// The ONE thing still taken from `nextra-theme-docs`, and taken deliberately: its wrapper
// is what renders the table of contents, the breadcrumb, prev/next and the
// `data-pagefind-body` marker, none of which this site has rebuilt yet. Its *element*
// components are not — those come from `mdx-components.js`, which is Swiss.
const DocsShell = getDocsMDXComponents().wrapper;

/**
 * An edition's topical tags, set as an article sets its own.
 *
 * Deliberately the same markup and the same three furniture classes rather than a
 * bulletin-flavoured copy: the two surfaces are meant to be tuned together later, and a
 * second implementation is what makes that a merge instead of an edit.
 */
function Tags({ tags }: { tags: string[] })
{
    return (
        <section className={`${primitives.grid} ${furniture.tags} ${styles.tags}`}>
            <p className={bands.metaLabel}>Tags</p>
            <ul className={`${primitives.label} ${furniture.tagList}`}>
                {tags.map((tag) => <li className={furniture.tag} key={tag}>{tag}</li>)}
            </ul>
        </section>
    );
}

/* Carried by every edition, so they distinguish none of them. They are the vault's
   taxonomy — what makes the store filterable — and the generator is required to emit them;
   on a page of a publication called AI Morning Bulletin they say nothing a reader does not
   already know, and they push the tags that do say something onto a second line.

   Still needed after `topics` arrived: the editions written before it have their topical
   tags mixed into `tags`, and this is what separates them back out. */
const VAULT_TAGS = new Set(["ai", "bulletin", "news", "morning-briefing"]);

/** A frontmatter key read as a list of strings, which reaches this as unknown YAML. */
function stringList(metadata: object, key: string): string[]
{
    const value = key in metadata ? (metadata as Record<string, unknown>)[key] : undefined;

    return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === "string") : [];
}

/**
 * The topical tags rendered under an edition.
 *
 * `topics` is the public field and the only one the current contract writes. The ~73
 * editions that predate it have no `topics` at all and instead append their topical tags
 * to `tags`, after the four vault tags every edition carries — so those are recovered by
 * subtraction. A current edition's `tags` is exactly the four, which subtracts to nothing;
 * that is why the fallback cannot simply be unioned in.
 */
function topicsOf(metadata: object): string[]
{
    const topics = stringList(metadata, "topics");

    return topics.length > 0 ? topics : stringList(metadata, "tags").filter((tag) => !VAULT_TAGS.has(tag.toLowerCase()));
}

/** Renders every MDX file under `content/` (docs and blog posts alike). */
export default async function Page(props: { params: Promise<{ mdxPath: string[] }> })
{
    const params = await props.params;
    const { default: MDXContent, ...rest } = await importPage(params.mdxPath);
    const date = "date" in rest.metadata ? rest.metadata.date : undefined;
    const headline = "headline" in rest.metadata ? rest.metadata.headline : undefined;
    const tags = topicsOf(rest.metadata);

    return (
        <DocsShell {...rest}>
            <div className="docs-shell-body">
                <Prose className={styles.body}>
                    <MDXContent
                        {...props}
                        params={params}
                        components={{
                            ...swissComponents,
                            h1: (headingProps: ComponentProps<"h1">) => (
                                <BulletinHeading {...headingProps} date={date} headline={headline} />
                            ),
                        }}
                    />
                </Prose>

                {/* Outside the prose, like the article's: inside it the section would be a
                    grid item in the prose's own grid and would have to span its tracks, the
                    way the dateline does. */}
                {tags.length > 0 && <Tags tags={tags} />}
            </div>
        </DocsShell>
    );
}
