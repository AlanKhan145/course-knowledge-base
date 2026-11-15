"use client";
// Course-level progress derived from the stored lessons (no extra state): which courses were opened,
// and how many lessons of each are completed. Shared by the random picker and the roadmap pages.
import { useMemo } from "react";
import type { Progress } from "@/lib/roadmap";
import { useLearner } from "./store";

export function useCourseProgress(): Progress {
  const lessons = useLearner((s) => s.lessons);
  const courses = useLearner((s) => s.courses);
  return useMemo(() => {
    const started = new Set<string>(Object.keys(courses));
    const done = new Map<string, number>();
    for (const l of Object.values(lessons)) {
      started.add(l.courseId);
      if (l.status === "completed") done.set(l.courseId, (done.get(l.courseId) ?? 0) + 1);
    }
    return { started, done };
  }, [lessons, courses]);
}

/** Lesson to open for a course: where the learner stopped, else the first lesson. */
export function useResumeSlug() {
  const courses = useLearner((s) => s.courses);
  return (courseId: string, firstLessonSlug: string | null) => courses[courseId]?.lastLessonSlug ?? firstLessonSlug;
}
