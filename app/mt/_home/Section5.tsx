"use client";

import s from '@/components/homeLower.module.css';
const aiExcellence = "/attached_assets/739d30f2ecb844e9c1186e62ca63efbda518ff4a-1050x1200_1761257258076.avif";
const creativeStrategy = "/attached_assets/db64abcfab31dccdde04f1fb8be45337dfb692e9-1392x1392_1761257777037.avif";
const revenueCentered = "/attached_assets/07c35cf0cbddd33390e2f878e287f38703ae7b26-1040x904_1761258187346.avif";
import dynamic from 'next/dynamic';
const AntigravityParticles = dynamic(() => import('@/components/AntigravityParticles'), { ssr: false });

const BG = '#F7F9F2';

const differentiators = [
  {
    title: "Eċċellenza fl-AI",
    description: "Naraw fejn hemm il-vojt billi nikxfu l-kompetituri, il-klijenti u x-xejriet staġjonali li qed jaħarbulek.",
    image: aiExcellence,
  },
  {
    title: "L-istrateġija kreattiva tagħna",
    description: "Noħolqu l-vantaġġ b'ideat organiċi u lokali qabel kollox, li tassew jolqtu lill-udjenza tiegħek.",
    image: creativeStrategy,
  },
  {
    title: "Iffukati fuq id-dħul",
    description: "Nitkellmu mal-leads u nbiddluhom fi klijenti b'follow-ups awtomatiċi li jżommuhom interessati u jġibu bejgħ reali.",
    image: revenueCentered,
  },
];

function DifferenceCard({ item, testId }: { item: typeof differentiators[0]; testId: string }) {
  return (
    <div className={s.card} data-testid={testId}>
      <div className={s.pic}>
        <img src={item.image} alt={item.title} />
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </div>
  );
}

export default function Section5() {
  return (
    <section
      className={`${s.diff} relative py-16 md:py-24 lg:py-32 overflow-hidden`}
      style={{ backgroundColor: BG }}
      data-testid="section-5"
    >
      <AntigravityParticles />

      {/* Depth overlay using mint tones only */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `linear-gradient(to bottom, ${BG} 0%, transparent 8%, transparent 92%, ${BG} 100%)` }}
      />

      <div className="relative container mx-auto px-4 md:px-6 lg:px-12">
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <h2 className="font-bold">
            {"X'jagħmilna "}<span className="italic">differenti</span>
          </h2>
          <p className={s.sub}>L-għażla perfetta għall-brands li jimxu malajr</p>
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8 xl:gap-10">
          {differentiators.map((item, index) => (
            <DifferenceCard key={index} item={item} testId={`desktop-card-${index}`} />
          ))}
        </div>

        <div className="md:hidden flex flex-col gap-12" data-testid="mobile-scroll-container">
          {differentiators.map((item, index) => (
            <DifferenceCard key={index} item={item} testId={`mobile-card-${index}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
