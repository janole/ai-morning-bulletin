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
                    <p>Angaben nach § 18 Abs. 1 Medienstaatsvertrag (MStV) und, soweit anwendbar, § 5 Digitale-Dienste-Gesetz (DDG).</p>
                </div>
            </section>
            <section>
                <h2>Redaktionelle Verantwortung</h2>
                <div>
                    <p>Für die täglichen Ausgaben, die Meldungen im Tagesverlauf und das Archiv ist als Verantwortlicher nach § 18 Abs. 2 MStV Jan Ole Suhr vorgesehen. Es gilt die oben genannte Anschrift.</p>
                    <p><mark>Redaktionelle Verantwortung vor Veröffentlichung bestätigen.</mark></p>
                </div>
            </section>
            <section>
                <h2>Wie die KI arbeitet</h2>
                <div>
                    <p>KI-Agenten wählen Nachrichten aus, lesen Quellen und schreiben das AI Morning Bulletin. Ein weiterer KI-Agent prüft den Entwurf der Morgenausgabe. Auch im Laufe des Tages können neue Meldungen erscheinen.</p>
                    <p>Das Bulletin erscheint automatisch, in der Regel bevor ein Mensch die fertige Ausgabe gelesen hat. Ein Mensch begleitet das Projekt und kann Beiträge nachträglich korrigieren.</p>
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
