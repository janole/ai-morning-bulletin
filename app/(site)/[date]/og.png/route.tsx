import { socialCard } from "../../../social-card";
import { listBulletins, splitBulletinDate } from "../../bulletin-list";

export const dynamic = "force-static";
export const dynamicParams = false;

/** One card per edition, at `/YYYY-MM-DD/og.png`. */
export async function generateStaticParams()
{
    return (await listBulletins()).map((bulletin) => ({ date: bulletin.date }));
}

/** The edition's social card: its date, its headline and, from 2026-12-09, the drawing of its lead story card. */
export async function GET(_request: Request, props: { params: Promise<{ date: string }> })
{
    const { date } = await props.params;
    const edition = (await listBulletins()).find((bulletin) => bulletin.date === date);

    const lead = edition?.cards[0];

    return socialCard({
        kind: "news",
        date: splitBulletinDate(date).line,
        headline: edition?.headline ?? date,
        drawing: lead && { topic: lead.kind, story: lead.story },
    });
}
