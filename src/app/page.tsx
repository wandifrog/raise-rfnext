import type { Metadata } from "next";

import { CountdownSection } from "@/features/home/countdown-section";
import { FinalCtaSection } from "@/features/home/final-cta-section";
import { HomeHero } from "@/features/home/hero";
import { NewsSection } from "@/features/home/news-section";
import { SchedulePreviewSection } from "@/features/home/schedule-preview-section";
import { StatsSection } from "@/features/home/stats-section";
import { site } from "@/lib/guild-data";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
};

export default function HomePage() {
  return (
    <div className="pb-8">
      <HomeHero />
      <StatsSection />
      <CountdownSection />
      <SchedulePreviewSection />
      <NewsSection />
      <FinalCtaSection />
    </div>
  );
}
