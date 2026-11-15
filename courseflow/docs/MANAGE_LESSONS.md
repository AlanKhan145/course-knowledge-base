# Xóa bài và đổi thứ tự bài trên web

Chỉ có ở **Local Mode**. Với `COURSEFLOW_MODE=public` nút bị ẩn và API trả 403.

## Cách dùng

1. Mở trang khóa học (`/courses/<khóa>`), bấm **Sắp xếp & xóa bài**.
2. Mở một module. Mỗi bài có:
   - tay nắm để **kéo thả**;
   - ô **số vị trí**: gõ `5` rồi Enter để đưa bài đó xuống vị trí 5 (02 → 05);
   - mũi tên lên/xuống;
   - thùng rác: đánh dấu xóa (có nút **Hoàn lại** cho tới khi áp dụng).
3. Bấm **Xem trước & áp dụng**. Hộp thoại liệt kê chính xác file nào đổi tên, bài nào bị xóa, bao nhiêu liên kết được sửa, và cảnh báo nếu file khác còn liên kết tới bài sắp xóa. Chưa file nào bị đổi cho tới khi bạn bấm **Áp dụng**.

## Điều gì xảy ra trên đĩa

Với **một module** (các bài trong cùng thư mục):

| Việc | Cách làm |
|---|---|
| Đánh số lại | Bài còn lại được đánh số 01, 02, 03… theo thứ tự mới. Giữ nguyên dấu nối và độ rộng số (`01-` giữ `01-`, vượt 99 bài thì thành 3 chữ số). Xóa 03 thì 04 thành 03, 05 thành 04… |
| `order:` | Dòng `order:` ở đầu file được đặt bằng vị trí mới (catalog xếp theo `order:` trước tên file). Nếu module có file chưa có `order:` hoặc tên không có số, mọi file đều được ghi `order:` để thứ tự không lẫn. |
| Liên kết | Liên kết Markdown tương đối tới file đã đổi tên (trong prerequisites, “Bài trước”, README module, `COURSE-MAP.md`…) được viết lại theo tên mới, giữ `./` và `#mục`. |
| Tiến độ học | Bài có `id:` giữ nguyên id. Bài chưa có `id:` được ghi thêm `courseflow_id:` (id cũ) trước khi đổi tên, nên tiến độ, bookmark và ghi chú vẫn theo bài. Địa chỉ URL của bài đổi theo tên file mới. |
| Xóa | File được **chuyển** vào `.data/trash/<thời gian>/…`, không xóa hẳn. |
| An toàn | Bản gốc của mọi file bị sửa được chép vào `.data/backups/` trước. Đổi tên hai bước (qua tên tạm) nên 02 → 05 không bao giờ ghi đè file khác; lỗi giữa chừng thì mọi file được trả về chỗ cũ. Nhật ký mỗi lần ở `.data/ops/`. |
| Đồng bộ | Sau khi xong, khóa được quét lại, trang hiện thứ tự mới ngay (không cần “Đồng bộ khóa”). |

## Giới hạn

- Chỉ đổi thứ tự trong **một module**, không chuyển bài sang module khác.
- Module có bài nằm trong thư mục con: chỉ xóa được.
- File có tên không bắt đầu bằng số (ví dụ `UD123-S01-L02-…`) không bị đổi tên; thứ tự của chúng dựa vào `order:`.
- Chưa có nút Hoàn tác: muốn lấy lại thì chép file từ `.data/trash/` hoặc `.data/backups/`.
- Liên kết tới bài đã xóa không tự sửa (không biết trỏ đi đâu); hộp thoại xem trước báo trước các file bị ảnh hưởng.

## API

`POST /api/lessons/manage` với `{ course, moduleId, order: [idBài…], remove: [idBài…], apply: false|true }`. `apply:false` chỉ trả kế hoạch. Yêu cầu từ trang khác (header `Origin` lệch `Host`) bị từ chối.

Mã nguồn: `src/lib/content/lesson-ops.ts`, giao diện `src/features/courses/ManageModule.tsx`. Test: `tests/unit/lesson-ops.test.ts` (áp dụng thật trên thư viện tạm) và `tests/e2e/manage.spec.ts` (chỉ xem trước, không đổi file thật).
