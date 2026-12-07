import WhyOarc from "@/components/home/WhyOarc";
import { NAP } from "@/lib/seo/nap";

/** Same section as the English homepage. The design lives in components/home/WhyOarc.tsx. */
export default function HomepageWhyOarc() {
  return (
    <WhyOarc
      text={{
        title: "Għaliex OARC",
        intro: `OARC Digital hija aġenzija tal-marketing f'${NAP.addressLocality}, Malta, imwaqqfa fl-2023. Tim wieħed jieħu ħsieb il-brand, il-kontenut, is-social media, ir-reklami, il-websajt u l-istaff tal-AI tiegħek. Hekk ma jkollokx għalfejn timmaniġġja ħames fornituri.`,
        promises: [
          ["Tim wieħed, kollox", "Brand, kontenut, social media, reklami, websajt u staff tal-AI taħt saqaf wieħed. Pjan wieħed, persuna waħda li ċċemplilha."],
          ["Kollox jibqa' tiegħek", "Il-kontijiet tar-reklami, il-filmati, il-paġni u d-data jibqgħu f'ismek. Dejjem."],
          ["Garanzija ta' flusek lura", "Naqblu fuq il-miri qabel nibdew. Jekk ma nilħquhomx, tieħu flusek lura."],
          ["Lokali, mill-2023", `${NAP.streetAddressShort}, ${NAP.addressLocality}. Ejja ltaqa' man-nies li jagħmlu x-xogħol.`],
        ],
        button: "Ibbukkja konsultazzjoni",
        links: [["/why-oarc", "Għaliex OARC, fid-dettall"], ["/about", "Iltaqa' mat-tim"], ["/tools", "Għodod b'xejn għan-negozju"]],
        english: true,
        services: ["Brand", "Kontenut", "Social media", "Reklami", "Websajt", "Staff tal-AI"],
        you: "Int",
        picture: "Brand, kontenut, social media, reklami, websajt u staff tal-AI jaslu għand OARC: tim wieħed jaħdem għalik",
      }}
    />
  );
}
