# Segment Anything: SAM và SAM 2 cho phân đoạn ảnh và video

Mô hình nền tảng cho phân đoạn: gợi ý bằng điểm, hộp và mask, kiến trúc, dữ liệu, SAM 2 với bộ nhớ cho video và thực hành gán nhãn. Khóa gồm 2 module, 7 bài (kèm 2 bài ôn tập).

## Mục tiêu

- Giải thích phân đoạn theo gợi ý và ba thành phần kiến trúc của SAM
- Dùng SAM tạo mask tự động, theo điểm và theo bounding box
- Giải thích cách SAM 2 dùng bộ nhớ để theo dõi đối tượng trong video
- Thiết kế quy trình gán nhãn có SAM hỗ trợ và đánh giá chất lượng mask

## Kiến thức cần có

- Python, mạng nơ-ron cơ bản và khái niệm phân đoạn ảnh

## Nội dung

### Module 1: SAM: phân đoạn theo gợi ý

Mô hình nền tảng, kiến trúc, dữ liệu và cách dùng.

- [SAM là gì: mô hình nền tảng cho phân đoạn](./01-sam/01-sam-la-gi-mo-hinh-nen-tang-cho-phan-doan.md)
- [Dùng SAM: tạo mask tự động, theo điểm và theo hộp](./01-sam/02-dung-sam-tao-mask-tu-dong-theo-diem-va-theo-hop.md)
- [Ôn tập: SAM: phân đoạn theo gợi ý](./01-sam/03-on-tap-sam-phan-doan-theo-goi-y.md)

### Module 2: SAM 2 và video

Bộ nhớ cho video, kiến trúc, triển khai và gán nhãn.

- [SAM 2: những điểm mới so với SAM](./02-sam2/01-sam-2-nhung-diem-moi-so-voi-sam.md)
- [Kiến trúc bộ nhớ và triển khai SAM 2](./02-sam2/02-kien-truc-bo-nho-va-trien-khai-sam-2.md)
- [Quy trình gán nhãn dữ liệu với SAM](./02-sam2/03-quy-trinh-gan-nhan-du-lieu-voi-sam.md)
- [Ôn tập: SAM 2 và video](./02-sam2/04-on-tap-sam-2-va-video.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bốn bài ghi của học viên về Segment Anything.
- Bản ghi gọi mô hình video là "SAMHU" và kèm mã không tồn tại; khóa đã sửa thành SAM 2 với API thật của kho facebookresearch/sam2.
- Bài thực hành gán nhãn được viết thêm để khóa có phần vận dụng.
