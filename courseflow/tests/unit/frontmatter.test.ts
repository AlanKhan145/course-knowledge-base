import { describe, expect, it } from "vitest";
import { FM_REPAIRED, parseFrontmatterLenient, splitFrontmatter } from "../../src/lib/content/lesson-meta.ts";

const BROKEN = [
  "---",
  "id: stock-beginners-s01-l002",
  'title: "Tuyên bố miễn trừ rủi ro (Risk Disclaimer)"',
  "order: 2",
  "duration: 1",
  "tags: [rui-ro, mien-tru]",
  "objectives:",
  "  - Nêu được các dạng rủi ro.",
  "prerequisites:",
  "  - Bài trước: [Làm quen với khóa học](./01-introduction.md)",
  "assessment: true",
  "---",
  "",
  "# Tuyên bố miễn trừ rủi ro",
  "",
].join("\n");

describe("front matter that is not valid YAML", () => {
  it("keeps order/id/title and the list when one line has an unquoted colon", () => {
    const { fm } = splitFrontmatter(BROKEN);
    expect(fm.order).toBe(2);
    expect(fm.id).toBe("stock-beginners-s01-l002");
    expect(fm.title).toBe("Tuyên bố miễn trừ rủi ro (Risk Disclaimer)");
    expect(fm.objectives).toEqual(["Nêu được các dạng rủi ro."]);
    expect(fm.prerequisites).toEqual(["Bài trước: [Làm quen với khóa học](./01-introduction.md)"]);
    expect(fm[FM_REPAIRED]).toBe(true);
  });

  it("leaves valid YAML untouched and unmarked", () => {
    const { fm } = splitFrontmatter("---\norder: 7\ntags: [a, b]\nprerequisites:\n  - Bài 1\n---\nNội dung\n");
    expect(fm.order).toBe(7);
    expect(fm.tags).toEqual(["a", "b"]);
    expect(fm[FM_REPAIRED]).toBeUndefined();
  });

  it("still returns the good keys when a whole key cannot be repaired", () => {
    const { data, repaired } = parseFrontmatterLenient("order: 3\nbad: [unclosed\ntitle: Ổn\n");
    expect(repaired).toBe(true);
    expect(data.order).toBe(3);
    expect(data.title).toBe("Ổn");
  });
});
