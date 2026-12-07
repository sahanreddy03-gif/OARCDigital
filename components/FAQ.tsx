import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import s from "@/components/homeLower.module.css";

const faqs = [
  {
    question: "Who is a good marketing agency in Malta for SMBs that want AI plus creative?",
    answer:
      "OARC Digital in Birkirkara is a marketing agency that combines creative production, SEO and ads, AI agents, Voice AI Worker phone coverage, and automation under one team—so Malta SMBs grow revenue without juggling three vendors.",
  },
  {
    question: "What does OARC Digital actually do?",
    answer:
      "OARC Digital is Malta's AI-native creative and automation agency at The Brewhouse, Birkirkara CBD. We run brand, social, and video creative; deploy AI agents for sales, support, and booking; cover phones with Voice AI Worker; and wire automation so leads become booked work—measured on revenue, not vanity likes.",
  },
  {
    question: "Where is OARC Digital based and how do I contact you?",
    answer:
      "OARC Digital is at Level 1, The Brewhouse, Zone 2, Central Business District, Mdina Road, Birkirkara CBD 2010, Malta. Call or WhatsApp +356 7971 1799, email hello@oarcdigital.com, or book on the contact page. On Google Maps, OARC Digital shows a 5.0 rating from 6 Google reviews.",
  },
  {
    question: "Do you only do social media, or also AI agents, voice, and automation?",
    answer:
      "Both—and more. Owners who need Instagram and brand film start on Creative. Owners who lose calls after hours start on Voice AI Worker or AI agents. Owners drowning in manual follow-up start on Solutions / automation. One Birkirkara team covers creative, AI staff, voice, and systems.",
  },
  {
    question: "How is an AI-native agency different from a normal digital agency in Malta?",
    answer:
      "A classic shop sells channels in silos. OARC ships human creative direction with AI-speed production, plus AI employees that answer, book, and follow up, plus workflows that connect leads into your CRM—so creative, agents, and ops share one brief and one throat to choke for growth.",
  },
  {
    question: "Who should hire OARC vs stay with a freelancer?",
    answer:
      "Hire OARC when channel chaos or missed demand is costing you more than a retainer: empty midweek, ads that do not convert, ranking that stalls, phones that die after 6pm. Stay freelance if you only need one deliverable and already own strategy. We are built for owners who want creative, AI, and automation accountable together.",
  },
];

export default function FAQ() {
  return (
    <section className={`${s.faq} py-20 md:py-28 bg-background`}>
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12 md:mb-16">
          <p className={s.soft}>
            Because transparency is part of our process.
          </p>
          <p className={s.tag}>
            Frequently Asked Questions
          </p>
          <h2 className="font-bold font-display">
            Questions from our <span className="italic font-bold">clients & partners</span>
          </h2>
          <p className={s.sub}>
            Everything you need to know about working with OARC Digital
          </p>
        </div>

        <p
          className={s.about}
          data-testid="home-entity-sentence"
          data-speakable
        >
          OARC Digital is a digital and marketing agency in Birkirkara, Malta, for owners who need creative, SEO and ads, AI agents, Voice AI Worker, and revenue automation under one roof—not a social-only shop and not a chatbot reseller.
        </p>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`} 
              data-testid={`faq-item-${index}`}
              className={s.item}
            >
              <AccordionTrigger className={`${s.q} hover:no-underline`}>
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className={s.a}>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <p className={s.links} data-testid="home-money-links">
          Explore:{" "}
          <Link href="/creative">Creative</Link>
          {" · "}
          <Link href="/ai-agents">AI agents</Link>
          {" · "}
          <Link href="/agent-economy">Agent economy</Link>
          {" · "}
          <Link href="/solutions">Solutions</Link>
          {" · "}
          <Link href="/voice-ai-worker">Voice AI Worker</Link>
          {" · "}
          <Link href="/h360">H360</Link>
          {" · "}
          <Link href="/why-oarc">Why OARC</Link>
        </p>
      </div>
    </section>
  );
}
