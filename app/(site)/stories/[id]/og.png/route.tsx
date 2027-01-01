import { notFound } from "next/navigation";

import { socialCard } from "../../../../social-card";
import { splitBulletinDate } from "../../../bulletin-list";
import type { StoryCard } from "../../../deck-data";
import { listStories, storyLooks } from "../../../story-list";

export const dynamic = "force-static";
export const dynamicParams = false;

/** One card per story that has had a story card, at `/stories/<id>/og.png`; the others keep the site's. */
export async function generateStaticParams()
{
    return (await listStories()).filter((story) => story.card).map((story) => ({ id: story.id }));
}

/** The story's social card: its latest story card's headline, that card's date, and the drawing its page shows. */
export async function GET(_request: Request, props: { params: Promise<{ id: string }> })
{
    const { id } = await props.params;
    const card = (await listStories()).find((story) => story.id === id)?.card;

    if (!card)
    {
        notFound();
    }

    return socialCard({
        kind: "news",
        date: splitBulletinDate(card.date).line,
        headline: card.headline,
        drawing: { topic: card.kind as StoryCard["kind"], story: id, motif: (await storyLooks())(id).motif },
    });
}
