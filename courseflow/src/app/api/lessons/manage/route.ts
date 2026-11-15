// Local Mode: delete lessons and change their order in one module.
//   POST { course, moduleId, order: [lessonId…], remove: [lessonId…], apply }
//     apply=false → preview (which files get renamed, which links are fixed, what is deleted)
//     apply=true  → do it, then re-scan the course so the web shows the new order at once
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { EditError } from "@/lib/content/editor";
import { runLessonOp } from "@/lib/content/lesson-ops";
import { localEditingEnabled } from "@/lib/content/repository";

export const dynamic = "force-dynamic";

const body = z.object({
  course: z.string().min(1).max(300),
  moduleId: z.string().min(1).max(300),
  order: z.array(z.string().min(1).max(400)).max(3000),
  remove: z.array(z.string().min(1).max(400)).max(3000),
  apply: z.boolean(),
});

export async function POST(req: NextRequest) {
  if (!localEditingEnabled()) return NextResponse.json({ error: "Chỉ dùng ở Local Mode" }, { status: 403 });
  // A page on another site must not be able to rename or delete files through the visitor's browser.
  const origin = req.headers.get("origin");
  if (origin) {
    let sameHost = false;
    try {
      sameHost = new URL(origin).host === req.headers.get("host");
    } catch {
      sameHost = false;
    }
    if (!sameHost) return NextResponse.json({ error: "Yêu cầu từ trang khác bị từ chối" }, { status: 403 });
  }
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ" }, { status: 400 });
  try {
    return NextResponse.json(await runLessonOp(parsed.data));
  } catch (e) {
    if (e instanceof EditError) return NextResponse.json({ error: e.message }, { status: e.status });
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
