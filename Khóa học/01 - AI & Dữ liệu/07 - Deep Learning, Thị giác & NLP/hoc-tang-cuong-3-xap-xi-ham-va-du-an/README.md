# Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án

Xấp xỉ hàm giá trị, mã hóa ô, mạng nơ-ron, điều khiển với xấp xỉ, phần thưởng trung bình, policy gradient, actor-critic và dự án hoàn chỉnh. Khóa gồm 5 module, 22 bài (kèm 5 bài ôn tập).

## Mục tiêu

- Ước lượng hàm giá trị bằng xấp xỉ tuyến tính và mạng nơ-ron
- Điều khiển với xấp xỉ hàm và công thức phần thưởng trung bình
- Giải thích định lý policy gradient và cài actor-critic
- Thiết kế, huấn luyện và đánh giá một hệ thống RL hoàn chỉnh

## Kiến thức cần có

- Học tăng cường 1 và 2, đại số tuyến tính, đạo hàm và NumPy

## Nội dung

### Module 1: Dự đoán với xấp xỉ hàm

Học có giám sát cho hàm giá trị, mục tiêu, TD tuyến tính và đặc trưng.

- [Ước lượng hàm giá trị bằng học có giám sát](./01-xap-xi-gia-tri/01-uoc-luong-ham-gia-tri-bang-hoc-co-giam-sat.md)
- [Mục tiêu dự đoán on-policy: sai số giá trị](./01-xap-xi-gia-tri/02-muc-tieu-du-doan-on-policy-sai-so-gia-tri.md)
- [Mục tiêu của TD và TD tuyến tính](./01-xap-xi-gia-tri/03-muc-tieu-cua-td-va-td-tuyen-tinh.md)
- [Phương pháp tuyến tính: coarse coding và tile coding](./01-xap-xi-gia-tri/04-phuong-phap-tuyen-tinh-coarse-coding-va-tile-coding.md)
- [Ôn tập: Dự đoán với xấp xỉ hàm](./01-xap-xi-gia-tri/05-on-tap-du-doan-voi-xap-xi-ham.md)

### Module 2: Mạng nơ-ron cho xấp xỉ

Kiến trúc và huấn luyện mạng nơ-ron trong học tăng cường.

- [Mạng nơ-ron để xấp xỉ hàm giá trị](./02-mang-no-ron/01-mang-no-ron-de-xap-xi-ham-gia-tri.md)
- [Huấn luyện mạng nơ-ron: lan truyền ngược và tối ưu](./02-mang-no-ron/02-huan-luyen-mang-no-ron-lan-truyen-nguoc-va-toi-uu.md)
- [Ôn tập: Mạng nơ-ron cho xấp xỉ](./02-mang-no-ron/03-on-tap-mang-no-ron-cho-xap-xi.md)

### Module 3: Điều khiển với xấp xỉ

Episodic Sarsa, khám phá và phần thưởng trung bình.

- [Điều khiển với xấp xỉ hàm và episodic Sarsa](./03-dieu-khien-voi-xap-xi/01-dieu-khien-voi-xap-xi-ham-va-episodic-sarsa.md)
- [Khám phá khi dùng xấp xỉ hàm](./03-dieu-khien-voi-xap-xi/02-kham-pha-khi-dung-xap-xi-ham.md)
- [Phần thưởng trung bình cho bài toán liên tục](./03-dieu-khien-voi-xap-xi/03-phan-thuong-trung-binh-cho-bai-toan-lien-tuc.md)
- [Ôn tập: Điều khiển với xấp xỉ](./03-dieu-khien-voi-xap-xi/04-on-tap-dieu-khien-voi-xap-xi.md)

### Module 4: Policy gradient và actor-critic

Học trực tiếp chính sách, định lý policy gradient và actor-critic.

- [Tham số hóa chính sách và mục tiêu học](./04-policy-gradient/01-tham-so-hoa-chinh-sach-va-muc-tieu-hoc.md)
- [Định lý policy gradient và ước lượng gradient](./04-policy-gradient/02-dinh-ly-policy-gradient-va-uoc-luong-gradient.md)
- [Actor-critic với phần thưởng trung bình](./04-policy-gradient/03-actor-critic-voi-phan-thuong-trung-binh.md)
- [Chính sách Gauss cho hành động liên tục](./04-policy-gradient/04-chinh-sach-gauss-cho-hanh-dong-lien-tuc.md)
- [Ôn tập: Policy gradient và actor-critic](./04-policy-gradient/05-on-tap-policy-gradient-va-actor-critic.md)

### Module 5: Dự án: hệ thống học tăng cường hoàn chỉnh

Từ mô tả bài toán đến chọn thuật toán, cài đặt và khảo sát tham số.

- [Biến bài toán thực tế thành MDP](./05-du-an-he-thong-rl/01-bien-bai-toan-thuc-te-thanh-mdp.md)
- [Chọn thuật toán và tham số hiệu năng chính](./05-du-an-he-thong-rl/02-chon-thuat-toan-va-tham-so-hieu-nang-chinh.md)
- [Cài đặt tác nhân: Expected Sarsa với mạng nơ-ron và experience replay](./05-du-an-he-thong-rl/03-cai-dat-tac-nhan-expected-sarsa-voi-mang-no-ron-va.md)
- [Khảo sát tham số và đánh giá tin cậy](./05-du-an-he-thong-rl/04-khao-sat-tham-so-va-danh-gia-tin-cay.md)
- [Ôn tập: Dự án: hệ thống học tăng cường hoàn chỉnh](./05-du-an-he-thong-rl/05-on-tap-du-an-he-thong-hoc-tang-cuong-hoan-chinh.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi của học viên chuyên ngành Reinforcement Learning của Đại học Alberta; giáo trình tham chiếu là Sutton và Barto.
- Phần policy gradient, actor-critic và dự án cuối khóa không có trong bản ghi, được viết thêm theo đề cương công khai của khóa.
- Công thức dạng ảnh trong bản ghi được viết lại theo ký hiệu chuẩn.
