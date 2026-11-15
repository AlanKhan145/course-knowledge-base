// Pure helpers for the "listen to the lesson" mode: turn a block of text into short utterances,
// each tagged with the language whose voice should read it (browser TTS reads one language at a time).
// No DOM and no Node built-ins, so it is unit-tested directly.

export type SpeechLang = "vi" | "en" | "zh" | "ja" | "ko" | "ru";

export const LANG_TAG: Record<SpeechLang, string> = { vi: "vi-VN", en: "en-US", zh: "zh-CN", ja: "ja-JP", ko: "ko-KR", ru: "ru-RU" };
export const LANG_LABEL: Record<SpeechLang, string> = { vi: "Tiếng Việt", en: "Tiếng Anh", zh: "Tiếng Trung", ja: "Tiếng Nhật", ko: "Tiếng Hàn", ru: "Tiếng Nga" };

export interface SpeechChunk {
  text: string;
  lang: SpeechLang;
}

const HAN = "\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff";
const KANA = "\\u3040-\\u30ff";
const HANGUL = "\\uac00-\\ud7af\\u1100-\\u11ff";
const CYR = "\\u0400-\\u04ff";
const RE_HAN = new RegExp(`[${HAN}]`);
const RE_KANA = new RegExp(`[${KANA}]`);
const RE_HANGUL = new RegExp(`[${HANGUL}]`);
const RE_CYR = new RegExp(`[${CYR}]`);
const RE_LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;
/** Vietnamese-only letters (pinyin never uses these; á à é è … are shared with French/Spanish/pinyin so they do not count). */
const RE_VI_STRONG = /[ăâđêôơưĩũạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
const EN_WORDS = new Set(["the", "of", "and", "to", "is", "in", "for", "a", "an", "that", "with", "on", "are", "as", "be", "by", "or", "it", "this", "from", "you", "your", "can", "will", "how", "what"]);

type Script = "east" | "hangul" | "cyr" | "latin" | "neutral";

function scriptOf(ch: string): Script {
  if (RE_HAN.test(ch) || RE_KANA.test(ch)) return "east";
  if (RE_HANGUL.test(ch)) return "hangul";
  if (RE_CYR.test(ch)) return "cyr";
  if (/\p{L}/u.test(ch)) return "latin";
  return "neutral"; // digits, spaces, punctuation (incl. full-width) follow the surrounding run
}

/** Latin text in a Vietnamese course is Vietnamese unless it clearly reads as English. */
export function latinLang(sentence: string, lessonLang: string): SpeechLang {
  if (RE_VI_STRONG.test(sentence)) return "vi";
  if (lessonLang === "en") return "en";
  // Whole words incl. accented letters: "nghĩa" must not be cut into "ngh" + "a".
  const words = sentence.toLowerCase().match(/[\p{L}']+/gu) ?? [];
  if (words.length >= 3) {
    const hits = words.filter((w) => EN_WORDS.has(w)).length;
    if (hits / words.length >= 0.15) return "en";
  }
  return "vi";
}

/** Split into sentences (and over-long sentences at commas / spaces) so no utterance exceeds `max` characters. */
export function splitSentences(text: string, max = 200): string[] {
  const out: string[] = [];
  for (const raw of text.split(/(?<=[.!?…。！？;；:：])\s*|\n+/u)) {
    let s = raw.trim();
    if (!s) continue;
    while (s.length > max) {
      let cut = Math.max(s.lastIndexOf(", ", max), s.lastIndexOf("，", max), s.lastIndexOf("、", max), s.lastIndexOf(" ", max));
      if (cut < max * 0.4) cut = max;
      out.push(s.slice(0, cut + 1).trim());
      s = s.slice(cut + 1).trim();
    }
    if (s) out.push(s);
  }
  return out;
}

/** Break one sentence into runs of the same script and name the language of each run. */
export function languageRuns(sentence: string, lessonLang: string): SpeechChunk[] {
  const eastLang: SpeechLang = RE_KANA.test(sentence) ? "ja" : "zh";
  const lLang = latinLang(sentence, lessonLang);
  const langOf = (s: Script): SpeechLang => (s === "east" ? eastLang : s === "hangul" ? "ko" : s === "cyr" ? "ru" : lLang);
  const runs: { script: Script; text: string }[] = [];
  let neutral = "";
  for (const ch of sentence) {
    const sc = scriptOf(ch);
    if (sc === "neutral") {
      if (runs.length) runs[runs.length - 1].text += ch;
      else neutral += ch;
      continue;
    }
    const last = runs[runs.length - 1];
    if (last && last.script === sc) last.text += ch;
    else runs.push({ script: sc, text: neutral + ch });
    neutral = "";
  }
  // Merge consecutive runs that resolve to the same language (e.g. Latin + digits inside one voice).
  const chunks: SpeechChunk[] = [];
  for (const r of runs) {
    if (!RE_LETTER_OR_DIGIT.test(r.text)) continue;
    const lang = langOf(r.script);
    const prev = chunks[chunks.length - 1];
    if (prev && prev.lang === lang) prev.text += r.text;
    else chunks.push({ text: r.text, lang });
  }
  return chunks;
}

/** Everything the player needs for one block: ready-to-speak chunks in order. */
export function speechChunks(text: string, lessonLang: string, max = 200): SpeechChunk[] {
  const out: SpeechChunk[] = [];
  for (const sentence of splitSentences(text, max)) {
    for (const run of languageRuns(sentence, lessonLang)) {
      const t = run.text.trim();
      if (!RE_LETTER_OR_DIGIT.test(t)) continue;
      const prev = out[out.length - 1];
      if (prev && prev.lang === run.lang && prev.text.length + t.length < max) prev.text += " " + t;
      else out.push({ text: t, lang: run.lang });
    }
  }
  return out;
}

/** Make written text pleasant to hear: no URLs, arrows or markdown leftovers. */
export function speakable(text: string): string {
  return text
    .replace(/https?:\/\/\S+/g, " liên kết ")
    .replace(/[→⇒➜➔]|->|=>/g, ", ")
    .replace(/\s[/|]\s/g, ", ")
    .replace(/[—–]/g, ", ")
    .replace(/[`*_#>~^]+/g, " ")
    .replace(/\[[ xX]?\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Pick the best installed voice for a language: saved choice, then natural/online, then any. */
export function pickVoice<V extends { name: string; lang: string; voiceURI: string; localService?: boolean }>(voices: readonly V[], lang: SpeechLang, savedUri?: string): V | null {
  if (savedUri) {
    const saved = voices.find((v) => v.voiceURI === savedUri);
    if (saved) return saved;
  }
  const prefix = lang.toLowerCase();
  const matching = voices.filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith(prefix));
  if (!matching.length) return null;
  const score = (v: V) => (/natural|neural|online/i.test(v.name) ? 2 : 0) + (v.lang.toLowerCase().startsWith(LANG_TAG[lang].toLowerCase()) ? 1 : 0);
  return [...matching].sort((a, b) => score(b) - score(a))[0];
}
