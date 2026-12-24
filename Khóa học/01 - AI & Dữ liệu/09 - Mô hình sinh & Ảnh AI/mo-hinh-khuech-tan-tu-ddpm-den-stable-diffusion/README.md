# Mô hình khuếch tán: từ DDPM đến Stable Diffusion

Quá trình khuếch tán tiến và ngược, hàm mất mát, lấy mẫu, mạng khử nhiễu, đánh giá chất lượng và Stable Diffusion. Khóa gồm 2 module, 11 bài (kèm 2 bài ôn tập).

## Mục tiêu

- Giải thích quá trình khuếch tán tiến, khuếch tán ngược và công thức lấy mẫu trực tiếp x_t
- Viết hàm mất mát đơn giản hóa và thuật toán huấn luyện, lấy mẫu của DDPM
- Mô tả mạng khử nhiễu, mã hóa bước thời gian và đánh giá bằng FID
- Giải thích Stable Diffusion và điều khiển sinh ảnh bằng văn bản

## Kiến thức cần có

- xác suất cơ bản, mạng nơ-ron và Python

## Nội dung

### Module 1: Nền tảng mô hình khuếch tán

Ý tưởng, khuếch tán tiến, khuếch tán ngược, hàm mất mát và lấy mẫu.

- [Mô hình khuếch tán hoạt động thế nào](./01-nen-tang-khuech-tan/01-mo-hinh-khuech-tan-hoat-dong-the-nao.md)
- [Quá trình khuếch tán tiến](./01-nen-tang-khuech-tan/02-qua-trinh-khuech-tan-tien.md)
- [Quá trình khuếch tán ngược](./01-nen-tang-khuech-tan/03-qua-trinh-khuech-tan-nguoc.md)
- [Huấn luyện mô hình: hàm mất mát đơn giản hóa](./01-nen-tang-khuech-tan/04-huan-luyen-mo-hinh-ham-mat-mat-don-gian-hoa.md)
- [Lấy mẫu với DDPM và DDIM](./01-nen-tang-khuech-tan/05-lay-mau-voi-ddpm-va-ddim.md)
- [Ôn tập: Nền tảng mô hình khuếch tán](./01-nen-tang-khuech-tan/06-on-tap-nen-tang-mo-hinh-khuech-tan.md)

### Module 2: Mạng khử nhiễu, đánh giá và Stable Diffusion

Kiến trúc U-Net, mã hóa thời gian, đánh giá, không gian ẩn và điều kiện văn bản.

- [Mạng khử nhiễu và mã hóa bước thời gian](./02-cai-tien-va-ung-dung/01-mang-khu-nhieu-va-ma-hoa-buoc-thoi-gian.md)
- [Đánh giá chất lượng ảnh sinh: FID, Inception Score và nội suy](./02-cai-tien-va-ung-dung/02-danh-gia-chat-luong-anh-sinh-fid-inception-score-va.md)
- [Stable Diffusion: khuếch tán trong không gian ẩn](./02-cai-tien-va-ung-dung/03-stable-diffusion-khuech-tan-trong-khong-gian-an.md)
- [Sinh ảnh theo văn bản và classifier-free guidance](./02-cai-tien-va-ung-dung/04-sinh-anh-theo-van-ban-va-classifier-free-guidance.md)
- [Ôn tập: Mạng khử nhiễu, đánh giá và Stable Diffusion](./02-cai-tien-va-ung-dung/05-on-tap-mang-khu-nhieu-danh-gia-va-stable-diffusion.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi của học viên và bài báo DDPM của Ho, Jain và Abbeel.
- Phần điều khiển sinh ảnh và lấy mẫu nhanh được viết thêm vì bản ghi chỉ nhắc sơ lược.
- Mã Python là mã minh họa theo PyTorch.
