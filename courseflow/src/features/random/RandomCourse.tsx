"use client";
import { ArrowRight, Dices, Headphones, Map as MapIcon, PlayCircle, RotateCw } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CourseCover } from "@/components/CourseCover";
import { DEFAULT_FILTERS, eligibleCourses, pickRandom, type PoolCourse, type RandomMode } from "@/lib/random-course";
import type { CourseSummary } from "@/lib/content/types";
import { domainStyle } from "@/lib/domain-style";
import { cn, formatMinutes, LEVEL_LABEL } from "@/lib/utils";
import { useCourseProgress, useResumeSlug } from "@/features/progress/course-progress";
import { useLearnerReady } from "@/features/progress/store";

interface DomainInfo {
  id: string;
  title: string;
  categories: { id: string; title: string; parentId: string | null }[];
}

interface Props {
  pool: PoolCourse[];
  domains: DomainInfo[];
  initialDomain?: string;
  /** Pick immediately on load (used by the "Chọn giúp tôi" buttons). */
  auto: boolean;
}

const MODES: { id: RandomMode; label: string; hint: string }[] = [
  { id: "unstarted", label: "Khóa chưa học", hint: "Bắt đầu một khóa mới" },
  { id: "inprogress", label: "Đang học dở", hint: "Quay lại khóa đã mở" },
  { id: "any", label: "Bất kỳ", hint: "Cả mới lẫn học dở" },
];

export function RandomCourse({ pool, domains, initialDomain, auto }: Props) {
  const ready = useLearnerReady();
  const progress = useCourseProgress();
  const resumeSlug = useResumeSlug();
  const [selected, setSelected] = useState<string[]>(() => (initialDomain && domains.some((d) => d.id === initialDomain) ? [initialDomain] : []));
  const [categoryId, setCategoryId] = useState("");
  const [mode, setMode] = useState<RandomMode>(DEFAULT_FILTERS.mode);
  const [withQuiz, setWithQuiz] = useState(false);
  const [phase, setPhase] = useState<"idle" | "spinning" | "picked" | "empty">("idle");
  const [ticker, setTicker] = useState("");
  const [picked, setPicked] = useState<PoolCourse | null>(null);
  const [detail, setDetail] = useState<CourseSummary | null>(null);
  const [recent, setRecent] = useState<PoolCourse[]>([]);
  const timer = useRef<number | null>(null);
  const autoDone = useRef(false);

  const filters = useMemo(() => ({ ...DEFAULT_FILTERS, domains: selected, categoryId: selected.length === 1 ? categoryId || undefined : undefined, mode, withQuiz }), [selected, categoryId, mode, withQuiz]);
  const eligible = useMemo(() => eligibleCourses(pool, filters, progress), [pool, filters, progress]);
  const countByDomain = useMemo(() => {
    const m = new Map<string, number>();
    for (const c of eligibleCourses(pool, { ...filters, domains: [], categoryId: undefined }, progress)) m.set(c.domainId, (m.get(c.domainId) ?? 0) + 1);
    return m;
  }, [pool, filters, progress]);
  const totalNow = useMemo(() => [...countByDomain.values()].reduce((a, b) => a + b, 0), [countByDomain]);
  const single = selected.length === 1 ? domains.find((d) => d.id === selected[0]) : undefined;

  useEffect(() => () => void (timer.current && window.clearTimeout(timer.current)), []);

  const reveal = useCallback((c: PoolCourse) => {
    setPicked(c);
    setPhase("picked");
    setDetail(null);
    setRecent((r) => [c, ...r.filter((x) => x.id !== c.id)].slice(0, 6));
    fetch(`/api/courses?ids=${encodeURIComponent(c.id)}`)
      .then((r) => r.json())
      .then((j) => setDetail((j.courses as CourseSummary[])?.[0] ?? null))
      .catch(() => undefined);
  }, []);

  const pick = useCallback(() => {
    if (timer.current) window.clearTimeout(timer.current);
    const target = pickRandom(eligible, recent.map((c) => c.id));
    if (!target) {
      setPicked(null);
      setPhase("empty");
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || eligible.length < 2) {
      reveal(target);
      return;
    }
    setPhase("spinning");
    let step = 0;
    const total = 12;
    const tick = () => {
      if (step >= total) {
        reveal(target);
        return;
      }
      setTicker(eligible[Math.floor(Math.random() * eligible.length)].title);
      timer.current = window.setTimeout(tick, 55 + step * step * 1.6);
      step++;
    };
    tick();
  }, [eligible, recent, reveal]);

  // "Chọn giúp tôi" links open this page with ?auto=1: pick as soon as the learner's progress is loaded
  useEffect(() => {
    if (!auto || !ready || autoDone.current) return;
    autoDone.current = true;
    pick();
  }, [auto, ready, pick]);

  const toggleDomain = (id: string) => {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    setCategoryId("");
  };

  const lessonSlug = picked ? resumeSlug(picked.id, picked.firstLessonSlug) : null;
  const started = picked ? progress.started.has(picked.id) : false;
  const doneCount = picked ? (progress.done.get(picked.id) ?? 0) : 0;

  return (
    <main id="main" className="mx-auto max-w-4xl px-4 pt-8 pb-20 sm:px-6">
      <header className="mb-6 text-center">
        <p className="text-sm font-medium text-accent">Không muốn phải quyết định?</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-balance sm:text-4xl">Để tôi chọn giúp một khóa</h1>
        <p className="mx-auto mt-2 max-w-xl text-muted">Bấm một nút, máy bốc ngẫu nhiên một khóa trong kho {pool.length.toLocaleString("vi-VN")} khóa để bạn học luôn. Muốn thu hẹp thì chọn lĩnh vực bên dưới.</p>
      </header>

      <section className="rounded-3xl border border-border bg-surface p-5 sm:p-6" aria-label="Thiết lập">
        <p className="mb-2 text-xs font-semibold tracking-wide text-muted uppercase">Lĩnh vực muốn học</p>
        <div className="flex flex-wrap gap-2">
          <Chip active={selected.length === 0} onClick={() => (setSelected([]), setCategoryId(""))} label="Tất cả" count={totalNow} />
          {domains.map((d) => {
            const { icon: Icon, hue } = domainStyle(d.title);
            return (
              <Chip key={d.id} active={selected.includes(d.id)} onClick={() => toggleDomain(d.id)} label={d.title} count={countByDomain.get(d.id) ?? 0} disabled={(countByDomain.get(d.id) ?? 0) === 0 && !selected.includes(d.id)}
                icon={<span className="flex size-5 items-center justify-center rounded-full" style={{ background: `hsl(${hue} 45% 90%)`, color: `hsl(${hue} 45% 30%)` }}><Icon className="size-3" /></span>} />
            );
          })}
        </div>

        {single && single.categories.filter((c) => !c.parentId).length > 1 ? (
          <label className="mt-4 block text-xs font-semibold tracking-wide text-muted uppercase">
            Chuyên ngành (tuỳ chọn)
            <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="mt-1 w-full max-w-sm rounded-xl border border-border bg-bg-elevated px-3 py-2 text-sm font-normal text-text normal-case">
              <option value="">Mọi chuyên ngành của {single.title}</option>
              {single.categories.filter((c) => !c.parentId).map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </label>
        ) : null}

        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
          <div role="radiogroup" aria-label="Loại khóa" className="grid grid-cols-3 gap-1.5">
            {MODES.map((m) => (
              <button key={m.id} type="button" role="radio" aria-checked={mode === m.id} onClick={() => setMode(m.id)} className={cn("rounded-xl border px-2 py-2 text-left transition", mode === m.id ? "border-accent bg-accent-soft" : "border-border hover:border-border-strong")}>
                <span className={cn("block text-sm font-semibold", mode === m.id && "text-accent-ink")}>{m.label}</span>
                <span className="hidden text-[11px] text-muted sm:block">{m.hint}</span>
              </button>
            ))}
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={withQuiz} onChange={(e) => setWithQuiz(e.target.checked)} className="size-4 accent-[var(--accent)]" />
            Chỉ khóa có câu hỏi ôn tập
          </label>
        </div>

        <div className="mt-6 flex flex-col items-center gap-2">
          <button type="button" onClick={pick} disabled={!ready || phase === "spinning"} className="inline-flex items-center gap-2.5 rounded-2xl bg-accent px-8 py-4 text-lg font-bold text-white shadow-card transition hover:bg-accent-hover disabled:opacity-60 dark:text-bg">
            <Dices className={cn("size-6", phase === "spinning" && "animate-spin")} />
            {phase === "picked" || phase === "empty" ? "Chọn khóa khác" : "Chọn giúp tôi"}
          </button>
          <p className="text-xs text-muted" aria-live="polite">{ready ? `${eligible.length.toLocaleString("vi-VN")} khóa phù hợp để bốc` : "Đang đọc tiến độ học…"}</p>
        </div>
      </section>

      <section className="mt-6" aria-live="polite" aria-label="Kết quả">
        {phase === "spinning" ? (
          <div className="flex min-h-44 flex-col items-center justify-center rounded-3xl border border-dashed border-border-strong p-8 text-center">
            <p className="text-xs font-semibold tracking-wide text-muted uppercase">Đang bốc…</p>
            <p className="mt-3 line-clamp-2 max-w-xl text-xl font-semibold text-text-2">{ticker}</p>
          </div>
        ) : null}

        {phase === "empty" ? (
          <div className="rounded-3xl border border-dashed border-border-strong p-8 text-center">
            <p className="text-lg font-semibold">Không còn khóa nào phù hợp</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted">Thử đổi sang “Bất kỳ”, bỏ bớt lĩnh vực, hoặc tắt “Chỉ khóa có câu hỏi ôn tập”. Khóa đã học xong thì không bị bốc lại.</p>
          </div>
        ) : null}

        {phase === "picked" && picked ? (
          <article className="overflow-hidden rounded-3xl border border-accent/40 bg-surface shadow-pop">
            <div className="grid sm:grid-cols-[15rem_1fr]">
              <CourseCover id={picked.id} domainTitle={picked.domainTitle} className="h-32 sm:h-full" />
              <div className="p-5 sm:p-6">
                <p className="text-xs font-semibold tracking-wide text-accent uppercase">Hôm nay bạn học</p>
                <h2 className="mt-1 text-2xl leading-snug font-bold text-balance">{picked.title}</h2>
                <p className="mt-1 text-xs text-muted">{picked.domainTitle} · {picked.subcategoryTitle ? `${picked.categoryTitle} · ${picked.subcategoryTitle}` : picked.categoryTitle}</p>
                {detail?.description ? <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-text-2">{detail.description}</p> : detail ? null : <div className="skeleton mt-3 h-12" />}
                <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-2">
                  <span>{picked.lessonCount} bài</span>
                  <span>khoảng {formatMinutes(picked.estMinutes)} đọc</span>
                  {picked.gradableCount ? <span>{picked.gradableCount.toLocaleString("vi-VN")} câu hỏi</span> : null}
                  {picked.level ? <span>{LEVEL_LABEL[picked.level] ?? picked.level}</span> : null}
                  {started ? <span className="font-medium text-amber">Đã học {doneCount}/{picked.lessonCount} bài</span> : null}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {lessonSlug ? (
                    <>
                      <Link href={`/learn/${picked.slug}/${lessonSlug}`} className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-semibold text-white hover:bg-accent-hover dark:text-bg">
                        <PlayCircle className="size-5" /> {started ? "Học tiếp" : "Học luôn"}
                      </Link>
                      <Link href={`/learn/${picked.slug}/${lessonSlug}?listen=1`} className="inline-flex items-center gap-2 rounded-xl border border-accent/40 bg-accent-soft px-4 py-2.5 font-semibold text-accent-ink hover:border-accent">
                        <Headphones className="size-5" /> Nghe luôn
                      </Link>
                    </>
                  ) : null}
                  <button type="button" onClick={pick} className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 font-medium hover:bg-surface-2">
                    <RotateCw className="size-4" /> Chọn lại
                  </button>
                </div>
                <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <Link href={`/courses/${picked.slug}`} className="text-accent hover:underline">Xem chi tiết khóa</Link>
                  <Link href={`/roadmap/${picked.domainId}`} className="inline-flex items-center gap-1 text-accent hover:underline"><MapIcon className="size-3.5" /> Lộ trình {picked.domainTitle}</Link>
                </p>
              </div>
            </div>
          </article>
        ) : null}

        {recent.length > 1 ? (
          <div className="mt-5">
            <p className="mb-1.5 text-xs font-semibold tracking-wide text-muted uppercase">Vừa bốc</p>
            <ul className="flex flex-wrap gap-2">
              {recent.slice(1).map((c) => (
                <li key={c.id}>
                  <Link href={`/courses/${c.slug}`} className="inline-flex max-w-xs items-center gap-1 truncate rounded-full border border-border bg-surface px-3 py-1 text-xs text-text-2 hover:border-border-strong">
                    {c.title} <ArrowRight className="size-3 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <p className="mt-8 text-center text-sm text-muted">
        Muốn biết nên học khóa nào trước trong một lĩnh vực? Xem{" "}
        <Link href="/roadmap" className="font-medium text-accent hover:underline">sơ đồ lộ trình</Link>.
      </p>
    </main>
  );
}

function Chip({ active, onClick, label, count, icon, disabled }: { active: boolean; onClick: () => void; label: string; count: number; icon?: React.ReactNode; disabled?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-pressed={active} className={cn("inline-flex items-center gap-1.5 rounded-full border py-1.5 pr-3 text-sm transition disabled:opacity-40", icon ? "pl-1.5" : "pl-3", active ? "border-accent bg-accent-soft font-semibold text-accent-ink" : "border-border hover:border-border-strong")}>
      {icon}
      {label}
      <span className="text-xs text-muted tabular-nums">{count}</span>
    </button>
  );
}
