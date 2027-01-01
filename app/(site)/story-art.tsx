import type { StoryCard } from "./deck-data";

/** What a story page is coloured and drawn by: its latest card's kind, or "story" when it was never carded. */
export type StoryTopic = StoryCard["kind"] | "story";

/** The finds page's shelves that no story topic shares a name with; Research and Security are drawn as the topics are. */
type FindShelf = "agents" | "apps" | "essays" | "inference" | "learn" | "local" | "math";

/** Everything that has a colour in `story-look.css` and motifs here. */
export type ArtTopic = StoryTopic | FindShelf;

type Random = () => number;
type Motif = (random: Random) => string;

const INK = "#0a0a0a";
const CREAM = "#f4ead8";

/** The topic's second colour, set beside its ground in `story.module.css`. */
const SECOND = "var(--second)";

/** The topic's colour, for a hole in a shape. */
const GROUND = "var(--ground)";

const round = (value: number) => Math.round(value * 10) / 10;

/** Shapes joined into one string, `draw` called once per index. */
function repeat(count: number, draw: (index: number) => string)
{
    return Array.from({ length: count }, (_, index) => draw(index)).join("");
}

function rect(x: number, y: number, width: number, height: number, fill: string, rest = "")
{
    return `<rect x="${round(x)}" y="${round(y)}" width="${round(width)}" height="${round(height)}" fill="${fill}"${rest}/>`;
}

function circle(x: number, y: number, radius: number, fill: string, rest = "")
{
    return `<circle cx="${round(x)}" cy="${round(y)}" r="${round(radius)}" fill="${fill}"${rest}/>`;
}

function stroke(path: string, color: string, width: number, rest = "")
{
    return `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}"${rest}/>`;
}

function turned(degrees: number, x: number, y: number, shapes: string)
{
    return `<g transform="rotate(${round(degrees)} ${round(x)} ${round(y)})">${shapes}</g>`;
}

/** The part of a motif that moves while its card is pointed at: how far, and how far it turns (`story-look.css`). */
function moving(shapes: string, x = 18, y = -12, degrees = 12)
{
    return `<g class="mv" style="--dx:${x}px;--dy:${y}px;--turn:${degrees}deg">${shapes}</g>`;
}

/* Drawn on a 400 by 220 field that a page crops to its own shape, so shapes may run off the
   edge but the one part in the second colour stays near the middle. */

const looseBlock: Motif = (random) =>
{
    const column = 2 + Math.floor(random() * 5);
    const line = 1 + Math.floor(random() * 2);
    const x = column * 48 - 6;
    const y = line * 48 - 8;

    return repeat(45, (index) => index % 9 === column && Math.floor(index / 9) === line ? "" : rect((index % 9) * 48 - 12, Math.floor(index / 9) * 48 - 10, 41, 41, INK))
        + turned(12 + random() * 14, x + 28, y + 28, moving(rect(x, y, 56, 56, SECOND)));
};

const keyhole: Motif = (random) =>
{
    const x = 130 + random() * 140;

    return circle(x + 24, 108, 100, SECOND) + moving(circle(x, 76, 62, INK) + `<path d="M${round(x - 24)} 110h48l34 140h-116z" fill="${INK}"/>`, -14, 0, 0);
};

const brokenFence: Motif = (random) =>
{
    const broken = 3 + Math.floor(random() * 3);

    return repeat(9, (index) => index === broken ? "" : rect(index * 48 - 6, -20, 26, 270, INK))
        + rect(-10, 52, broken * 48 - 8, 20, INK)
        + rect(broken * 48 + 74, 52, 400, 20, INK)
        + turned(16 + random() * 12, broken * 48, 230, moving(rect(broken * 48 - 6, -60, 26, 320, SECOND)));
};

/** Rows of seats, one of them standing out. Dots are zero-length strokes, which keeps ninety of them small. */
const chamber: Motif = (random) =>
{
    const chosen = 5 + Math.floor(random() * 4);
    let seats = "";
    let marked = "";

    for (let row = 0; row < 6; row++)
    {
        const radius = 78 + row * 37;
        const count = Math.round(Math.PI * radius / 37);

        for (let index = 0; index <= count; index++)
        {
            const angle = Math.PI * index / count;
            const x = round(200 - Math.cos(angle) * radius);
            const y = round(236 - Math.sin(angle) * radius);

            if (row === 2 && index === chosen)
            {
                marked = moving(circle(x, y, 19, SECOND), 0, -20);
            }
            else
            {
                seats += `M${x} ${y}h0`;
            }
        }
    }

    return stroke(seats, INK, 28, " stroke-linecap=\"round\"") + marked;
};

const columns: Motif = (random) =>
{
    const tilted = 1 + Math.floor(random() * 3);
    const column = (x: number, fill: string) => `<path d="M${x - 10} 16h84v18h-84zM${x} 40h14v200h-14zM${x + 25} 40h14v200h-14zM${x + 50} 40h14v200h-14z" fill="${fill}"/>`;

    return rect(-10, -20, 430, 28, INK)
        + repeat(5, (index) => index === tilted ? "" : column(index * 100 - 20, INK))
        + turned(9 + random() * 8, tilted * 100 + 20, 220, moving(column(tilted * 100 - 20, SECOND), 18, -12, 5));
};

const seal: Motif = (random) =>
{
    const x = 120 + random() * 160;
    const points = Array.from({ length: 44 }, (_, index) =>
    {
        const angle = Math.PI * index / 22;
        const reach = index % 2 ? 128 : 158;

        return `${round(x + Math.cos(angle) * reach)},${round(118 + Math.sin(angle) * reach)}`;
    });

    return moving(`<polygon points="${points.join(" ")}" fill="${INK}"/>`, 0, 0, 24)
        + circle(x, 118, 98, SECOND)
        + circle(x, 118, 78, "none", ` stroke="${INK}" stroke-width="9"`)
        + rect(x - 46, 96, 92, 15, INK)
        + rect(x - 46, 124, 50 + random() * 40, 15, INK);
};

const rings: Motif = (random) =>
{
    const x = 110 + random() * 180;

    return repeat(8, (index) => circle(x, 118, 20 + index * 34, "none", ` stroke="${INK}" stroke-width="15"`))
        + repeat(4, (index) =>
        {
            const angle = random() * Math.PI * 2;
            const radius = 54 + index * 34;

            return moving(circle(x + Math.cos(angle) * radius, 118 + Math.sin(angle) * radius * 0.75, 20, SECOND));
        });
};

const orbits: Motif = (random) =>
{
    const x = round(150 + random() * 100);
    const turn = random() * 60;

    return repeat(3, (index) => turned(turn + index * 60, x, 110, `<ellipse cx="${x}" cy="110" rx="210" ry="66" fill="none" stroke="${INK}" stroke-width="17"/>`))
        + moving(circle(x, 110, 40, SECOND));
};

const overlap: Motif = (random) =>
{
    const offset = 62 + random() * 26;
    const reach = Math.sqrt(132 ** 2 - offset ** 2);
    const top = round(110 - reach);
    const bottom = round(110 + reach);

    return moving(circle(200 - offset, 110, 132, INK), -12, 0, 0)
        + circle(200 + offset, 110, 132, SECOND)
        + `<path d="M200 ${top}A132 132 0 0 1 200 ${bottom}A132 132 0 0 1 200 ${top}z" fill="${CREAM}"/>`;
};

const stacks: Motif = (random) =>
{
    const stack = (x: number, count: number) => repeat(count, (index) =>
    {
        const top = index === count - 1;
        const slab = rect(x - 62 + (random() - 0.5) * 24, 196 - index * 31, 124, 25, top ? SECOND : INK, " rx=\"8\"");

        return top ? moving(slab, 0, -20, -7) : slab;
    });

    return stack(60, 3 + Math.floor(random() * 4)) + stack(210, 4 + Math.floor(random() * 3)) + stack(362, 2 + Math.floor(random() * 5));
};

const zigzag: Motif = (random) =>
{
    const shift = round(random() * 90);
    const path = `M${shift - 120} 165${repeat(8, (index) => `L${round(shift - 40 + index * 80)} ${index % 2 ? 165 : 45}`)}`;

    return stroke(path, INK, 44, " transform=\"translate(13 17)\"") + moving(stroke(path, SECOND, 44), -8, -8, 0);
};

const handover: Motif = (random) => repeat(6, (index) =>
{
    const width = 170 + random() * 130;

    const bar = rect(index % 2 ? 420 - width : -20, index * 41 - 14, width, 30, index === 2 ? SECOND : INK);

    return index === 2 ? moving(bar, 26, 0, 0) : bar;
});

const sunburst: Motif = (random) =>
{
    const x = round(110 + random() * 180);
    const turn = random() * 20;
    const tip = (angle: number) => `${round(x + Math.cos(angle) * 520)} ${round(224 + Math.sin(angle) * 520)}`;

    return repeat(12, (index) =>
    {
        const angle = (turn + index * 30) * Math.PI / 180;

        return `<path d="M${x} 224L${tip(angle)}L${tip(angle + 0.26)}z" fill="${INK}"/>`;
    }) + moving(circle(x, 224, 92, SECOND), 0, -18, 0);
};

const rocket: Motif = (random) => turned(24 + random() * 28, 200, 120, moving(
    `<path d="M148 150C148 60 170 10 200 -34C230 10 252 60 252 150zM149 96l-47 78h47zM251 96l47 78h-47z" fill="${INK}"/>`
    + circle(200, 76, 21, CREAM)
    + `<path d="M156 160h88l-16 74l-14 -28l-14 58l-14 -58l-14 28z" fill="${SECOND}"/>`,
    0, -26, 0));

const chevrons: Motif = (random) =>
{
    const marked = 1 + Math.floor(random() * 3);
    const x = round(150 + random() * 100);

    return repeat(5, (index) =>
    {
        const path = `M${x - 300} ${210 + index * 58}L${x} ${index * 58 - 10}L${x + 300} ${210 + index * 58}`;

        return index === marked ? moving(stroke(path, SECOND, 30), 0, -16, 0) : stroke(path, INK, 30);
    });
};

const indents: Motif = (random) =>
{
    const marked = 1 + Math.floor(random() * 4);
    let depth = 0;

    return repeat(6, (index) =>
    {
        depth = Math.max(0, Math.min(3, depth + (random() > 0.4 ? 1 : -1)));

        const line = rect(depth * 52 - 14, index * 41 - 14, 110 + random() * 190, 30, index === marked ? SECOND : INK);

        return index === marked ? moving(line, 30, 0, 0) : line;
    });
};

const tiles: Motif = (random) => repeat(28, (index) =>
{
    const fill = random() < 0.16 ? SECOND : INK;

    return `<path transform="translate(${(index % 7) * 60 - 10} ${Math.floor(index / 7) * 60 - 10}) rotate(${Math.floor(random() * 4) * 90} 30 30)" d="M0 0h60a60 60 0 0 1 -60 60z" fill="${fill}"/>`;
});

const piggyBank: Motif = (random) => moving(circle(181 + random() * 28, 44, 23, SECOND), 0, 16, 0)
    + `<ellipse cx="195" cy="126" rx="85" ry="54" fill="${INK}"/>`
    + rect(142, 158, 26, 38, INK)
    + rect(220, 158, 26, 38, INK)
    + rect(261, 110, 38, 38, INK, " rx=\"8\"")
    + `<path d="M225 87L261 61L265 110z" fill="${INK}"/>`
    + stroke("M114 118C93 118 89 94 106 89", INK, 10)
    + circle(250, 113, 7, GROUND);

const briefcase: Motif = (random) => turned((random() - 0.5) * 16, 200, 110,
    stroke("M154 74V36H246V74", INK, 20)
    + rect(82, 66, 236, 140, INK, " rx=\"18\"")
    + rect(82, 124, 236, 9, GROUND)
    + moving(rect(176, 104, 48, 48, SECOND, " rx=\"6\""), 0, -10, 10));

const shopfront: Motif = (random) =>
{
    const doorLeft = random() < 0.5;

    return rect(88, 60, 224, 170, INK)
        + rect(doorLeft ? 112 : 226, 142, 62, 90, CREAM)
        + rect(doorLeft ? 194 : 108, 142, 98, 52, GROUND)
        + moving(repeat(6, (index) =>
        {
            const fill = index % 2 ? CREAM : SECOND;

            return rect(68 + index * 44, 24, 44, 84, fill) + circle(90 + index * 44, 108, 22, fill);
        }), 0, -8, 0);
};

const priceTag: Motif = (random) => turned(-26 + random() * 16, 200, 110,
    stroke("M136 110C90 60 40 150 -60 90", INK, 9)
    + `<path d="M96 110L156 44H330V176H156z" fill="${INK}"/>`
    + circle(146, 110, 14, GROUND)
    + moving(circle(214, 86, 19, SECOND) + circle(276, 134, 19, SECOND) + stroke("M284 72L206 148", SECOND, 15), 0, 0, 16));

const prompt: Motif = (random) => stroke("M112 42L184 110L112 178", INK, 38)
    + moving(rect(200, 158, 84 + random() * 40, 34, SECOND), 26, 0, 0);

const bug: Motif = (random) => turned(-28 + random() * 56, 200, 110, moving(
    stroke("M150 84L98 54M146 122H82M150 158L98 194M250 84L302 54M254 122H318M250 158L302 194M184 22L164 -6M216 22L236 -6", INK, 13)
    + circle(200, 40, 32, INK)
    + `<ellipse cx="200" cy="124" rx="66" ry="82" fill="${INK}"/>`
    + stroke("M200 62V206", GROUND, 7)
    + circle(170, 100, 15, SECOND)
    + circle(230, 100, 15, SECOND)
    + circle(172, 152, 12, SECOND)
    + circle(228, 152, 12, SECOND),
    10, -10, 9));

/** A lane that leaves the lane at height `from` for the height `to`, and either merges back at `end` or runs off the edge. */
type Lane = { start: number; end?: number; from: number; to: number };

/** Lanes of a code history with their commits, one lane in the second colour. */
function history(main: number, lanes: Lane[], commits: [x: number, y: number][], marked: Lane | undefined)
{
    const line = ({ start, end, from, to }: Lane, color: string) => stroke(
        `M${round(start)} ${from}C${round(start + 28)} ${from} ${round(start + 18)} ${to} ${round(start + 46)} ${to}`
        + (end === undefined ? "H470" : `H${round(end - 46)}C${round(end - 18)} ${to} ${round(end - 28)} ${from} ${round(end)} ${from}`),
        color, 12);
    const dots = (onMarked: boolean, color: string) => commits
        .filter(([, y]) => (y === marked?.to) === onMarked)
        .map(([x, y]) => circle(x, y, 15, color) + circle(x, y, 6, GROUND))
        .join("");

    // The marked lane goes first, so the lane it leaves covers its end.
    return (marked ? line(marked, SECOND) : "")
        + stroke(`M-60 ${main}H470`, INK, 12)
        + lanes.filter((lane) => lane !== marked).map((lane) => line(lane, INK)).join("")
        + dots(false, INK)
        + moving(dots(true, SECOND), 14, 0, 0);
}

/** One motif in two versions, level or tilted, so that a deck shows both only once a topic starts repeating itself. */
const branches: Motif = (random) =>
{
    const near = (x: number) => x + (random() - 0.5) * 20;
    const shift = near(0);

    if (random() < 0.5)
    {
        const [first, merge, upper, lower] = [62 + shift, near(330), near(150), near(176)];
        const lanes = [{ start: first, end: merge, from: 136, to: 82 }, { start: upper, from: 82, to: 30 }, { start: lower, from: 136, to: 190 }];

        return history(136, lanes, [[first, 136], [lower, 136], [merge, 136], [upper, 82], [near(236), 82], [near(250), 30], [near(262), 190], [near(336), 190]], lanes[Math.floor(random() * 3)]);
    }

    const [first, merge, upper, lower, lowest] = [66 + shift, near(330), near(150), near(110), near(196)];
    const lanes = [{ start: first, end: merge, from: 112, to: 62 }, { start: upper, from: 62, to: 12 }, { start: lower, from: 112, to: 162 }, { start: lowest, from: 162, to: 212 }];

    return turned(-16, 200, 110, history(112, lanes, [[first, 112], [lower, 112], [near(216), 112], [merge, 112], [upper, 62], [near(232), 62], [near(260), 12], [lowest, 162], [near(276), 162], [near(288), 212]], lanes[Math.floor(random() * 4)]));
};

/* The finds page's own. A wide card there shows only the middle half of the field, so these keep to it. */

const codeTag: Motif = (random) =>
{
    const gap = round(random() * 10);

    return stroke(`M${168 - gap} 38L${122 - gap} 110L${168 - gap} 182M${232 + gap} 38L${278 + gap} 110L${232 + gap} 182`, INK, 24)
        + moving(stroke("M216 30L184 190", SECOND, 24));
};

const house: Motif = (random) =>
{
    const x = round(158 + (random() - 0.5) * 60);

    return `<path d="M200 -20L380 116H330V240H70V116H20z" fill="${INK}"/>` + moving(rect(x, 104, 84, 84, SECOND), 0, -10, 8);
};

const chip: Motif = (random) =>
{
    const size = 84 + random() * 40;

    return repeat(6, (index) => rect(98 + index * 37, -10, 18, 240, INK) + rect(80, 6 + index * 37, 240, 18, INK))
        + rect(100, 10, 200, 200, INK, " rx=\"12\"")
        + moving(rect(200 - size / 2, 110 - size / 2, size, size, SECOND), 0, 0, 45);
};

const triangles: Motif = (random) =>
{
    const x = round(200 + (random() - 0.5) * 70);

    return `<path d="M40 214L200 -40L360 214z" fill="${INK}"/>`
        + moving(`<path d="M${x - 72} 208L${x} 98L${x + 72} 208z" fill="${SECOND}"/>`, 0, -22, 0)
        + rect(-10, 206, 420, 30, INK);
};

const stairs: Motif = (random) =>
{
    const step = 1 + Math.floor(random() * 3);

    return repeat(6, (index) => rect(20 + index * 62, 190 - index * 33, 440, 60, INK))
        + moving(circle(51 + step * 62, 156 - step * 33, 34, SECOND), 40, -26, 0);
};

const quoteMarks: Motif = (random) =>
{
    const mark = (x: number, fill: string) => `<path d="M${x} 46h79v69c0 35-21 56-59 62v-30c16-4 23-13 23-27h-43z" fill="${fill}"/>`;
    const x = round(108 + random() * 8);

    return mark(x, INK) + moving(mark(x + 102, SECOND), 10, -14, 6);
};

const appGrid: Motif = (random) =>
{
    const column = 1 + Math.floor(random() * 3);
    const line = Math.floor(random() * 3);
    const x = column * 84 - 4;
    const y = line * 80 - 6;

    return repeat(15, (index) => index === line * 5 + column ? "" : rect((index % 5) * 84 - 4, Math.floor(index / 5) * 80 - 6, 70, 70, INK, " rx=\"16\""))
        + turned(10 + random() * 12, x + 35, y + 35, moving(rect(x, y, 70, 70, SECOND, " rx=\"16\""), 8, -8, 20));
};

const toggle: Motif = (random) =>
{
    const y = round(110 + (random() - 0.5) * 50);

    return rect(108, y - 50, 184, 100, INK, " rx=\"50\"") + moving(circle(242, y, 37, SECOND), -84, 0, 0);
};

const click: Motif = (random) =>
{
    const ray = (index: number, reach: number) =>
    {
        const angle = (125 + index * 50) * Math.PI / 180;

        return `${round(158 + Math.cos(angle) * reach)} ${round(76 + Math.sin(angle) * reach)}`;
    };

    return turned(random() * 20 - 10, 200, 110,
        moving(repeat(5, (index) => stroke(`M${ray(index, 26)}L${ray(index, 66)}`, SECOND, 17)), -8, -8, 0)
        + `<path d="M158 76V214L192 184L216 236L250 220L226 170H272z" fill="${INK}"/>`);
};

/* The lead card shows only a disc of the field, 110 around its centre, on a card as black as `INK`:
   where black meets the disc's edge, the disc loses its outline. These five single objects do that
   when they are cut to a disc, so each has a second drawing for it, smaller and whole, that keeps
   its black within 100 of the centre. Elsewhere the first drawings stay, being the bolder ones. */

const briefcaseInDisc: Motif = (random) => turned((random() - 0.5) * 16, 190, 114,
    stroke("M161 78V48H219V78", INK, 14)
    + rect(119, 72, 142, 98, INK, " rx=\"14\"")
    + rect(140, 72, 13, 98, CREAM)
    + rect(227, 72, 13, 98, CREAM)
    + rect(153, 112, 74, 7, GROUND)
    + moving(rect(173, 98, 34, 34, SECOND, " rx=\"5\""), 0, -8, 10));

const overlapInDisc: Motif = (random) =>
{
    const radius = 64;
    const offset = 28 + random() * 10;
    const reach = Math.sqrt(radius ** 2 - offset ** 2);
    const top = round(110 - reach);
    const bottom = round(110 + reach);

    return moving(circle(194 - offset, 110, radius, INK), -8, 0, 0)
        + circle(194 + offset, 110, radius, SECOND)
        + `<path d="M194 ${top}A${radius} ${radius} 0 0 1 194 ${bottom}A${radius} ${radius} 0 0 1 194 ${top}z" fill="${CREAM}"/>`;
};

const rocketInDisc: Motif = (random) => turned(24 + random() * 28, 195, 110, moving(
    `<path d="M158 146C158 88 172 52 195 22C218 52 232 88 232 146zM164 100v58h-38zM226 100l38 58h-38z" fill="${INK}"/>`
    + circle(195, 88, 15, CREAM)
    + `<path d="M164 153h62l-11 44l-10 -18l-10 27l-10 -27l-10 18z" fill="${SECOND}"/>`,
    0, -14, 0));

const shopfrontInDisc: Motif = (random) =>
{
    const doorLeft = random() < 0.5;

    return rect(129, 70, 126, 104, INK)
        + rect(doorLeft ? 142 : 204, 118, 38, 56, CREAM)
        + rect(doorLeft ? 192 : 141, 118, 51, 32, GROUND)
        + moving(repeat(6, (index) =>
        {
            const fill = index % 2 ? CREAM : SECOND;

            return rect(117 + index * 25, 46, 25, 46, fill) + circle(129.5 + index * 25, 92, 12.5, fill);
        }), 0, -6, 0);
};

const sealInDisc: Motif = (random) =>
{
    const points = Array.from({ length: 36 }, (_, index) =>
    {
        const angle = Math.PI * index / 18;
        const reach = index % 2 ? 76 : 91;

        return `${round(192 + Math.cos(angle) * reach)},${round(110 + Math.sin(angle) * reach)}`;
    });

    return moving(`<polygon points="${points.join(" ")}" fill="${INK}"/>`, 0, 0, 24)
        + circle(192, 110, 63, SECOND)
        + circle(192, 110, 51, "none", ` stroke="${INK}" stroke-width="6"`)
        + rect(163, 95, 58, 10, INK)
        + rect(163, 114, 30 + random() * 26, 10, INK);
};

/** The motifs with a drawing of their own for the lead card's disc. */
const IN_DISC = new Map<Motif, Motif>([[briefcase, briefcaseInDisc], [overlap, overlapInDisc], [rocket, rocketInDisc], [shopfront, shopfrontInDisc], [seal, sealInDisc]]);

/** Three motifs a topic, or four: `OWN_MOTIFS` has to be a multiple of each count. */
const MOTIFS: Record<ArtTopic, [Motif, Motif, Motif, Motif?]> = {
    security: [looseBlock, keyhole, brokenFence],
    policy: [chamber, columns, seal],
    research: [rings, orbits, overlap],
    business: [piggyBank, briefcase, shopfront, priceTag],
    launch: [sunburst, rocket, chevrons],
    coding: [prompt, bug, branches],
    story: [overlap, tiles, rings],
    agents: [codeTag, indents, handover],
    apps: [appGrid, toggle, click],
    essays: [quoteMarks, indents, overlap],
    inference: [chip, stacks, chevrons],
    learn: [stairs, sunburst, orbits],
    local: [house, chip, rings],
    math: [triangles, zigzag, overlap],
};

/** What a find's shelf is coloured and drawn by; an unfiled find, or a shelf without a colour yet, takes the neutral lilac. */
export function findTopic(shelf: string | undefined): ArtTopic
{
    return shelf && Object.hasOwn(MOTIFS, shelf) ? shelf as ArtTopic : "story";
}

/** FNV-1a: a story id as the number its drawing is seeded with. */
function hash(text: string)
{
    return [...text].reduce((value, letter) => Math.imul(value ^ letter.charCodeAt(0), 0x01000193) >>> 0, 0x811c9dc5);
}

/** Mulberry32, so a story draws the same picture in every build. */
function seeded(seed: number): Random
{
    let state = seed;

    return () =>
    {
        state = (state + 0x6d2b79f5) | 0;

        let value = Math.imul(state ^ (state >>> 15), 1 | state);

        value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;

        return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
}

/** What `ownMotif` counts to: divisible by three and by four, so that every motif of a topic comes up equally often. */
const OWN_MOTIFS = 12;

/** The motif a story takes when nothing around it has taken the same one; a topic counts it round its own motifs. */
export function ownMotif(id: string)
{
    return hash(id) % OWN_MOTIFS;
}

/**
 * A motif for each story of one deck or list, so that no topic repeats one before it has used
 * all it has, nor twice in a row after that.
 *
 * Each story keeps its `preferred` motif where it can, in list order.
 */
export function spreadMotifs(stories: readonly { id: string; topic: ArtTopic }[], preferred: (id: string) => number = ownMotif): Map<string, number>
{
    const taken = new Map<ArtTopic, number[]>();
    const out = new Map<string, number>();

    for (const { id, topic } of stories)
    {
        const before = taken.get(topic) ?? [];
        const uses = (motif: number) => before.filter((other) => other === motif).length + (before.at(-1) === motif ? 0.5 : 0);
        const wish = preferred(id);
        // A stable sort: of the motifs used least, the first one counting on from the wish.
        const [motif = wish] = MOTIFS[topic].map((_, index) => (wish + index) % MOTIFS[topic].length).sort((one, other) => uses(one) - uses(other));

        taken.set(topic, [...before, motif]);
        out.set(id, motif);
    }

    return out;
}

/**
 * Which of its topic's three shades each story of one deck is set in: the plain colour for the
 * first of a topic, then a lighter and a deeper one (`data-tone` in `story-look.css`). The finds
 * page uses only the first two of its `shades`.
 */
export function spreadTones(stories: readonly { id: string; topic: ArtTopic }[], shades = 3): Map<string, number>
{
    return new Map(stories.map(({ id, topic }, index) => [id, stories.slice(0, index).filter((other) => other.topic === topic).length % shades]));
}

/** The shapes of a story's motif: one of its topic's, varied by the story's id, and drawn whole where a `disc` crops it. */
export function storyMotif(topic: ArtTopic, id: string, motif = ownMotif(id), disc = false)
{
    const motifs = MOTIFS[topic];
    const drawn = motifs[motif % motifs.length] ?? motifs[0];

    return (disc && IN_DISC.get(drawn) || drawn)(seeded(hash(id)));
}

/**
 * A story's motif as decoration. None of them shows data, so nothing is announced for it.
 *
 * The ground is drawn in the picture rather than behind it: clipped to a disc, a ground behind
 * would show as a thin ring around the shapes. `disc` is for a card that clips it to one.
 */
export function StoryArt({ className, disc, id, motif, topic }: { className?: string; disc?: boolean; id: string; motif?: number; topic: ArtTopic })
{
    return <span aria-hidden="true" className={className}><svg dangerouslySetInnerHTML={{ __html: rect(0, 0, 400, 220, GROUND) + storyMotif(topic, id, motif, disc) }} preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 220" /></span>;
}
