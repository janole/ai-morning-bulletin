/* Where the reader left the phone row (Plan 011, `deck-position`). Kept per edition in
   sessionStorage, so Back and a reload in the same tab return to the card, while a visit in
   a new tab, or the next morning, starts at the front. Stored as the card's id rather than a
   pixel offset, so a rotation or a different width still lands on the same card. */

const PREFIX = "amb:pos:";

/** The row item that has no `data-story`: the end card that hands over to the full edition. */
export const END_POSITION = "end";

/**
 * What to store for the card in front, or null at the row's start, which stores nothing: a
 * reader who never left the first card should get the new lead when the wire replaces it,
 * not follow the old one to second place.
 */
export function storedPosition(index: number, story: string | undefined): string | null
{
    return index === 0 ? null : story ?? END_POSITION;
}

/** The storage key for one edition's row position. */
export function positionKey(date: string): string
{
    return `${PREFIX}${date}`;
}

/**
 * The row index a stored position points at, or 0 when it points at nothing this deck
 * still prints. `ids` are the counted cards in row order; the end card follows them.
 */
export function positionIndex(stored: string | null, ids: readonly string[]): number
{
    if (stored === END_POSITION)
    {
        return ids.length;
    }

    const index = stored ? ids.indexOf(stored) : -1;

    return index < 0 ? 0 : index;
}

/**
 * An inline script that restores the row before the page first paints on a full load,
 * which is earlier than React can: a reload, or Back to a page the browser fetches again.
 * It runs right after the row's `<ol>`, its previous sibling, and does what
 * `restoreRow` in `deck-reader.tsx` does on a client-side mount. It is plain ES5 and touches
 * nothing but the scroll offset, so hydration finds the markup it rendered.
 */
export function restoreScript(date: string): string
{
    return `(function(){try{var r=document.currentScript.previousElementSibling,s=sessionStorage.getItem(${JSON.stringify(positionKey(date))});`
        + "if(!r||!s||r.scrollWidth<=r.clientWidth+1)return;var c=r.children,t=null;"
        + `for(var i=0;i<c.length;i++){var d=c[i].getAttribute("data-story");if(d===s||(d===null&&s===${JSON.stringify(END_POSITION)})){t=c[i];break;}}`
        + "if(!t||t===c[0])return;var p=parseFloat(getComputedStyle(r).scrollPaddingInlineStart)||0;"
        + "r.scrollLeft=t.getBoundingClientRect().left-r.getBoundingClientRect().left+r.scrollLeft-p;}catch(e){}})();";
}
