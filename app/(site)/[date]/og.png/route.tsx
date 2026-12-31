import { socialCard } from "../../../social-card";
import { listBulletins, splitBulletinDate } from "../../bulletin-list";

export const dynamic = "force-static";
export const dynamicParams = false;

/** One card per edition, at `/YYYY-MM-DD/og.png`. */
export async function generateStaticParams()
{
    return (await listBulletins()).map((bulletin) => ({ date: bulletin.date }));
}

/** The edition's social card: its date and headline. */
export async function GET(_request: Request, props: { params: Promise<{ date: string }> })
{
    const { date } = await props.params;
    const edition = (await listBulletins()).find((bulletin) => bulletin.date === date);

    return socialCard({ kind: "edition", date: splitBulletinDate(date).line, headline: edition?.headline ?? date });
}
