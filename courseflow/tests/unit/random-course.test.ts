import { describe, expect, it } from "vitest";
import { DEFAULT_FILTERS, eligibleCourses, pickRandom, type PoolCourse } from "../../src/lib/random-course.ts";

function course(id: string, over: Partial<PoolCourse> = {}): PoolCourse {
  return {
    id, slug: id, title: id, domainId: "ai", domainTitle: "AI", categoryId: "ai--llm", categoryTitle: "LLM", subcategoryTitle: null,
    lessonCount: 10, gradableCount: 40, estMinutes: 60, language: "vi", level: null, status: "ready", firstLessonSlug: "bai-1", ...over,
  };
}
const none = { started: new Set<string>(), done: new Map<string, number>() };

describe("random course eligibility", () => {
  const pool = [
    course("a"),
    course("b", { domainId: "lang", domainTitle: "Ngôn ngữ", categoryId: "lang--zh" }),
    course("c", { status: "partial" }),
    course("d", { lessonCount: 2 }),
    course("e", { firstLessonSlug: null }),
    course("f", { gradableCount: 0 }),
  ];

  it("never offers incomplete, tiny or lesson-less courses", () => {
    expect(eligibleCourses(pool, DEFAULT_FILTERS, none).map((c) => c.id)).toEqual(["a", "b", "f"]);
  });

  it("limits to the chosen domains", () => {
    expect(eligibleCourses(pool, { ...DEFAULT_FILTERS, domains: ["lang"] }, none).map((c) => c.id)).toEqual(["b"]);
    expect(eligibleCourses(pool, { ...DEFAULT_FILTERS, domains: ["lang", "ai"] }, none).map((c) => c.id)).toEqual(["a", "b", "f"]);
  });

  it("narrows by category only when exactly one domain is chosen", () => {
    expect(eligibleCourses(pool, { ...DEFAULT_FILTERS, domains: ["ai"], categoryId: "ai--llm" }, none).map((c) => c.id)).toEqual(["a", "f"]);
    expect(eligibleCourses(pool, { ...DEFAULT_FILTERS, domains: ["ai", "lang"], categoryId: "ai--llm" }, none).map((c) => c.id)).toEqual(["a", "b", "f"]);
  });

  it("can require review questions", () => {
    expect(eligibleCourses(pool, { ...DEFAULT_FILTERS, withQuiz: true }, none).map((c) => c.id)).toEqual(["a", "b"]);
  });

  it("separates unstarted, in-progress and skips finished courses", () => {
    const progress = { started: new Set(["a", "b"]), done: new Map([["a", 3], ["b", 10]]) };
    expect(eligibleCourses(pool, { ...DEFAULT_FILTERS, mode: "unstarted" }, progress).map((c) => c.id)).toEqual(["f"]);
    expect(eligibleCourses(pool, { ...DEFAULT_FILTERS, mode: "inprogress" }, progress).map((c) => c.id)).toEqual(["a"]);
    expect(eligibleCourses(pool, { ...DEFAULT_FILTERS, mode: "any" }, progress).map((c) => c.id)).toEqual(["a", "f"]);
  });
});

describe("pickRandom", () => {
  const list = [{ id: "a" }, { id: "b" }, { id: "c" }];
  it("is uniform over the list and handles empty input", () => {
    expect(pickRandom([], [], () => 0)).toBeNull();
    expect(pickRandom(list, [], () => 0)?.id).toBe("a");
    expect(pickRandom(list, [], () => 0.5)?.id).toBe("b");
    expect(pickRandom(list, [], () => 0.999999)?.id).toBe("c");
  });
  it("avoids recent picks unless nothing else is left", () => {
    expect(pickRandom(list, ["a", "b"], () => 0)?.id).toBe("c");
    expect(pickRandom(list, ["a", "b", "c"], () => 0)?.id).toBe("a");
  });
});
