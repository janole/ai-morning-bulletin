import { SEEN_KEEP_DAYS } from "../../../deck-seen";
import { Contact } from "../../contact";
import { Notice } from "../../notice";

export const metadata = { title: "Privacy notice", description: "Hosting, reading progress and your privacy rights at AI Morning Bulletin." };

export default function Privacy()
{
    return (
        <Notice kind="privacy" lang="en">
            <section>
                <h2>Who is responsible?</h2>
                <div>
                    <p>Jan Ole Suhr is the data controller for your visit to AI Morning Bulletin. You can contact him directly with questions about the General Data Protection Regulation (GDPR).</p>
                    <Contact lang="en" />
                    <p>This privacy notice covers the site on GitHub Pages. You can read every edition without an account. We use no advertising or analytics cookies and do not profile readers.</p>
                </div>
            </section>
            <section>
                <h2>Hosting on GitHub Pages</h2>
                <div>
                    <p>We host this website on GitHub Pages. GitHub’s privacy statement names GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA, and GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, the Netherlands.</p>
                    <p>When you visit this website, GitHub processes the connection data needed to deliver it, including your IP address. GitHub <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages">logs and stores IP addresses for security purposes</a> whether or not you are signed in to GitHub.</p>
                    <p>How long GitHub keeps the data depends on the purpose of processing and any legal retention requirements. GitHub’s documentation gives no fixed retention period for GitHub Pages access logs.</p>
                    <p>Our legal basis for providing this website is our legitimate interest in running it securely and reliably (Article&nbsp;6(1)(f)&nbsp;GDPR).</p>
                    <p>GitHub may also process personal data in the United States. GitHub is certified under the EU-U.S. Data Privacy Framework. The <a href="https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_en">European Commission’s adequacy decision</a> applies to transfers covered by this certification (Article&nbsp;45&nbsp;GDPR).</p>
                    <p>For more information, see <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a>.</p>
                </div>
            </section>
            <section>
                <h2>What your browser remembers</h2>
                <div>
                    <p><strong>Stories you have seen.</strong> When you open a link on a story card or pause on a card in the mobile view, your browser saves the story identifier in localStorage. This lets you see which stories you have already viewed. When the cards load, the Bulletin clears entries for editions more than {SEEN_KEEP_DAYS} days old. Entries can remain longer if you never return.</p>
                    <p><strong>Reading position.</strong> The Bulletin saves your current card and scroll position in sessionStorage so you can pick up where you left off when you go back. These values normally last until you close the tab.</p>
                    <p>The saved values stay in your browser. Clear the site data in your browser settings to remove them. You can still read without these features, though you will lose the markers and saved positions.</p>
                    <p><mark>Check each feature separately for consent under section 25 of the German TDDDG and a legal basis if personal data is involved.</mark></p>
                </div>
            </section>
            <section>
                <h2>Search and sources</h2>
                <div>
                    <p>Search downloads parts of the index from GitHub Pages and runs in your browser. We do not send your search terms to a search service or to the AI agents that write the Bulletin.</p>
                    <p>When you follow a source link, your browser connects to the linked website. That provider’s privacy notice applies there.</p>
                </div>
            </section>
            <section>
                <h2>Email, fax and post</h2>
                <div>
                    <p>Contacting us is optional. When you write to us by email, fax or post, we use the contact details you supply and the contents of your message to reply and investigate reported errors. Your message passes through the providers handling delivery. We have a legitimate interest in both activities (Article 6(1)(f) GDPR). We need a return address to reply.</p>
                    <p><mark>Confirm email, fax and postal providers, possible international transfers and deletion periods.</mark></p>
                </div>
            </section>
            <section>
                <h2>Your rights</h2>
                <div>
                    <p>You can request access to your data and a copy of it (Article 15 GDPR). Where the legal conditions apply, you can have data corrected or erased, restrict processing and receive your data in a portable format (Articles 16–18 and 20 GDPR).</p>
                    <p>Use the <a href="#contact">contact address</a> to exercise these rights. You can withdraw any consent you have given at any time. Withdrawal does not affect the lawfulness of processing before you withdrew consent.</p>
                </div>
            </section>
            <section>
                <h2>Your right to object</h2>
                <div>
                    <p><strong>Where we rely on legitimate interests, you can object to processing at any time on grounds relating to your particular situation (Article 21(1) GDPR).</strong></p>
                    <p>Tell us your reasons using the <a href="#contact">contact address</a>. We will stop processing the data unless we can show compelling legitimate grounds that outweigh your interests, rights and freedoms, or we need the data to establish, exercise or defend legal claims.</p>
                </div>
            </section>
            <section>
                <h2>Making a complaint</h2>
                <div>
                    <p>If you believe the processing of your data violates the GDPR, you can complain directly to a data protection authority (Article 77 GDPR). In particular, you can contact one in the EU country where you live, work or believe the violation occurred.</p>
                    <p>The German Data Protection Conference maintains a <a href="https://www.datenschutzkonferenz-online.de/datenschutzaufsichtsbehoerden.html">directory of German supervisory authorities</a>.</p>
                </div>
            </section>
        </Notice>
    );
}
