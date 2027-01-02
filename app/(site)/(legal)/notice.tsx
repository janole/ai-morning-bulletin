import Link from "next/link";
import type { ReactNode } from "react";

import primitives from "../../../theme/swiss/primitives.module.css";
import { StoryArt } from "../story-art";
import styles from "./notice.module.css";

const notices = {
    de: {
        imprint: { href: "/impressum/", title: "Impressum", intro: "Wer das Bulletin herausgibt, wie es entsteht und wohin du Korrekturen schicken kannst." },
        privacy: { href: "/datenschutz/", title: "Datenschutz", intro: "Welche Daten GitHub erhält, was dein Browser speichert und welche Rechte du hast." },
    },
    en: {
        imprint: { href: "/en/imprint/", title: "Legal notice", intro: "Who publishes the Bulletin, how each edition comes together and where to send corrections." },
        privacy: { href: "/en/privacy/", title: "Privacy", intro: "What GitHub receives, what your browser remembers and how to exercise your rights." },
    },
};

type Language = keyof typeof notices;
type DocumentKind = keyof typeof notices.de;

/** The article carries its language independently of the English masthead and footer. */
export function Notice({ kind, lang, children }: { kind: DocumentKind; lang: Language; children: ReactNode })
{
    const de = lang === "de";
    const { title, intro } = notices[lang][kind];
    const topic = kind === "imprint" ? "policy" : "security";

    return (
        <article className={styles.notice} data-pagefind-ignore="" data-topic={topic} lang={lang}>
            <header className={styles.cover}>
                <div className={styles.head}>
                    <div className={styles.date}>
                        <strong>{de ? "Entwurf" : "Draft"}</strong>
                        <time dateTime="2027-01-02">{de ? "2. Januar 2027" : "2 January 2027"}</time>
                    </div>
                    <h1 className={primitives.title}>{title}</h1>
                    <p>{intro}</p>
                </div>
                <StoryArt className={styles.art} disc id={kind === "imprint" ? "publisher" : "gdpr"} motif={kind === "imprint" ? 2 : 1} topic={topic} />
            </header>
            <div className={styles.band}>
                <nav aria-label={de ? "Rechtliches" : "Legal information"}>
                    {(["imprint", "privacy"] as const).map((page) => (
                        <Link aria-current={page === kind ? "page" : undefined} href={notices[lang][page].href} key={page}>{notices[lang][page].title}</Link>
                    ))}
                </nav>
                <nav aria-label={de ? "Sprache" : "Language"} className={styles.languages}>
                    <Link aria-current={de ? "page" : undefined} href={notices.de[kind].href} aria-label="Deutsch" hrefLang="de" lang="de">De<span>utsch</span></Link>
                    <Link aria-current={de ? undefined : "page"} href={notices.en[kind].href} aria-label="English" hrefLang="en" lang="en">En<span>glish</span></Link>
                </nav>
            </div>
            {children}
        </article>
    );
}
