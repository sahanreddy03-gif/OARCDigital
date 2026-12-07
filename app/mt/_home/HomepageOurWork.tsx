import Link from "next/link";
import w from "@/components/home/work.module.css";
import { homepageQuotes } from "./HomepageOurWork.approvedQuotes";

/**
 * "Our work in Malta" — dark proof section: client logos, three real projects
 * and the approved client quotes. Replaces HomepageWorkProof + ApprovedQuotes
 * on the homepage. Keeps the film watch-page link (video indexing) and the
 * /our-work links.
 */
const LOGOS = [
  { name: "Kreta", src: "/brand-logos/recreated/kreta.svg" },
  { name: "BrewDog", src: "/brand-logos/normalized/brewdog.png" },
  { name: "32Red", src: "/brand-logos/normalized/32red.png" },
  { name: "Dishoom", src: "/brand-logos/normalized/dishoom.png" },
  { name: "Palino", src: "/brand-logos/normalized/palino.png" },
] as const;

const WORK = [
  {
    href: "/our-work/tiffany",
    title: "Tiffany Champagne Wine & Bar",
    image: "/attached_assets/premium-work/client-media/tiffany-hero.jpg",
    alt: "L-ambjent ta' Tiffany Champagne Wine & Bar",
  },
  {
    href: "/our-work/portomaso-casino",
    title: "Portomaso Casino",
    image: "/attached_assets/premium-work/client-media/portomaso-entrance.jpg",
    alt: "Id-daħla ta' Portomaso Casino",
  },
  {
    href: "/our-work/spinola-gin-fest",
    title: "Spinola Gin Fest",
    image: "/attached_assets/premium-work/gin-fest-poster.jpg",
    alt: "Il-palk u l-folla tal-festival Spinola Gin Fest",
  },
] as const;

export default function HomepageOurWork() {
  return (
    <section id="homepage-work" aria-labelledby="homepage-work-title" className={w.work}>
      <div className={w.wrap}>
        <div className={w.top}>
          <h2 id="homepage-work-title">
            Ix-xogħol tagħna <em>{"f'Malta."}</em>
          </h2>
          <div className={w.links}>
            <Link href="/videos/oarc-digital-malta-film" hrefLang="en">
              ▶ Ara l-film tagħna
            </Link>
            <Link href="/our-work" hrefLang="en">
              Ara x-xogħol kollu →
            </Link>
          </div>
        </div>
      </div>

      {/* The brands keep moving, left to right; the second half is the seamless repeat. */}
      <div className={w.brands}>
        <div className={w.run}>
          {[0, 1].map((half) => (
            <div key={half} aria-hidden={half === 1}>
              {[...LOGOS, ...LOGOS].map((logo, i) => (
                <img key={`${logo.name}-${i}`} src={logo.src} alt={half === 0 && i < LOGOS.length ? logo.name : ""} decoding="async" />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className={w.wrap}>
        <div className={w.tiles}>
          {WORK.map((item) => (
            <Link key={item.href} href={item.href} hrefLang="en">
              <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
              <span className={w.name}>{item.title}</span>
            </Link>
          ))}
        </div>

        <div className={w.quotes}>
          {homepageQuotes.map((item) => (
            <figure key={item.quote}>
              <blockquote>“{item.quote}”</blockquote>
              <figcaption>{item.credit.replace(" — ", ", ")}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
