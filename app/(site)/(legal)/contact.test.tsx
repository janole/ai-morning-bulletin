import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Contact } from "./contact";
import { metadata } from "./layout";

const sample = {
    LEGAL_ADDRESS: "Example & Co.\r\n\n Musterstraße 1 \n12345 Musterstadt\nDeutschland",
    LEGAL_EMAIL: "contact+test@example.invalid",
    LEGAL_FAX: "+49 30 000-12345",
};

describe("legal notices", () =>
{
    beforeEach(() =>
    {
        vi.stubEnv("REQUIRE_LEGAL_CONTACT", undefined);

        for (const key of Object.keys(sample))
        {
            vi.stubEnv(key, undefined);
        }
    });

    afterEach(() => vi.unstubAllEnvs());

    it("keeps its own noindex directive", () =>
    {
        expect(metadata.robots).toMatchObject({ index: false });
    });

    it("keeps local builds and pull requests independent of secrets", () =>
    {
        expect(renderToStaticMarkup(<Contact lang="de" />)).toContain("Faxnummer ergänzen");
        expect(renderToStaticMarkup(<Contact lang="en" />)).toContain("Fax number pending");
    });

    it("rejects a deployment with no settings", () =>
    {
        vi.stubEnv("REQUIRE_LEGAL_CONTACT", "true");
        expect(() => renderToStaticMarkup(<Contact lang="de" />)).toThrow("Missing LEGAL_ADDRESS");
    });

    it.each(Object.keys(sample))("rejects a blank %s even with the remaining settings", (key) =>
    {
        for (const [name, value] of Object.entries(sample))
        {
            vi.stubEnv(name, name === key ? "  " : value);
        }

        expect(() => renderToStaticMarkup(<Contact lang="en" />)).toThrow(key);
    });

    it.each([["LEGAL_EMAIL", "user@example.invalid?bcc=other@example.invalid"], ["LEGAL_FAX", "030 000 123"]])("rejects malformed %s without printing its value", (key, invalid) =>
    {
        for (const [name, value] of Object.entries(sample))
        {
            vi.stubEnv(name, name === key ? invalid : value);
        }

        const render = () => renderToStaticMarkup(<Contact lang="en" />);

        expect(render).toThrow(key);
        expect(render).not.toThrow(invalid);
    });

    it.each(["de", "en"] as const)("renders escaped address lines and working contact links in %s", (lang) =>
    {
        for (const [name, value] of Object.entries(sample))
        {
            vi.stubEnv(name, value);
        }

        const html = renderToStaticMarkup(<Contact lang={lang} />);

        expect(html).toContain("<div>Example &amp; Co.</div><div>Musterstraße 1</div><div>12345 Musterstadt</div><div>Deutschland</div>");
        expect(html).toContain("href=\"mailto:contact+test@example.invalid\"");
        expect(html).toContain("href=\"fax:+493000012345\"");
        expect(html).toContain(sample.LEGAL_FAX);
        expect(html).not.toContain("<mark>");
    });
});
