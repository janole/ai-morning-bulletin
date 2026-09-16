import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test } from "vitest";

import { useMDXComponents } from "../../mdx-components";
import { BlockQuote, PullQuote, swissBlocks, swissComponents } from "./blocks";
import styles from "./prose.module.css";

describe("BlockQuote", () =>
{
    test("stays a blockquote and keeps its native attributes", () =>
    {
        const html = renderToStaticMarkup(
            <BlockQuote cite="https://example.com/source" id="q1" lang="en"><p>Quoted.</p></BlockQuote>,
        );

        expect(html.startsWith("<blockquote")).toBe(true);
        expect(html).toContain("cite=\"https://example.com/source\"");
        expect(html).toContain("id=\"q1\"");
        expect(html).toContain("lang=\"en\"");
    });

    test("keeps a caller's own className alongside the block's", () =>
    {
        const html = renderToStaticMarkup(<BlockQuote className="host"><p>Quoted.</p></BlockQuote>);

        expect(html).toContain("host");
        expect(html).toContain(styles.quote);
    });

    test("wraps its children rather than flattening them", () =>
    {
        const Nested = swissComponents.blockquote;
        const html = renderToStaticMarkup(
            <BlockQuote>
                <p>First <em>paragraph</em> with a <a href="/x">link</a>.</p>
                <p>Second paragraph.</p>
                <Nested><p>A quote inside the quote.</p></Nested>
            </BlockQuote>,
        );

        expect(html).toContain("<em>paragraph</em>");
        expect(html).toContain("<a href=\"/x\">link</a>");
        expect(html.match(/<p>/g)).toHaveLength(3);
        // The nested quote is a quote too, so the pair has to be two blockquotes deep.
        expect(html.match(/<blockquote/g)).toHaveLength(2);
    });

    test("marks the quote mark as decorative", () =>
    {
        const html = renderToStaticMarkup(<BlockQuote><p>Quoted.</p></BlockQuote>);

        expect(html).toContain("<svg aria-hidden=\"true\"");
        expect(html).toContain(styles.quoteMark);
    });
});

describe("PullQuote", () =>
{
    test("is the same block as a markdown quote", () =>
    {
        const pull = renderToStaticMarkup(<PullQuote><p>Louder.</p></PullQuote>);
        const plain = renderToStaticMarkup(<BlockQuote><p>Quieter.</p></BlockQuote>);

        for (const shared of [styles.block, styles.quote, styles.quoteMark, styles.quoteBody])
        {
            expect(pull).toContain(shared);
            expect(plain).toContain(shared);
        }
    });

    test("renders an authored cite as a caption below the quoted words", () =>
    {
        const html = renderToStaticMarkup(<PullQuote cite="The attribution gap, restated"><p>Louder.</p></PullQuote>);

        expect(html).toContain("The attribution gap, restated");
        expect(html.indexOf("<figcaption")).toBeGreaterThan(html.indexOf("</blockquote>"));
        // A `figcaption` captions its figure only while it is the figure's first or last
        // child — nested one level deeper it is an unrelated element that happens to fit.
        expect(html.endsWith("</figcaption></figure>")).toBe(true);
    });

    test("omits the caption when there is nothing to caption", () =>
    {
        expect(renderToStaticMarkup(<PullQuote><p>Louder.</p></PullQuote>)).not.toContain("<figcaption");
    });
});

describe("the blockquote mapping", () =>
{
    test("is part of the Swiss set", () =>
    {
        expect(swissComponents.blockquote).toBe(BlockQuote);
    });

    // The guard on the leak: `mdx-components.js` is the base component set for every
    // `MDXRemote` on the site, including the competing article designs, and those map
    // the three authored blocks and nothing else.
    test("requires an explicit Swiss surface mapping", () =>
    {
        expect(useMDXComponents().blockquote).toBeUndefined();
        expect(useMDXComponents(swissComponents).blockquote).toBe(BlockQuote);
    });

    test("does not reach a caller that brought its own set", () =>
    {
        expect(useMDXComponents(swissBlocks).blockquote).toBeUndefined();
        expect(swissBlocks).not.toHaveProperty("blockquote");
    });
});
