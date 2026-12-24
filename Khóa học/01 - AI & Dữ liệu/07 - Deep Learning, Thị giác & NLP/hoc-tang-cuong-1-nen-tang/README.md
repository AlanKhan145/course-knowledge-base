# Học tăng cường 1: Nền tảng

Bandit, khám phá và khai thác, quá trình quyết định Markov, hàm giá trị, phương trình Bellman và quy hoạch động. Khóa gồm 4 module, 17 bài (kèm 4 bài ôn tập).

## Mục tiêu

- Mô tả bài toán học tăng cường và phân biệt với học có giám sát
- Cân bằng khám phá và khai thác trong bài toán k-armed bandit
- Mô hình hóa bài toán thành MDP, viết và giải thích phương trình Bellman
- Áp dụng đánh giá chính sách, lặp chính sách và lặp giá trị

## Kiến thức cần có

- Python cơ bản, xác suất và kỳ vọng phổ thông

## Nội dung

### Module 1: Giới thiệu và bandit

Học tăng cường là gì, ước lượng giá trị hành động, khám phá và khai thác.

- [Học tăng cường là gì và vì sao cần](./01-gioi-thieu-va-bandit/01-hoc-tang-cuong-la-gi-va-vi-sao-can.md)
- [Các thành phần: tác nhân, môi trường, chính sách, phần thưởng](./01-gioi-thieu-va-bandit/02-cac-thanh-phan-tac-nhan-moi-truong-chinh-sach-phan.md)
- [Bài toán k-armed bandit và ước lượng giá trị hành động](./01-gioi-thieu-va-bandit/03-bai-toan-k-armed-bandit-va-uoc-luong-gia-tri-hanh.md)
- [Khám phá và khai thác: epsilon-greedy, khởi tạo lạc quan, UCB](./01-gioi-thieu-va-bandit/04-kham-pha-va-khai-thac-epsilon-greedy-khoi-tao-lac.md)
- [Ôn tập: Giới thiệu và bandit](./01-gioi-thieu-va-bandit/05-on-tap-gioi-thieu-va-bandit.md)

### Module 2: Quá trình quyết định Markov

MDP, mục tiêu, lợi tức và bài toán liên tục.

- [Quá trình quyết định Markov và mục tiêu học tăng cường](./02-mdp/01-qua-trinh-quyet-dinh-markov-va-muc-tieu-hoc-tang.md)
- [Bài toán theo tập và liên tục, lợi tức có chiết khấu](./02-mdp/02-bai-toan-theo-tap-va-lien-tuc-loi-tuc-co-chiet-khau.md)
- [Ôn tập: Quá trình quyết định Markov](./02-mdp/03-on-tap-qua-trinh-quyet-dinh-markov.md)

### Module 3: Hàm giá trị và phương trình Bellman

Chính sách, hàm giá trị, Bellman và tối ưu.

- [Chính sách và hàm giá trị](./03-ham-gia-tri-va-bellman/01-chinh-sach-va-ham-gia-tri.md)
- [Phương trình Bellman](./03-ham-gia-tri-va-bellman/02-phuong-trinh-bellman.md)
- [Chính sách và hàm giá trị tối ưu](./03-ham-gia-tri-va-bellman/03-chinh-sach-va-ham-gia-tri-toi-uu.md)
- [Ôn tập: Hàm giá trị và phương trình Bellman](./03-ham-gia-tri-va-bellman/04-on-tap-ham-gia-tri-va-phuong-trinh-bellman.md)

### Module 4: Quy hoạch động

Đánh giá chính sách, lặp chính sách và lặp giá trị.

- [Đánh giá chính sách (dự đoán)](./04-quy-hoach-dong/01-danh-gia-chinh-sach-du-doan.md)
- [Lặp chính sách (điều khiển)](./04-quy-hoach-dong/02-lap-chinh-sach-dieu-khien.md)
- [Lặp giá trị và lặp chính sách tổng quát](./04-quy-hoach-dong/03-lap-gia-tri-va-lap-chinh-sach-tong-quat.md)
- [Thực hành: bandit và quy hoạch động bằng Python](./04-quy-hoach-dong/04-thuc-hanh-bandit-va-quy-hoach-dong-bang-python.md)
- [Ôn tập: Quy hoạch động](./04-quy-hoach-dong/05-on-tap-quy-hoach-dong.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi của học viên chuyên ngành Reinforcement Learning của Đại học Alberta; giáo trình tham chiếu là Sutton và Barto.
- Công thức dạng ảnh trong bản ghi được viết lại theo ký hiệu chuẩn của Sutton và Barto.
- Bài thực hành bandit và quy hoạch động được viết thêm theo bài tập lập trình của khóa.
