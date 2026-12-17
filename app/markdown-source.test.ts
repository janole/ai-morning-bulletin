import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { bulletinMarkdown } from "./markdown-source";

describe("bulletinMarkdown", () =>
{
    it("drops the frontmatter and keeps the body verbatim", () =>
    {
        const body = "# ☀️ AI Morning Bulletin — Thursday, 2026-09-24\n\n> *Tagline.*\n";

        expect(bulletinMarkdown(`---\ntitle: x\ncoverage:\n  - id: y\n---\n\n${body}`)).toBe(body);
    });

    it("strips the frontmatter of every edition in bulletins/", () =>
    {
        const dir = path.join(process.cwd(), "bulletins");

        for (const file of fs.readdirSync(dir).filter((name) => /^ai-morning-bulletin-\d{4}-\d{2}-\d{2}\.md$/.test(name)))
        {
            const markdown = bulletinMarkdown(fs.readFileSync(path.join(dir, file), "utf8"));

            expect(markdown, file).toMatch(/^# /);
            expect(markdown, file).not.toMatch(/^coverage:/m);
        }
    });
});
