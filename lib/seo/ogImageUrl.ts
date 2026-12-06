// Share picture (link preview) helpers. Every page shows the same photo, so the
// title/subtitle/eyebrow that pages pass only feed the image alt text.

import { SHARE_IMAGE } from "./shareImage";

export interface OgImageOptions {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}

export function ogImageUrl(_opts: OgImageOptions): string {
  return SHARE_IMAGE.url;
}

export function ogImageEntry(opts: OgImageOptions) {
  return [{ url: ogImageUrl(opts), width: 1200, height: 630, alt: opts.title }];
}
