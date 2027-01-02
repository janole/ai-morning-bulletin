/** Only the Pages build requires contact details. Local and PR builds can show a draft. */
function readContact()
{
    const address = process.env.LEGAL_ADDRESS?.trim();
    const email = process.env.LEGAL_EMAIL?.trim();
    const fax = process.env.LEGAL_FAX?.trim();

    if (!address && !email && !fax && process.env.REQUIRE_LEGAL_CONTACT !== "true")
    {
        return null;
    }

    // Report field names only. Build diagnostics are public on GitHub Actions.
    if (!address)
    {
        throw new Error("Missing LEGAL_ADDRESS");
    }

    if (!email || !/^[^\s@?#%]+@[^\s@?#%]+\.[^\s@?#%]+$/.test(email))
    {
        throw new Error("Missing or invalid LEGAL_EMAIL");
    }

    const faxNumber = fax?.replace(/[ -]/g, "");

    if (!faxNumber || !/^\+[1-9]\d{6,14}$/.test(faxNumber))
    {
        throw new Error("Missing or invalid LEGAL_FAX. Use an international number beginning with +");
    }

    return { address: address.split(/\r?\n/).map((line) => line.trim()).filter(Boolean), email, fax, faxNumber };
}

/** Shared server-rendered contact block. All three values become public in the export. */
export function Contact({ lang }: { lang: "de" | "en" })
{
    const contact = readContact();
    const de = lang === "de";

    return (
        <address id="contact">
            <strong>Jan Ole Suhr</strong><br />
            {contact ? (
                <>
                    {contact.address.map((line, index) => <div key={index}>{line}</div>)}
                    {de ? "E-Mail" : "Email"} <a href={`mailto:${contact.email}`}>{contact.email}</a><br />
                    Fax <a href={`fax:${contact.faxNumber}`}>{contact.fax}</a>
                </>
            ) : (
                <>
                    <mark>{de ? "Postanschrift ergänzen" : "Postal address pending"}</mark><br />
                    <mark>{de ? "E-Mail-Adresse ergänzen" : "Email address pending"}</mark><br />
                    <mark>{de ? "Faxnummer ergänzen" : "Fax number pending"}</mark>
                </>
            )}
        </address>
    );
}
