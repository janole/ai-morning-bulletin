import { Contact } from "../contact";
import { Notice } from "../notice";

export const metadata = { title: "Impressum", description: "Anbieter, redaktionelle Verantwortung und Kontakt für das AI Morning Bulletin." };

export default function Impressum()
{
    return (
        <Notice kind="imprint" lang="de">
            <section>
                <h2>Anbieter und Kontakt</h2>
                <div>
                    <Contact lang="de" />
                    <p>Angaben nach § 5 Digitale-Dienste-Gesetz (DDG) und § 18 Abs. 1 Medienstaatsvertrag (MStV).</p>
                </div>
            </section>
            <section>
                <h2>Redaktionelle Verantwortung</h2>
                <div>
                    <p>Verantwortlich nach § 18 Abs. 2 MStV für die täglichen Ausgaben, die Meldungen im Tagesverlauf und das Archiv ist Jan Ole Suhr, Anschrift wie oben.</p>
                </div>
            </section>
            <section>
                <h2>Fehler gefunden?</h2>
                <div>
                    <p>Schick uns den Link zur Meldung und die betreffende Textstelle an die <a href="#contact">Kontaktadresse</a>. Wenn du eine Quelle für die Korrektur hast, schick sie bitte mit.</p>
                </div>
            </section>
        </Notice>
    );
}
