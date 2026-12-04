import Text from "../components/typo/Text";

export default function PrivacyNotice() {
  return (
    <section
      id="datenschutz"
      aria-labelledby="datenschutz-titel"
      className="scroll-mt-24 border-t pt-4 hyphens-auto md:scroll-mt-32 md:border-t-4"
    >
      <h2 id="datenschutz-titel" className="mb-4 text-small uppercase md:text-small-desktop">
        Datenschutzerklärung
      </h2>

      <PrivacyTopic title="Verantwortlich">
        Brotalgut GbR (Nora Ridder und Jörn Ridder), Salmannsweilergasse 4,
        78462 Konstanz. E-Mail: {" "}
        <a className="underline" href="mailto:info@brotalgut-konstanz.de">
          info@brotalgut-konstanz.de
        </a>.
      </PrivacyTopic>

      <PrivacyTopic title="Aufruf der Website">
        Unsere Website wird über Vercel bereitgestellt. Beim Aufruf der Seite
        verarbeitet Vercel technisch notwendige Daten wie die IP-Adresse, den
        Zeitpunkt des Abrufs und die angeforderte Seite. Diese Daten können in
        Serverprotokollen erfasst werden. Die Verarbeitung dient der
        Bereitstellung, Sicherheit und Fehlerbehebung der Website (Art. 6
        Abs. 1 lit. f DSGVO). Wir setzen keine Werkzeuge zur Analyse des
        Besucherverhaltens oder zum Werbetracking ein.
      </PrivacyTopic>

      <PrivacyTopic title="Externe Schriftarten">
        Für die Darstellung lädt der Browser Schriftarten von Google Fonts
        (fonts.googleapis.com und fonts.gstatic.com) und Radim Peško
        (webfonts3.radimpesko.com). Dabei wird unter anderem Ihre IP-Adresse
        an die jeweiligen Anbieter übermittelt.
      </PrivacyTopic>

      <PrivacyTopic title="Kontakt per E-Mail">
        Wenn Sie uns per E-Mail schreiben, verarbeiten wir Ihre E-Mail-Adresse
        und den Inhalt Ihrer Nachricht, um Ihre Anfrage zu beantworten. Geht
        es um einen Vertrag oder dessen Anbahnung, ist Art. 6 Abs. 1 lit. b
        DSGVO die Rechtsgrundlage. Sonst beruht die Verarbeitung auf unserem
        berechtigten Interesse an der Beantwortung Ihrer Anfrage (Art. 6 Abs. 1
        lit. f DSGVO). Wir löschen die Daten, wenn wir sie dafür nicht mehr
        benötigen und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
      </PrivacyTopic>

      <PrivacyTopic title="Externe Links">
        Wenn Sie einen externen Link öffnen, etwa zu Instagram oder zu einem
        unserer Partner, gelten für die dortige Verarbeitung die
        Datenschutzhinweise des jeweiligen Anbieters.
      </PrivacyTopic>

      <PrivacyTopic title="Ihre Rechte">
        Nach Maßgabe der DSGVO haben Sie das Recht auf Auskunft, Berichtigung,
        Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit.
        Sie können einer Verarbeitung auf Grundlage berechtigter Interessen
        aus Gründen widersprechen, die sich aus Ihrer besonderen Situation
        ergeben. Dazu können Sie uns per E-Mail kontaktieren. Außerdem haben
        Sie das Recht, sich bei einer Datenschutzaufsichtsbehörde zu
        beschweren, zum Beispiel beim {" "}
        <a className="underline" href="https://www.baden-wuerttemberg.datenschutz.de/">
          Landesbeauftragten für den Datenschutz und die Informationsfreiheit
          Baden-Württemberg
        </a>.
      </PrivacyTopic>
    </section>
  );
}

function PrivacyTopic({ title, children }) {
  return (
    <div className="mb-4">
      <h3 className="text-small font-semibold md:text-small-desktop">{title}</h3>
      <Text>{children}</Text>
    </div>
  );
}
