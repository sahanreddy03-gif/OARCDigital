"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import s from "./blog.module.css";

type Status = "idle" | "sending" | "sent" | "failed";

// The blog's Subscribe box. It goes through the same sending system as every other form
// on the site (/api/enquiry), so a sign-up reaches the same inboxes as an enquiry.
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    data.set("form", "Blog newsletter sign-up");
    data.set("page", "/blog");
    data.set("_subject", "New newsletter sign-up (blog)");
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: data });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" data-testid="text-newsletter-success">
        You’re in. Thank you.
      </p>
    );
  }

  return (
    <>
      <form className={s.form} onSubmit={onSubmit} data-testid="form-newsletter">
        <input
          type="email"
          name="email"
          aria-label="Your email address"
          placeholder="Your email address"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          data-testid="input-newsletter-email"
        />
        <div className={s.trap} aria-hidden="true">
          <input name="_gotcha" tabIndex={-1} autoComplete="off" />
        </div>
        <Button
          type="submit"
          size="lg"
          variant="secondary"
          className={s.btn}
          disabled={status === "sending"}
          data-testid="button-subscribe"
        >
          {status === "sending" ? "Sending…" : "Subscribe"}
        </Button>
      </form>
      {status === "failed" && (
        <p role="alert" data-testid="text-newsletter-error">
          That did not send. Please try again.
        </p>
      )}
    </>
  );
}
