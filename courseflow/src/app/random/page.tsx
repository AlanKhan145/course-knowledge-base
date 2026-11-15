import type { Metadata } from "next";
import { listDomains } from "@/lib/content/repository";
import { listRandomPool } from "@/lib/content/roadmap-data";
import { EmptyCatalog } from "@/components/EmptyCatalog";
import { RandomCourse } from "@/features/random/RandomCourse";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Chọn giúp tôi một khóa" };

export default async function RandomPage({ searchParams }: { searchParams: Promise<{ domain?: string; auto?: string }> }) {
  const { domain, auto } = await searchParams;
  const pool = listRandomPool();
  if (!pool.length) return <EmptyCatalog />;
  const domains = listDomains().map((d) => ({ id: d.id, title: d.title, categories: d.categories.map((c) => ({ id: c.id, title: c.title, parentId: c.parentId })) }));
  return <RandomCourse pool={pool} domains={domains} initialDomain={domain} auto={auto === "1"} />;
}
