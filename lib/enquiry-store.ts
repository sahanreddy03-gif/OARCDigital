// A private copy of every website enquiry, kept in the site's own Vercel Blob store
// ("oarc-enquiries", private, Frankfurt). Server only.
//
//   log/<yyyymm>/<id>.json   every enquiry, written once, never changed
//   waiting/<id>.json        the same enquiry, removed as soon as an email service accepts it
//   health/latest.json       what the last daily check found (lib/enquiry-check.ts)
//
// So a file left in waiting/ is an enquiry nobody has been emailed about. The daily check
// sends those again. Nothing here may stop or slow down the emails: every function gives
// up after a few seconds and reports failure instead of throwing.
//
// Environment (Vercel, set by the store's own connection, never typed by hand):
//   BLOB_READ_WRITE_TOKEN   without it this whole file does nothing.
//
// The store is called over its HTTP API, the same calls the @vercel/blob package (2.9.0)
// makes, so the site needs no new package. Never log a token, a file's content or a name.

import type { EnquiryFields } from "./enquiry";

const API = "https://vercel.com/api/blob";
const API_VERSION = "13";
const TIMEOUT_MS = 4000;
const KEEP_DAYS = 365;

export type KeptEnquiry = {
  id: string;
  receivedAt: string;
  subject: string;
  fields: EnquiryFields;
};

type Listed = { url: string; pathname: string };

function token(): string | undefined {
  const value = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  return value || undefined;
}

export function storeConfigured(): boolean {
  return Boolean(token());
}

// The store id is the fourth piece of the token ("vercel_blob_rw_<store>_<secret>").
function storeId(key: string): string {
  return key.split("_")[3] ?? "";
}

function headers(key: string, extra: Record<string, string> = {}): Record<string, string> {
  return {
    authorization: `Bearer ${key}`,
    "x-api-version": API_VERSION,
    "x-vercel-blob-store-id": storeId(key),
    ...extra,
  };
}

async function call(label: string, url: string, init: RequestInit): Promise<Response | null> {
  try {
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (res.ok) return res;
    console.error(`Enquiry store: ${label} returned`, res.status);
    return null;
  } catch {
    console.error(`Enquiry store: ${label} could not be reached`);
    return null;
  }
}

async function put(pathname: string, data: unknown, keepDays?: number): Promise<boolean> {
  const key = token();
  if (!key) return false;
  const res = await call("save", `${API}/?${new URLSearchParams({ pathname })}`, {
    method: "PUT",
    headers: headers(key, {
      "x-vercel-blob-access": "private",
      "x-content-type": "application/json",
      "x-add-random-suffix": "0",
      "x-allow-overwrite": "1",
      "x-cache-control-max-age": "60",
      ...(keepDays ? { "x-ttl-days": String(keepDays) } : {}),
    }),
    body: JSON.stringify(data),
  });
  return Boolean(res);
}

async function list(prefix: string): Promise<Listed[] | null> {
  const key = token();
  if (!key) return null;
  const res = await call("list", `${API}?${new URLSearchParams({ prefix, limit: "200" })}`, {
    method: "GET",
    headers: headers(key),
  });
  if (!res) return null;
  try {
    const body = (await res.json()) as { blobs?: Listed[] };
    return (body.blobs ?? []).filter((blob) => typeof blob?.url === "string" && typeof blob?.pathname === "string");
  } catch {
    console.error("Enquiry store: list could not be read");
    return null;
  }
}

async function read<T>(url: string): Promise<T | null> {
  const key = token();
  if (!key) return null;
  const fresh = new URL(url);
  fresh.searchParams.set("cache", "0");
  try {
    const res = await fetch(fresh, {
      headers: { authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.status === 404) return null;
    if (!res.ok) {
      console.error("Enquiry store: read returned", res.status);
      return null;
    }
    return (await res.json()) as T;
  } catch {
    console.error("Enquiry store: read could not be reached");
    return null;
  }
}

async function remove(urls: string[]): Promise<boolean> {
  const key = token();
  if (!key || !urls.length) return false;
  const init: RequestInit = {
    method: "POST",
    headers: headers(key, { "content-type": "application/json" }),
    body: JSON.stringify({ urls }),
  };
  // A file left behind by a failed delete would be emailed a second time tomorrow, so try twice.
  return Boolean((await call("remove", `${API}/delete`, init)) ?? (await call("remove (second try)", `${API}/delete`, init)));
}

function fileUrl(pathname: string): string | null {
  const key = token();
  const id = key ? storeId(key) : "";
  return id ? `https://${id.toLowerCase()}.private.blob.vercel-storage.com/${pathname}` : null;
}

/** "20261207T063612Z-1a2b3c4d": when it arrived, plus a random tail. Holds nothing personal. */
function newId(now: Date): string {
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const tail = Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => b.toString(16).padStart(2, "0")).join("");
  return `${stamp}-${tail}`;
}

/** When the enquiry with this id arrived, read back from the id itself. */
export function arrivedAt(id: string): number {
  const m = id.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z-/);
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : NaN;
}

const waitingPath = (id: string) => `waiting/${id}.json`;
const logPath = (id: string) => `log/${id.slice(0, 6)}/${id}.json`;

/**
 * Keep the enquiry before anyone is emailed. Returns its id when the "still waiting" copy
 * is safely stored, otherwise null (store off, down or slow): the emails go out regardless.
 */
export async function keepEnquiry(subject: string, fields: EnquiryFields, now = new Date()): Promise<string | null> {
  if (!storeConfigured()) return null;
  const id = newId(now);
  const record: KeptEnquiry = { id, receivedAt: now.toISOString(), subject, fields };
  const [logged, queued] = await Promise.all([
    put(logPath(id), record, KEEP_DAYS),
    put(waitingPath(id), record, KEEP_DAYS),
  ]);
  if (!logged && !queued) console.error("Enquiry store: this enquiry was NOT saved");
  return queued ? id : null;
}

/** An email service accepted it: it is no longer waiting. */
export async function enquiryDelivered(id: string): Promise<boolean> {
  const url = fileUrl(waitingPath(id));
  return url ? remove([url]) : false;
}

/** Enquiries nobody has been emailed about, oldest first. Null when the store cannot be read. */
export async function waitingEnquiries(): Promise<{ record: KeptEnquiry; url: string }[] | null> {
  const files = await list("waiting/");
  if (!files) return null;
  const found: { record: KeptEnquiry; url: string }[] = [];
  for (const file of files.sort((a, b) => a.pathname.localeCompare(b.pathname)).slice(0, 50)) {
    const record = await read<KeptEnquiry>(file.url);
    if (record?.id && record.fields && typeof record.fields === "object") found.push({ record, url: file.url });
  }
  return found;
}

export async function removeWaiting(urls: string[]): Promise<boolean> {
  return remove(urls);
}

export async function saveHealth(report: unknown): Promise<boolean> {
  return put("health/latest.json", report);
}

export async function readHealth<T>(): Promise<T | null> {
  const url = fileUrl("health/latest.json");
  return url ? read<T>(url) : null;
}

/** Can the store take a file and give it back? Used by the daily check. */
export async function storeWorks(now = new Date()): Promise<boolean> {
  const stamp = now.toISOString();
  if (!(await put("health/probe.json", { stamp }))) return false;
  const url = fileUrl("health/probe.json");
  const back = url ? await read<{ stamp?: string }>(url) : null;
  return back?.stamp === stamp;
}
