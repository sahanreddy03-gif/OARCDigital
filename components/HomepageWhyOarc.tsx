import WhyOarc from "@/components/home/WhyOarc";
import { NAP } from "@/lib/seo/nap";

/** "Why OARC Digital" on the homepage. The design lives in components/home/WhyOarc.tsx. */
export default function HomepageWhyOarc() {
  return (
    <WhyOarc
      text={{
        title: "Why OARC",
        intro: `OARC Digital is a marketing agency in ${NAP.addressLocality}, Malta, founded in 2023. One team handles your brand, content, social media, ads, website and AI staff, so you are not managing five suppliers.`,
        promises: [
          ["One team, everything", "Brand, content, social, ads, website and AI staff under one roof. One plan, one person to call."],
          ["You keep everything", "Your ad accounts, footage, pages and data stay in your name. Always."],
          ["Money-back guarantee", "We agree targets before we start. If we miss them, you get your money back."],
          ["Local, since 2023", `${NAP.streetAddressShort}, ${NAP.addressLocality}. Come in and meet the people doing the work.`],
        ],
        button: "Book a consultation call",
        links: [["/why-oarc", "Why OARC in detail"], ["/about", "Meet the team"], ["/tools", "Free business tools"]],
        services: ["Brand", "Content", "Social media", "Ads", "Website", "AI staff"],
        you: "You",
        picture: "Brand, content, social media, ads, website and AI staff all flow into OARC, and one team works for you",
      }}
    />
  );
}
