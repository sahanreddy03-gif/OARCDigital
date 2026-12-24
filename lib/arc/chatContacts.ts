// Finds the contact details a visitor types into the ARC chat, over the whole conversation.

const EMAIL_RE = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
const PHONE_RE = /\(?\+?\(?\d[\d\s().-]{6,}\d/g;
const DATE_RE = /^(?:\d{4}[-./]\d{1,2}[-./]\d{1,2}|\d{1,2}[-./]\d{1,2}[-./]\d{4})$/;
const NAME_RE = /\b(?:[Mm]y name is|[Mm]y name['’]s)\s+(\p{L}[\p{L}'’-]*(?:\s+\p{Lu}[\p{L}'’-]*){0,2})/u;

/** Every different email and phone number in these messages, in the order they were typed. */
export function contactsIn(texts: string[]): string[] {
  const found = new Map<string, string>();
  for (const text of texts) {
    for (const email of text.match(EMAIL_RE) ?? []) found.set(email.toLowerCase(), email);
    for (const match of text.replace(EMAIL_RE, " ").match(PHONE_RE) ?? []) {
      const phone = match.trim();
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 8 || digits.length > 15 || DATE_RE.test(phone)) continue;
      found.set(digits, phone);
    }
  }
  return [...found.values()];
}

/** The name, only when the visitor plainly says it ("my name is ..."). */
export function nameIn(texts: string[]): string | undefined {
  for (const text of texts) {
    const name = text.match(NAME_RE)?.[1];
    if (name) return name.slice(0, 80);
  }
  return undefined;
}
