import { useMDXComponents as getNextraMDXComponents } from "nextra/mdx-components";

import { swissComponents } from "./theme/swiss/blocks";

/**
 * Nextra reads this file by convention; it maps MDX elements to theme components.
 *
 * It stays `.js` — `next-mdx-import-source-file` resolves to this exact path, and
 * Turbopack's mapping does not find a `.tsx` there. That is also why there is no JSX in
 * it: the only components it contributes are already-built ones.
 *
 * Every element is left to render as a plain tag, styled by `prose.module.css` by element
 * rather than by class. The docs theme's set is deliberately not spread in — it was
 * reaching every surface, not just the bulletins, because `MDXRemote` resolves its base
 * components through this same file.
 *
 * `a` and `img` come from `nextra/mdx-components`, which is Nextra itself rather than a
 * theme: client-side navigation for internal links, `target="_blank"` for external ones,
 * zoom on images. Nextra stays whatever happens to the theme above it.
 *
 * No `wrapper` — the container an MDX body renders into is the surface's choice, and
 * putting one here would apply it to `MDXRemote` on the article surfaces too.
 */
export function useMDXComponents(components)
{
    return getNextraMDXComponents({ ...swissComponents, ...components });
}
