"use client";
import * as Popover from "@radix-ui/react-popover";
import { Headphones, Pause, Play, SkipBack, SkipForward, SlidersHorizontal, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type RefObject } from "react";
import { LANG_LABEL, type SpeechLang } from "@/lib/speech";
import { cn } from "@/lib/utils";
import { addReadingTime, setCompleted, setPrefs, useLearner } from "@/features/progress/store";
import { extractBlocks } from "./blocks";
import { createEngine, type Engine, type ListenStatus } from "./engine";

interface Props {
  articleRef: RefObject<HTMLElement | null>;
  lessonId: string;
  lessonTitle: string;
  courseId: string;
  lessonLang: string;
  countable: boolean;
  /** Link of the next lesson (null on the last one). */
  nextHref: string | null;
  onClose: () => void;
}

const RATES = [0.8, 1, 1.25, 1.5, 1.75, 2];
const SLEEP = [0, 15, 30, 45, 60];
const STATUS_TEXT: Record<ListenStatus, string> = {
  idle: "Sẵn sàng",
  playing: "Đang đọc",
  paused: "Tạm dừng",
  blocked: "Bấm ▶ để bắt đầu nghe",
  ended: "Đã đọc hết bài",
};

export function ListenPlayer({ articleRef, lessonId, lessonTitle, courseId, lessonLang, countable, nextHref, onClose }: Props) {
  const router = useRouter();
  const prefs = useLearner((s) => s.prefs);
  const rate = prefs.listenRate ?? 1;
  const autoNext = prefs.listenAutoNext ?? true;
  const autoComplete = prefs.listenAutoComplete ?? false;
  const keepAwake = prefs.listenKeepAwake ?? true;
  const saved = prefs.listenVoices;

  const [status, setStatus] = useState<ListenStatus>("idle");
  const [pos, setPos] = useState({ index: 0, total: 0 });
  const [preview, setPreview] = useState("");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [sleepMin, setSleepMin] = useState(0);
  const [sleepLeft, setSleepLeft] = useState<number | null>(null);
  const engine = useRef<Engine | null>(null);
  const blocksText = useRef<string[]>([]);
  const live = useRef({ rate, saved: saved ?? {}, voices, lessonLang, autoNext, autoComplete, countable, nextHref, courseId, lessonId });

  useEffect(() => {
    live.current = { rate, saved: saved ?? {}, voices, lessonLang, autoNext, autoComplete, countable, nextHref, courseId, lessonId };
  });

  // installed voices (load asynchronously in most browsers)
  useEffect(() => {
    const synth = window.speechSynthesis;
    const load = () => setVoices(synth.getVoices());
    load();
    synth.addEventListener("voiceschanged", load);
    return () => synth.removeEventListener("voiceschanged", load);
  }, []);

  // engine lifecycle: start reading as soon as the player opens, stop when it closes or the lesson changes
  useEffect(() => {
    const e = createEngine({
      onState: setStatus,
      onIndex: (index, total) => {
        setPos({ index, total });
        setPreview(blocksText.current[index] ?? "");
      },
      onEnd: () => {
        const l = live.current;
        if (l.autoComplete && l.countable) setCompleted(l.courseId, l.lessonId, true);
        if (l.autoNext && l.nextHref) window.setTimeout(() => router.push(`${l.nextHref}?listen=1`), 700);
      },
      settings: () => ({ rate: live.current.rate, lessonLang: live.current.lessonLang, voices: live.current.voices, saved: live.current.saved }),
    });
    engine.current = e;
    const raf = requestAnimationFrame(() => {
      const root = articleRef.current;
      if (!root) return;
      const blocks = extractBlocks(root, `${lessonTitle}.`);
      blocksText.current = blocks.map((b) => b.text);
      e.load(blocks);
      if (blocks.length) e.play(0);
      else setStatus("ended");
    });
    return () => {
      cancelAnimationFrame(raf);
      e.stop();
      engine.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  // click a paragraph to continue listening from there
  useEffect(() => {
    const root = articleRef.current;
    if (!root) return;
    const onClick = (ev: MouseEvent) => {
      const t = ev.target as HTMLElement;
      if (t.closest("a, button, input, summary, select, textarea") || window.getSelection()?.toString()) return;
      const e = engine.current;
      if (!e || !e.total) return;
      const i = e.indexOf(t);
      if (i >= 0 && i !== e.index) e.jump(i);
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, [articleRef, lessonId]);

  // listening counts as reading time (the reader's own timer pauses while this flag is set)
  useEffect(() => {
    if (status !== "playing") return;
    document.documentElement.dataset.listening = "1";
    const id = window.setInterval(() => addReadingTime(lessonId, 15), 15_000);
    return () => {
      window.clearInterval(id);
      delete document.documentElement.dataset.listening;
    };
  }, [status, lessonId]);

  // keep the screen awake while listening (phones stop speech when the screen locks)
  useEffect(() => {
    if (status !== "playing" || !keepAwake || !("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let gone = false;
    const get = () =>
      navigator.wakeLock
        .request("screen")
        .then((l) => {
          if (gone) void l.release();
          else lock = l;
        })
        .catch(() => undefined);
    void get();
    const onVisible = () => document.visibilityState === "visible" && void get();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      gone = true;
      document.removeEventListener("visibilitychange", onVisible);
      void lock?.release();
    };
  }, [status, keepAwake]);

  // sleep timer
  useEffect(() => {
    if (!sleepMin) return;
    const end = Date.now() + sleepMin * 60_000;
    const id = window.setInterval(() => {
      const left = end - Date.now();
      if (left <= 0) {
        engine.current?.pause();
        setSleepMin(0);
      } else setSleepLeft(left);
    }, 5000);
    return () => window.clearInterval(id);
  }, [sleepMin]);

  const toggle = () => {
    const e = engine.current;
    if (!e) return;
    if (status === "playing") e.pause();
    else if (status === "ended") e.play(0);
    else e.resume();
  };

  // keyboard: Space = play/pause, ←/→ (with Shift) = previous/next paragraph — only when nothing else has focus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, button, a, [contenteditable=true], [role=dialog]") || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === " ") {
        e.preventDefault();
        toggle();
      } else if (e.shiftKey && e.key === "ArrowRight") engine.current?.seek(1);
      else if (e.shiftKey && e.key === "ArrowLeft") engine.current?.seek(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  const hasVi = voices.some((v) => v.lang.toLowerCase().startsWith("vi"));
  const pct = pos.total > 1 ? Math.round((pos.index / (pos.total - 1)) * 100) : 0;
  const langsWithVoices = (["vi", "en", "zh", "ja", "ko", "ru"] as SpeechLang[]).filter((l) => l === "vi" || l === "en" || voices.some((v) => v.lang.toLowerCase().startsWith(l)));

  return (
    <div role="region" aria-label="Nghe bài học" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] shadow-pop backdrop-blur-md">
      <div className="h-1 bg-surface-3" aria-hidden>
        <div className="h-full bg-amber transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>
      <div className="mx-auto flex max-w-4xl items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-4">
        <button type="button" onClick={() => engine.current?.seek(-1)} className="hidden size-9 items-center justify-center rounded-xl text-text-2 hover:bg-surface-2 sm:flex" aria-label="Đoạn trước (Shift + ←)" title="Đoạn trước (Shift + ←)">
          <SkipBack className="size-4" />
        </button>
        <button type="button" onClick={toggle} disabled={!supported} className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-white shadow-card transition hover:bg-accent-hover disabled:opacity-50 dark:text-bg" aria-label={status === "playing" ? "Tạm dừng (Space)" : "Phát (Space)"} title={status === "playing" ? "Tạm dừng (Space)" : "Phát (Space)"}>
          {status === "playing" ? <Pause className="size-5 fill-current" /> : <Play className="ml-0.5 size-5 fill-current" />}
        </button>
        <button type="button" onClick={() => engine.current?.seek(1)} className="flex size-9 items-center justify-center rounded-xl text-text-2 hover:bg-surface-2" aria-label="Đoạn sau (Shift + →)" title="Đoạn sau (Shift + →)">
          <SkipForward className="size-4" />
        </button>

        <div className="min-w-0 flex-1" aria-live="polite">
          <p className="flex items-center gap-1.5 text-[11px] text-muted">
            <Headphones className="size-3.5 shrink-0" />
            {supported ? STATUS_TEXT[status] : "Trình duyệt này không hỗ trợ đọc to"}
            {pos.total ? <span className="tabular-nums"> · đoạn {pos.index + 1}/{pos.total}</span> : null}
            {sleepMin && sleepLeft ? <span> · tắt sau {Math.ceil(sleepLeft / 60000)} phút</span> : null}
          </p>
          <p className="truncate text-sm text-text-2">{preview || lessonTitle}</p>
        </div>

        <button
          type="button"
          onClick={() => {
            setPrefs({ listenRate: RATES[(RATES.findIndex((r) => r >= rate - 0.01) + 1) % RATES.length] });
            window.setTimeout(() => engine.current?.restart(), 0);
          }}
          className="h-9 min-w-12 rounded-xl border border-border px-2 text-sm font-semibold tabular-nums hover:bg-surface-2"
          aria-label={`Tốc độ ${rate}x, bấm để đổi`}
          title="Đổi tốc độ"
        >
          {rate}x
        </button>

        <Popover.Root>
          <Popover.Trigger className="flex size-9 items-center justify-center rounded-xl text-text-2 hover:bg-surface-2" aria-label="Cài đặt giọng đọc">
            <SlidersHorizontal className="size-4" />
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content side="top" align="end" sideOffset={10} collisionPadding={12} className="z-50 max-h-[70vh] w-80 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-2xl border border-border bg-surface p-4 shadow-pop">
              <p className="mb-1.5 text-xs font-semibold text-muted uppercase">Tốc độ: {rate}x</p>
              <input type="range" min={0.6} max={2} step={0.05} value={rate} onChange={(e) => setPrefs({ listenRate: Number(e.target.value) })} onPointerUp={() => engine.current?.restart()} className="w-full accent-[var(--accent)]" aria-label="Tốc độ đọc" />

              <p className="mt-4 mb-1.5 text-xs font-semibold text-muted uppercase">Giọng đọc</p>
              {!hasVi ? (
                <p className="mb-2 rounded-lg bg-amber-soft px-2.5 py-2 text-xs leading-relaxed text-text-2">
                  Máy chưa có giọng tiếng Việt. Dùng <b>Microsoft Edge</b> (có sẵn giọng Hoài My / Nam Minh) hoặc thêm giọng trong Cài đặt Windows › Thời gian &amp; ngôn ngữ › Giọng nói.
                </p>
              ) : null}
              <div className="space-y-2">
                {langsWithVoices.map((l) => {
                  const options = voices.filter((v) => v.lang.toLowerCase().startsWith(l));
                  return (
                    <label key={l} className="block text-xs text-muted">
                      {LANG_LABEL[l]}
                      <select
                        value={saved?.[l] ?? ""}
                        disabled={!options.length}
                        onChange={(e) => {
                          setPrefs({ listenVoices: { ...(saved ?? {}), [l]: e.target.value } });
                          window.setTimeout(() => engine.current?.restart(), 0);
                        }}
                        className="mt-0.5 w-full rounded-lg border border-border bg-bg-elevated px-2 py-1.5 text-sm text-text disabled:opacity-60"
                      >
                        <option value="">{options.length ? "Tự chọn giọng tốt nhất" : "Chưa có giọng cho ngôn ngữ này"}</option>
                        {options.map((v) => (
                          <option key={v.voiceURI} value={v.voiceURI}>
                            {v.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  );
                })}
              </div>

              <div className="mt-4 space-y-3">
                <Switch checked={autoNext} onChange={(v) => setPrefs({ listenAutoNext: v })} label="Tự chuyển sang bài tiếp theo" hint="Nghe liên tục không cần chạm vào máy" />
                <Switch checked={autoComplete} onChange={(v) => setPrefs({ listenAutoComplete: v })} label="Đánh dấu “đã học” khi nghe hết bài" hint="Tắt: bạn tự đánh dấu như bình thường" />
                <Switch checked={keepAwake} onChange={(v) => setPrefs({ listenKeepAwake: v })} label="Giữ màn hình sáng khi đang nghe" hint="Điện thoại khóa màn hình sẽ dừng đọc" />
              </div>

              <label className="mt-4 block text-xs font-semibold text-muted uppercase">
                Hẹn giờ tắt
                <select value={sleepMin} onChange={(e) => (setSleepMin(Number(e.target.value)), setSleepLeft(null))} className="mt-1 w-full rounded-lg border border-border bg-bg-elevated px-2 py-1.5 text-sm font-normal text-text normal-case">
                  {SLEEP.map((m) => (
                    <option key={m} value={m}>
                      {m ? `Sau ${m} phút` : "Không hẹn giờ"}
                    </option>
                  ))}
                </select>
              </label>
              <p className="mt-3 text-[11px] leading-relaxed text-muted">Mã code, sơ đồ, câu hỏi trắc nghiệm và lời giải không được đọc. Bấm vào một đoạn trong bài để nghe tiếp từ đó.</p>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>

        <button type="button" onClick={onClose} className="flex size-9 items-center justify-center rounded-xl text-muted hover:bg-surface-2 hover:text-text" aria-label="Đóng trình nghe">
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}

function Switch({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 text-sm">
      <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={cn("relative mt-0.5 h-5 w-9 shrink-0 rounded-full transition", checked ? "bg-accent" : "bg-surface-3")}>
        <span className={cn("absolute top-0.5 size-4 rounded-full bg-white shadow transition-all", checked ? "left-4.5" : "left-0.5")} />
      </button>
      <span>
        {label}
        {hint ? <span className="block text-xs text-muted">{hint}</span> : null}
      </span>
    </label>
  );
}
