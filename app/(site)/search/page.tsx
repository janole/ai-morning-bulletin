import type { Metadata } from "next";

import bands from "../../../theme/swiss/bands.module.css";
import primitives from "../../../theme/swiss/primitives.module.css";
import { SearchBox } from "./search-box";

export const metadata: Metadata = { title: "Search" };

/** Full-text search over every edition and article, which the docs shell's box used to do. */
export default function SearchPage()
{
    return (
        <>
            <header>
                <div className={`${primitives.grid} ${bands.meta}`}>
                    <p className={`${bands.metaLabel} ${bands.kicker}`}>Search</p>
                    <p className={bands.metaLabel}>Every edition</p>
                </div>
            </header>
            <SearchBox />
        </>
    );
}
