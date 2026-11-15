"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowDown, ArrowRight, ArrowUp, Check, GripVertical, Loader2, RotateCcw, Trash2, TriangleAlert, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { LessonOpPlan, LessonOpResult } from "@/lib/content/lesson-ops";
import { cn } from "@/lib/utils";

interface Item {
  id: string;
  title: string;
}

type Preview =
  | { state: "closed" }
  | { state: "loading" }
  | { state: "ready"; plan: LessonOpPlan }
  | { state: "applying"; plan: LessonOpPlan }
  | { state: "done"; result: LessonOpResult }
  | { state: "error"; message: string };

/** Local Mode: re-order and delete the lessons of one module. File names are renumbered by the server (02 → 05, delete 03 → gap closed). */
export function ManageModule({ courseSlug, moduleId, lessons }: { courseSlug: string; moduleId: string; lessons: Item[] }) {
  const router = useRouter();
  const initial = useMemo(() => lessons.map((l) => l.id), [lessons]);
  const byId = useMemo(() => new Map(lessons.map((l) => [l.id, l])), [lessons]);
  const [order, setOrder] = useState<string[]>(initial);
  const [removed, setRemoved] = useState<string[]>([]);
  const [drag, setDrag] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const [preview, setPreview] = useState<Preview>({ state: "closed" });

  const keptNow = initial.filter((id) => !removed.includes(id));
  const moved = order.some((id, i) => id !== keptNow[i]);
  const dirty = moved || removed.length > 0;

  const move = (from: number, to: number) =>
    setOrder((o) => {
      const n = [...o];
      const [x] = n.splice(from, 1);
      n.splice(Math.max(0, Math.min(n.length, to)), 0, x);
      return n;
    });
  const remove = (id: string) => {
    setOrder((o) => o.filter((x) => x !== id));
    setRemoved((r) => [...r, id]);
  };
  const restore = (id: string) => {
    setRemoved((r) => r.filter((x) => x !== id));
    setOrder((o) => {
      const n = [...o];
      n.splice(Math.min(initial.indexOf(id), n.length), 0, id);
      return n;
    });
  };
  const reset = () => {
    setOrder(initial);
    setRemoved([]);
  };

  async function call(apply: boolean): Promise<LessonOpResult> {
    const r = await fetch("/api/lessons/manage", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ course: courseSlug, moduleId, order, remove: removed, apply }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error ?? "Không thực hiện được");
    return j as LessonOpResult;
  }

  async function openPreview() {
    setPreview({ state: "loading" });
    try {
      const r = await call(false);
      setPreview({ state: "ready", plan: r.plan });
    } catch (e) {
      setPreview({ state: "error", message: (e as Error).message });
    }
  }

  async function apply(plan: LessonOpPlan) {
    setPreview({ state: "applying", plan });
    try {
      const r = await call(true);
      setPreview({ state: "done", result: r });
    } catch (e) {
      setPreview({ state: "error", message: (e as Error).message });
    }
  }

  function close() {
    const wasDone = preview.state === "done";
    setPreview({ state: "closed" });
    if (wasDone) router.refresh();
  }

  const btn = "grid size-7 place-items-center rounded-md text-muted hover:bg-surface-2 hover:text-text disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="border-t border-border bg-bg-elevated/60">
      <ul className="py-1">
        {order.map((id, i) => {
          const l = byId.get(id)!;
          return (
            <li
              key={id}
              draggable
              onDragStart={() => setDrag(id)}
              onDragEnd={() => {
                setDrag(null);
                setOver(null);
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(id);
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (drag && drag !== id) move(order.indexOf(drag), order.indexOf(id));
                setDrag(null);
                setOver(null);
              }}
              className={cn("flex items-center gap-2 px-4 py-1 text-sm", over === id && drag !== id && "bg-accent/10", drag === id && "opacity-40")}
            >
              <GripVertical className="size-4 shrink-0 cursor-grab text-muted" aria-hidden />
              <input
                key={`${id}-${i}`}
                type="number"
                min={1}
                max={order.length}
                defaultValue={i + 1}
                aria-label={`Vị trí của bài ${l.title}`}
                className="w-14 rounded-md border border-border bg-bg px-1.5 py-1 text-center text-xs tabular-nums"
                onKeyDown={(e) => {
                  if (e.key === "Enter") (e.target as HTMLInputElement).blur();
                }}
                onBlur={(e) => {
                  const v = Number(e.target.value);
                  if (Number.isInteger(v) && v >= 1 && v <= order.length && v - 1 !== i) move(i, v - 1);
                  else e.target.value = String(i + 1);
                }}
              />
              <span className="min-w-0 flex-1 truncate">{l.title}</span>
              <button type="button" className={btn} disabled={i === 0} onClick={() => move(i, i - 1)} aria-label={`Đưa bài ${l.title} lên`}>
                <ArrowUp className="size-4" />
              </button>
              <button type="button" className={btn} disabled={i === order.length - 1} onClick={() => move(i, i + 1)} aria-label={`Đưa bài ${l.title} xuống`}>
                <ArrowDown className="size-4" />
              </button>
              <button type="button" className={cn(btn, "hover:bg-danger-soft hover:text-danger")} onClick={() => remove(id)} aria-label={`Xóa bài ${l.title}`}>
                <Trash2 className="size-4" />
              </button>
            </li>
          );
        })}
      </ul>

      {removed.length ? (
        <div className="border-t border-dashed border-danger/30 bg-danger-soft/40 px-4 py-2">
          <p className="mb-1 text-xs font-semibold text-danger">Sẽ xóa ({removed.length})</p>
          <ul className="space-y-0.5">
            {removed.map((id) => (
              <li key={id} className="flex items-center gap-2 text-sm text-text-2">
                <span className="min-w-0 flex-1 truncate line-through">{byId.get(id)?.title}</span>
                <button type="button" onClick={() => restore(id)} className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs text-accent hover:bg-surface-2">
                  <RotateCcw className="size-3" /> Hoàn lại
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-2 border-t border-border px-4 py-2">
        <p className="min-w-0 flex-1 text-xs text-muted">
          {dirty ? "Có thay đổi chưa áp dụng. Chưa file nào bị đổi cho đến khi bạn bấm “Xem trước & áp dụng”." : "Kéo thả, gõ số vị trí hoặc dùng mũi tên để đổi thứ tự; thùng rác để xóa bài."}
        </p>
        {dirty ? (
          <>
            <button type="button" onClick={reset} className="rounded-lg border border-border px-3 py-1.5 text-xs">Hủy thay đổi</button>
            <button type="button" onClick={openPreview} className="rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent-hover dark:text-bg">
              Xem trước &amp; áp dụng
            </button>
          </>
        ) : null}
      </div>

      <Dialog.Root open={preview.state !== "closed"} onOpenChange={(o) => !o && preview.state !== "applying" && close()}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 flex max-h-[85vh] w-[min(40rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col rounded-2xl border border-border bg-surface p-5 shadow-pop" aria-describedby={undefined}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <Dialog.Title className="font-semibold">
                {preview.state === "done" ? "Đã áp dụng" : preview.state === "error" ? "Không thực hiện được" : "Xem trước thay đổi trên đĩa"}
              </Dialog.Title>
              {preview.state !== "applying" ? (
                <Dialog.Close aria-label="Đóng"><X className="size-5" /></Dialog.Close>
              ) : null}
            </div>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto text-sm">
              {preview.state === "loading" ? <p className="flex items-center gap-2 text-muted"><Loader2 className="size-4 animate-spin" /> Đang tính thay đổi…</p> : null}
              {preview.state === "error" ? <p className="rounded-lg bg-danger-soft px-3 py-2 text-danger">{preview.message}</p> : null}
              {preview.state === "ready" || preview.state === "applying" ? <PlanView plan={preview.plan} /> : null}
              {preview.state === "done" ? <DoneView result={preview.result} /> : null}
            </div>
            <div className="mt-4 flex justify-end gap-2">
              {preview.state === "ready" || preview.state === "applying" ? (
                <>
                  <button type="button" disabled={preview.state === "applying"} onClick={close} className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-50">Hủy</button>
                  <button
                    type="button"
                    disabled={preview.state === "applying" || preview.plan.nothingToDo}
                    onClick={() => apply(preview.plan)}
                    className={cn("inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-50", preview.plan.removed.length ? "bg-danger" : "bg-accent dark:text-bg")}
                  >
                    {preview.state === "applying" ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}
                    {preview.state === "applying" ? "Đang áp dụng…" : preview.plan.removed.length ? "Áp dụng và xóa bài" : "Áp dụng"}
                  </button>
                </>
              ) : (
                <button type="button" onClick={close} className="rounded-lg border border-border px-4 py-2 text-sm">Đóng</button>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

function PlanView({ plan }: { plan: LessonOpPlan }) {
  return (
    <>
      <p className="text-text-2">
        Module <b>{plan.moduleTitle}</b>: giữ {plan.kept} bài{plan.removed.length ? `, xóa ${plan.removed.length} bài` : ""}.
      </p>
      {plan.nothingToDo ? <p className="text-muted">Không có file nào cần đổi.</p> : null}
      {plan.removed.length ? (
        <section>
          <h3 className="mb-1 font-semibold text-danger">Bài sẽ bị xóa (chuyển vào thùng rác, khôi phục được)</h3>
          <ul className="space-y-0.5">
            {plan.removed.map((r) => (
              <li key={r.id} className="flex flex-wrap gap-x-2"><code className="rounded bg-surface-2 px-1.5 text-xs">{r.file}</code><span className="text-text-2">{r.title}</span></li>
            ))}
          </ul>
        </section>
      ) : null}
      {plan.renames.length ? (
        <section>
          <h3 className="mb-1 font-semibold">File sẽ đổi tên ({plan.renames.length})</h3>
          <ul className="space-y-0.5">
            {plan.renames.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-x-2 text-xs">
                <code className="rounded bg-surface-2 px-1.5 py-0.5">{r.from}</code>
                <ArrowRight className="size-3 text-muted" />
                <code className="rounded bg-accent/10 px-1.5 py-0.5 text-accent">{r.to}</code>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <ul className="list-disc space-y-0.5 pl-5 text-text-2">
        {plan.orderEdits ? <li>{plan.orderEdits} file được cập nhật dòng <code>order:</code> ở đầu file.</li> : null}
        {plan.linkFixes.length ? <li>{plan.linkFixes.reduce((s, x) => s + x.count, 0)} liên kết trong {plan.linkFixes.length} file được tự sửa theo tên mới.</li> : null}
        {plan.idPins ? <li>{plan.idPins} bài chưa có <code>id:</code> sẽ được ghi <code>courseflow_id:</code> để giữ tiến độ học.</li> : null}
        <li>Bản gốc của mọi file bị sửa được sao lưu trước trong <code>.data/backups</code>.</li>
      </ul>
      {plan.warnings.map((w, i) => (
        <p key={i} className="flex gap-2 rounded-lg bg-amber-soft px-3 py-2 text-amber"><TriangleAlert className="mt-0.5 size-4 shrink-0" />{w}</p>
      ))}
      {plan.brokenLinks.length ? (
        <details className="text-xs text-muted">
          <summary className="cursor-pointer">File còn liên kết tới bài bị xóa ({plan.brokenLinks.length})</summary>
          <ul className="mt-1 space-y-0.5">{plan.brokenLinks.map((b, i) => <li key={i}><code>{b.file}</code> → <code>{b.target}</code></li>)}</ul>
        </details>
      ) : null}
    </>
  );
}

function DoneView({ result }: { result: LessonOpResult }) {
  const p = result.plan;
  return (
    <>
      <p className="flex items-center gap-2 text-success"><Check className="size-4" /> Đã {p.removed.length ? "xóa bài và " : ""}cập nhật thứ tự. Trang đã đồng bộ lại với thư mục.</p>
      <ul className="list-disc space-y-0.5 pl-5 text-text-2">
        {p.renames.length ? <li>{p.renames.length} file đã đổi tên.</li> : null}
        {p.removed.length ? <li>{p.removed.length} bài đã chuyển vào thùng rác{result.trashDir ? <>: <code className="text-xs break-all">{result.trashDir}</code></> : null}.</li> : null}
        {result.scan ? <li>Khóa học hiện có {result.scan.modules} module, {result.scan.lessons} bài.</li> : null}
        {result.journal ? <li>Nhật ký thay đổi: <code className="text-xs break-all">{result.journal}</code></li> : null}
      </ul>
      {result.scanError ? <p className="rounded-lg bg-danger-soft px-3 py-2 text-danger">File đã đổi xong nhưng chưa đồng bộ được trang: {result.scanError}. Bấm “Đồng bộ khóa”.</p> : null}
    </>
  );
}
