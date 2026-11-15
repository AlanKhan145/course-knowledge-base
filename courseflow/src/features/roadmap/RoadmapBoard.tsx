"use client";
import { ArrowDown, ArrowRight, Check, ChevronDown, ChevronRight, Dices, List, Map as MapIcon, PlayCircle, Workflow } from "lucide-react";
import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import type { DomainRoadmap } from "@/lib/content/roadmap-data";
import { domainStyle } from "@/lib/domain-style";
import { courseState, flattenTracks, nextCourse, type CourseState, type Progress, type RoadmapCourse, type RoadmapTrack } from "@/lib/roadmap";
import { cn, formatMinutes } from "@/lib/utils";
import { ProgressBar } from "@/features/catalog/CourseCard";
import { useCourseProgress, useResumeSlug } from "@/features/progress/course-progress";

const STATE_LABEL: Record<CourseState, string> = { new: "Chưa học", learning: "Đang học", done: "Xong" };
const STATE_BAR: Record<CourseState, string> = { new: "bg-border-strong", learning: "bg-amber", done: "bg-success" };
const STATE_CHIP: Record<CourseState, string> = { new: "bg-surface-2 text-muted", learning: "bg-amber-soft text-amber", done: "bg-success-soft text-success" };

type View = "diagram" | "table";

export function RoadmapBoard({ data }: { data: DomainRoadmap }) {
  const progress = useCourseProgress();
  const resumeSlug = useResumeSlug();
  const [view, setView] = useState<View>("diagram");
  const [openOverride, setOpenOverride] = useState<Record<string, boolean>>({});
  const { icon: Icon, hue } = domainStyle(data.domain.title);

  const ordered = useMemo(() => {
    const seen = new Set<string>();
    const out: RoadmapCourse[] = [];
    for (const c of [...data.paths.flatMap((p) => p.steps.map((s) => s.course)), ...flattenTracks(data.tracks)]) {
      if (seen.has(c.id)) continue;
      seen.add(c.id);
      out.push(c);
    }
    return out;
  }, [data]);
  const inTracks = useMemo(() => flattenTracks(data.tracks), [data.tracks]);
  const next = useMemo(() => nextCourse(ordered, progress), [ordered, progress]);
  const done = inTracks.filter((c) => courseState(c, progress) === "done").length;
  const learning = inTracks.filter((c) => courseState(c, progress) === "learning").length;
  const nextTrackId = next ? data.tracks.find((t) => t.stages.some((s) => s.courses.some((c) => c.id === next.id)))?.categoryId : undefined;
  const isOpen = (t: RoadmapTrack, i: number) => openOverride[t.categoryId] ?? (i === 0 || t.categoryId === nextTrackId);
  const nextHref = next ? `/learn/${next.slug}/${resumeSlug(next.id, next.firstLessonSlug) ?? ""}`.replace(/\/$/, "") : null;
  const openTrack = (id: string) => {
    setOpenOverride((o) => ({ ...o, [id]: true }));
    window.setTimeout(() => document.getElementById(`track-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  return (
    <main id="main" className="mx-auto max-w-7xl px-4 pt-6 pb-24 sm:px-6">
      <nav className="mb-2 flex items-center gap-1 text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/roadmap" className="hover:text-text">Lộ trình</Link>
        <ChevronRight className="size-3" />
        <span>{data.domain.title}</span>
      </nav>

      <header className="mb-6 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight">
            <span className="flex size-11 items-center justify-center rounded-xl" style={{ background: `hsl(${hue} 45% 90%)`, color: `hsl(${hue} 45% 30%)` }}><Icon className="size-6" /></span>
            Lộ trình {data.domain.title}
          </h1>
          {data.domain.note ? <p className="mt-2 max-w-3xl text-muted">{data.domain.note}</p> : null}
          <div className="mt-3 flex max-w-md items-center gap-3">
            <ProgressBar value={inTracks.length ? (done / inTracks.length) * 100 : 0} className="flex-1" />
            <span className="text-xs text-muted tabular-nums">{done}/{inTracks.length} khóa xong{learning ? ` · ${learning} đang học` : ""}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {next && nextHref ? (
            <Link href={nextHref} className="inline-flex max-w-sm items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-card hover:bg-accent-hover dark:text-bg" title={next.title}>
              <PlayCircle className="size-5 shrink-0" />
              <span className="min-w-0 text-left">
                <span className="block text-[11px] font-medium opacity-80">Khóa tiếp theo theo lộ trình</span>
                <span className="block truncate">{next.title}</span>
              </span>
            </Link>
          ) : null}
          <Link href={`/random?domain=${data.domain.id}&auto=1`} className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium hover:bg-surface-2">
            <Dices className="size-4" /> Bốc ngẫu nhiên
          </Link>
        </div>
      </header>

      {data.manifestError ? <p className="mb-4 rounded-xl bg-danger-soft px-4 py-3 text-sm text-danger">File <code>manifests/_roadmap.yaml</code> có lỗi nên đang dùng thứ tự mặc định: {data.manifestError}</p> : null}

      {/* curated paths */}
      {data.paths.map((p) => (
        <PathTimeline key={p.id} path={p} progress={progress} nextId={next?.id} resumeSlug={resumeSlug} currentDomain={data.domain.title} />
      ))}

      {/* which specialisation first */}
      {data.tracks.length > 1 ? (
        <section className="mb-8" aria-labelledby="chain">
          <h2 id="chain" className="mb-1 flex items-center gap-2 text-lg font-semibold"><Workflow className="size-5 text-accent" /> Nên học chuyên ngành nào trước</h2>
          <p className="mb-3 text-sm text-muted">Đi từ trái sang phải, từ trên xuống dưới. Bấm một ô để nhảy tới các khóa của chuyên ngành đó.</p>
          <ol className="grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-3 lg:grid-cols-5">
            {data.tracks.map((t, i) => (
              <li key={t.categoryId} className="relative">
                <TrackNode index={i + 1} track={t} progress={progress} onClick={() => openTrack(t.categoryId)} />
                {/* arrow to the next node, hidden at the end of a row (the grid has 2 / 3 / 5 columns) and after the last node */}
                {i < data.tracks.length - 1 ? (
                  <ArrowRight
                    className={cn(
                      "pointer-events-none absolute top-1/2 -right-5 size-4 -translate-y-1/2 text-border-strong",
                      (i + 1) % 2 !== 0 ? "block" : "hidden",
                      (i + 1) % 3 !== 0 ? "md:block" : "md:hidden",
                      (i + 1) % 5 !== 0 ? "lg:block" : "lg:hidden",
                    )}
                    aria-hidden
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Các khóa theo từng chuyên ngành</h2>
        <div className="flex rounded-xl border border-border p-0.5" role="group" aria-label="Kiểu hiển thị">
          {([["diagram", Workflow, "Sơ đồ"], ["table", List, "Danh sách"]] as const).map(([v, VIcon, label]) => (
            <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={cn("flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm", view === v ? "bg-surface-2 font-semibold text-text" : "text-muted")}>
              <VIcon className="size-4" /> {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {data.tracks.map((t, i) => {
          const open = isOpen(t, i);
          const trackDone = t.stages.flatMap((s) => s.courses).filter((c) => courseState(c, progress) === "done").length;
          return (
            <section key={t.categoryId} id={`track-${t.categoryId}`} className="scroll-mt-20 overflow-hidden rounded-2xl border border-border bg-surface">
              <button type="button" onClick={() => setOpenOverride((o) => ({ ...o, [t.categoryId]: !open }))} className="flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-surface-2/50" aria-expanded={open}>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent-ink tabular-nums">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{t.title}</span>
                  <span className="text-xs text-muted">{t.courseCount} khóa · {t.stages.length} giai đoạn{t.fromFolders ? " (theo thư mục trình độ)" : ""}</span>
                </span>
                <span className="hidden w-32 items-center gap-2 sm:flex">
                  <ProgressBar value={t.courseCount ? (trackDone / t.courseCount) * 100 : 0} className="flex-1" />
                  <span className="text-xs text-muted tabular-nums">{trackDone}/{t.courseCount}</span>
                </span>
                <ChevronDown className={cn("size-4 shrink-0 text-muted transition-transform", !open && "-rotate-90")} />
              </button>
              {open ? <div className="border-t border-border bg-bg-elevated/60 p-4">{view === "diagram" ? <TrackDiagram track={t} progress={progress} nextId={next?.id} /> : <TrackTable track={t} progress={progress} nextId={next?.id} resumeSlug={resumeSlug} />}</div> : null}
            </section>
          );
        })}
      </div>

      <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted">
        Cách xếp: trong mỗi chuyên ngành, khóa được chia giai đoạn theo trình độ (nếu thư mục ghi rõ) hoặc theo từ khóa trong tên khóa (nhập môn, nâng cao, xây dựng dự án…), khóa nhẹ xếp trước. Đây chỉ là gợi ý tự động. Muốn xếp theo ý bạn, sửa <code>manifests/_roadmap.yaml</code> (thứ tự chuyên ngành và lộ trình tuyển chọn); không cần quét lại học liệu.
      </p>
    </main>
  );
}

/* -------------------------------------------------------------------- pieces */

function TrackNode({ index, track, progress, onClick }: { index: number; track: RoadmapTrack; progress: Progress; onClick: () => void }) {
  const courses = track.stages.flatMap((s) => s.courses);
  const done = courses.filter((c) => courseState(c, progress) === "done").length;
  const started = courses.some((c) => courseState(c, progress) !== "new");
  const all = courses.length > 0 && done === courses.length;
  return (
    <button type="button" onClick={onClick} className={cn("flex h-full w-full flex-col rounded-xl border px-3 py-2 text-left transition hover:-translate-y-0.5 hover:shadow-card", all ? "border-success/50 bg-success-soft" : started ? "border-amber/50 bg-amber-soft" : "border-border bg-surface hover:border-border-strong")}>
      <span className="flex items-center gap-2 text-sm font-semibold">
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-surface text-[11px] font-bold tabular-nums">{all ? <Check className="size-3 text-success" /> : index}</span>
        <span className="line-clamp-2 leading-snug">{track.title}</span>
      </span>
      <span className="mt-1 text-[11px] text-muted tabular-nums">{done}/{track.courseCount} khóa</span>
    </button>
  );
}

function CourseNode({ c, progress, nextId, compact }: { c: RoadmapCourse; progress: Progress; nextId?: string; compact?: boolean }) {
  const st = courseState(c, progress);
  const pct = c.lessonCount ? Math.round(((progress.done.get(c.id) ?? 0) / c.lessonCount) * 100) : 0;
  const isNext = nextId === c.id;
  return (
    <Link href={`/courses/${c.slug}`} className={cn("relative flex overflow-hidden rounded-lg border bg-surface text-left transition hover:-translate-y-0.5 hover:border-border-strong hover:shadow-card", isNext ? "border-accent ring-2 ring-accent/30" : "border-border")} title={c.title}>
      <span className={cn("w-1.5 shrink-0", STATE_BAR[st])} aria-hidden />
      <span className="min-w-0 flex-1 px-2.5 py-2">
        <span className={cn("line-clamp-2 text-[13px] leading-snug font-medium", st === "done" && "text-muted")}>{c.title}</span>
        {!compact ? (
          <span className="mt-0.5 flex items-center gap-2 text-[11px] text-muted tabular-nums">
            {c.lessonCount} bài · {formatMinutes(c.estMinutes)}
            {st === "learning" ? <span className="text-amber">{pct}%</span> : null}
            {st === "done" ? <Check className="size-3 text-success" aria-label="Đã xong" /> : null}
          </span>
        ) : null}
      </span>
      {isNext ? <span className="absolute top-1 right-1 rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-bold text-white dark:text-bg">TIẾP</span> : null}
    </Link>
  );
}

const SHOWN = 6;

function TrackDiagram({ track, progress, nextId }: { track: RoadmapTrack; progress: Progress; nextId?: string }) {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-stretch">
      {track.stages.map((st, i) => {
        const done = st.courses.filter((c) => courseState(c, progress) === "done").length;
        const all = expanded[i];
        const shown = all ? st.courses : st.courses.slice(0, SHOWN);
        return (
          <Fragment key={st.title}>
            {i > 0 ? (
              <div className="flex shrink-0 items-center justify-center text-border-strong" aria-hidden>
                <ArrowRight className="hidden size-5 md:block" />
                <ArrowDown className="size-5 md:hidden" />
              </div>
            ) : null}
            <div className="min-w-0 flex-1 rounded-xl border border-border bg-surface-2/50 p-2.5">
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white tabular-nums dark:text-bg">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate">{st.title}</span>
                <span className="font-normal text-muted tabular-nums">{done}/{st.courses.length}</span>
              </p>
              <div className="space-y-1.5">
                {shown.map((c) => (
                  <CourseNode key={c.id} c={c} progress={progress} nextId={nextId} />
                ))}
              </div>
              {st.courses.length > SHOWN ? (
                <button type="button" onClick={() => setExpanded((e) => ({ ...e, [i]: !all }))} className="mt-2 w-full rounded-lg border border-dashed border-border-strong py-1.5 text-xs text-muted hover:bg-surface-2 hover:text-text">
                  {all ? "Thu gọn" : `+ ${st.courses.length - SHOWN} khóa nữa`}
                </button>
              ) : null}
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}

function TrackTable({ track, progress, nextId, resumeSlug }: { track: RoadmapTrack; progress: Progress; nextId?: string; resumeSlug: (id: string, first: string | null) => string | null }) {
  const [limit, setLimit] = useState(30);
  let n = 0;
  return (
    <div>
      {track.stages.map((st) => {
        const rows = st.courses.map((c) => ({ c, n: ++n })).filter((r) => r.n <= limit);
        if (!rows.length) return null;
        return (
          <div key={st.title} className="mb-4 last:mb-0">
            <p className="mb-1.5 text-xs font-semibold tracking-wide text-muted uppercase">{st.title}</p>
            <ol className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
              {rows.map(({ c, n: num }) => {
                const s = courseState(c, progress);
                const pct = c.lessonCount ? Math.round(((progress.done.get(c.id) ?? 0) / c.lessonCount) * 100) : 0;
                const slug = resumeSlug(c.id, c.firstLessonSlug);
                return (
                  <li key={c.id} className={cn("flex items-center gap-3 px-3 py-2.5", nextId === c.id && "bg-accent-soft/60")}>
                    <span className="w-6 shrink-0 text-right text-xs text-muted tabular-nums">{num}</span>
                    <span className="min-w-0 flex-1">
                      <Link href={`/courses/${c.slug}`} className="block truncate text-sm font-medium hover:text-accent">{c.title}</Link>
                      <span className="text-[11px] text-muted tabular-nums">{c.lessonCount} bài · {c.gradableCount.toLocaleString("vi-VN")} câu hỏi · {formatMinutes(c.estMinutes)}</span>
                    </span>
                    <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold", STATE_CHIP[s])}>{s === "learning" ? `${STATE_LABEL[s]} ${pct}%` : STATE_LABEL[s]}</span>
                    {slug ? (
                      <Link href={`/learn/${c.slug}/${slug}`} className="hidden shrink-0 rounded-lg border border-border px-2.5 py-1 text-xs font-medium hover:bg-surface-2 sm:block">
                        {s === "new" ? "Học" : s === "done" ? "Ôn lại" : "Học tiếp"}
                      </Link>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>
        );
      })}
      {track.courseCount > limit ? (
        <button type="button" onClick={() => setLimit((l) => l + 30)} className="mt-2 w-full rounded-xl border border-dashed border-border-strong py-2 text-sm text-muted hover:bg-surface-2 hover:text-text">
          Xem thêm {Math.min(30, track.courseCount - limit)} khóa ({track.courseCount - limit} còn lại)
        </button>
      ) : null}
    </div>
  );
}

function PathTimeline({ path, progress, nextId, resumeSlug, currentDomain }: { path: DomainRoadmap["paths"][number]; progress: Progress; nextId?: string; resumeSlug: (id: string, first: string | null) => string | null; currentDomain: string }) {
  const [all, setAll] = useState(false);
  const done = path.steps.filter((s) => courseState(s.course, progress) === "done").length;
  const steps = all ? path.steps : path.steps.slice(0, 8);
  return (
    <section className="mb-8 rounded-2xl border border-accent/30 bg-surface p-5" aria-labelledby={`path-${path.id}`}>
      <div className="mb-1 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-bold text-accent-ink">LỘ TRÌNH TUYỂN CHỌN</span>
        <span className="text-xs text-muted tabular-nums">{done}/{path.steps.length} khóa xong</span>
      </div>
      <h2 id={`path-${path.id}`} className="flex items-center gap-2 text-xl font-bold"><MapIcon className="size-5 text-accent" /> {path.title}</h2>
      {path.description ? <p className="mt-1 max-w-3xl text-sm text-muted">{path.description}</p> : null}
      {path.missing.length ? <p className="mt-2 text-xs text-danger">Không tìm thấy trong catalog: {path.missing.join(", ")}</p> : null}
      <ol className="mt-4">
        {steps.map((s, i) => {
          const c = s.course;
          const st = courseState(c, progress);
          const slug = resumeSlug(c.id, c.firstLessonSlug);
          return (
            <li key={c.id} className="relative flex gap-3 pb-4 last:pb-0">
              {i < steps.length - 1 ? <span className="absolute top-8 bottom-0 left-[13px] w-px bg-border-strong" aria-hidden /> : null}
              <span className={cn("z-10 flex size-7 shrink-0 items-center justify-center rounded-full border-2 bg-surface text-xs font-bold tabular-nums", st === "done" ? "border-success bg-success text-white" : st === "learning" ? "border-amber text-amber" : "border-border-strong text-muted")}>
                {st === "done" ? <Check className="size-3.5" /> : i + 1}
              </span>
              <div className={cn("min-w-0 flex-1 rounded-xl border px-3 py-2", nextId === c.id ? "border-accent bg-accent-soft/50" : "border-border")}>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <Link href={`/courses/${c.slug}`} className="text-sm font-semibold hover:text-accent">{c.title}</Link>
                  <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", STATE_CHIP[st])}>{STATE_LABEL[st]}</span>
                  {c.domainTitle !== currentDomain ? <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] text-muted">{c.domainTitle}</span> : null}
                  {slug && st !== "done" ? (
                    <Link href={`/learn/${c.slug}/${slug}`} className="ml-auto text-xs font-medium text-accent hover:underline">{st === "new" ? "Học" : "Học tiếp"} →</Link>
                  ) : null}
                </div>
                <p className="text-[11px] text-muted tabular-nums">{c.lessonCount} bài · {formatMinutes(c.estMinutes)}</p>
                {s.note ? <p className="mt-1 text-xs leading-relaxed text-text-2">{s.note}</p> : null}
              </div>
            </li>
          );
        })}
      </ol>
      {path.steps.length > 8 ? (
        <button type="button" onClick={() => setAll((v) => !v)} className="mt-3 w-full rounded-xl border border-dashed border-border-strong py-2 text-sm text-muted hover:bg-surface-2 hover:text-text">
          {all ? "Thu gọn" : `Xem đủ ${path.steps.length} bước`}
        </button>
      ) : null}
    </section>
  );
}
