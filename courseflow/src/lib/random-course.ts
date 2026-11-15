// "Random course" mode: pick one course from the whole library, optionally limited to some domains.
// Pure functions so the rules are unit-tested; the page only supplies the pool and the learner's progress.

export interface PoolCourse {
  id: string;
  slug: string;
  title: string;
  domainId: string;
  domainTitle: string;
  categoryId: string;
  categoryTitle: string;
  subcategoryTitle: string | null;
  lessonCount: number;
  gradableCount: number;
  estMinutes: number;
  language: string;
  level: string | null;
  status: string;
  firstLessonSlug: string | null;
}

export type RandomMode = "unstarted" | "inprogress" | "any";

export interface RandomFilters {
  /** Empty = every domain. */
  domains: string[];
  /** Optional narrower category (only used when exactly one domain is selected). */
  categoryId?: string;
  mode: RandomMode;
  /** Only courses that have auto-gradable review questions. */
  withQuiz: boolean;
  /** Skip tiny courses. */
  minLessons: number;
}

export interface CourseProgress {
  /** Course ids with at least one opened lesson. */
  started: ReadonlySet<string>;
  /** Completed lesson count per course id. */
  done: ReadonlyMap<string, number>;
}

export const DEFAULT_FILTERS: RandomFilters = { domains: [], mode: "unstarted", withQuiz: false, minLessons: 3 };

export function isFinished(c: PoolCourse, p: CourseProgress): boolean {
  return c.lessonCount > 0 && (p.done.get(c.id) ?? 0) >= c.lessonCount;
}

/** Courses a random pick may land on. Unfinished-and-incomplete library entries are never offered. */
export function eligibleCourses(pool: readonly PoolCourse[], f: RandomFilters, p: CourseProgress): PoolCourse[] {
  const domains = new Set(f.domains);
  return pool.filter((c) => {
    if (c.status !== "ready" || !c.firstLessonSlug || c.lessonCount < f.minLessons) return false;
    if (domains.size && !domains.has(c.domainId)) return false;
    if (f.categoryId && domains.size === 1 && c.categoryId !== f.categoryId) return false;
    if (f.withQuiz && c.gradableCount < 5) return false;
    if (isFinished(c, p)) return false;
    const started = p.started.has(c.id);
    if (f.mode === "unstarted") return !started;
    if (f.mode === "inprogress") return started;
    return true;
  });
}

/** Uniformly random element; avoids the most recent picks when there is something else to choose. */
export function pickRandom<T extends { id: string }>(list: readonly T[], recent: readonly string[] = [], rng: () => number = Math.random): T | null {
  if (!list.length) return null;
  const fresh = list.filter((c) => !recent.includes(c.id));
  const from = fresh.length ? fresh : list;
  return from[Math.min(from.length - 1, Math.floor(rng() * from.length))];
}
