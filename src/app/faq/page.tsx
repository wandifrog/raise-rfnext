import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { FaqAccordion } from "@/features/faq/faq-accordion";
import { FaqCta } from "@/features/faq/faq-cta";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "The most frequently asked questions about the RAISE guild — how to join, CP requirements, Guild Raid & Expedition schedules, and how to request a party.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <PageHeader
        eyebrow="Support"
        title="FAQ"
        description="Quick answers to the questions recruits and RAISE guild members ask most often."
      />
      <div className="mx-auto max-w-3xl">
        <FaqAccordion />
        <FaqCta />
      </div>
    </div>
  );
}
