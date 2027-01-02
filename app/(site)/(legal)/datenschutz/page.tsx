import { Contact } from "../contact";
import { Notice } from "../notice";

export const metadata = { title: "Datenschutzerklärung", description: "Hosting, Browser-Speicher und deine Datenschutzrechte beim AI Morning Bulletin." };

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
                    <p>Wir stellen diese Website über GitHub Pages bereit. Anbieter sind GitHub, Inc. (USA) und GitHub B.V. (Niederlande).</p>
                    <p>Beim Aufruf dieser Website verarbeitet GitHub technisch erforderliche Verbindungsdaten, insbesondere deine IP-Adresse. GitHub <a href="https://docs.github.com/de/pages/getting-started-with-github-pages/what-is-github-pages">protokolliert und speichert IP-Adressen zu Sicherheitszwecken</a>, unabhängig davon, ob du bei GitHub angemeldet bist.</p>
                    <p>GitHub nennt für diese Zugriffsprotokolle keine feste Speicherdauer. Sie richtet sich nach dem Zweck der Verarbeitung und den gesetzlichen Aufbewahrungspflichten.</p>
                    <p>Rechtsgrundlage für die Bereitstellung dieser Website ist unser berechtigtes Interesse an einem sicheren und zuverlässigen Betrieb (Art.&nbsp;6&nbsp;Abs.&nbsp;1&nbsp;Buchst.&nbsp;f&nbsp;DSGVO).</p>
                    <p>GitHub kann personenbezogene Daten auch in den USA verarbeiten. GitHub ist nach dem EU-US Data Privacy Framework zertifiziert. Für Datenübermittlungen, die unter diese Zertifizierung fallen, gilt der <a href="https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_de">Angemessenheitsbeschluss der Europäischen Kommission</a> (Art.&nbsp;45&nbsp;DSGVO).</p>
                    <p>Weitere Informationen findest du in der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a>.</p>
                </div>
            </section>
            <section>
                <h2>Was dein Browser speichert</h2>
                <div>
                    <p><strong>Deine Position.</strong> Damit du beim Zurückblättern weiterlesen kannst, speichert das Bulletin die aktuelle Karte und die Scrollposition im sessionStorage. Diese Daten bleiben in der Regel bis zum Schließen des Tabs erhalten.</p>
                    <p>Die gespeicherten Werte bleiben in deinem Browser. Über die Website-Daten in den Browsereinstellungen kannst du sie löschen. Du kannst auch ohne diese Funktion lesen. Dann fehlt dir die gespeicherte Position.</p>
                    <p>Wir nutzen die Position nur, damit du beim Zurückblättern an derselben Stelle weiterliest. Dafür ist die Speicherung unbedingt erforderlich (§&nbsp;25 Abs.&nbsp;2 Nr.&nbsp;2 TDDDG).</p>
                </div>
            </section>
            <section>
                <h2>E-Mail, Fax und Post</h2>
                <div>
                    <p>Wenn du uns per E-Mail, Fax oder Post schreibst, verwenden wir deine Kontaktangaben und den Inhalt deiner Nachricht, um dir zu antworten und Fehlerhinweise zu prüfen. Daran haben wir ein berechtigtes Interesse (Art.&nbsp;6&nbsp;Abs.&nbsp;1&nbsp;Buchst.&nbsp;f&nbsp;DSGVO).</p>
                    <p>Unser E-Mail-Postfach liegt bei der IONOS SE in Deutschland. Faxe und Briefe erreichen uns über den jeweiligen Telekommunikations- oder Postdienst.</p>
                    <p>Wir löschen deine Nachricht, sobald dein Anliegen abschließend bearbeitet ist, sofern keine gesetzlichen Aufbewahrungspflichten bestehen und wir sie nicht für Rechtsansprüche benötigen.</p>
                </div>
            </section>
            <section>
                <h2>Deine Rechte</h2>
                <div>
                    <p>Du kannst Auskunft über deine Daten und eine Kopie verlangen (Art. 15 DSGVO). Unter den gesetzlichen Voraussetzungen kannst du Daten berichtigen oder löschen lassen, die Verarbeitung einschränken und deine Daten in einem übertragbaren Format erhalten (Art. 16–18 und 20 DSGVO).</p>
                    <p>Schreib dafür an die <a href="#contact">Kontaktadresse</a>.</p>
                    <p>Wenn du glaubst, dass die Verarbeitung deiner Daten gegen die DSGVO verstößt, kannst du dich direkt an eine Datenschutzaufsichtsbehörde wenden (Art. 77 DSGVO). Das geht insbesondere im EU-Mitgliedstaat, in dem du wohnst, arbeitest oder den Verstoß vermutest.</p>
                    <p>Die Datenschutzkonferenz führt ein <a href="https://www.datenschutzkonferenz-online.de/datenschutzaufsichtsbehoerden.html">Verzeichnis der deutschen Aufsichtsbehörden</a>.</p>
                </div>
            </section>
            <section>
                <h2>Dein Widerspruchsrecht</h2>
                <div>
                    <p><strong>Beruht die Verarbeitung auf einem berechtigten Interesse, kannst du ihr jederzeit aus Gründen widersprechen, die sich aus deiner besonderen Situation ergeben (Art. 21 Abs. 1 DSGVO).</strong></p>
                    <p>Teile uns deine Gründe über die <a href="#contact">Kontaktadresse</a> mit. Wir verarbeiten die betreffenden Daten dann nur weiter, wenn wir zwingende schutzwürdige Gründe nachweisen, die deine Interessen, Rechte und Freiheiten überwiegen, oder wenn wir die Daten für die Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen benötigen.</p>
                </div>
            </section>
        </Notice>
    );
}
