import { useMDXComponents as getNextraMDXComponents } from "nextra/mdx-components";

import { swissBlocks } from "./theme/swiss/blocks";

/**
 * Nextra's base MDX mapping, shared by compiled content and every MDXRemote surface.
 *
 * Authored blocks have defaults; element mappings and the prose wrapper belong to the
 * surface. In particular, a global Swiss blockquote would leak into competing designs
 * and disable their plain-blockquote styles. Swiss surfaces pass swissComponents.
 *
 * Nextra itself supplies navigation links and zoomable images, not the docs theme.
 * This stays `.js`: Turbopack's next-mdx-import-source-file mapping resolves this path.
 */
export function useMDXComponents(components)
{
    return getNextraMDXComponents({ ...swissBlocks, ...components });
}
