import type { Metadata } from "next";
import { getRoadmapOverview } from "@/lib/content/roadmap-data";
import { EmptyCatalog } from "@/components/EmptyCatalog";
import { RoadmapOverview } from "@/features/roadmap/RoadmapOverview";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Lộ trình học" };

export default function RoadmapPage() {
  const { domains, manifestError } = getRoadmapOverview();
  if (!domains.some((d) => d.courses.length)) return <EmptyCatalog />;
  return <RoadmapOverview domains={domains} manifestError={manifestError} />;
}
