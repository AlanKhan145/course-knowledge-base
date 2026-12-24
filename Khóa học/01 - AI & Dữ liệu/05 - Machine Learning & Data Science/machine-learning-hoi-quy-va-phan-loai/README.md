# Học máy có giám sát: hồi quy và phân loại (Machine Learning Specialization, khóa 1)

Nền tảng học máy theo khóa Supervised Machine Learning: hồi quy tuyến tính, hàm chi phí, gradient descent, hồi quy nhiều biến, hồi quy logistic và regularization. Khóa gồm 4 module, 19 bài (kèm 4 bài ôn tập).

## Mục tiêu

- Phân biệt học có giám sát và không giám sát, hồi quy và phân loại
- Viết hàm chi phí và chạy gradient descent cho hồi quy tuyến tính một biến và nhiều biến
- Chuẩn hóa đặc trưng, chọn learning rate và tạo đặc trưng đa thức
- Huấn luyện hồi quy logistic và dùng regularization để giảm overfitting

## Kiến thức cần có

- Python cơ bản và đại số phổ thông

## Nội dung

### Module 1: Giới thiệu học máy

Học máy là gì, học có giám sát và không giám sát.

- [Học máy là gì và được dùng ở đâu](./01-gioi-thieu/01-hoc-may-la-gi-va-duoc-dung-o-dau.md)
- [Học có giám sát và học không giám sát](./01-gioi-thieu/02-hoc-co-giam-sat-va-hoc-khong-giam-sat.md)
- [Ôn tập: Giới thiệu học máy](./01-gioi-thieu/03-on-tap-gioi-thieu-hoc-may.md)

### Module 2: Hồi quy tuyến tính, hàm chi phí và gradient descent

Mô hình một biến, cách đo sai số và cách tìm tham số.

- [Mô hình hồi quy tuyến tính và ký hiệu](./02-hoi-quy-tuyen-tinh/01-mo-hinh-hoi-quy-tuyen-tinh-va-ky-hieu.md)
- [Hàm chi phí: đo sai số của mô hình](./02-hoi-quy-tuyen-tinh/02-ham-chi-phi-do-sai-so-cua-mo-hinh.md)
- [Trực quan hóa hàm chi phí](./02-hoi-quy-tuyen-tinh/03-truc-quan-hoa-ham-chi-phi.md)
- [Gradient descent: ý tưởng và công thức cập nhật](./02-hoi-quy-tuyen-tinh/04-gradient-descent-y-tuong-va-cong-thuc-cap-nhat.md)
- [Learning rate và gradient descent cho hồi quy tuyến tính](./02-hoi-quy-tuyen-tinh/05-learning-rate-va-gradient-descent-cho-hoi-quy-tuyen.md)
- [Ôn tập: Hồi quy tuyến tính, hàm chi phí và gradient descent](./02-hoi-quy-tuyen-tinh/06-on-tap-hoi-quy-tuyen-tinh-ham-chi-phi-va-gradient.md)

### Module 3: Hồi quy nhiều biến

Nhiều đặc trưng, vector hóa, chuẩn hóa đặc trưng và hồi quy đa thức.

- [Nhiều đặc trưng và vector hóa với NumPy](./03-hoi-quy-nhieu-bien/01-nhieu-dac-trung-va-vector-hoa-voi-numpy.md)
- [Gradient descent cho hồi quy nhiều biến](./03-hoi-quy-nhieu-bien/02-gradient-descent-cho-hoi-quy-nhieu-bien.md)
- [Chuẩn hóa đặc trưng, kiểm tra hội tụ và chọn learning rate](./03-hoi-quy-nhieu-bien/03-chuan-hoa-dac-trung-kiem-tra-hoi-tu-va-chon.md)
- [Feature engineering và hồi quy đa thức](./03-hoi-quy-nhieu-bien/04-feature-engineering-va-hoi-quy-da-thuc.md)
- [Ôn tập: Hồi quy nhiều biến](./03-hoi-quy-nhieu-bien/05-on-tap-hoi-quy-nhieu-bien.md)

### Module 4: Phân loại với hồi quy logistic

Hàm sigmoid, đường biên quyết định, hàm mất mát log, overfitting và regularization.

- [Hồi quy logistic và đường biên quyết định](./04-phan-loai/01-hoi-quy-logistic-va-duong-bien-quyet-dinh.md)
- [Hàm mất mát logistic và gradient descent](./04-phan-loai/02-ham-mat-mat-logistic-va-gradient-descent.md)
- [Overfitting và cách khắc phục](./04-phan-loai/03-overfitting-va-cach-khac-phuc.md)
- [Regularization cho hồi quy tuyến tính và logistic](./04-phan-loai/04-regularization-cho-hoi-quy-tuyen-tinh-va-logistic.md)
- [Ôn tập: Phân loại với hồi quy logistic](./04-phan-loai/05-on-tap-phan-loai-voi-hoi-quy-logistic.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Phần đầu dựa trên bản ghi của học viên về khóa Supervised Machine Learning: Regression and Classification; bản ghi dừng ở trực quan hóa hàm chi phí.
- Các bài gradient descent, hồi quy nhiều biến, hồi quy logistic và regularization được viết thêm theo đề cương khóa (tuần 1 đến 3) trên trang Coursera.
- Mã Python là mã minh họa dùng NumPy và scikit-learn.
