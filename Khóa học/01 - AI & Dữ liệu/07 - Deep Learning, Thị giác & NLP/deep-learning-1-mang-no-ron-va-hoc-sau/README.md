# Deep Learning 1: Mạng nơ-ron và học sâu

Từ hồi quy logistic và vector hóa đến mạng nơ-ron nông và sâu, lan truyền tiến và ngược. Khóa gồm 5 module, 22 bài (kèm 5 bài ôn tập).

## Mục tiêu

- Giải thích mạng nơ-ron và vì sao học sâu bùng nổ
- Cài đặt hồi quy logistic và gradient descent đã vector hóa
- Lập công thức lan truyền tiến và ngược cho mạng nhiều lớp
- Chọn hàm kích hoạt, khởi tạo trọng số và siêu tham số ban đầu

## Kiến thức cần có

- Python, NumPy cơ bản và đại số tuyến tính, đạo hàm phổ thông

## Nội dung

### Module 1: Giới thiệu học sâu

Mạng nơ-ron là gì, học có giám sát và lý do học sâu bùng nổ.

- [Mạng nơ-ron và học có giám sát](./01-gioi-thieu/01-mang-no-ron-va-hoc-co-giam-sat.md)
- [Vì sao học sâu bùng nổ và lời khuyên từ người tiên phong](./01-gioi-thieu/02-vi-sao-hoc-sau-bung-no-va-loi-khuyen-tu-nguoi-tien.md)
- [Ôn tập: Giới thiệu học sâu](./01-gioi-thieu/03-on-tap-gioi-thieu-hoc-sau.md)

### Module 2: Hồi quy logistic như một mạng nơ-ron

Phân loại nhị phân, gradient descent và đồ thị tính toán.

- [Phân loại nhị phân và hồi quy logistic](./02-hoi-quy-logistic/01-phan-loai-nhi-phan-va-hoi-quy-logistic.md)
- [Gradient descent và đạo hàm](./02-hoi-quy-logistic/02-gradient-descent-va-dao-ham.md)
- [Đồ thị tính toán và gradient descent cho hồi quy logistic](./02-hoi-quy-logistic/03-do-thi-tinh-toan-va-gradient-descent-cho-hoi-quy.md)
- [Ôn tập: Hồi quy logistic như một mạng nơ-ron](./02-hoi-quy-logistic/04-on-tap-hoi-quy-logistic-nhu-mot-mang-no-ron.md)

### Module 3: Vector hóa với Python

Bỏ vòng lặp, broadcasting và hàm chi phí.

- [Vector hóa: bỏ vòng lặp for](./03-vector-hoa/01-vector-hoa-bo-vong-lap-for.md)
- [Broadcasting và cách dùng NumPy an toàn](./03-vector-hoa/02-broadcasting-va-cach-dung-numpy-an-toan.md)
- [Hàm chi phí hồi quy logistic và lời khuyên từ Pieter Abbeel](./03-vector-hoa/03-ham-chi-phi-hoi-quy-logistic-va-loi-khuyen-tu.md)
- [Ôn tập: Vector hóa với Python](./03-vector-hoa/04-on-tap-vector-hoa-voi-python.md)

### Module 4: Mạng nơ-ron một lớp ẩn

Biểu diễn, tính đầu ra, kích hoạt, gradient descent và khởi tạo.

- [Biểu diễn mạng nơ-ron và tính đầu ra](./04-mang-nong/01-bieu-dien-mang-no-ron-va-tinh-dau-ra.md)
- [Vector hóa trên nhiều mẫu](./04-mang-nong/02-vector-hoa-tren-nhieu-mau.md)
- [Hàm kích hoạt](./04-mang-nong/03-ham-kich-hoat.md)
- [Gradient descent cho mạng một lớp ẩn](./04-mang-nong/04-gradient-descent-cho-mang-mot-lop-an.md)
- [Khởi tạo trọng số và lời khuyên từ Ian Goodfellow](./04-mang-nong/05-khoi-tao-trong-so-va-loi-khuyen-tu-ian-goodfellow.md)
- [Ôn tập: Mạng nơ-ron một lớp ẩn](./04-mang-nong/06-on-tap-mang-no-ron-mot-lop-an.md)

### Module 5: Mạng nơ-ron sâu

Mạng L lớp, lan truyền tiến và ngược, siêu tham số và thực hành.

- [Mạng nơ-ron sâu và lan truyền tiến](./05-mang-sau/01-mang-no-ron-sau-va-lan-truyen-tien.md)
- [Vì sao cần mạng sâu và các khối xây dựng](./05-mang-sau/02-vi-sao-can-mang-sau-va-cac-khoi-xay-dung.md)
- [Lan truyền ngược, siêu tham số và liên hệ với não bộ](./05-mang-sau/03-lan-truyen-nguoc-sieu-tham-so-va-lien-he-voi-nao-bo.md)
- [Dự án: tự xây mạng nơ-ron sâu bằng NumPy](./05-mang-sau/04-du-an-tu-xay-mang-no-ron-sau-bang-numpy.md)
- [Ôn tập: Mạng nơ-ron sâu](./05-mang-sau/05-on-tap-mang-no-ron-sau.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi của học viên chuỗi Deep Learning Specialization; hình và công thức dạng ảnh trong bản ghi được viết lại.
- Bài dự án tự xây mạng nơ-ron được viết thêm theo bài tập lập trình của khóa.
- Mã Python là mã minh họa; bài tập lập trình gốc của khóa không được sao chép.
