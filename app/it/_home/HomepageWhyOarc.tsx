import WhyOarc from "@/components/home/WhyOarc";
import { NAP } from "@/lib/seo/nap";

/** Same section as the English homepage. The design lives in components/home/WhyOarc.tsx. */
export default function HomepageWhyOarc() {
  return (
    <WhyOarc
      text={{
        title: "Perché OARC",
        intro: `OARC Digital è un'agenzia di marketing a ${NAP.addressLocality}, Malta, fondata nel 2023. Un solo team segue brand, contenuti, social media, pubblicità, sito web e staff AI, così non devi gestire cinque fornitori.`,
        promises: [
          ["Un solo team, tutto", "Brand, contenuti, social media, pubblicità, sito web e staff AI sotto lo stesso tetto. Un solo piano, una sola persona da chiamare."],
          ["Resta tutto tuo", "I tuoi account pubblicitari, i video, le pagine e i dati restano a tuo nome. Sempre."],
          ["Soddisfatti o rimborsati", "Concordiamo gli obiettivi prima di iniziare. Se non li raggiungiamo, ti restituiamo i soldi."],
          ["A Malta, dal 2023", `${NAP.streetAddressShort}, ${NAP.addressLocality}. Vieni a conoscere le persone che fanno il lavoro.`],
        ],
        button: "Prenota una consulenza",
        links: [["/why-oarc", "Perché OARC, in dettaglio"], ["/about", "Conosci il team"], ["/tools", "Strumenti gratuiti per la tua attività"]],
        english: true,
        services: ["Brand", "Contenuti", "Social media", "Pubblicità", "Sito web", "Staff AI"],
        you: "Tu",
        picture: "Brand, contenuti, social media, pubblicità, sito web e staff AI arrivano a OARC: un solo team che lavora per te",
      }}
    />
  );
}
