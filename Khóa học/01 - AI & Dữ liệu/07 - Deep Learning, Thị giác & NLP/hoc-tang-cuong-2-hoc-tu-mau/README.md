# Học tăng cường 2: Học từ mẫu

Monte Carlo, học sai khác thời gian (TD), Sarsa, Q-learning, Expected Sarsa, lập kế hoạch với mô hình và Dyna. Khóa gồm 3 module, 15 bài (kèm 3 bài ôn tập).

## Mục tiêu

- Ước lượng hàm giá trị bằng Monte Carlo, kể cả off-policy với importance sampling
- Giải thích và cài đặt TD(0), Sarsa, Q-learning, Expected Sarsa
- Kết hợp học và lập kế hoạch bằng kiến trúc Dyna
- Chọn thuật toán phù hợp theo tính chất on-policy, off-policy và chi phí mẫu

## Kiến thức cần có

- Học tăng cường 1 (MDP, hàm giá trị, Bellman) và Python cơ bản

## Nội dung

### Module 1: Phương pháp Monte Carlo

Dự đoán, điều khiển, khám phá và off-policy.

- [Monte Carlo là gì và khác quy hoạch động](./01-monte-carlo/01-monte-carlo-la-gi-va-khac-quy-hoach-dong.md)
- [Dự đoán Monte Carlo: first-visit và every-visit](./01-monte-carlo/02-du-doan-monte-carlo-first-visit-va-every-visit.md)
- [Điều khiển Monte Carlo: exploring starts và chính sách epsilon-soft](./01-monte-carlo/03-dieu-khien-monte-carlo-exploring-starts-va-chinh.md)
- [Off-policy và importance sampling](./01-monte-carlo/04-off-policy-va-importance-sampling.md)
- [Ôn tập: Phương pháp Monte Carlo](./01-monte-carlo/05-on-tap-phuong-phap-monte-carlo.md)

### Module 2: Học sai khác thời gian

TD cho dự đoán và điều khiển: Sarsa, Q-learning, Expected Sarsa.

- [TD(0) và lợi thế so với Monte Carlo, quy hoạch động](./02-temporal-difference/01-td-0-va-loi-the-so-voi-monte-carlo-quy-hoach-dong.md)
- [Sarsa: điều khiển on-policy](./02-temporal-difference/02-sarsa-dieu-khien-on-policy.md)
- [Q-learning: điều khiển off-policy](./02-temporal-difference/03-q-learning-dieu-khien-off-policy.md)
- [Expected Sarsa](./02-temporal-difference/04-expected-sarsa.md)
- [Ôn tập: Học sai khác thời gian](./02-temporal-difference/05-on-tap-hoc-sai-khac-thoi-gian.md)

### Module 3: Mô hình, lập kế hoạch và Dyna

Mô hình môi trường, Dyna-Q, mô hình sai và Dyna-Q+.

- [Mô hình là gì: mô hình mẫu và mô hình phân phối](./03-lap-ke-hoach-dyna/01-mo-hinh-la-gi-mo-hinh-mau-va-mo-hinh-phan-phoi.md)
- [Lập kế hoạch và kiến trúc Dyna](./03-lap-ke-hoach-dyna/02-lap-ke-hoach-va-kien-truc-dyna.md)
- [Khi mô hình sai: Dyna-Q+](./03-lap-ke-hoach-dyna/03-khi-mo-hinh-sai-dyna-q.md)
- [Thực hành: Sarsa, Q-learning và Dyna-Q trên gridworld](./03-lap-ke-hoach-dyna/04-thuc-hanh-sarsa-q-learning-va-dyna-q-tren-gridworld.md)
- [Ôn tập: Mô hình, lập kế hoạch và Dyna](./03-lap-ke-hoach-dyna/05-on-tap-mo-hinh-lap-ke-hoach-va-dyna.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi của học viên chuyên ngành Reinforcement Learning của Đại học Alberta; giáo trình tham chiếu là Sutton và Barto.
- Công thức dạng ảnh trong bản ghi được viết lại theo ký hiệu chuẩn.
- Bài thực hành gridworld được viết thêm theo bài tập lập trình của khóa.
