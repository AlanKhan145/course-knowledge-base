"use client";
import { ArrowRight, Dices, Map as MapIcon } from "lucide-react";
import Link from "next/link";
import type { RoadmapOverviewItem } from "@/lib/content/roadmap-data";
import { domainStyle } from "@/lib/domain-style";
import { courseState } from "@/lib/roadmap";
import { ProgressBar } from "@/features/catalog/CourseCard";
import { useCourseProgress } from "@/features/progress/course-progress";

export function RoadmapOverview({ domains, manifestError }: { domains: RoadmapOverviewItem[]; manifestError: string | null }) {
  const progress = useCourseProgress();
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6">
      <header className="mb-6">
        <p className="text-sm font-medium text-accent">Học gì trước, học gì sau</p>
        <h1 className="mt-1 flex items-center gap-3 text-3xl font-bold tracking-tight"><MapIcon className="size-7 text-accent" /> Lộ trình học theo lĩnh vực</h1>
        <p className="mt-2 max-w-2xl text-muted">Mỗi lĩnh vực có một sơ đồ: chuyên ngành nào học trước, và trong từng chuyên ngành các khóa đi từ nhập môn đến nâng cao. Tiến độ của bạn được tô màu ngay trên sơ đồ.</p>
      </header>

      {manifestError ? <p className="mb-4 rounded-xl bg-danger-soft px-4 py-3 text-sm text-danger">File <code>manifests/_roadmap.yaml</code> có lỗi nên đang dùng thứ tự mặc định: {manifestError}</p> : null}

      <Link href="/random?auto=1" className="group mb-8 flex flex-col gap-3 rounded-3xl border border-accent/30 bg-accent-soft p-5 transition hover:border-accent sm:flex-row sm:items-center">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-surface text-accent"><Dices className="size-6" /></span>
        <span className="flex-1">
          <span className="block text-lg font-bold text-accent-ink">Lười chọn? Bấm để máy chọn giúp một khóa</span>
          <span className="block text-sm text-text-2">Bốc ngẫu nhiên một khóa chưa học trong cả kho. Muốn giới hạn lĩnh vực thì dùng nút “Bốc ngẫu nhiên” ở từng lĩnh vực bên dưới.</span>
        </span>
        <span className="inline-flex items-center gap-1.5 font-semibold text-accent">Chọn giúp tôi <ArrowRight className="size-4 transition group-hover:translate-x-0.5" /></span>
      </Link>

      <ul className="grid gap-4 md:grid-cols-2">
        {domains
          .filter((d) => d.courses.length)
          .map((d) => {
            const { icon: Icon, hue } = domainStyle(d.title);
            const done = d.courses.filter((c) => courseState(c, progress) === "done").length;
            const learning = d.courses.filter((c) => courseState(c, progress) === "learning").length;
            const pct = Math.round((done / d.courses.length) * 100);
            return (
              <li key={d.id} className="flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-card">
                <div className="flex items-start gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl" style={{ background: `hsl(${hue} 45% 90%)`, color: `hsl(${hue} 45% 30%)` }}>
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold">{d.title}</h2>
                    <p className="text-xs text-muted">{d.trackCount} chuyên ngành · {d.courses.length.toLocaleString("vi-VN")} khóa</p>
                  </div>
                </div>
                {d.note ? <p className="mt-3 text-sm leading-relaxed text-text-2">{d.note}</p> : null}
                <div className="mt-4 flex items-center gap-3">
                  <ProgressBar value={pct} className="flex-1" />
                  <span className="text-xs text-muted tabular-nums">{done}/{d.courses.length} khóa{learning ? ` · ${learning} đang học` : ""}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href={`/roadmap/${d.id}`} className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover dark:text-bg">
                    <MapIcon className="size-4" /> Xem sơ đồ
                  </Link>
                  <Link href={`/random?domain=${d.id}&auto=1`} className="inline-flex items-center gap-1.5 rounded-xl border border-border px-4 py-2 text-sm font-medium hover:bg-surface-2">
                    <Dices className="size-4" /> Bốc ngẫu nhiên
                  </Link>
                </div>
              </li>
            );
          })}
      </ul>
    </main>
  );
}
