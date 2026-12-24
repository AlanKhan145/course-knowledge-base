# Deep Learning 2: Cải thiện mạng nơ-ron sâu

Chia dữ liệu, bias và variance, chính quy hóa, tối ưu hóa, tinh chỉnh siêu tham số, Batch Norm, softmax và framework. Khóa gồm 3 module, 15 bài (kèm 3 bài ôn tập).

## Mục tiêu

- Chẩn đoán bias và variance để chọn hướng cải thiện
- Áp dụng L2, dropout, chuẩn hóa đầu vào và khởi tạo đúng
- Giải thích mini-batch, momentum, RMSprop, Adam và giảm learning rate
- Tinh chỉnh siêu tham số, dùng Batch Norm, softmax và TensorFlow

## Kiến thức cần có

- Python, NumPy cơ bản và đại số tuyến tính, đạo hàm phổ thông

## Nội dung

### Module 1: Thiết lập và chính quy hóa

Train/dev/test, bias, variance, regularization và kiểm tra gradient.

- [Tập train, dev, test và bias, variance](./01-thiet-lap-va-chinh-quy-hoa/01-tap-train-dev-test-va-bias-variance.md)
- [Chính quy hóa: L2, dropout và cách khác](./01-thiet-lap-va-chinh-quy-hoa/02-chinh-quy-hoa-l2-dropout-va-cach-khac.md)
- [Chuẩn hóa đầu vào, khởi tạo, gradient bùng nổ và kiểm tra gradient](./01-thiet-lap-va-chinh-quy-hoa/03-chuan-hoa-dau-vao-khoi-tao-gradient-bung-no-va-kiem.md)
- [Ôn tập: Thiết lập và chính quy hóa](./01-thiet-lap-va-chinh-quy-hoa/04-on-tap-thiet-lap-va-chinh-quy-hoa.md)

### Module 2: Thuật toán tối ưu

Mini-batch, momentum, RMSprop, Adam và giảm learning rate.

- [Mini-batch gradient descent và trung bình trọng số mũ](./02-toi-uu-hoa/01-mini-batch-gradient-descent-va-trung-binh-trong-so.md)
- [Momentum và RMSprop](./02-toi-uu-hoa/02-momentum-va-rmsprop.md)
- [Adam, giảm learning rate và tối ưu địa phương](./02-toi-uu-hoa/03-adam-giam-learning-rate-va-toi-uu-dia-phuong.md)
- [Ôn tập: Thuật toán tối ưu](./02-toi-uu-hoa/04-on-tap-thuat-toan-toi-uu.md)

### Module 3: Siêu tham số, Batch Norm và framework

Tìm siêu tham số, Batch Normalization, softmax và TensorFlow.

- [Tinh chỉnh siêu tham số](./03-sieu-tham-so-batchnorm-framework/01-tinh-chinh-sieu-tham-so.md)
- [Batch Normalization: cách hoạt động](./03-sieu-tham-so-batchnorm-framework/02-batch-normalization-cach-hoat-dong.md)
- [Vì sao Batch Norm hiệu quả và dùng khi suy luận](./03-sieu-tham-so-batchnorm-framework/03-vi-sao-batch-norm-hieu-qua-va-dung-khi-suy-luan.md)
- [Softmax và phân loại đa lớp](./03-sieu-tham-so-batchnorm-framework/04-softmax-va-phan-loai-da-lop.md)
- [Framework học sâu và TensorFlow](./03-sieu-tham-so-batchnorm-framework/05-framework-hoc-sau-va-tensorflow.md)
- [Thực hành: cải thiện một mạng nơ-ron từng bước](./03-sieu-tham-so-batchnorm-framework/06-thuc-hanh-cai-thien-mot-mang-no-ron-tung-buoc.md)
- [Ôn tập: Siêu tham số, Batch Norm và framework](./03-sieu-tham-so-batchnorm-framework/07-on-tap-sieu-tham-so-batch-norm-va-framework.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi của học viên chuỗi Deep Learning Specialization; hình và công thức dạng ảnh trong bản ghi được viết lại.
- Bài thực hành cuối khóa được viết thêm theo nội dung bài tập lập trình của khóa.
- Mã Python là mã minh họa; bài tập lập trình gốc của khóa không được sao chép.
