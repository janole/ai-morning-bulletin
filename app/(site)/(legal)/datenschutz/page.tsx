import { SEEN_KEEP_DAYS } from "../../deck-seen";
import { Contact } from "../contact";
import { Notice } from "../notice";

export const metadata = { title: "Datenschutzerklärung", description: "Hosting, Lesefortschritt und deine Datenschutzrechte beim AI Morning Bulletin." };

export default function Datenschutz()
{
    return (
        <Notice kind="privacy" lang="de">
            <section>
                <h2>Wer ist verantwortlich?</h2>
                <div>
                    <p>Jan Ole Suhr ist für die Verarbeitung personenbezogener Daten beim Besuch des AI Morning Bulletin verantwortlich. Bei Fragen zur Datenschutz-Grundverordnung (DSGVO) kannst du dich direkt an ihn wenden.</p>
                    <Contact lang="de" />
                    <p>Diese Datenschutzerklärung beschreibt die Website auf GitHub Pages. Du kannst alle Ausgaben ohne Anmeldung lesen. Wir setzen keine Werbe- oder Analyse-Cookies ein und erstellen keine Leserprofile.</p>
                </div>
            </section>
            <section>
                <h2>Hosting bei GitHub Pages</h2>
                <div>
                    <p>Wir stellen diese Website über GitHub Pages bereit. GitHub nennt in seiner Datenschutzerklärung GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA, und GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Niederlande.</p>
                    <p>Beim Aufruf dieser Website verarbeitet GitHub technisch erforderliche Verbindungsdaten, insbesondere deine IP-Adresse. GitHub <a href="https://docs.github.com/de/pages/getting-started-with-github-pages/what-is-github-pages">protokolliert und speichert IP-Adressen zu Sicherheitszwecken</a>, unabhängig davon, ob du bei GitHub angemeldet bist.</p>
                    <p>Die Speicherdauer richtet sich nach dem jeweiligen Verarbeitungszweck und den gesetzlichen Aufbewahrungspflichten. GitHub nennt in seiner Dokumentation keine feste Speicherdauer für die Zugriffsprotokolle von GitHub Pages.</p>
                    <p>Rechtsgrundlage für die Bereitstellung dieser Website ist unser berechtigtes Interesse an einem sicheren und zuverlässigen Betrieb (Art.&nbsp;6&nbsp;Abs.&nbsp;1&nbsp;Buchst.&nbsp;f&nbsp;DSGVO).</p>
                    <p>GitHub kann personenbezogene Daten auch in den USA verarbeiten. GitHub ist nach dem EU-US Data Privacy Framework zertifiziert. Für Datenübermittlungen, die unter diese Zertifizierung fallen, gilt der <a href="https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_de">Angemessenheitsbeschluss der Europäischen Kommission</a> (Art.&nbsp;45&nbsp;DSGVO).</p>
                    <p>Weitere Informationen findest du in der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a>.</p>
                </div>
            </section>
            <section>
                <h2>Was dein Browser speichert</h2>
                <div>
                    <p><strong>Gelesene Meldungen.</strong> Öffnest du einen Link auf einer Karte oder bleibt die Karte in der mobilen Ansicht kurz im Blick, merkt sich dein Browser die Kennung der Meldung im localStorage. So erkennst du, welche Meldungen du schon gesehen hast. Beim Laden der Karten entfernt das Bulletin Einträge für Ausgaben, die älter als {SEEN_KEEP_DAYS} Tage sind. Ohne einen weiteren Aufruf können die Einträge länger bleiben.</p>
                    <p><strong>Deine Position.</strong> Damit du beim Zurückblättern weiterlesen kannst, speichert das Bulletin die aktuelle Karte und die Scrollposition im sessionStorage. Diese Daten bleiben in der Regel bis zum Schließen des Tabs erhalten.</p>
                    <p>Die gespeicherten Werte bleiben in deinem Browser. Über die Website-Daten in den Browsereinstellungen kannst du sie löschen. Du kannst auch ohne diese Funktionen lesen. Dann fehlen dir Markierungen und gespeicherte Positionen.</p>
                    <p><mark>Für jede Funktion gesondert prüfen, ob § 25 TDDDG eine Einwilligung erfordert und welche Rechtsgrundlage bei Personenbezug gilt.</mark></p>
                </div>
            </section>
            <section>
                <h2>Suche und Quellen</h2>
                <div>
                    <p>Die Suche lädt Teile des Suchindex von GitHub Pages und wertet deine Eingabe im Browser aus. Deine Suchbegriffe gehen weder an einen Suchdienst noch an die KI-Agenten der Redaktion.</p>
                    <p>Wenn du einem Quellenlink folgst, verbindet sich dein Browser mit der verlinkten Website. Dort gelten die Datenschutzhinweise des jeweiligen Anbieters.</p>
                </div>
            </section>
            <section>
                <h2>E-Mail, Fax und Post</h2>
                <div>
                    <p>Du entscheidest, ob du uns kontaktierst. Bei einer Nachricht per E-Mail, Fax oder Post verwenden wir deine Kontaktangaben und den Inhalt deiner Nachricht, um dir zu antworten und Fehlerhinweise zu prüfen. Die jeweiligen Dienstleister übermitteln deine Nachricht. Daran haben wir ein berechtigtes Interesse (Art.&nbsp;6&nbsp;Abs.&nbsp;1&nbsp;Buchst.&nbsp;f&nbsp;DSGVO). Ohne Rückadresse können wir dir nicht antworten.</p>
                    <p><mark>Dienstleister für E-Mail, Fax und Post, mögliche Übermittlungen ins Ausland und Löschfristen bestätigen.</mark></p>
                </div>
            </section>
            <section>
                <h2>Deine Rechte</h2>
                <div>
                    <p>Du kannst Auskunft über deine Daten und eine Kopie verlangen (Art. 15 DSGVO). Unter den gesetzlichen Voraussetzungen kannst du Daten berichtigen oder löschen lassen, die Verarbeitung einschränken und deine Daten in einem übertragbaren Format erhalten (Art. 16–18 und 20 DSGVO).</p>
                    <p>Schreib dafür an die <a href="#contact">Kontaktadresse</a>. Eine erteilte Einwilligung kannst du jederzeit für die Zukunft widerrufen. Die Verarbeitung bis dahin bleibt davon unberührt.</p>
                </div>
            </section>
            <section>
                <h2>Dein Widerspruchsrecht</h2>
                <div>
                    <p><strong>Beruht die Verarbeitung auf einem berechtigten Interesse, kannst du ihr jederzeit aus Gründen widersprechen, die sich aus deiner besonderen Situation ergeben (Art. 21 Abs. 1 DSGVO).</strong></p>
                    <p>Teile uns deine Gründe über die <a href="#contact">Kontaktadresse</a> mit. Wir verarbeiten die betreffenden Daten dann nur weiter, wenn wir zwingende schutzwürdige Gründe nachweisen, die deine Interessen, Rechte und Freiheiten überwiegen, oder wenn wir die Daten für die Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen benötigen.</p>
                </div>
            </section>
            <section>
                <h2>Beschwerderecht</h2>
                <div>
                    <p>Wenn du glaubst, dass die Verarbeitung deiner Daten gegen die DSGVO verstößt, kannst du dich direkt an eine Datenschutzaufsichtsbehörde wenden (Art. 77 DSGVO). Das geht insbesondere im EU-Mitgliedstaat, in dem du wohnst, arbeitest oder den Verstoß vermutest.</p>
                    <p>Die Datenschutzkonferenz führt ein <a href="https://www.datenschutzkonferenz-online.de/datenschutzaufsichtsbehoerden.html">Verzeichnis der deutschen Aufsichtsbehörden</a>.</p>
                </div>
            </section>
        </Notice>
    );
}
