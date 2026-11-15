# Chế độ cho người lười: nghe bài, bốc khóa ngẫu nhiên, lộ trình

Ba tính năng cho lúc không muốn tự quyết định hay không muốn nhìn màn hình.

## 1. Nghe bài học (`L` hoặc nút “Nghe” trên thanh đầu bài)

Máy đọc to bài đang mở bằng giọng đọc có sẵn của trình duyệt (Web Speech API), nên không cần cài thêm gì, không gửi nội dung đi đâu. Dùng **Microsoft Edge** trên Windows sẽ có giọng tiếng Việt tự nhiên (Hoài My, Nam Minh).

- **Đọc gì:** tiêu đề, đoạn văn, danh sách, lưu ý, từng hàng của bảng. **Không đọc:** mã code, sơ đồ, công thức (đọc “công thức”), câu hỏi trắc nghiệm, lời giải ẩn, chú thích cuối trang, cột phiên âm (Pinyin, Romaji…) trong bảng.
- **Đa ngôn ngữ:** chữ Hán đọc bằng giọng Trung, kana bằng giọng Nhật, Hangul bằng giọng Hàn, Cyrillic bằng giọng Nga, câu tiếng Anh dài trong bài tiếng Việt bằng giọng Anh. Mỗi ngôn ngữ chọn được giọng riêng.
- **Điều khiển:** phát/tạm dừng (`Space`), đoạn trước/sau (`Shift + ←/→`), đổi tốc độ 0,6–2x, bấm vào một đoạn trong bài để nghe tiếp từ đó. Đoạn đang đọc được tô sáng và tự cuộn vào tầm nhìn.
- **Tự chuyển bài:** hết bài thì sang bài kế tiếp và đọc tiếp (tắt được). Nghe liên tục qua cả khóa mà không cần chạm vào máy.
- **Hẹn giờ tắt:** 15 / 30 / 45 / 60 phút, để nghe trước khi ngủ.
- **Giữ màn hình sáng** khi đang nghe (điện thoại khóa màn hình sẽ dừng đọc).
- **Tiến độ:** thời gian nghe được tính vào thời gian học. Bài **không** tự đánh dấu “đã học” khi nghe hết, trừ khi bạn bật tuỳ chọn “Đánh dấu đã học khi nghe hết bài”.

Giới hạn: giọng đọc phụ thuộc máy. Máy không có giọng tiếng Việt thì bộ phát hiện cảnh báo và gợi ý dùng Edge. Trình duyệt trên điện thoại thường dừng đọc khi tắt màn hình.

## 2. Chọn giúp tôi một khóa (`/random`)

Một nút bốc ngẫu nhiên một khóa trong cả kho (hoặc trong các lĩnh vực / chuyên ngành bạn chọn), rồi “Học luôn” hoặc “Nghe luôn”.

- Mặc định chỉ bốc **khóa chưa học**; đổi sang “Đang học dở” hoặc “Bất kỳ”. Khóa đã học xong không bao giờ bị bốc lại.
- Không bao giờ bốc khóa chưa hoàn thiện, quá ngắn (< 3 bài) hoặc không có bài.
- Tuỳ chọn “Chỉ khóa có câu hỏi ôn tập”.
- Tránh lặp lại 6 khóa vừa bốc. Khóa đã mở thì nút là “Học tiếp” và vào đúng bài đang dở.
- Đường tắt: `/random?auto=1` (bốc ngay), `/random?domain=<id lĩnh vực>&auto=1`. Có nút ở trang chủ, trang Lộ trình và trang Khám phá.

## 3. Lộ trình theo lĩnh vực (`/roadmap`, `/roadmap/<id lĩnh vực>`)

Mỗi lĩnh vực có một sơ đồ cho biết học gì trước:

1. **Lộ trình tuyển chọn** (nếu có): danh sách khóa theo đúng thứ tự, kèm ghi chú vì sao xếp ở đó. Hiện có *Quant Engineer — 24 khóa* (lấy từ `00-THU-TU-HOC-QUANT-ENGINEER.md`).
2. **Chuỗi chuyên ngành**: nên học chuyên ngành nào trước (đánh số, có mũi tên, tô màu theo tiến độ).
3. **Sơ đồ từng chuyên ngành**: các cột giai đoạn nối bằng mũi tên. Chuyên ngành có thư mục trình độ (ngôn ngữ: Sơ cấp → Trung cấp → Cao cấp) dùng đúng các thư mục đó làm giai đoạn; chuyên ngành khác chia **Nhập môn → Nền tảng → Trung cấp & thực hành → Nâng cao** theo từ khóa trong tên khóa (“for beginners”, “advanced”, “build…”, “project”…); “Beginner to Pro” được coi là nền tảng trọn gói.
4. Có chế độ **Danh sách** (bảng) thay cho sơ đồ, và nút **Khóa tiếp theo theo lộ trình**: ưu tiên khóa đang học dở, rồi khóa đầu tiên chưa học.

Cách xếp tự động chỉ là **gợi ý**. Muốn chính xác hơn, sửa `manifests/_roadmap.yaml` (đọc lại mỗi lần mở trang, không cần quét):

```yaml
domains:
  06-ngon-ngu:
    note: "Câu mô tả hiện dưới tiêu đề lĩnh vực."
    trackOrder: [Tiếng Anh, Tiếng Trung, Tiếng Nhật]   # tên chuyên ngành, không phân biệt dấu/hoa thường
paths:
  - id: ten-lo-trinh
    title: "Tên lộ trình"
    domain: 06-ngon-ngu            # lĩnh vực nơi lộ trình hiện ra
    steps:
      - slug: slug-khoa-hoc-1
        note: "Vì sao học khóa này trước"
      - slug: slug-khoa-hoc-2
```

Slug của khóa là phần cuối của địa chỉ `/courses/<slug>`. Slug nào không có trong catalog sẽ được báo trên trang lộ trình.
