import type { Metadata } from "next";
import Link from "next/link";
import { importPage } from "nextra/pages";
import type { ComponentProps } from "react";

import { site, socialCardMetadata } from "../../../site.config";
import bands from "../../../theme/swiss/bands.module.css";
import { swissComponents } from "../../../theme/swiss/blocks";
import primitives from "../../../theme/swiss/primitives.module.css";
import { Prose } from "../../../theme/swiss/prose";
import furniture from "../../furniture.module.css";
import styles from "../bulletin.module.css";
import { BulletinHeading } from "../bulletin-heading";
import { listBulletins, listFinds, splitBulletinDate } from "../bulletin-list";
import { EditionFront } from "../deck";
import { storyCards } from "../deck-data";
import { dayWire } from "../story-list";
import { WireBand } from "../wire";

/* Carried by every edition, so they distinguish none of them. They are the vault's
   taxonomy, which the generator is required to emit; on a page of a publication called AI
   Morning Bulletin they say nothing a reader does not already know.

   Still needed after `topics` arrived: the editions written before it have their topical
   tags mixed into `tags`, and this is what separates them back out. */
const VAULT_TAGS = new Set(["ai", "bulletin", "news", "morning-briefing"]);

export const dynamicParams = false;

/** One page per edition in `content/`, at `/YYYY-MM-DD/`. */
export async function generateStaticParams()
{
    return (await listBulletins()).map((bulletin) => ({ date: bulletin.date }));
}

/** The edition's own title, meta line and social card; `noindex` comes from the layout. */
export async function generateMetadata(props: { params: Promise<{ date: string }> }): Promise<Metadata>
{
    const { date } = await props.params;
    const { metadata } = await importPage([date]);
    const frontMatter = metadata as Record<string, unknown>;
    const headline = typeof frontMatter.headline === "string" ? frontMatter.headline : date;

    return {
        // Absolute: the title already names the publication ("AI Morning Bulletin — <date>"),
        // and the layout's template would name it twice.
        title: { absolute: typeof frontMatter.title === "string" ? frontMatter.title : date },
        description: typeof frontMatter.description === "string" ? frontMatter.description : undefined,
        ...socialCardMetadata(`/${date}/og.png`, `${site.name}, ${splitBulletinDate(date).line}: ${headline}. Labelled as AI-generated.`, headline),
    };
}

/**
 * One edition, outside the Nextra docs shell (Plan 011, `new-shell`).
 *
 * The body is still the MDX that `pnpm run import` compiles into `content/`, and Nextra
 * still compiles it: what left is `nextra-theme-docs`, the documentation chrome around it.
 * In its place this page gets the masthead and colophon every other page has.
 *
 * An edition that carries `cards` (from 2026-12-13) opens with concept A's deck, and the
 * written edition follows under its own heading. One without them is the page it always
 * was: dateline, headline, summary, sections.
 *
 * A day with a wire (`wire/<date>.yaml`) gets its band under the deck, or above the written
 * edition when there is no deck.
 */
export default async function EditionPage(props: { params: Promise<{ date: string }> })
{
    const { date } = await props.params;
    const { default: MDXContent, metadata } = await importPage([date]);
    const frontMatter = metadata as Record<string, unknown>;
    const headline = typeof frontMatter.headline === "string" ? frontMatter.headline : undefined;
    const cards = storyCards(frontMatter);
    const deck = cards.length > 0 && headline !== undefined;
    const tags = topicsOf(frontMatter);

    const bulletins = await listBulletins();
    const index = bulletins.findIndex((bulletin) => bulletin.date === date);
    const newer = bulletins[index - 1];
    const older = bulletins[index + 1];
    const finds = deck ? (await listFinds()).filter((find) => find.date === date) : [];
    const wire = await dayWire(date);

    return (
        <>
            {deck && (
                <EditionFront
                    cards={cards}
                    date={date}
                    finds={finds}
                    fullEdition="#edition"
                    headline={headline}
                    kicker="Briefing"
                    wire={wire}
                />
            )}

            {!deck && wire && <WireBand date={date} {...wire} />}

            {/* Pagefind indexes only pages carrying this attribute. On `<article>`, so the
                masthead, the deck and the colophon stay out of the index; the deck says
                nothing the edition below it does not. The title is stated because Pagefind
                would otherwise take the first h1, which under a deck is outside. */}
            <article data-pagefind-body data-pagefind-meta={`title:${headline ?? date}`} id="edition">
                <Prose className={styles.body}>
                    <MDXContent
                        components={{
                            ...swissComponents,
                            // Under a deck the page's h1 is already printed above, so the
                            // edition's own becomes the heading of the section it opens.
                            h1: deck
                                ? () => <h2 className={`${primitives.headline} ${styles.headline} ${styles.fullHeading}`}>The full edition</h2>
                                : (headingProps: ComponentProps<"h1">) => <BulletinHeading {...headingProps} date={date} headline={headline} />,
                        }}
                    />
                </Prose>

                {tags.length > 0 && (
                    <section className={`${primitives.grid} ${furniture.tags} ${styles.tags}`}>
                        <p className={bands.metaLabel}>Tags</p>
                        <ul className={`${primitives.label} ${furniture.tagList}`}>
                            {tags.map((tag) => <li className={furniture.tag} key={tag}>{tag}</li>)}
                        </ul>
                    </section>
                )}
            </article>

            {(older || newer) && (
                <nav aria-label="Editions" className={styles.pager}>
                    {older
                        ? (
                            <Link className={styles.pagerLink} href={older.route}>
                                <span className={bands.metaLabel}>‹ Previous edition</span>
                                <span className={styles.pagerHeadline}>{older.headline}</span>
                            </Link>
                        )
                        : <span />}
                    {newer && (
                        <Link className={`${styles.pagerLink} ${styles.pagerNext}`} href={newer.route}>
                            <span className={bands.metaLabel}>Next edition ›</span>
                            <span className={styles.pagerHeadline}>{newer.headline}</span>
                        </Link>
                    )}
                </nav>
            )}
        </>
    );
}

/** A frontmatter key read as a list of strings, which reaches this as unknown YAML. */
function stringList(frontMatter: Record<string, unknown>, key: string): string[]
{
    const value = frontMatter[key];

    return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === "string") : [];
}

/**
 * The topical tags rendered under an edition.
 *
 * `topics` is the public field. The editions that predate it have none and instead append
 * their topical tags to `tags`, after the four vault tags every edition carries, so those
 * are recovered by subtraction. A current edition's `tags` is exactly the four, which
 * subtracts to nothing; that is why the fallback cannot simply be unioned in.
 */
function topicsOf(frontMatter: Record<string, unknown>): string[]
{
    const topics = stringList(frontMatter, "topics");

    return topics.length > 0 ? topics : stringList(frontMatter, "tags").filter((tag) => !VAULT_TAGS.has(tag.toLowerCase()));
}
