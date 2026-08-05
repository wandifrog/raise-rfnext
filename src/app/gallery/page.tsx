import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { GalleryGrid } from "@/features/gallery/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "The Guild Raise archive for RF Online Next — Guild War moments, boss raids, expeditions, and guild HQ shots all in one gallery.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <PageHeader
        eyebrow="Archives"
        title="Gallery"
        description="The best moments of Guild Raise — from Guild War victories and epic boss raids to full-squad formations at HQ. Click an image to view the details."
      />
      <GalleryGrid />
    </div>
  );
}
