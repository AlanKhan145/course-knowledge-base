import { afterEach, beforeEach, describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { hasFrontmatterKey, indexPrefix, rewriteLinks, setFrontmatterKey } from "../../src/lib/content/lesson-ops.ts";

describe("lesson-ops helpers", () => {
  it("reads the plain index at the start of a file name", () => {
    expect(indexPrefix("01-introduction.md")).toEqual({ num: "01", sep: "-", rest: "introduction.md" });
    expect(indexPrefix("12_quiz.md")?.rest).toBe("quiz.md");
    expect(indexPrefix("3. Tên bài.md")?.rest).toBe("Tên bài.md");
    expect(indexPrefix("1.2 Foo.md")).toBeNull();
    expect(indexPrefix("UD12-S01-L02-foo.md")).toBeNull();
    expect(indexPrefix("intro.md")).toBeNull();
  });

  it("sets or adds one front-matter key and keeps line endings", () => {
    expect(setFrontmatterKey("---\nid: a\norder: 2\n---\n# T\n", "order", "5")).toBe("---\nid: a\norder: 5\n---\n# T\n");
    expect(setFrontmatterKey("---\r\nid: a\r\n---\r\n# T\r\n", "order", "5")).toBe("---\r\norder: 5\r\nid: a\r\n---\r\n# T\r\n");
    expect(setFrontmatterKey("# T\n", "order", "1")).toBe("---\norder: 1\n---\n\n# T\n");
    expect(setFrontmatterKey("---\norder: 5\n---\n", "order", "5")).toBe("---\norder: 5\n---\n");
    expect(hasFrontmatterKey("---\norder: 5\n---\n", "order")).toBe(true);
    expect(hasFrontmatterKey("# order: 5\n", "order")).toBe(false);
  });

  it("rewrites links to renamed files, keeps ./ and #anchors, flags links to deleted files", () => {
    const renames = new Map([["a/m/02-x.md", "a/m/05-x.md"]]);
    const deleted = new Set(["a/m/03-y.md"]);
    const r = rewriteLinks(
      "a/m/04-z.md",
      "Xem [bài](./02-x.md#muc) và [khác](02-x.md) và [web](https://x.dev/02-x.md) và [xóa](./03-y.md) và ![ảnh](./02-x.png)",
      renames,
      deleted,
    );
    expect(r.text).toBe("Xem [bài](./05-x.md#muc) và [khác](05-x.md) và [web](https://x.dev/02-x.md) và [xóa](./03-y.md) và ![ảnh](./02-x.png)");
    expect(r.count).toBe(2);
    expect(r.broken).toEqual(["./03-y.md"]);
    const up = rewriteLinks("a/README.md", "[x](m/02-x.md)", renames, deleted);
    expect(up.text).toBe("[x](m/05-x.md)");
  });
});

const BODY = "Đây là một đoạn văn dài để bài học vượt qua ngưỡng số từ tối thiểu của bộ phân loại nội dung. ".repeat(14);
const lesson = (id: string | null, title: string, order: number | null, extra = "") =>
  `---\n${id ? `id: ${id}\n` : ""}title: "${title}"\n${order !== null ? `order: ${order}\n` : ""}${extra}---\n\n# ${title}\n\n${BODY}\n`;

let tmp = "";
let course = "";

function write(rel: string, text: string) {
  const abs = path.join(course, ...rel.split("/"));
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, text);
}
const read = (rel: string) => fs.readFileSync(path.join(course, ...rel.split("/")), "utf8");
const names = (dir: string) => fs.readdirSync(path.join(course, dir)).sort();

async function setup() {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cf-ops-"));
  const root = path.join(tmp, "Khóa học");
  course = path.join(root, "01 - Lĩnh vực", "01 - Chuyên ngành", "khoa-a");
  process.env.COURSEFLOW_CONTENT_ROOTS = root;
  process.env.COURSEFLOW_DATA_DIR = path.join(tmp, "data");
  process.env.COURSEFLOW_MANIFESTS_DIR = path.join(tmp, "manifests");
  process.env.COURSEFLOW_MODE = "local";
  write("README.md", "# Khóa A\n\nKhóa học thử nghiệm.\n\n- [Bài 2](01-mot/02-hai.md)\n- [Bài 3](./01-mot/03-ba.md)\n");
  write("01-mot/01-mot.md", lesson("a-1", "Bài một", 1));
  write("01-mot/02-hai.md", lesson("a-2", "Bài hai", 2));
  write("01-mot/03-ba.md", lesson("a-3", "Bài ba", 3, 'prerequisites:\n  - "Bài trước: [Bài hai](./02-hai.md)"\n'));
  write("01-mot/04-bon.md", lesson("a-4", "Bài bốn", 4));
  write("01-mot/05-nam.md", lesson("a-5", "Bài năm", 5));
  write("02-hai/01-sau.md", lesson("b-1", "Bài sáu", 1, 'prerequisites:\n  - "Bài trước: [Bài ba](../01-mot/03-ba.md)"\n'));
  write("02-hai/02-bay.md", lesson("b-2", "Bài bảy", 2));
  const { runScan } = await import("../../src/lib/content/scanner.ts");
  await runScan({ log: () => undefined });
}

async function moduleOf(slug = "khoa-a", ord = 1) {
  const { getCourse } = await import("../../src/lib/content/repository.ts");
  const c = getCourse(slug)!;
  const m = c.modules[ord - 1];
  return { course: c, module: m, ids: m.lessons.map((l) => l.id), titles: m.lessons.map((l) => l.title), slugs: m.lessons.map((l) => l.slug) };
}

beforeEach(setup);
afterEach(async () => {
  (await import("../../src/lib/content/repository.ts")).closeCatalog();
  fs.rmSync(tmp, { recursive: true, force: true });
});

describe("reorder and delete lessons", () => {
  it("shows the starting state in the catalog", async () => {
    const m = await moduleOf();
    expect(m.titles).toEqual(["Bài một", "Bài hai", "Bài ba", "Bài bốn", "Bài năm"]);
  });

  it("a dry run changes nothing on disk", async () => {
    const { runLessonOp } = await import("../../src/lib/content/lesson-ops.ts");
    const m = await moduleOf();
    const [a, b, c, d, e] = m.ids;
    const before = names("01-mot");
    const r = await runLessonOp({ course: "khoa-a", moduleId: m.module.id, order: [a, c, d, e, b], remove: [], apply: false });
    expect(r.applied).toBe(false);
    expect(r.plan.renames.map((x) => `${x.position}: ${x.from}→${x.to}`)).toEqual(["2: 03-ba.md→02-ba.md", "3: 04-bon.md→03-bon.md", "4: 05-nam.md→04-nam.md", "5: 02-hai.md→05-hai.md"]);
    expect(names("01-mot")).toEqual(before);
  });

  it("moves lesson 02 to position 05: renames the files, sets order, fixes links, re-indexes", async () => {
    const { runLessonOp } = await import("../../src/lib/content/lesson-ops.ts");
    const m = await moduleOf();
    const [a, b, c, d, e] = m.ids;
    const r = await runLessonOp({ course: "khoa-a", moduleId: m.module.id, order: [a, c, d, e, b], remove: [], apply: true });
    expect(r.applied).toBe(true);
    expect(r.scanError).toBeNull();
    expect(names("01-mot")).toEqual(["01-mot.md", "02-ba.md", "03-bon.md", "04-nam.md", "05-hai.md"]);
    expect(read("01-mot/05-hai.md")).toContain("order: 5");
    expect(read("01-mot/02-ba.md")).toContain("order: 2");
    // links follow the renamed files
    expect(read("README.md")).toContain("(01-mot/05-hai.md)");
    expect(read("README.md")).toContain("(./01-mot/02-ba.md)");
    expect(read("01-mot/02-ba.md")).toContain("(./05-hai.md)");
    expect(read("02-hai/01-sau.md")).toContain("(../01-mot/02-ba.md)");
    // the other module is not renumbered
    expect(names("02-hai")).toEqual(["01-sau.md", "02-bay.md"]);
    // the catalog already shows the new order, with the same lesson ids (progress is kept)
    const after = await moduleOf();
    expect(after.titles).toEqual(["Bài một", "Bài ba", "Bài bốn", "Bài năm", "Bài hai"]);
    expect(after.ids).toEqual([a, c, d, e, b]);
    // originals are backed up
    expect(fs.existsSync(path.join(tmp, "data", "backups"))).toBe(true);
    expect(r.journal && fs.existsSync(r.journal)).toBe(true);
  });

  it("deleting 03 moves it to the trash and closes the gap", async () => {
    const { runLessonOp } = await import("../../src/lib/content/lesson-ops.ts");
    const m = await moduleOf();
    const [a, b, c, d, e] = m.ids;
    const plan = await runLessonOp({ course: "khoa-a", moduleId: m.module.id, order: [a, b, d, e], remove: [c], apply: false });
    expect(plan.plan.brokenLinks.map((x) => path.posix.basename(x.file)).sort()).toEqual(["01-sau.md", "README.md"]);
    const r = await runLessonOp({ course: "khoa-a", moduleId: m.module.id, order: [a, b, d, e], remove: [c], apply: true });
    expect(r.trashDir).toBeTruthy();
    expect(names("01-mot")).toEqual(["01-mot.md", "02-hai.md", "03-bon.md", "04-nam.md"]);
    expect(fs.existsSync(path.join(r.trashDir!, "khoa-hoc", "01 - Lĩnh vực", "01 - Chuyên ngành", "khoa-a", "01-mot", "03-ba.md"))).toBe(true);
    expect(read("01-mot/03-bon.md")).toContain("order: 3");
    const after = await moduleOf();
    expect(after.titles).toEqual(["Bài một", "Bài hai", "Bài bốn", "Bài năm"]);
  });

  it("a lesson without an id keeps its lesson id after being renamed (progress follows it)", async () => {
    const { runLessonOp } = await import("../../src/lib/content/lesson-ops.ts");
    write("01-mot/06-sau.md", "# Bài sáu mươi\n\n" + BODY + "\n");
    fs.rmSync(path.join(course, "01-mot", "05-nam.md"));
    const { runCourseScan } = await import("../../src/lib/content/scanner.ts");
    await runCourseScan("khoa-a", { log: () => undefined });
    const m = await moduleOf();
    expect(m.titles).toEqual(["Bài một", "Bài hai", "Bài ba", "Bài bốn", "Bài sáu mươi"]);
    const [a, b, c, d, f] = m.ids;
    await runLessonOp({ course: "khoa-a", moduleId: m.module.id, order: [f, a, b, c, d], remove: [], apply: true });
    expect(read("01-mot/01-sau.md")).toContain("courseflow_id:");
    const after = await moduleOf();
    expect(after.titles[0]).toBe("Bài sáu mươi");
    expect(after.ids[0]).toBe(f);
  });

  it("refuses a list that does not match the module, and public mode", async () => {
    const { runLessonOp } = await import("../../src/lib/content/lesson-ops.ts");
    const m = await moduleOf();
    await expect(runLessonOp({ course: "khoa-a", moduleId: m.module.id, order: m.ids.slice(1), remove: [], apply: true })).rejects.toMatchObject({ status: 409 });
    process.env.COURSEFLOW_MODE = "public";
    await expect(runLessonOp({ course: "khoa-a", moduleId: m.module.id, order: m.ids, remove: [], apply: true })).rejects.toMatchObject({ status: 403 });
    process.env.COURSEFLOW_MODE = "local";
  });
});
