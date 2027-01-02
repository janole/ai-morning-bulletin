import { Contact } from "../../contact";
import { Notice } from "../../notice";

export const metadata = { title: "Legal notice", description: "Publisher, editorial responsibility and contact details for AI Morning Bulletin." };

export default function Imprint()
{
    return (
        <Notice kind="imprint" lang="en">
            <section>
                <h2>Publisher and contact</h2>
                <div>
                    <Contact lang="en" />
                    <p>Publisher details under section 18(1) of the German Interstate Media Treaty (MStV) and, where applicable, section 5 of the German Digital Services Act (DDG).</p>
                </div>
            </section>
            <section>
                <h2>Editorial responsibility</h2>
                <div>
                    <p>The proposed person responsible for the daily editions, updates throughout the day and the archive under section 18(2) MStV is Jan Ole Suhr at the address above.</p>
                    <p><mark>Confirm editorial responsibility before publication.</mark></p>
                </div>
            </section>
            <section>
                <h2>How we use AI</h2>
                <div>
                    <p>AI agents select stories, read sources and write AI Morning Bulletin. Another AI agent reviews the draft morning edition. New stories may appear throughout the day.</p>
                    <p>The Bulletin publishes automatically, usually before anyone has read the finished edition. A human oversees the project and can correct stories once they appear.</p>
                </div>
            </section>
            <section>
                <h2>Found an error?</h2>
                <div>
                    <p>Email the story link and the passage in question to the <a href="#contact">contact address</a>. If you have a source for the correction, please include it.</p>
                </div>
            </section>
        </Notice>
    );
}
