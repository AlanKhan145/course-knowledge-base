// Speech engine behind the listen mode. One utterance per sentence/language run (long utterances get cut
// by Chrome after ~15 s), a token to ignore events of cancelled speech, and pause implemented as
// cancel + resume-from-the-start-of-the-paragraph (speechSynthesis.pause() is unreliable on mobile).
import { LANG_TAG, pickVoice, speechChunks, type SpeechLang } from "@/lib/speech";
import { scrollIntoComfort, type ListenBlock } from "./blocks";

export type ListenStatus = "idle" | "playing" | "paused" | "blocked" | "ended";

export interface EngineSettings {
  rate: number;
  lessonLang: string;
  voices: readonly SpeechSynthesisVoice[];
  saved: Record<string, string>;
}

export interface EngineHooks {
  onState(s: ListenStatus): void;
  onIndex(index: number, total: number): void;
  /** Called once after the last block has been read. */
  onEnd(): void;
  settings(): EngineSettings;
}

export interface Engine {
  load(blocks: ListenBlock[]): void;
  play(from?: number): void;
  pause(): void;
  resume(): void;
  seek(delta: number): void;
  jump(index: number): void;
  /** Index of the block that contains this element (the deepest one), or -1. */
  indexOf(el: Element): number;
  /** Re-read the current block (e.g. after the rate or a voice changed). */
  restart(): void;
  stop(): void;
  readonly index: number;
  readonly total: number;
  readonly state: ListenStatus;
}

export function createEngine(hooks: EngineHooks): Engine {
  const synth = window.speechSynthesis;
  let blocks: ListenBlock[] = [];
  let idx = 0;
  let token = 0;
  let state: ListenStatus = "idle";
  let held: SpeechSynthesisUtterance[] = []; // keep references: Chrome may garbage-collect a speaking utterance and drop onend
  let current: HTMLElement | null = null;

  const setState = (s: ListenStatus) => {
    state = s;
    hooks.onState(s);
  };
  const mark = (i: number) => {
    current?.classList.remove("tts-current");
    current = blocks[i]?.el ?? null;
    if (current) {
      current.classList.add("tts-current");
      scrollIntoComfort(current);
    }
  };

  const speak = (i: number) => {
    const t = ++token;
    synth.cancel();
    held = [];
    if (i >= blocks.length) {
      mark(-1);
      setState("ended");
      hooks.onEnd();
      return;
    }
    idx = i;
    mark(i);
    hooks.onIndex(i, blocks.length);
    setState("playing");
    const s = hooks.settings();
    const chunks = speechChunks(blocks[i].text, s.lessonLang);
    const next = (k: number) => {
      if (t !== token) return;
      if (k >= chunks.length) {
        speak(i + 1);
        return;
      }
      const c = chunks[k];
      const u = new SpeechSynthesisUtterance(c.text);
      u.lang = LANG_TAG[c.lang as SpeechLang];
      const v = pickVoice(s.voices, c.lang, s.saved[c.lang]);
      if (v) u.voice = v;
      u.rate = s.rate;
      u.onend = () => {
        if (t === token) next(k + 1);
      };
      u.onerror = (e) => {
        if (t !== token) return;
        if (e.error === "not-allowed") {
          setState("blocked"); // autoplay policy: wait for the learner to press play
          return;
        }
        if (e.error === "canceled" || e.error === "interrupted") return;
        next(k + 1); // a chunk the voice cannot read must not stop the whole lesson
      };
      held.push(u);
      synth.speak(u);
    };
    // speak() right after cancel() is dropped by Chrome; a short delay makes it reliable.
    window.setTimeout(() => next(0), 40);
  };

  return {
    load(b) {
      blocks = b;
      idx = 0;
      hooks.onIndex(0, b.length);
    },
    play(from = idx) {
      speak(Math.max(0, Math.min(from, Math.max(0, blocks.length - 1))));
    },
    pause() {
      token++;
      synth.cancel();
      setState("paused");
    },
    resume() {
      speak(idx);
    },
    seek(delta) {
      const n = Math.max(0, Math.min(blocks.length - 1, idx + delta));
      if (state === "playing") speak(n);
      else {
        idx = n;
        mark(n);
        hooks.onIndex(n, blocks.length);
      }
    },
    indexOf(el) {
      let found = -1;
      blocks.forEach((b, i) => {
        if (b.el && b.el.contains(el)) found = i; // nested blocks come later in document order
      });
      return found;
    },
    jump(i) {
      speak(Math.max(0, Math.min(blocks.length - 1, i)));
    },
    restart() {
      if (state === "playing") speak(idx);
    },
    stop() {
      token++;
      synth.cancel();
      mark(-1);
      setState("idle");
    },
    get index() {
      return idx;
    },
    get total() {
      return blocks.length;
    },
    get state() {
      return state;
    },
  };
}
