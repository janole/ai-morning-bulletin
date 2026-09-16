import { generateStaticParamsFor, importPage } from "nextra/pages";
import { useMDXComponents as getDocsMDXComponents } from "nextra-theme-docs";
import type { ComponentProps } from "react";

import { swissComponents } from "../../../theme/swiss/blocks";
import { Prose } from "../../../theme/swiss/prose";
import styles from "../bulletin.module.css";
import { BulletinHeading } from "../bulletin-heading";

// A REQUIRED catch-all, not the optional `[[...mdxPath]]` Nextra's own starter uses:
// the optional form also matches "/", which would collide with the landing page in
// the sibling `(site)` root layout.
export const generateStaticParams = generateStaticParamsFor("mdxPath");

/** Per-page metadata taken from the MDX frontmatter. */
export async function generateMetadata(props: { params: Promise<{ mdxPath: string[] }> })
{
    const params = await props.params;
    const { metadata } = await importPage(params.mdxPath);

    return metadata;
}

// The ONE thing still taken from `nextra-theme-docs`, and taken deliberately: its wrapper
// is what renders the table of contents, the breadcrumb, prev/next and the
// `data-pagefind-body` marker, none of which this site has rebuilt yet. Its *element*
// components are not — those come from `mdx-components.js`, which is Swiss.
const DocsShell = getDocsMDXComponents().wrapper;

/** Renders every MDX file under `content/` (docs and blog posts alike). */
export default async function Page(props: { params: Promise<{ mdxPath: string[] }> })
{
    const params = await props.params;
    const { default: MDXContent, ...rest } = await importPage(params.mdxPath);
    const date = "date" in rest.metadata ? rest.metadata.date : undefined;
    const headline = "headline" in rest.metadata ? rest.metadata.headline : undefined;

    return (
        <DocsShell {...rest}>
            <div className="docs-shell-body">
                <Prose className={styles.body}>
                    <MDXContent
                        {...props}
                        params={params}
                        components={{
                            ...swissComponents,
                            h1: (headingProps: ComponentProps<"h1">) => (
                                <BulletinHeading {...headingProps} date={date} headline={headline} />
                            ),
                        }}
                    />
                </Prose>
            </div>
        </DocsShell>
    );
}
