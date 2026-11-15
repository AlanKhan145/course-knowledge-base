import { describe, expect, it } from "vitest";
import { buildTracks, courseState, flattenTracks, nextCourse, orderTracks, stageFromTitle, stageOf, type CourseInput } from "../../src/lib/roadmap.ts";

describe("stage from title", () => {
  it("recognises beginner / basics wording as the first stage", () => {
    expect(stageFromTitle("Python for Beginners: Become a Confident Python Programmer")).toBe(0);
    expect(stageFromTitle("Khóa học Nhập môn lập trình")).toBe(0);
    expect(stageFromTitle("Game Developer Roadmap")).toBe(0);
  });

  it("treats 'Beginner to Pro' style courses as a foundation, not as advanced", () => {
    expect(stageFromTitle("Python OOP: Object Oriented Programming From Beginner to Pro")).toBe(1);
    expect(stageFromTitle("Playwright PYTHON Automation Testing - From Zero to Expert")).toBe(1);
  });

  it("puts advanced wording last and project-style courses in the practice stage", () => {
    expect(stageFromTitle("100+ Exercises - Advanced Python Programming")).toBe(3);
    expect(stageFromTitle("Build a Chatbot with LangChain")).toBe(2);
    expect(stageFromTitle("Xây dựng ứng dụng quản lý chi tiêu")).toBe(2);
  });

  it("defaults to the foundation stage, and a 'complete/masterclass' course is not a mere project", () => {
    expect(stageFromTitle("The Complete FastAPI Course With OAuth & JWT Authentication")).toBe(1);
    expect(stageFromTitle("Build Real World Apps - The Complete Masterclass")).toBe(1);
  });

  it("lets an explicit level win over the title", () => {
    expect(stageOf("Anything", "advanced")).toBe(3);
    expect(stageOf("Anything", "intermediate")).toBe(2);
    expect(stageOf("Learn Chinese Basics", "beginner")).toBe(0);
    expect(stageOf("Plain title", "beginner")).toBe(0);
  });
});

function course(id: string, title: string, over: Partial<CourseInput> = {}): CourseInput {
  return { id, slug: id, title, categoryId: "cat", subcategoryId: null, lessonCount: 10, gradableCount: 20, estMinutes: 60, level: null, language: "vi", status: "ready", ...over };
}

describe("tracks", () => {
  it("groups a track into stages and orders short courses first inside a stage", () => {
    const tracks = buildTracks(
      [course("adv", "Advanced Topics", { lessonCount: 5 }), course("big", "The Complete Guide", { lessonCount: 90 }), course("small", "Getting Started", { lessonCount: 8 }), course("mid", "Fundamentals Course", { lessonCount: 20 })],
      [{ id: "cat", parentId: null, title: "Python" }],
    );
    expect(tracks).toHaveLength(1);
    expect(tracks[0].stages.map((s) => s.title)).toEqual(["Nhập môn", "Nền tảng", "Nâng cao & chuyên sâu"]);
    expect(flattenTracks(tracks).map((c) => c.id)).toEqual(["small", "mid", "big", "adv"]);
  });

  it("uses sub-category folders as the stages when they exist (languages), in folder order", () => {
    const cats = [
      { id: "zh", parentId: null, title: "Tiếng Trung" },
      { id: "zh--so", parentId: "zh", title: "Sơ cấp (A1-A2)" },
      { id: "zh--trung", parentId: "zh", title: "Trung cấp (B1-B2)" },
    ];
    const tracks = buildTracks(
      [course("t1", "Intermediate Mandarin", { categoryId: "zh", subcategoryId: "zh--trung" }), course("s1", "Mandarin Basics", { categoryId: "zh", subcategoryId: "zh--so" }), course("loose", "Dictionary", { categoryId: "zh" })],
      cats,
    );
    expect(tracks[0].fromFolders).toBe(true);
    expect(tracks[0].stages.map((s) => s.title)).toEqual(["Tổng hợp", "Sơ cấp (A1-A2)", "Trung cấp (B1-B2)"]);
  });

  it("skips unfinished library entries", () => {
    expect(buildTracks([course("p", "Draft", { status: "partial" })], [{ id: "cat", parentId: null, title: "X" }])).toEqual([]);
  });

  it("orders tracks by a hand-made order (accent and case insensitive) and keeps the rest after them", () => {
    const t = [{ title: "Kiểm thử" }, { title: "Python" }, { title: "Frontend" }];
    expect(orderTracks(t, ["python", "FRONTEND"]).map((x) => x.title)).toEqual(["Python", "Frontend", "Kiểm thử"]);
    expect(orderTracks(t, undefined).map((x) => x.title)).toEqual(["Kiểm thử", "Python", "Frontend"]);
  });
});

describe("what to study next", () => {
  const ordered = [
    { id: "a", lessonCount: 5 },
    { id: "b", lessonCount: 5 },
    { id: "c", lessonCount: 5 },
  ];
  it("continues a course in progress before starting a new one, skips finished ones", () => {
    const none = { started: new Set<string>(), done: new Map<string, number>() };
    expect(nextCourse(ordered, none)?.id).toBe("a");
    const p = { started: new Set(["a", "c"]), done: new Map([["a", 5], ["c", 2]]) };
    expect(courseState(ordered[0], p)).toBe("done");
    expect(nextCourse(ordered, p)?.id).toBe("c");
    expect(nextCourse(ordered, { started: new Set(["a", "b", "c"]), done: new Map([["a", 5], ["b", 5], ["c", 5]]) })).toBeNull();
  });
});
