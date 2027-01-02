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
                    <p>Publisher details under section 5 of the German Digital Services Act (DDG) and section 18(1) of the German Interstate Media Treaty (MStV).</p>
                </div>
            </section>
            <section>
                <h2>Editorial responsibility</h2>
                <div>
                    <p>Jan Ole Suhr, at the address above, is responsible under section 18(2) MStV for the daily editions, updates throughout the day and the archive.</p>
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
