// Learning roadmap: which courses to study first. Pure functions (no DOM, no Node built-ins).
//
// Two layers:
//  1. Automatic: inside a track (chuyên ngành) courses are grouped into stages from the explicit level
//     (language sub-categories, frontmatter) or from words in the title, then ordered gently (short first).
//     This is a heuristic — it is shown as "gợi ý" and can always be overridden.
//  2. Curated: manifests/_roadmap.yaml lists track order per domain and hand-made paths (e.g. Quant Engineer).
import { foldVi } from "./content/text.ts";

export const STAGES = ["Nhập môn", "Nền tảng", "Trung cấp & thực hành", "Nâng cao & chuyên sâu"] as const;
export type StageIndex = 0 | 1 | 2 | 3;

const INTRO = /\b(introduction|intro|beginners?|basics?|starter|getting started|crash course|101|from scratch|for dummies|zero to|a-z|nhap mon|co ban|cho nguoi moi|cho nguoi bat dau|bat dau|roadmap|overview|primer|tong quan)\b/;
const ADVANCED = /\b(advanced|expert|professional|deep dive|nang cao|chuyen sau|internals?|production|scalab(?:le|ility)|optimi[sz]ation|architecture|enterprise|high performance|lock-free|reverse engineering|masterclass advanced)\b|\bpro\b/;
const PRACTICE = /\b(build|building|project|projects|hands-on|real[- ]world|exercises?|workshop|capstone|case stud(?:y|ies)|clone|chatbot|xay dung|du an|thuc hanh|bai tap)\b/;
const COMPLETE = /\b(complete|masterclass|bootcamp|ultimate|guide|a-z|zero to|roadmap|toan tap|tron bo)\b/;
const RANGE = /\b(beginners?|zero|scratch|basics?|co ban)\b(?:\W+\w+){0,4}?\W+(?:to|den|->)\W+(?:\w+\W+){0,3}?(?:pro|expert|advanced|hero|master|mastery|professional|nang cao)\b/;

/** Stage (0 = first) of a course whose explicit level is unknown, from its title. */
export function stageFromTitle(title: string): StageIndex {
  const t = foldVi(title);
  if (RANGE.test(t)) return 1; // "Beginner to Pro" covers everything: it is a foundation course
  const adv = ADVANCED.test(t);
  const intro = INTRO.test(t);
  if (adv && intro) return 1;
  if (adv) return 3;
  if (intro) return 0;
  if (PRACTICE.test(t) && !COMPLETE.test(t)) return 2;
  return 1;
}

/** Explicit level wins over the title (level comes from taxonomy folders such as "Sơ cấp", frontmatter or a manifest). */
export function stageOf(title: string, level: string | null): StageIndex {
  if (level === "advanced") return 3;
  if (level === "intermediate") return 2;
  if (level === "beginner") {
    const t = stageFromTitle(title);
    return t === 0 ? 0 : t === 1 && RANGE.test(foldVi(title)) ? 1 : 0;
  }
  return stageFromTitle(title);
}

export interface RoadmapCourse {
  id: string;
  slug: string;
  title: string;
  lessonCount: number;
  gradableCount: number;
  estMinutes: number;
  level: string | null;
  language: string;
  stage: StageIndex;
  firstLessonSlug: string | null;
}

export interface RoadmapStage {
  /** "Nhập môn" … for heuristic stages, or a sub-category title ("Sơ cấp (A1-A2)") when the folders already define the levels. */
  title: string;
  courses: RoadmapCourse[];
}

export interface RoadmapTrack {
  categoryId: string;
  title: string;
  courseCount: number;
  /** True when stage titles come from sub-category folders instead of title keywords. */
  fromFolders: boolean;
  stages: RoadmapStage[];
}

export interface CourseInput {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  subcategoryId: string | null;
  lessonCount: number;
  gradableCount: number;
  estMinutes: number;
  level: string | null;
  language: string;
  status: string;
  firstLessonSlug?: string | null;
}

export interface CategoryInput {
  id: string;
  parentId: string | null;
  title: string;
}

/** Gentle order inside a stage: lighter courses first, then by name (stable, deterministic). */
export function compareGentle(a: RoadmapCourse, b: RoadmapCourse): number {
  return a.stage - b.stage || a.lessonCount - b.lessonCount || a.title.localeCompare(b.title, "vi");
}

function toRoadmapCourse(c: CourseInput): RoadmapCourse {
  return { id: c.id, slug: c.slug, title: c.title, lessonCount: c.lessonCount, gradableCount: c.gradableCount, estMinutes: c.estMinutes, level: c.level, language: c.language, stage: stageOf(c.title, c.level), firstLessonSlug: c.firstLessonSlug ?? null };
}

/** Put `order` (titles, any case/accents) first; unlisted categories keep their original relative order after them. */
export function orderTracks<T extends { title: string }>(tracks: readonly T[], order: readonly string[] | undefined): T[] {
  if (!order?.length) return [...tracks];
  const rank = new Map(order.map((t, i) => [foldVi(t).trim(), i]));
  return tracks
    .map((t, i) => ({ t, i, r: rank.get(foldVi(t.title).trim()) }))
    .sort((a, b) => (a.r ?? 1e6) - (b.r ?? 1e6) || a.i - b.i)
    .map((x) => x.t);
}

/** Build the automatic roadmap of one domain: one track per category, stages inside each track. */
export function buildTracks(courses: readonly CourseInput[], categories: readonly CategoryInput[], trackOrder?: readonly string[]): RoadmapTrack[] {
  const subsOf = new Map<string, CategoryInput[]>();
  for (const c of categories) if (c.parentId) subsOf.set(c.parentId, [...(subsOf.get(c.parentId) ?? []), c]);
  const tracks: RoadmapTrack[] = [];
  for (const cat of categories) {
    if (cat.parentId) continue;
    const own = courses.filter((c) => c.categoryId === cat.id && c.status === "ready");
    if (!own.length) continue;
    const subs = subsOf.get(cat.id) ?? [];
    let stages: RoadmapStage[];
    let fromFolders = false;
    if (subs.length) {
      fromFolders = true;
      stages = [];
      const loose = own.filter((c) => !c.subcategoryId);
      if (loose.length) stages.push({ title: "Tổng hợp", courses: loose.map(toRoadmapCourse).sort(compareGentle) });
      for (const s of subs) {
        const inSub = own.filter((c) => c.subcategoryId === s.id);
        if (inSub.length) stages.push({ title: s.title, courses: inSub.map(toRoadmapCourse).sort(compareGentle) });
      }
    } else {
      const byStage: RoadmapCourse[][] = [[], [], [], []];
      for (const c of own.map(toRoadmapCourse)) byStage[c.stage].push(c);
      stages = byStage.map((list, i) => ({ title: STAGES[i], courses: list.sort(compareGentle) })).filter((s) => s.courses.length);
    }
    tracks.push({ categoryId: cat.id, title: cat.title, courseCount: own.length, fromFolders, stages });
  }
  return orderTracks(tracks, trackOrder);
}

export interface CuratedStep {
  slug: string;
  note?: string;
}

export interface CuratedPath {
  id: string;
  title: string;
  description?: string;
  steps: CuratedStep[];
}

export interface Progress {
  started: ReadonlySet<string>;
  done: ReadonlyMap<string, number>;
}

export type CourseState = "new" | "learning" | "done";

export function courseState(c: { id: string; lessonCount: number }, p: Progress): CourseState {
  const done = p.done.get(c.id) ?? 0;
  if (c.lessonCount > 0 && done >= c.lessonCount) return "done";
  return p.started.has(c.id) || done > 0 ? "learning" : "new";
}

/**
 * The single course to study next ("I don't want to decide"): first a course already in progress in roadmap order,
 * otherwise the first untouched one. Curated paths come before the automatic tracks.
 */
export function nextCourse<T extends { id: string; lessonCount: number }>(ordered: readonly T[], p: Progress): T | null {
  const open = ordered.filter((c) => courseState(c, p) !== "done");
  return open.find((c) => courseState(c, p) === "learning") ?? open[0] ?? null;
}

/** Flatten tracks into the study order (track by track, stage by stage). */
export function flattenTracks(tracks: readonly RoadmapTrack[]): RoadmapCourse[] {
  return tracks.flatMap((t) => t.stages.flatMap((s) => s.courses));
}
