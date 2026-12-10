"use client";

import { useEffect } from "react";
import LocalePage from "@/components/i18n/LocalePage";

export default function PageContent({
  css,
  markup,
  script,
  scopeClass,
}: {
  css: string;
  markup: string;
  script: string;
  scopeClass: string;
}) {
  useEffect(() => {
    document.documentElement.classList.add("js");

    // The page script wires its buttons straight onto the markup below. React can
    // replace that markup after the first paint (measured on the live site: the
    // form was wired, then swapped for an unwired copy, so "Get started" did
    // nothing). So the script runs once per copy of the markup: each copy is
    // marked when wired, and an unmarked copy gets wired as soon as it appears.
    const wire = () => {
      const top = document.querySelector(`.${scopeClass} #top`);
      if (!top || top.hasAttribute("data-wired")) return;
      top.setAttribute("data-wired", "");
      const el = document.createElement("script");
      el.text = script;
      document.body.appendChild(el);
      el.remove();
    };
    wire();
    const watcher = new MutationObserver(wire);
    watcher.observe(document.body, { childList: true, subtree: true });
    return () => watcher.disconnect();
  }, [script, scopeClass]);

  return (
    <LocalePage locale="mt" path="/aeo/digital-marketing-agency-malta" navTheme="light">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600;700&display=swap"
      />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {/* Phones: room under the page for the fixed WhatsApp + Call bar, so it never covers the price, text or footer,
          and no floating chat or call button, so nothing sits on "Get my plan" (the bar has WhatsApp and Call). */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@media (max-width:760px){body{padding-bottom:calc(72px + env(safe-area-inset-bottom,0px))}" +
            '[data-testid=button-open-chat],[data-testid=link-call-float]{display:none!important}}' +
            // While a sheet (details form, team drawer) is open, the floating chat buttons stay out of its way.
            'html:has(.veil:not([hidden])) [data-testid=button-open-chat],html:has(.veil:not([hidden])) [data-testid=link-call-float]{display:none!important}',
        }}
      />
      {/* The language script in the markup changes it before React looks at it. */}
      <div suppressHydrationWarning className={scopeClass} dangerouslySetInnerHTML={{ __html: markup }} />
    </LocalePage>
  );
}
