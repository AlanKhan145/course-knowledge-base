import { describe, expect, it } from "vitest";
import { languageRuns, latinLang, pickVoice, speakable, speechChunks, splitSentences } from "../../src/lib/speech.ts";

describe("speech chunking", () => {
  it("reads a Vietnamese sentence with one Vietnamese chunk", () => {
    expect(speechChunks("Cổ phiếu là một phần quyền sở hữu doanh nghiệp.", "vi")).toEqual([{ text: "Cổ phiếu là một phần quyền sở hữu doanh nghiệp.", lang: "vi" }]);
  });

  it("switches voice for Chinese characters inside a Vietnamese sentence", () => {
    const chunks = speechChunks("Câu mẫu là 我是中国人。 nghĩa là tôi là người Trung Quốc.", "vi");
    expect(chunks.map((c) => c.lang)).toEqual(["vi", "zh", "vi"]);
    expect(chunks[1].text).toContain("我是中国人");
  });

  it("uses Japanese when kana is present and Korean for hangul", () => {
    expect(languageRuns("これは日本語です", "vi").map((c) => c.lang)).toEqual(["ja"]);
    expect(languageRuns("안녕하세요 nghĩa là xin chào", "vi").map((c) => c.lang)).toEqual(["ko", "vi"]);
  });

  it("keeps pinyin (no Vietnamese-only letters) with the lesson language, not English", () => {
    expect(latinLang("Wǒ shì Zhōngguó rén", "vi")).toBe("vi");
  });

  it("reads a clearly English sentence in a Vietnamese lesson with the English voice", () => {
    expect(latinLang("This is the strategy that you can use for the market", "vi")).toBe("en");
    expect(latinLang("Hello", "en")).toBe("en");
  });

  it("splits long text into utterances below the limit", () => {
    const long = Array.from({ length: 60 }, (_, i) => `từ${i}`).join(" ") + ", " + Array.from({ length: 60 }, (_, i) => `chữ${i}`).join(" ");
    const parts = splitSentences(long, 200);
    expect(parts.length).toBeGreaterThan(1);
    expect(Math.max(...parts.map((p) => p.length))).toBeLessThanOrEqual(200);
    expect(parts.join(" ").replace(/\s+/g, " ").replace(/ ,/g, ",")).toContain("từ59");
  });

  it("drops chunks that have nothing to say", () => {
    expect(speechChunks("… — ??", "vi")).toEqual([]);
  });

  it("cleans text for listening", () => {
    expect(speakable("Xem https://example.com/a?b=1 → xong `code` | [ ] mục")).toBe("Xem liên kết , xong code , mục");
  });
});

describe("voice choice", () => {
  const voices = [
    { name: "Microsoft An", lang: "vi-VN", voiceURI: "an", localService: true },
    { name: "Microsoft HoaiMy Online (Natural) - Vietnamese", lang: "vi-VN", voiceURI: "hoaimy", localService: false },
    { name: "Microsoft David", lang: "en-US", voiceURI: "david", localService: true },
  ];
  it("prefers natural voices, honours a saved choice, and returns null when none is installed", () => {
    expect(pickVoice(voices, "vi")?.voiceURI).toBe("hoaimy");
    expect(pickVoice(voices, "vi", "an")?.voiceURI).toBe("an");
    expect(pickVoice(voices, "zh")).toBeNull();
  });
});
