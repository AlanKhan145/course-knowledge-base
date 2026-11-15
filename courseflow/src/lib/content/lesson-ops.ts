// Delete and re-order lessons from the course page (Local Mode only).
//
// What a change does to the files of ONE module:
//  • lessons that are kept are renumbered 01, 02, 03… in the new order (the digits at the start of the file name);
//  • `order:` in the front matter is set to the same position (the catalog sorts by it before the file name);
//  • a lesson removed from the web is MOVED to `.data/trash/…` (never hard-deleted);
//  • relative Markdown links that pointed at a renamed lesson are rewritten (prerequisites, "Bài trước", module README…);
//  • a lesson with no `id:` gets `courseflow_id:` before it is renamed, so progress, bookmarks and notes follow it;
//  • every file that is rewritten is copied to `.data/backups/…` first, and a journal is written to `.data/ops/`;
//  • finally the course is re-scanned so the web shows the new order immediately.
// Renames use two phases (to a temporary name, then to the final name) so 02→05 never overwrites another file, and any failure
// puts every file back where it was.
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { getDataDir, getDbPath, resolveInside } from "./config.ts";
import { migrate, openDatabase } from "./db.ts";
import { backupContent, EditError } from "./editor.ts";
import { splitFrontmatter } from "./lesson-meta.ts";
import { localEditingEnabled, rootAbs } from "./repository.ts";
import { runCourseScan } from "./scanner.ts";

export interface LessonOpInput {
  /** Course slug (or id). */
  course: string;
  moduleId: string;
  /** Lesson ids that stay, in the order they should have. */
  order: string[];
  /** Lesson ids to delete (moved to the trash folder). */
  remove: string[];
  /** false = only compute the plan (preview). */
  apply: boolean;
}

export interface LessonOpPlan {
  moduleTitle: string;
  kept: number;
  renames: { id: string; title: string; position: number; from: string; to: string }[];
  removed: { id: string; title: string; file: string }[];
  /** Files whose front matter `order:` changes. */
  orderEdits: number;
  /** Lessons that get `courseflow_id:` so their progress survives the rename. */
  idPins: number;
  linkFixes: { file: string; count: number }[];
  /** Links in other files that point at a lesson that is being deleted. */
  brokenLinks: { file: string; target: string }[];
  warnings: string[];
  nothingToDo: boolean;
}

export interface LessonOpResult {
  plan: LessonOpPlan;
  applied: boolean;
  trashDir: string | null;
  journal: string | null;
  scan: { modules: number; lessons: number; parsed: number; removed: number } | null;
  scanError: string | null;
}

// ---------------------------------------------------------------- small pure helpers (unit-tested)

/** `01-intro.md` → { num: "01", sep: "-", rest: "intro.md" }. Names such as `1.2 Foo.md` or `UD1-S1-L1.md` have no plain index. */
export function indexPrefix(name: string): { num: string; sep: string; rest: string } | null {
  const m = name.match(/^(\d{1,4})(\s*[-_.)]\s*|\s+)(?!\d)/);
  return m ? { num: m[1], sep: m[2], rest: name.slice(m[0].length) } : null;
}

const FM_BLOCK = /^(﻿?---)(\r?\n)([\s\S]*?)(\r?\n---)(?=\r?\n|$)/;

/** Set (or add) one top-level front-matter key without touching the rest of the file. Creates the block when there is none. */
export function setFrontmatterKey(text: string, key: string, value: string): string {
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const m = text.match(FM_BLOCK);
  if (!m) {
    const bom = text.startsWith("﻿") ? "﻿" : "";
    return `${bom}---${eol}${key}: ${value}${eol}---${eol}${eol}${bom ? text.slice(1) : text}`;
  }
  const lines = m[3].split(/\r?\n/);
  const re = new RegExp(`^${key}\\s*:`);
  const at = lines.findIndex((l) => re.test(l));
  if (at >= 0) {
    if (lines[at] === `${key}: ${value}`) return text;
    lines[at] = `${key}: ${value}`;
  } else lines.unshift(`${key}: ${value}`);
  return m[1] + m[2] + lines.join(eol) + m[4] + text.slice(m[0].length);
}

export function hasFrontmatterKey(text: string, key: string): boolean {
  const m = text.match(FM_BLOCK);
  return !!m && new RegExp(`^${key}\\s*:`, "m").test(m[3]);
}

const LINK = /(\]\(\s*<?)([^)\s>]+)(>?(?:\s+"[^"]*")?\s*\))/g;

/**
 * Rewrite relative Markdown links that point at a renamed file; report the ones that point at a deleted file.
 * Paths are root-relative POSIX strings; `renames` maps old → new, `deleted` is a set of old paths.
 */
export function rewriteLinks(fileRel: string, text: string, renames: Map<string, string>, deleted: Set<string>): { text: string; count: number; broken: string[] } {
  const dir = path.posix.dirname(fileRel);
  let count = 0;
  const broken: string[] = [];
  const out = text.replace(LINK, (all, pre: string, target: string, post: string) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(target)) return all;
    const cut = target.search(/[#?]/);
    const pathPart = cut < 0 ? target : target.slice(0, cut);
    const tail = cut < 0 ? "" : target.slice(cut);
    if (!/\.(md|markdown)$/i.test(pathPart)) return all;
    let decoded = pathPart;
    try {
      decoded = decodeURIComponent(pathPart);
    } catch {
      /* keep as written */
    }
    const resolved = path.posix.normalize(path.posix.join(dir, decoded));
    if (deleted.has(resolved)) {
      broken.push(target);
      return all;
    }
    const to = renames.get(resolved);
    if (!to) return all;
    let rel = path.posix.relative(dir, to);
    if (pathPart.startsWith("./") && !rel.startsWith(".")) rel = "./" + rel;
    if (decoded !== pathPart) rel = encodeURI(rel);
    count++;
    return pre + rel + tail + post;
  });
  return { text: out, count, broken };
}

// ---------------------------------------------------------------- planning

interface LessonRow {
  id: string;
  title: string;
  path: string;
  kind: string;
}

interface Built {
  plan: LessonOpPlan;
  courseSlug: string;
  rootId: string;
  rootAbsPath: string;
  /** Final content per file; `fromRel` is where the file is today, `toRel` where it will be. */
  writes: { fromRel: string; toRel: string; original: string; text: string }[];
  renames: { fromRel: string; toRel: string }[];
  trash: { rel: string; original: string }[];
}

let chain: Promise<unknown> = Promise.resolve();
function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = chain.then(fn, fn);
  chain = run.catch(() => undefined);
  return run;
}

async function listMarkdown(dirAbs: string, rootAbsPath: string, out: string[] = []): Promise<string[]> {
  for (const e of await fsp.readdir(dirAbs, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".git") continue;
    const abs = path.join(dirAbs, e.name);
    if (e.isDirectory()) await listMarkdown(abs, rootAbsPath, out);
    else if (/\.(md|markdown)$/i.test(e.name)) out.push(path.relative(rootAbsPath, abs).split(path.sep).join("/"));
    if (out.length > 20000) break;
  }
  return out;
}

async function build(input: LessonOpInput): Promise<Built> {
  const { course, mod, rows } = (() => {
    const db = openDatabase(getDbPath());
    migrate(db);
    try {
      const c = db.prepare("SELECT id, slug, root_id, dir FROM courses WHERE slug = ? OR id = ?").get(input.course, input.course) as
        | { id: string; slug: string; root_id: string; dir: string }
        | undefined;
      if (!c) throw new EditError(404, "Không tìm thấy khóa học");
      const m = db.prepare("SELECT id, title FROM modules WHERE id = ? AND course_id = ?").get(input.moduleId, c.id) as { id: string; title: string } | undefined;
      if (!m) throw new EditError(404, "Không tìm thấy module. Hãy tải lại trang rồi thử lại.");
      const list = (db.prepare("SELECT id, title, path, kind FROM lessons WHERE module_id = ? AND course_id = ? ORDER BY ord").all(m.id, c.id) as unknown as LessonRow[]).map(
        (r) => ({ id: r.id, title: r.title, path: r.path, kind: r.kind }),
      );
      return { course: { id: c.id, slug: c.slug, root_id: c.root_id, dir: c.dir }, mod: { id: m.id, title: m.title }, rows: list };
    } finally {
      db.close();
    }
  })();

  const ids = rows.map((r) => r.id);
  const wanted = new Set([...input.order, ...input.remove]);
  if (wanted.size !== input.order.length + input.remove.length || wanted.size !== ids.length || ids.some((i) => !wanted.has(i)))
    throw new EditError(409, "Danh sách bài không còn khớp với module (có thể file vừa thay đổi). Hãy tải lại trang rồi thử lại.");

  const rootAbsPath = rootAbs(course.root_id);
  if (!rootAbsPath) throw new EditError(500, "Không tìm thấy thư mục học liệu");
  const absOf = (rel: string) => {
    const a = resolveInside(rootAbsPath, rel);
    if (!a) throw new EditError(400, "Đường dẫn không hợp lệ");
    return a;
  };

  const byId = new Map(rows.map((r) => [r.id, r]));
  const removeSet = new Set(input.remove);
  const seq = input.order.map((id) => byId.get(id)!);
  const keptNow = rows.filter((r) => !removeSet.has(r.id));
  const orderChanged = seq.some((r, i) => keptNow[i]?.id !== r.id);
  const sameDir = new Set(rows.map((r) => path.posix.dirname(r.path))).size === 1;
  if (orderChanged && !sameDir) throw new EditError(400, "Module này có bài nằm trong thư mục con, chưa hỗ trợ đổi thứ tự ở đây (chỉ xóa được).");

  const texts = new Map<string, string>();
  for (const r of rows) {
    try {
      texts.set(r.id, await fsp.readFile(absOf(r.path), "utf8"));
    } catch {
      throw new EditError(409, `File “${path.posix.basename(r.path)}” không còn trên đĩa. Bấm “Đồng bộ khóa” rồi thử lại.`);
    }
  }

  // New names: renumber the kept lessons 1..n, keeping each file's own separator and width.
  const prefixes = seq.map((r) => indexPrefix(path.posix.basename(r.path)));
  const width = Math.max(String(seq.length).length, ...rows.map((r) => indexPrefix(path.posix.basename(r.path))?.num.length ?? 0));
  const renames: Built["renames"] = [];
  const newRelOf = new Map<string, string>();
  seq.forEach((r, i) => {
    const base = path.posix.basename(r.path);
    const p = prefixes[i];
    const next = p && sameDir ? String(i + 1).padStart(width, "0") + p.sep + p.rest : base;
    const rel = path.posix.join(path.posix.dirname(r.path), next);
    newRelOf.set(r.id, rel);
    if (next !== base) renames.push({ fromRel: r.path, toRel: rel });
  });
  if (renames.length) {
    const dirAbs = path.dirname(absOf(rows[0].path));
    const moving = new Set(rows.map((r) => path.posix.basename(r.path)));
    const present = new Set(fs.readdirSync(dirAbs));
    for (const r of renames) {
      const to = path.posix.basename(r.toRel);
      if (present.has(to) && !moving.has(to)) throw new EditError(409, `Đã có file khác tên “${to}” trong thư mục, không thể đổi tên.`);
    }
  }

  // Content edits: `order:` and (for files that would lose their id with the path) `courseflow_id:`.
  const usesOrder = rows.some((r) => hasFrontmatterKey(texts.get(r.id)!, "order"));
  const needOrder = usesOrder || prefixes.some((p) => !p);
  let idPins = 0;
  let orderEdits = 0;
  const edited = new Map<string, string>(); // lesson id → new text
  seq.forEach((r, i) => {
    const original = texts.get(r.id)!;
    let t = original;
    const renamed = newRelOf.get(r.id) !== r.path;
    if (renamed) {
      const fm = splitFrontmatter(t).fm;
      if (!fm.id && !fm.courseflow_id && !/^[A-Z]{1,4}\d+-S\d+-L\d+/i.test(path.posix.basename(r.path))) {
        t = setFrontmatterKey(t, "courseflow_id", JSON.stringify(r.id));
        idPins++;
      }
    }
    if (needOrder) {
      const next = setFrontmatterKey(t, "order", String(i + 1));
      if (next !== t) orderEdits++;
      t = next;
    }
    if (t !== original) edited.set(r.id, t);
  });

  // Links in every Markdown file of the course.
  const renameRel = new Map(renames.map((r) => [r.fromRel, r.toRel]));
  const deletedRel = new Set(input.remove.map((id) => byId.get(id)!.path));
  const lessonByRel = new Map(rows.map((r) => [r.path, r]));
  const linkFixes: LessonOpPlan["linkFixes"] = [];
  const brokenLinks: LessonOpPlan["brokenLinks"] = [];
  const writes: Built["writes"] = [];
  const done = new Set<string>();
  if (renameRel.size || deletedRel.size) {
    for (const rel of await listMarkdown(absOf(course.dir), rootAbsPath)) {
      if (deletedRel.has(rel)) continue;
      const lesson = lessonByRel.get(rel);
      const original = lesson ? texts.get(lesson.id)! : await fsp.readFile(absOf(rel), "utf8");
      const start = lesson ? (edited.get(lesson.id) ?? original) : original;
      const r = rewriteLinks(rel, start, renameRel, deletedRel);
      for (const b of r.broken) brokenLinks.push({ file: rel, target: b });
      if (r.count) linkFixes.push({ file: rel, count: r.count });
      if (r.text !== original) {
        writes.push({ fromRel: rel, toRel: renameRel.get(rel) ?? rel, original, text: r.text });
        done.add(rel);
      }
    }
  }
  for (const r of seq) {
    if (done.has(r.path)) continue;
    const t = edited.get(r.id);
    if (t !== undefined) writes.push({ fromRel: r.path, toRel: newRelOf.get(r.id)!, original: texts.get(r.id)!, text: t });
  }

  const warnings: string[] = [];
  if (renames.length) warnings.push("Địa chỉ (URL) của các bài đổi tên sẽ đổi theo tên file mới; tiến độ học, bookmark và ghi chú vẫn giữ nguyên.");
  if (brokenLinks.length) warnings.push(`${new Set(brokenLinks.map((b) => b.file)).size} file khác còn liên kết tới bài bị xóa; các liên kết đó sẽ hỏng.`);
  if (!seq.length && input.remove.length) warnings.push("Module sẽ không còn bài nào và biến mất khỏi khóa học.");

  const plan: LessonOpPlan = {
    moduleTitle: mod.title,
    kept: seq.length,
    renames: renames.map((r) => {
      const lesson = rows.find((x) => x.path === r.fromRel)!;
      return { id: lesson.id, title: lesson.title, position: seq.findIndex((s) => s.id === lesson.id) + 1, from: path.posix.basename(r.fromRel), to: path.posix.basename(r.toRel) };
    }),
    removed: input.remove.map((id) => ({ id, title: byId.get(id)!.title, file: path.posix.basename(byId.get(id)!.path) })),
    orderEdits,
    idPins,
    linkFixes,
    brokenLinks,
    warnings,
    nothingToDo: !renames.length && !input.remove.length && !writes.length,
  };
  return {
    plan,
    courseSlug: course.slug,
    rootId: course.root_id,
    rootAbsPath,
    writes,
    renames,
    trash: input.remove.map((id) => ({ rel: byId.get(id)!.path, original: texts.get(id)! })),
  };
}

// ---------------------------------------------------------------- execution

async function exists(p: string): Promise<boolean> {
  try {
    await fsp.access(p);
    return true;
  } catch {
    return false;
  }
}

async function moveFile(from: string, to: string): Promise<void> {
  await fsp.mkdir(path.dirname(to), { recursive: true });
  try {
    await fsp.rename(from, to);
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "EXDEV") throw e;
    await fsp.copyFile(from, to);
    await fsp.unlink(from);
  }
}

async function execute(b: Built, input: LessonOpInput): Promise<LessonOpResult> {
  const abs = (rel: string) => resolveInside(b.rootAbsPath, rel)!;
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const trashRoot = path.join(getDataDir(), "trash", stamp);
  const moved: { from: string; to: string }[] = [];
  const phase: { from: string; tmp: string; to: string }[] = b.renames.map((r, i) => ({ from: abs(r.fromRel), tmp: `${abs(r.fromRel)}.cfmove${i}`, to: abs(r.toRel) }));
  const wrote: { abs: string; original: string }[] = [];

  try {
    // 1. Copy everything that will be rewritten or removed into the backup folder.
    for (const w of b.writes) await backupContent(b.rootId, w.fromRel, w.original);
    for (const t of b.trash) await backupContent(b.rootId, t.rel, t.original);
    // 2. Removed lessons go to the trash folder.
    for (const t of b.trash) {
      const to = path.join(trashRoot, b.rootId, ...t.rel.split("/"));
      await moveFile(abs(t.rel), to);
      moved.push({ from: abs(t.rel), to });
    }
    // 3. Renames in two phases so 02→05 can never overwrite an existing file.
    for (const p of phase) await fsp.rename(p.from, p.tmp);
    for (const p of phase) await fsp.rename(p.tmp, p.to);
    // 4. New content at the final location (temp file + rename).
    for (const w of b.writes) {
      const target = abs(w.toRel);
      const tmp = `${target}.courseflow-tmp`;
      await fsp.writeFile(tmp, w.text, "utf8");
      await fsp.rename(tmp, target);
      wrote.push({ abs: target, original: w.original });
    }
  } catch (e) {
    for (const w of wrote) await fsp.writeFile(w.abs, w.original, "utf8").catch(() => undefined);
    for (const p of [...phase].reverse()) {
      if (await exists(p.to)) await fsp.rename(p.to, p.from).catch(() => undefined);
      else if (await exists(p.tmp)) await fsp.rename(p.tmp, p.from).catch(() => undefined);
    }
    for (const m of [...moved].reverse()) await moveFile(m.to, m.from).catch(() => undefined);
    for (const w of b.writes) await fsp.unlink(`${abs(w.toRel)}.courseflow-tmp`).catch(() => undefined);
    throw new EditError(500, `Không áp dụng được, mọi file đã được trả về như cũ. Chi tiết: ${(e as Error).message}`);
  }

  let journal: string | null = null;
  try {
    const dir = path.join(getDataDir(), "ops");
    await fsp.mkdir(dir, { recursive: true });
    journal = path.join(dir, `${stamp}-${b.courseSlug}.json`);
    await fsp.writeFile(journal, JSON.stringify({ at: new Date().toISOString(), input, plan: b.plan, trash: moved.map((m) => m.to) }, null, 2), "utf8");
  } catch {
    journal = null;
  }

  let scan: LessonOpResult["scan"] = null;
  let scanError: string | null = null;
  try {
    const r = await runCourseScan(b.courseSlug, { log: () => undefined });
    scan = { modules: r.modules, lessons: r.lessons, parsed: r.parsed, removed: r.removed };
  } catch (e) {
    scanError = (e as Error).message;
  }
  return { plan: b.plan, applied: true, trashDir: b.trash.length ? trashRoot : null, journal, scan, scanError };
}

export async function runLessonOp(input: LessonOpInput): Promise<LessonOpResult> {
  if (!localEditingEnabled()) throw new EditError(403, "Chỉ dùng ở Local Mode");
  return withLock(async () => {
    const built = await build(input);
    if (!input.apply || built.plan.nothingToDo) return { plan: built.plan, applied: false, trashDir: null, journal: null, scan: null, scanError: null };
    return execute(built, input);
  });
}
