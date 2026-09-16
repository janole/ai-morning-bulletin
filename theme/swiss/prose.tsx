import type { ReactNode } from "react";

import primitives from "./primitives.module.css";
import styles from "./prose.module.css";

/**
 * The container a Swiss MDX body is rendered into.
 *
 * The two classes are one unit: every rule under `prose` places its element on a named
 * line that `grid` defines, so `prose` applied on its own stacks the rail labels on top
 * of the text instead of beside it.
 */
export function Prose({ children, className }: { children: ReactNode; className?: string })
{
    return <div className={[primitives.grid, styles.prose, className].filter(Boolean).join(" ")}>{children}</div>;
}
