import Text from "../components/typo/Text";

export default function PrivacyNotice() {
  return (
    <section
      id="datenschutz"
      aria-labelledby="datenschutz-titel"
      className="scroll-mt-24 border-t pt-4 hyphens-auto md:scroll-mt-32 md:border-t-4"
    >
      <h2
        id="datenschutz-titel"
        className="mb-4 text-small uppercase md:text-small-desktop"
      >
        Datenschutzerklärung
      </h2>

      <Text className="mb-4">
        Unsere Website wird bei Vercel gehostet. Beim Aufruf verarbeitet Vercel
        technische Daten wie Ihre IP-Adresse, die angeforderte Seite und den
        Zeitpunkt des Aufrufs. Diese Daten können in Serverprotokollen erfasst
        werden und dienen dem Betrieb und der Sicherheit der Website (Art. 6
        Abs. 1 lit. f DSGVO). Weitere Informationen finden Sie in der{" "}
        <a className="underline" href="https://vercel.com/legal/privacy-policy">
          Datenschutzerklärung von Vercel
        </a>.
      </Text>
    </section>
  );
}
