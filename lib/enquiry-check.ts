// The daily check of the website's enquiry path. Vercel calls it once a day
// (vercel.json "crons" -> app/api/cron/enquiry-check). It:
//   1. checks that the private store takes a file and gives it back,
//   2. checks that Resend still accepts a message from our sender,
//   3. emails again every enquiry that no service accepted when it arrived,
//   4. emails a WARNING to the enquiry inboxes when something is wrong,
//   5. saves what it found, so the result can be read without running anything.
// Server only. Never put a name, an address or a phone number in a log or in the report.

import { deliverEnquiry, enquiryHeading, resendWorks } from "./enquiry";
import {
  arrivedAt,
  readHealth,
  removeWaiting,
  saveHealth,
  storeConfigured,
  storeWorks,
  waitingEnquiries,
} from "./enquiry-store";

export type EnquiryHealth = {
  /** False when something needs a person to look. */
  ok: boolean;
  checkedAt: string;
  saving: "ok" | "problem" | "off";
  email: "ok" | "problem" | "off";
  /** Enquiries emailed again by this check. */
  resent: number;
  /** Enquiries still not emailed after this check. */
  waiting: number;
};

const RUN_EVERY_MS = 20 * 60 * 60 * 1000;
// An enquiry younger than this may still be on its way out; leave it alone.
const SETTLE_MS = 10 * 60 * 1000;

// Second guard for when the store cannot be read: one run per server instance per window.
let lastRunHere = 0;

async function resendWaiting(now: number): Promise<{ resent: number; waiting: number } | null> {
  const queue = await waitingEnquiries();
  if (!queue) return null;
  const due = queue.filter(({ record }) => !(now - arrivedAt(record.id) < SETTLE_MS));
  let resent = 0;
  let waiting = 0;
  const sentAlready = new Map<string, boolean>();
  for (const { record, url } of due) {
    // The same form sent twice (the visitor pressed again) is emailed once.
    const same = JSON.stringify(record.fields);
    let emailed = sentAlready.get(same);
    if (emailed === undefined) {
      const { subject, replyTo } = enquiryHeading(record.fields);
      const day = record.receivedAt?.slice(0, 16).replace("T", " ") ?? "an earlier day";
      const delivery = await deliverEnquiry(
        {
          NOTE: `Sent late. This enquiry arrived on ${day} UTC and the first email did not reach you. The daily check sent it now.`,
          ...record.fields,
        },
        `[Sent late] ${record.subject || subject}`.slice(0, 150),
        replyTo,
      );
      emailed = delivery.reached;
      sentAlready.set(same, emailed);
      if (emailed) resent += 1;
    }
    if (emailed && (await removeWaiting([url]))) continue;
    if (!emailed) waiting += 1;
  }
  return { resent, waiting };
}

function warning(health: EnquiryHealth): string {
  const lines = ["The daily check of the website enquiries found a problem.", ""];
  if (health.saving === "problem") lines.push("- Saving a copy of each enquiry is NOT working.");
  if (health.email === "problem") lines.push("- The main enquiry email service (Resend) is NOT accepting our emails.");
  if (health.waiting > 0)
    lines.push(`- ${health.waiting} enquiry(ies) are saved but have NOT been emailed to you yet. They will be tried again tomorrow.`);
  lines.push("", "What to do: open Claude and say \"the enquiry check failed\".");
  lines.push("Until it is fixed, check WhatsApp for enquiries.");
  return lines.join("\n");
}

/**
 * Run the check if it is due, otherwise give back the last result. `mayRun` is false for
 * callers that are not the daily timer: they only ever read.
 */
export async function enquiryCheck(mayRun: boolean, now = new Date()): Promise<EnquiryHealth | null> {
  const last = await readHealth<EnquiryHealth>();
  const lastAt = last?.checkedAt ? Date.parse(last.checkedAt) : 0;
  const due = now.getTime() - Math.max(lastAt, lastRunHere) >= RUN_EVERY_MS;
  if (!mayRun || !due) return last;
  lastRunHere = now.getTime();

  const saving = !storeConfigured() ? "off" : (await storeWorks(now)) ? "ok" : "problem";
  const email = await resendWorks();
  const queue = saving === "off" ? { resent: 0, waiting: 0 } : await resendWaiting(now.getTime());

  const health: EnquiryHealth = {
    ok: saving !== "problem" && email !== "problem" && queue !== null && queue.waiting === 0,
    checkedAt: now.toISOString(),
    saving: queue === null && saving === "ok" ? "problem" : saving,
    email,
    resent: queue?.resent ?? 0,
    waiting: queue?.waiting ?? 0,
  };

  if (!health.ok) {
    console.error(`Enquiry check: PROBLEM (saving ${health.saving}, email ${health.email}, waiting ${health.waiting})`);
    const warned = await deliverEnquiry(
      { message: warning(health) },
      "WARNING: website enquiries need a look (daily check)",
    );
    if (!warned.accepted) console.error("Enquiry check: the warning email could not be sent either");
  }
  await saveHealth(health);
  return health;
}
