import Carousel from "../Carousel";
import Picture from "../Picture";
import ExternalLink from "../typo/ExternalLink";
import Text from "../typo/Text";

export default function AboutUs() {
  return (
    <div>
      <Picture src="landing_page" alt="ein klein Bild" id="home" />

      <div className="flex flex-col-reverse grid-cols-2 md:grid">
        <div className="flex flex-col gap-4">
          <Picture src="vertical1" />
          <Picture src="vertical2" className="hidden md:block" />
          <Picture src="vertical3" className="hidden md:block" />
          <Picture src="vertical4" className="hidden md:block" />
        </div>

        <div className="md:pt-12">
          <Text className="text-center sticky top-navbarHeight px-4 py-12  md:top-navbarHeightDesktop  md:text-left md:px-20 md:pb-[1000px] md:pt-8">
            Hallo, wir sind Nora & Jörn! In unserer kleinen,{" "}
            <i className="font-serif">transparenten</i> Backstube backen wir
            frisches Sauerteigbrot und andere{" "}
            <i className="font-serif">handgemachte</i> Produkte. Wir arbeiten
            mit hochwertigen Rohstoffen, im kleinen Familienbetrieb in Konstanz
            am Bodensee.
          </Text>
        </div>
      </div>

      <div className="grid-cols-2 md:grid md:min-h-dvh md:p-3">
        <div className="text-center px-4 pb-12 pt-12 md:pt-24 md:text-left">
          <Text
            id="about-us"
            className="mb-4 scroll-mt-navbarHeight md:scroll-mt-navbarHeightDesktop "
          >
            Mitten in der Konstanzer Altstadt liegt unsere Backstube, die mehr
            ist als nur ein Ort für gutes Brot. Bei Brotalgut kultivieren wir
            gemeinsam mit unserem Team Tag für Tag unser Handwerk und unsere
            Überzeugung für <i className="font-serif">hochwertige</i>{" "}
            Lebensmittel.
          </Text>
          <Text className="mb-4">
            Gemeinsam haben wir, Jörn & Nora, als Quereinsteiger im Jahr 2023
            den Sprung in die Selbstständigkeit gewagt. Wir möchten zeigen, dass
            echtes Handwerk nicht kräftezehrend und altmodisch ist, sondern{" "}
            <i className="font-serif">nachhaltig, kreativ und sinnstiftend.</i>{" "}
            Es erfüllt uns, zu spüren, wie aus Mehl, Wasser, Salz und Zeit ein
            Lebensmittel wird, das Menschen verbindet.
          </Text>
          <Text className="mb-4">
            Ob traditionelles Dinkelkastenbrot oder eine duftende Zimtschnecke –
            hinter jedem Produkt steckt eine besondere Geschichte. Der selbst
            angesetzte Sauerteigstarter begleitet uns schon seit über zehn
            Jahren. Unser Anspruch dabei ist klar:{" "}
            <i className="font-serif">Qualität vor Quantität.</i>
          </Text>
        </div>

        <div className="border-t-2 solid border-black mx-4 text-center md:text-left md:border-t-0 md:flex md:justify-end">
          <div className="md:min-w-[400px]">
            <div className="px-4 pb-4 pt-12 md:pt-24">
              <Text className="uppercase mb-2 md:text-smallest-desktop">
                Unsere Lieferanten
              </Text>

              <div className="flex flex-col gap-2">
                <ExternalLink href="https://www.hegaukorn.de/">
                  <Text className="md:text-smallest-desktop">
                    HegauKorn, Engen <sup>(DE)</sup>
                  </Text>
                </ExternalLink>
                <ExternalLink href="https://www.moulins-bourgeois.com/">
                  <Text className="md:text-smallest-desktop">
                    Moulin Bourgeois, Verdelot <sup>(FR)</sup>
                  </Text>
                </ExternalLink>
                <ExternalLink href="https://haettelihof.de/">
                  <Text className="md:text-smallest-desktop">
                    Haettelihof, Konstanz <sup>(DE)</sup>
                  </Text>
                </ExternalLink>
                <ExternalLink href="https://shop.rinklin-naturkost.de/">
                  <Text className="md:text-smallest-desktop">
                    Bio-Großhandel Rinklin, Kaiserstuhl <sup>(DE)</sup>
                  </Text>
                </ExternalLink>
                <ExternalLink href="https://pfersich.de/">
                  <Text className="md:text-smallest-desktop">
                    Konditorfachhandel Pfersich, Ulm <sup>(DE)</sup>
                  </Text>
                </ExternalLink>
                <ExternalLink href="https://www.fruchthof-konstanz.com/">
                  <Text className="md:text-smallest-desktop">
                    Fruchthof Konstanz <sup>(DE)</sup>
                  </Text>
                </ExternalLink>
              </div>
            </div>

            <div className="px-4 pt-4 pb-12 ">
              <Text className="uppercase mb-2 md:text-smallest-desktop">
                Unsere Gastropartnerschaften
              </Text>

              <div className="flex flex-col gap-2">
                <ExternalLink href="https://wessenberg.de/">
                  <Text className="md:text-smallest-desktop">
                    Restaurant Wessenberg
                  </Text>
                </ExternalLink>
                <ExternalLink href="https://das-heinrich.de/">
                  <Text className="md:text-smallest-desktop">
                    Restaurant Heinrich
                  </Text>
                </ExternalLink>
                <ExternalLink href="https://doppio-konstanz.de/">
                  <Text className="md:text-smallest-desktop">DOPPIO Café</Text>
                </ExternalLink>
                <ExternalLink href="https://no-elf.de/">
                  <Text className="md:text-smallest-desktop">
                    No.elf Spezialitätenkaffee
                  </Text>
                </ExternalLink>
                <ExternalLink href="https://www.restaurant-ophelia.de/">
                  <Text className="md:text-smallest-desktop">
                    Ophelia Gourmetrestaurant
                  </Text>
                </ExternalLink>
                <ExternalLink href="https://haettelihof.de/cafe-selma">
                  <Text className="md:text-smallest-desktop">Café Selma</Text>
                </ExternalLink>
                <ExternalLink href="https://www.kulturkiosk-schranke.de/">
                  <Text className="md:text-smallest-desktop">
                    Kulturkiosk Schranke e.V.
                  </Text>
                </ExternalLink>
                <ExternalLink href="https://bloggers-kn.de/">
                  <Text className="md:text-smallest-desktop">
                    Café Bloggers
                  </Text>
                </ExternalLink>
                <ExternalLink href="https://ottokonstanz.de/">
                  <Text className="md:text-smallest-desktop">Café Otto</Text>
                </ExternalLink>
                <ExternalLink href="https://www.brasserie-ignaz.de/">
                  <Text className="md:text-smallest-desktop">
                    Brasserie Ignaz
                  </Text>
                </ExternalLink>
                <ExternalLink href="https://47grad.de/restaurant-konstanz/">
                  <Text className="md:text-smallest-desktop">
                    Friedrichs Brasserie, Bar &amp; Lounge
                  </Text>
                </ExternalLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden max-h-dvh md:block">
        <Carousel
          images={[
            { src: "horizontal/2_Horizontale-16-9", width: 479 },
            { src: "horizontal/3_Horizontale-16-9", width: 479 },
            { src: "horizontal/4_Horizontale-16-9", width: 1478 },
            { src: "horizontal/5_Horizontale-16-9", width: 479 },
            { src: "horizontal/6_Horizontale-16-9", width: 1478 },
            { src: "horizontal/7_Horizontale-16-9", width: 479 },
            { src: "horizontal/1_Horizontale-16-9", width: 479 },
          ]}
        />
      </div>
      <div className="flex flex-col gap-2 md:hidden">
        <Picture src={"mobile/1"} className="max-w-full block" />
        <Picture src={"mobile/2"} className="max-w-full block" />
        <Picture src={"mobile/3"} className="max-w-full block" />
      </div>
    </div>
  );
}
