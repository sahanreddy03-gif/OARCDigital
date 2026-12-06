import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import { Globe, Mail, Monitor, Newspaper, Radio, Signpost, Smartphone, Tv, type LucideIcon } from "lucide-react";
import {
  SiAirbnb, SiAmazon, SiApplepodcasts, SiAppstore, SiBluesky, SiDiscord, SiEtsy, SiFacebook, SiGoogle, SiGoogleads, SiGooglemaps,
  SiGoogleplay, SiInstagram, SiKick, SiLinkedin, SiMailchimp, SiMedium, SiMessenger, SiMeta, SiPinterest, SiQuora, SiReddit,
  SiShopify, SiSnapchat, SiSpotify, SiSubstack, SiTelegram, SiThreads, SiTiktok, SiTripadvisor, SiTrustpilot, SiTwitch, SiUbereats,
  SiViber, SiVimeo, SiWhatsapp, SiX, SiYoutube, SiYoutubeshorts,
} from "react-icons/si";
import MinimalNav from "@/components/MinimalNav";
import Footer from "@/components/Footer";
import CreativeSchema from "@/components/studio/CreativeSchema";
import s from "@/components/studio/studio.module.css";
import { creativeQuotes } from "@/lib/reviews/approvedQuotes";
import { bookingUrl, whatsappUrl } from "@/lib/utm";

const WORK = "/attached_assets/premium-work";
/** A bare name is a client photo; a name with a file ending sits one folder up. */
const photo = (name: string) => (name.includes(".") ? `${WORK}/${name}` : `${WORK}/client-media/${name}.jpg`);
const WA = whatsappUrl("/creative", "Hi OARC Digital, I'm interested in your creative services");

// Client work only.
const heroTiles: [string, string][] = [
  ["ricky-jr-burger-01", "Ricky Jr Burger campaign"],
  ["tiffany-atmosphere", "Tiffany campaign"],
  ["maison-verre-discovery_f3f6418b.jpg", "Maison Verre campaign"],
  ["kinetic-member-energy_0611f2ef.jpg", "Kinetic campaign"],
  ["drink-n-more-02", "Drink n More campaign"],
  ["tiffany-friday-noir", "Tiffany Friday night poster"],
  ["hearth-test-kitchen_bbfae260.jpg", "Hearth campaign"],
  ["kreta-03", "Kreta campaign"],
];

const services = [
  { slug: "social-media-creative-management", title: "Social media", text: "Planned, shot, posted and answered.", img: "drink-n-more-04" },
  { slug: "branding", title: "Branding", text: "A name, logo and look people remember.", img: "palino-01" },
  { slug: "video-production", title: "Video production", text: "Reels, adverts and brand films.", img: "tiffany-performer" },
  { slug: "paid-advertising", title: "Paid ads", text: "Adverts made to sell, shown to people who buy.", img: "ricky-jr-burger.jpeg" },
];

const moreServices: [string, string][] = [
  ["web-design", "Web design"],
  ["ad-creative", "Ad creative"],
  ["motion-design", "Motion design"],
  ["content-marketing", "Content marketing"],
  ["email-marketing", "Email marketing"],
  ["design-systems", "Design systems"],
  ["presentation-pitch", "Pitch decks"],
  ["immersive-3d-ar", "3D & AR"],
  ["influencer-marketing", "Influencer marketing"],
  ["seo-services", "SEO"],
  ["illustration", "Illustration"],
  ["print-packaging", "Print & packaging"],
];

const cols = [
  ["kreta-01", "tiffany-champagne-toast", "ricky-jr-burger-03"],
  ["drink-n-more-03", "kinetic-member-energy_0611f2ef.jpg", "tiffany-saturday"],
  ["tiffany-party-atmosphere", "botanic-muse-field-notes_1cc0875e.jpg", "drink-n-more-05"],
];

const cases = [
  { slug: "tiffany", name: "Tiffany", kind: "Champagne & wine bar", img: "tiffany-hero" },
  { slug: "ricky-jr-burger", name: "Ricky Jr Burger", kind: "Burger restaurant", img: "ricky-jr-burger-04" },
  { slug: "maison-verre-discovery", name: "Maison Verre", kind: "Fragrance", img: "maison-verre-discovery_f3f6418b.jpg" },
  { slug: "kinetic-member-energy", name: "Kinetic", kind: "Fitness", img: "kinetic-member-energy_0611f2ef.jpg" },
  { slug: "spinola-gin-fest", name: "Spinola Gin Fest", kind: "Event", img: "spinola-gin-fest-poster" },
  { slug: "mcw-cbd", name: "MCW", kind: "Retail", img: "mcw-cbd-01" },
  { slug: "kreta", name: "Kreta", kind: "Restaurant", img: "kreta-02" },
  { slug: "wellbridge-clear-path", name: "Wellbridge", kind: "Healthcare", img: "wellbridge-clear-path_cdff6cc6.jpg" },
];

type Channel = [string, IconType | LucideIcon];
const channels: Channel[][] = [
  [["Instagram", SiInstagram], ["TikTok", SiTiktok], ["Facebook", SiFacebook], ["YouTube", SiYoutube], ["LinkedIn", SiLinkedin], ["X", SiX], ["Threads", SiThreads], ["Snapchat", SiSnapchat], ["Pinterest", SiPinterest], ["YouTube Shorts", SiYoutubeshorts], ["Reddit", SiReddit], ["Bluesky", SiBluesky], ["Twitch", SiTwitch], ["Kick", SiKick], ["Discord", SiDiscord], ["Vimeo", SiVimeo]],
  [["Google Search", SiGoogle], ["Google Ads", SiGoogleads], ["Meta Ads", SiMeta], ["Google Maps", SiGooglemaps], ["WhatsApp", SiWhatsapp], ["Messenger", SiMessenger], ["Telegram", SiTelegram], ["Viber", SiViber], ["Email", Mail], ["Mailchimp", SiMailchimp], ["SMS", Smartphone], ["Spotify", SiSpotify], ["Apple Podcasts", SiApplepodcasts], ["Substack", SiSubstack], ["Medium", SiMedium], ["Quora", SiQuora]],
  [["Websites", Globe], ["Shopify", SiShopify], ["Amazon", SiAmazon], ["Etsy", SiEtsy], ["App Store", SiAppstore], ["Google Play", SiGoogleplay], ["Tripadvisor", SiTripadvisor], ["Trustpilot", SiTrustpilot], ["Airbnb", SiAirbnb], ["Uber Eats", SiUbereats], ["TV", Tv], ["Radio", Radio], ["Billboards", Signpost], ["Print", Newspaper], ["Screens in store", Monitor]],
];

const faqItems = [
  {
    q: 'What does a creative agency in Malta actually deliver for an SMB?',
    a: 'Brand identity and guidelines, social creative systems, short-form video and Reels, photography direction, web visual systems, and paid-media creative. OARC measures that work against enquiries and revenue—not just aesthetics—and production is AI-augmented with human creative direction.',
  },
  {
    q: 'Is OARC only a social media agency?',
    a: 'No. Social is one spoke. The creative practice also covers brand strategy, video production, web design, and ad creative, and it sits next to AI agents, Voice AI Worker, and automation when owners need demand answered after the creative creates it.',
  },
  {
    q: 'How is OARC different from other creative agencies in Malta?',
    a: 'Most agencies focus on volume — more posts, more designs. We focus on outcomes. Creative is strategy-led, performance-tracked, and continuously optimised, and the same Birkirkara team can connect assets to AI agents and phone coverage so leads do not die in the inbox.',
  },
  {
    q: 'Do you produce video in-house?',
    a: 'Yes — full in-house video production from concept to delivery. Studio shoots, on-location, and AI-augmented post. Common formats include brand films, social-cut packs, product demos, and case studies.',
  },
  {
    q: 'Can creative work connect to AI agents and voice?',
    a: 'Yes. Creative that drives enquiries pairs with AI agents and Voice AI Worker so leads and callers get a next step instead of voicemail. One team owns the brief from asset to answer.',
  },
  {
    q: 'Do you use AI in your creative work?',
    a: 'Yes — carefully. AI speeds production, competitor scans, and iteration; human creative direction always leads so the work does not look like generic AI sludge.',
  },
  {
    q: 'How long does it take to see results from creative services?',
    a: 'Most Malta clients see consistency and quality lift within the first few weeks, and stronger enquiry response within 30–60 days when creative is paired with clear offers and follow-up. Results compound when creative stays on strategy.',
  },
  {
    q: 'Do I need a long-term contract?',
    a: 'No long-term lock-ins. Clients stay because the creative and the systems behind it work — not because they are forced to.',
  },
];

/** The content runs twice, end to end, so the row loops without a jump. */
function Loop({ children, seconds, reverse }: { children: ReactNode; seconds: number; reverse?: boolean }) {
  return (
    <div className={s.row}>
      <div className={`${s.track} ${reverse ? s.rev : ""}`} style={{ animationDuration: `${seconds}s` }}>
        {children}
        <div className={s.twin} aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}

export default function PageContent() {
  return (
    <>
      <CreativeSchema />
      <MinimalNav theme="light" showMobileTrigger />
      <main className={s.page}>
        <section className={s.hero}>
          <div className={s.wrap}>
            <h1 className={s.h1} data-testid="text-hero-headline" data-speakable>
              Creative agency Malta <br />
              brand, social &amp; video that sells
            </h1>
            <p className={s.lead} data-speakable>
              One team thinks of it, shoots it, designs it and posts it. You get the customers.
            </p>
            <div className={s.btns}>
              <a className={s.btn} href={WA} target="_blank" rel="noopener noreferrer"><SiWhatsapp aria-hidden="true" /> WhatsApp us</a>
              <Link className={`${s.btn} ${s.ghost}`} href="/our-work">See our work</Link>
            </div>
          </div>
        </section>
        <Loop seconds={70}>
          {heroTiles.map(([img, alt], i) => (
            <div className={s.tile} key={img}>
              <Image src={photo(img)} alt={alt} fill sizes="(max-width:900px) 210px, 400px" loading={i < 4 ? "eager" : "lazy"} />
            </div>
          ))}
        </Loop>

        <section className={s.section} data-testid="section-creative-services">
          <div className={s.wrap}>
            <h2 className={`${s.h2} ${s.head}`}>How can we help you?</h2>
            <div className={s.four}>
              {services.map((x) => (
                <Link className={s.svc} href={`/services/${x.slug}`} key={x.slug} data-testid={`link-creative-spoke-${x.slug}`}>
                  <div className={s.photo}><Image src={photo(x.img)} alt="" aria-hidden="true" fill sizes="(max-width:900px) 50vw, 360px" /></div>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </Link>
              ))}
            </div>
            <div className={s.more}>
              {moreServices.map(([slug, name]) => (
                <Link href={`/services/${slug}`} key={slug} data-testid={`link-creative-spoke-${slug}`}>{name}<span aria-hidden="true">→</span></Link>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.split} ${s.tint}`}>
          <div className={s.splitArt} aria-hidden="true">
            {cols.map((col, i) => (
              <div className={s.col} key={i}>
                {[...col, ...col].map((img, j) => (
                  <div key={j}><Image src={photo(img)} alt="" aria-hidden="true" fill sizes="(max-width:900px) 33vw, 280px" /></div>
                ))}
              </div>
            ))}
          </div>
          <div className={s.splitText}>
            <h2 className={s.h2}>Social media people stop for</h2>
            <p className={s.lead}>Most posts get scrolled past. Ours start with an idea worth watching. Then we post, reply and improve every month.</p>
            <ul className={s.ticks}>
              <li>A plan made for your business</li>
              <li>Photos and reels, shot by our team</li>
              <li>Captions, posting and replies</li>
              <li>A clear report every month</li>
            </ul>
            <div className={s.btns}><Link className={s.btn} href="/aeo/social-media-agency-malta">See social media</Link></div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}><h2 className={`${s.h2} ${s.head}`}>Work we’re proud of</h2></div>
          <div className={s.rail} tabIndex={0} role="region" aria-label="Our work, scroll sideways">
            {cases.map((c) => (
              <Link className={s.work} href={`/our-work/${c.slug}`} key={c.slug}>
                <Image src={photo(c.img)} alt="" aria-hidden="true" fill sizes="(max-width:900px) 260px, 460px" />
                <div><small>{c.kind}</small><h3 className={s.serif}>{c.name}</h3></div>
              </Link>
            ))}
          </div>
        </section>

        <section className={`${s.section} ${s.tint}`}>
          <div className={s.wrap}><h2 className={`${s.h2} ${s.head}`}>Every channel. One team.</h2></div>
          <div className={s.rows}>
            {channels.map((items, i) => (
              <Loop key={i} seconds={58 + i * 8} reverse={i !== 1}>
                {items.map(([name, Icon]) => (
                  <div className={s.chip} key={name}><Icon aria-hidden="true" />{name}</div>
                ))}
              </Loop>
            ))}
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <h2 className={`${s.h2} ${s.head}`}>Why businesses pick us</h2>
            <div className={s.grid3}>
              <div className={s.point}><h3>One team, not five suppliers</h3><p>Brand, video, social, ads and website. One plan and one person to call.</p></div>
              <div className={s.point}><h3>Made to sell</h3><p>Before we make anything, we agree what it has to do for your business.</p></div>
              <div className={s.point}><h3>You keep everything</h3><p>Your accounts, footage and pages stay in your name. No long lock-ins.</p></div>
            </div>
            <p className={`${s.lead} ${s.narrow}`}>
              Creative work is made by the Creative and Film teams at our <Link href="/" data-testid="link-home-context">marketing agency in Malta</Link>.
            </p>
          </div>
        </section>

        <section className={`${s.section} ${s.dark}`}>
          <div className={s.wrap}>
            <h2 className={`${s.h2} ${s.head}`}>Straight from them</h2>
            <div className={s.quotes}>
              {creativeQuotes.map((q) => (
                <figure key={q.quote}><blockquote className={s.serif}>“{q.quote}”</blockquote><figcaption>{q.credit}</figcaption></figure>
              ))}
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.wrap} ${s.faq}`}>
            <h2 className={s.h2}>Good questions</h2>
            <div>{faqItems.map((x) => (<details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>))}</div>
          </div>
        </section>

        <section className={`${s.section} ${s.tint} ${s.end}`}>
          <div className={s.wrap}>
            <h2 className={s.h2}>Tell us what you need</h2>
            <p className={s.lead}>Send one message. We’ll look at your brand and tell you what we’d fix first.</p>
            <div className={s.btns}>
              <a className={s.btn} href={WA} target="_blank" rel="noopener noreferrer" data-testid="button-final-cta"><SiWhatsapp aria-hidden="true" /> WhatsApp us</a>
              <a className={`${s.btn} ${s.ghost}`} href={bookingUrl("creative")} target="_blank" rel="noopener noreferrer">Book a call</a>
            </div>
          </div>
        </section>

        <div className={`${s.wrap} ${s.links}`} data-testid="creative-entity-block">
          <p data-speakable>OARC Digital is a Birkirkara creative agency for Malta owners who need brand, social, and video that sell—and the same team can connect that creative to AI agents, Voice AI Worker, and automation so demand gets answered.</p>
          <div data-testid="creative-money-links">
            <Link href="/">Home</Link>
            <Link href="/ai-agents">AI agents</Link>
            <Link href="/solutions">Solutions</Link>
            <Link href="/voice-ai-worker">Voice AI Worker</Link>
            <Link href="/services/automation">Automation</Link>
            <Link href="/malta">Malta</Link>
            <Link href="/malta/valletta">Valletta</Link>
            <Link href="/malta/sliema">Sliema</Link>
            <Link href="/malta/st-julians">St Julian’s</Link>
            <Link href="/malta/mosta">Mosta</Link>
            <Link href="/malta/birkirkara">Birkirkara</Link>
            <Link href="/malta/qormi">Qormi</Link>
            <Link href="/malta/hamrun">Ħamrun</Link>
            <Link href="/malta/naxxar">Naxxar</Link>
          </div>
        </div>
      </main>
      <Footer hideGetInTouch />
    </>
  );
}
