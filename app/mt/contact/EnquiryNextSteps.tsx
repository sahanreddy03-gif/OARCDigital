"use client";

import type { ComponentProps } from "react";
import BaseEnquiryNextSteps from "@/components/EnquiryNextSteps";

/**
 * Maltese copy of components/EnquiryNextSteps.tsx: same behaviour, Maltese text
 * (the text lives in that file, under locale "mt").
 */
export default function EnquiryNextSteps(props: Omit<ComponentProps<typeof BaseEnquiryNextSteps>, "locale">) {
  return <BaseEnquiryNextSteps {...props} locale="mt" />;
}
