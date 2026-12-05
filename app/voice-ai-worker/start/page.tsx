"use client";
import { useState } from "react";
import Link from "next/link";
import { voiceAIWorkerPages } from "../voice-ai-worker-data";
import { announceLead, leadWhatsAppUrl, openWhatsApp } from "@/lib/leadHandoff";

export default function VoiceAIWorkerStartPage() {
  const [status,setStatus] = useState<"idle"|"sending"|"success"|"error">("idle");
  const [waHref,setWaHref] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setStatus("sending");
    // Keep the form itself: React clears e.currentTarget once the send is awaited.
    const form = e.currentTarget;
    const data = new FormData(form);
    const wa = leadWhatsAppUrl({
      name: String(data.get("name") ?? ""),
      business: String(data.get("business") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("first_mission") ?? ""),
      topic: "Voice AI Worker",
    });
    setWaHref(wa);
    try {
      const res=await fetch("https://formspree.io/f/xlgavdlp",{method:"POST",body:data,headers:{Accept:"application/json"}});
      if(res.ok){ setStatus("success"); announceLead("voice-ai-worker"); form.reset(); }
      else { setStatus("error"); openWhatsApp(wa); }
    } catch { setStatus("error"); openWhatsApp(wa); }
  }
  return <main className="tom-form-page tom-form"><div className="tom-wrap tom-form-grid"><div><p className="tom-kicker" style={{color:"#8fd6ae"}}>VOICE AI WORKER · FIRST WORKFLOW</p><h1 className="tom-display">Show us where the work still stops.</h1><p className="tom-lead">We'll map the input, rules, systems, permitted actions, evidence, and human handoff—then show you the first workflow working on your business, in person, in Malta. No obligation. We reply within one working day.</p><Link className="tom-button" href="/voice-ai-worker">← Back to Voice AI Worker</Link></div><form onSubmit={submit}><label>Name<input name="name" required autoComplete="name"/></label><label>Business<input name="business" required autoComplete="organization"/></label><label>Phone / WhatsApp<input name="phone" required autoComplete="tel"/></label><label>Email<input name="email" type="email" required autoComplete="email"/></label><label>Industry<select name="industry" required defaultValue=""><option value="" disabled>Select your industry</option>{voiceAIWorkerPages.map(i=><option key={i.slug}>{i.name}</option>)}<option>Other</option></select></label><label>What should the system handle first?<textarea name="first_mission" required placeholder="The call, follow-up, booking, document or exception that should become completed work."/></label><label className="tom-check"><input type="checkbox" name="voice_note_consent" value="yes"/> I'm happy to send a video or voice note about the workflow.</label><label>What tools does the business already use? (phone system, CRM, calendar, invoicing…) — optional<textarea name="tools"/></label><button className="tom-button tom-button--red" type="submit" disabled={status==="sending"}>{status==="sending"?"Sending…":"Map the first workflow"} <span>↗</span></button>{status==="success"&&<p className="tom-status" role="status">Received. We'll reply within one working day. <a href={waHref} target="_blank" rel="noopener noreferrer" data-testid="link-voice-whatsapp">Also send it on WhatsApp ↗</a></p>}{status==="error"&&<p role="alert">That did not send. <a href={waHref} target="_blank" rel="noopener noreferrer" data-testid="link-voice-whatsapp">Send it on WhatsApp instead ↗</a> (your details are already typed in), or email hello@oarcdigital.com</p>}<p className="tom-kicker">We reply within one working day · Or just write: hello@oarcdigital.com</p></form></div></main>;
}