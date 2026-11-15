// Server-side data for the roadmap and the random-course pages (reads the catalog + manifests/_roadmap.yaml).
import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import { getManifestsDir } from "./config.ts";
import { catalogVersion, getDb, listCourses, listDomains } from "./repository.ts";
import { buildTracks, stageOf, type CuratedPath, type RoadmapCourse, type RoadmapTrack } from "../roadmap.ts";
import type { PoolCourse } from "../random-course.ts";

// ------------------------------------------------------------ first lesson of every course (one query)

let firstCache: { version: string; map: Map<string, string> } | null = null;

export function firstLessonSlugs(): Map<string, string> {
  const version = catalogVersion();
  if (firstCache?.version === version) return firstCache.map;
  const map = new Map<string, string>();
  const db = getDb();
  if (db) for (const r of db.prepare("SELECT course_id, slug FROM lessons WHERE kind = 'lesson' AND ord = 1").all() as unknown as { course_id: string; slug: string }[]) map.set(r.course_id, r.slug);
  firstCache = { version, map };
  return map;
}

// ------------------------------------------------------------ random pool

let poolCache: { version: string; list: PoolCourse[] } | null = null;

/** Minimal course records for the random picker (the full list would be much heavier to ship). */
export function listRandomPool(): PoolCourse[] {
  const version = catalogVersion();
  if (poolCache?.version === version) return poolCache.list;
  const first = firstLessonSlugs();
  const list = listCourses().map<PoolCourse>((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    domainId: c.domainId,
    domainTitle: c.domainTitle,
    categoryId: c.categoryId,
    categoryTitle: c.categoryTitle,
    subcategoryTitle: c.subcategoryTitle,
    lessonCount: c.lessonCount,
    gradableCount: c.gradableCount,
    estMinutes: c.estMinutes,
    language: c.language,
    level: c.level,
    status: c.status,
    firstLessonSlug: first.get(c.id) ?? null,
  }));
  poolCache = { version, list };
  return list;
}

// ------------------------------------------------------------ manifests/_roadmap.yaml

const manifestSchema = z.object({
  domains: z.record(z.string(), z.object({ note: z.string().optional(), trackOrder: z.array(z.string()).optional() })).optional(),
  paths: z
    .array(
      z.object({
        id: z.string(),
        title: z.string(),
        domain: z.string().optional(),
        description: z.string().optional(),
        steps: z.array(z.object({ slug: z.string(), note: z.string().optional() })),
      }),
    )
    .optional(),
});

export type RoadmapManifest = z.infer<typeof manifestSchema>;

let manifestCache: { mtime: number; data: RoadmapManifest; error: string | null } | null = null;

export function readRoadmapManifest(): { data: RoadmapManifest; error: string | null } {
  const file = path.join(getManifestsDir(), "_roadmap.yaml");
  let mtime = 0;
  try {
    mtime = fs.statSync(file).mtimeMs;
  } catch {
    return { data: {}, error: null };
  }
  if (manifestCache?.mtime === mtime) return manifestCache;
  try {
    const res = manifestSchema.safeParse(parseYaml(fs.readFileSync(file, "utf8")) ?? {});
    manifestCache = res.success ? { mtime, data: res.data, error: null } : { mtime, data: {}, error: `${res.error.issues[0]?.path.join(".")}: ${res.error.issues[0]?.message}` };
  } catch (e) {
    manifestCache = { mtime, data: {}, error: (e as Error).message.split("\n")[0] };
  }
  return manifestCache;
}

// ------------------------------------------------------------ roadmap pages

export interface RoadmapPathData extends Omit<CuratedPath, "steps"> {
  steps: { course: RoadmapCourse & { domainTitle: string }; note?: string }[];
  missing: string[];
}

export interface DomainRoadmap {
  domain: { id: string; title: string; courseCount: number; note: string | null };
  paths: RoadmapPathData[];
  tracks: RoadmapTrack[];
  manifestError: string | null;
}

export interface RoadmapOverviewItem {
  id: string;
  title: string;
  note: string | null;
  trackCount: number;
  courses: { id: string; lessonCount: number }[];
}

export function getRoadmapOverview(): { domains: RoadmapOverviewItem[]; manifestError: string | null } {
  const { data, error } = readRoadmapManifest();
  const courses = listCourses().filter((c) => c.status === "ready");
  return {
    manifestError: error,
    domains: listDomains().map((d) => {
      const own = courses.filter((c) => c.domainId === d.id);
      return {
        id: d.id,
        title: d.title,
        note: data.domains?.[d.id]?.note ?? null,
        trackCount: new Set(own.map((c) => c.categoryId)).size,
        courses: own.map((c) => ({ id: c.id, lessonCount: c.lessonCount })),
      };
    }),
  };
}

export function getDomainRoadmap(domainId: string): DomainRoadmap | null {
  const domain = listDomains().find((d) => d.id === domainId);
  if (!domain) return null;
  const { data, error } = readRoadmapManifest();
  const all = listCourses();
  const first = firstLessonSlugs();
  const inputs = all.filter((c) => c.domainId === domainId).map((c) => ({ ...c, firstLessonSlug: first.get(c.id) ?? null }));
  const tracks = buildTracks(
    inputs,
    domain.categories.map((c) => ({ id: c.id, parentId: c.parentId, title: c.title })),
    data.domains?.[domainId]?.trackOrder,
  );
  const bySlug = new Map(all.map((c) => [c.slug, c]));
  const paths: RoadmapPathData[] = (data.paths ?? [])
    .filter((p) => p.domain === domainId)
    .map((p) => {
      const missing: string[] = [];
      const steps: RoadmapPathData["steps"] = [];
      for (const s of p.steps) {
        const c = bySlug.get(s.slug);
        if (!c) {
          missing.push(s.slug);
          continue;
        }
        steps.push({
          note: s.note,
          course: {
            id: c.id,
            slug: c.slug,
            title: c.title,
            lessonCount: c.lessonCount,
            gradableCount: c.gradableCount,
            estMinutes: c.estMinutes,
            level: c.level,
            language: c.language,
            stage: stageOf(c.title, c.level),
            firstLessonSlug: first.get(c.id) ?? null,
            domainTitle: c.domainTitle,
          },
        });
      }
      return { id: p.id, title: p.title, description: p.description, steps, missing };
    });
  return {
    domain: { id: domain.id, title: domain.title, courseCount: domain.courseCount, note: data.domains?.[domainId]?.note ?? null },
    paths,
    tracks,
    manifestError: error,
  };
}
