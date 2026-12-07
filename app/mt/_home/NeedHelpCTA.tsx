"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";
import { bookingUrl } from "@/lib/utm";
import s from "@/components/homeLower.module.css";

export default function NeedHelpCTA() {
  return (
    <section
      className={`${s.help} relative overflow-hidden`}
      data-testid="section-need-help-cta"
    >
      <div className="container mx-auto px-6 md:px-8 lg:px-10 max-w-6xl relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className={s.icon}>
              <MessageCircle />
            </div>
            <div className="text-center md:text-left">
              <h3 data-testid="heading-need-help">
                Trid għajnuna biex tiddeċiedi? Ejja nitkellmu.
              </h3>
              <p className={`${s.line} hidden sm:block`}>
                Ikseb rakkomandazzjonijiet apposta għan-negozju tiegħek
              </p>
            </div>
          </div>

          <a href={bookingUrl("home-need-help")} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className={s.btn}
              style={{ backgroundColor: "#0A211F", color: "#ffffff" }}
              data-testid="button-schedule-consultation"
            >
              {"Ibbukkja konsultazzjoni b'xejn"}
              <ArrowRight />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
