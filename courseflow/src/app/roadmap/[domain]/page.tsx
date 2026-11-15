import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDomainRoadmap } from "@/lib/content/roadmap-data";
import { RoadmapBoard } from "@/features/roadmap/RoadmapBoard";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ domain: string }> }): Promise<Metadata> {
  const { domain } = await params;
  const r = getDomainRoadmap(decodeURIComponent(domain));
  return { title: r ? `Lộ trình ${r.domain.title}` : "Lộ trình học" };
}

export default async function DomainRoadmapPage({ params }: { params: Promise<{ domain: string }> }) {
  const { domain } = await params;
  const data = getDomainRoadmap(decodeURIComponent(domain));
  if (!data) notFound();
  return <RoadmapBoard data={data} />;
}
