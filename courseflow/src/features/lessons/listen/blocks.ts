// Turn the rendered lesson (DOM) into an ordered list of things worth reading aloud.
// Skips what does not work as audio: code, diagrams, quizzes (interactive), hidden solutions, footnotes.
import { foldVi } from "@/lib/content/text";
import { speakable } from "@/lib/speech";

export interface ListenBlock {
  /** Element to highlight while it is being read (null for the spoken intro). */
  el: HTMLElement | null;
  text: string;
}

const SKIP_INSIDE = "pre, details, figure, svg, table, [data-quiz], .quiz-section, .mermaid-canvas, .footnotes, .katex-display";
const SKIP_INSIDE_FOR_TABLES = "details, figure, [data-quiz], .quiz-section, .footnotes";
/** Elements removed from the clone of a block before reading its own text (they are read as their own blocks or not at all). */
const DROP = "ul, ol, p, pre, figure, details, table, svg, button, input, textarea, select, script, style, .heading-anchor";
/** Columns that only repeat the pronunciation in another script — read once is enough, and TTS garbles them. */
const SKIP_COLUMN = /pinyin|phien am|romaji|furigana|hiragana|katakana|cach doc/;

const HAS_SPEECH = /[\p{L}\p{N}]/u;

function ownText(el: Element, dropParagraphs: boolean): string {
  const clone = el.cloneNode(true) as HTMLElement;
  clone.querySelectorAll(dropParagraphs ? DROP : DROP.replace("p, ", "")).forEach((n) => n.remove());
  clone.querySelectorAll(".katex").forEach((k) => k.replaceWith(document.createTextNode(" công thức ")));
  return speakable(clone.textContent ?? "");
}

function rowBlocks(table: HTMLTableElement): ListenBlock[] {
  const out: ListenBlock[] = [];
  const rows = Array.from(table.querySelectorAll("tr"));
  const header = rows.find((r) => r.querySelector("th"));
  const skip = new Set<number>();
  header?.querySelectorAll("th").forEach((th, i) => {
    if (SKIP_COLUMN.test(foldVi(th.textContent ?? ""))) skip.add(i);
  });
  for (const tr of rows) {
    const cells = Array.from(tr.querySelectorAll("th, td"))
      .map((c, i) => (skip.has(i) ? "" : ownText(c, false)))
      .filter((t) => HAS_SPEECH.test(t));
    if (cells.length) out.push({ el: tr as HTMLElement, text: cells.join(", ") + "." });
  }
  return out;
}

export function extractBlocks(root: HTMLElement, intro: string): ListenBlock[] {
  const blocks: ListenBlock[] = [];
  if (HAS_SPEECH.test(intro)) blocks.push({ el: null, text: intro });
  root.querySelectorAll<HTMLElement>("h1, h2, h3, h4, h5, h6, p, li, table").forEach((el) => {
    if (el.tagName === "TABLE") {
      if (!el.closest(SKIP_INSIDE_FOR_TABLES)) blocks.push(...rowBlocks(el as HTMLTableElement));
      return;
    }
    if (el.closest(SKIP_INSIDE)) return;
    let text = ownText(el, true);
    if (!HAS_SPEECH.test(text)) return;
    if (/^H[1-6]$/.test(el.tagName) && !/[.!?…:]$/.test(text)) text += "."; // headings get a pause
    blocks.push({ el, text });
  });
  return blocks;
}

/** Keep the block being read comfortably in view without fighting the reader's own scrolling. */
export function scrollIntoComfort(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const top = 110;
  const bottom = window.innerHeight - 150;
  if (r.top < top || r.bottom > bottom) el.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
