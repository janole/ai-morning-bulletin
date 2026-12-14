import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Inline } from "./inline-markdown";

function render(text: string)
{
    return renderToStaticMarkup(createElement(Inline, { text }));
}

describe("Inline", () =>
{
    it("renders links, bold, italics and code spans, nested", () =>
    {
        expect(render("**[Anthropic says](https://a.example/x) more** and *so* `code`"))
            .toBe("<strong><a href=\"https://a.example/x\">Anthropic says</a> more</strong> and <em>so</em> <code>code</code>");
    });

    it("escapes markup and leaves a link that is not http as its label", () =>
    {
        expect(render("a <b> and [x](javascript:void)")).toBe("a &lt;b&gt; and x");
    });

    it("prints plain text unchanged", () =>
    {
        expect(render("5 * 3 is not emphasis")).toBe("5 * 3 is not emphasis");
    });
});
