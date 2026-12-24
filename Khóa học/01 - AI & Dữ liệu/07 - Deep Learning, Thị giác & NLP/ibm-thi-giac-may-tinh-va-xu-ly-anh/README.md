# Nhập môn thị giác máy tính và xử lý ảnh (IBM)

Ảnh số, xử lý ảnh với Pillow và OpenCV, phân loại ảnh bằng học máy và mạng nơ-ron, học chuyển tiếp và phát hiện đối tượng. Khóa gồm 5 module, 29 bài (kèm 5 bài ôn tập).

## Mục tiêu

- Giải thích ảnh số và thực hiện các phép xử lý ảnh cơ bản bằng Pillow và OpenCV
- Phân loại ảnh bằng KNN, hồi quy logistic, softmax, SVM với đặc trưng HOG
- Xây và huấn luyện mạng nơ-ron, CNN và áp dụng học chuyển tiếp
- Giải thích cách phát hiện đối tượng bằng Haar Cascade, SSD, YOLO và Faster R-CNN

## Kiến thức cần có

- Python cơ bản và đại số tuyến tính sơ lược

## Nội dung

### Module 1: Giới thiệu thị giác máy tính

Thị giác máy tính là gì, được dùng ở đâu và cách nghĩ ra ý tưởng ứng dụng.

- [Thị giác máy tính là gì và vì sao quan trọng](./01-gioi-thieu-thi-giac-may-tinh/01-thi-giac-may-tinh-la-gi-va-vi-sao-quan-trong.md)
- [Ứng dụng thực tế trong công nghiệp](./01-gioi-thieu-thi-giac-may-tinh/02-ung-dung-thuc-te-trong-cong-nghiep.md)
- [Hướng nghiên cứu mới và cách nghĩ ra ý tưởng ứng dụng](./01-gioi-thieu-thi-giac-may-tinh/03-huong-nghien-cuu-moi-va-cach-nghi-ra-y-tuong-ung.md)
- [Ôn tập: Giới thiệu thị giác máy tính](./01-gioi-thieu-thi-giac-may-tinh/04-on-tap-gioi-thieu-thi-giac-may-tinh.md)

### Module 2: Xử lý ảnh với OpenCV và Pillow

Ảnh số, thao tác pixel, biến đổi cường độ, hình học và lọc không gian.

- [Ảnh số, định dạng ảnh, Pillow và OpenCV](./02-xu-ly-anh/01-anh-so-dinh-dang-anh-pillow-va-opencv.md)
- [Sao chép, lật, cắt và vẽ lên ảnh theo pixel](./02-xu-ly-anh/02-sao-chep-lat-cat-va-ve-len-anh-theo-pixel.md)
- [Histogram, biến đổi cường độ và ngưỡng hóa](./02-xu-ly-anh/03-histogram-bien-doi-cuong-do-va-nguong-hoa.md)
- [Biến đổi hình học: co giãn, tịnh tiến, xoay](./02-xu-ly-anh/04-bien-doi-hinh-hoc-co-gian-tinh-tien-xoay.md)
- [Lọc không gian: tích chập, làm mịn, phát hiện biên](./02-xu-ly-anh/05-loc-khong-gian-tich-chap-lam-min-phat-hien-bien.md)
- [Ôn tập: Xử lý ảnh với OpenCV và Pillow](./02-xu-ly-anh/06-on-tap-xu-ly-anh-voi-opencv-va-pillow.md)

### Module 3: Phân loại ảnh bằng học máy

KNN, bộ phân loại tuyến tính, gradient descent, softmax, SVM và đặc trưng ảnh.

- [Bài toán phân loại ảnh và học có giám sát](./03-phan-loai-anh/01-bai-toan-phan-loai-anh-va-hoc-co-giam-sat.md)
- [Phân loại ảnh bằng KNN](./03-phan-loai-anh/02-phan-loai-anh-bang-knn.md)
- [Bộ phân loại tuyến tính và hàm sigmoid](./03-phan-loai-anh/03-bo-phan-loai-tuyen-tinh-va-ham-sigmoid.md)
- [Huấn luyện hồi quy logistic bằng gradient descent](./03-phan-loai-anh/04-huan-luyen-hoi-quy-logistic-bang-gradient-descent.md)
- [Mini-batch gradient descent và overfitting](./03-phan-loai-anh/05-mini-batch-gradient-descent-va-overfitting.md)
- [Softmax và phân loại nhiều lớp](./03-phan-loai-anh/06-softmax-va-phan-loai-nhieu-lop.md)
- [Máy vectơ hỗ trợ cho ảnh](./03-phan-loai-anh/07-may-vecto-ho-tro-cho-anh.md)
- [Đặc trưng ảnh: histogram màu và HOG](./03-phan-loai-anh/08-dac-trung-anh-histogram-mau-va-hog.md)
- [Ôn tập: Phân loại ảnh bằng học máy](./03-phan-loai-anh/09-on-tap-phan-loai-anh-bang-hoc-may.md)

### Module 4: Mạng nơ-ron và CNN cho phân loại ảnh

Mạng kết nối đầy đủ, CNN, kiến trúc nổi tiếng và học chuyển tiếp.

- [Mạng nơ-ron xấp xỉ hàm quyết định](./04-mang-no-ron/01-mang-no-ron-xap-xi-ham-quyet-dinh.md)
- [Mạng kết nối đầy đủ, ReLU và kỹ thuật huấn luyện](./04-mang-no-ron/02-mang-ket-noi-day-du-relu-va-ky-thuat-huan-luyen.md)
- [Mạng tích chập (CNN)](./04-mang-no-ron/03-mang-tich-chap-cnn.md)
- [Kiến trúc CNN nổi tiếng và học chuyển tiếp](./04-mang-no-ron/04-kien-truc-cnn-noi-tieng-va-hoc-chuyen-tiep.md)
- [Ôn tập: Mạng nơ-ron và CNN cho phân loại ảnh](./04-mang-no-ron/05-on-tap-mang-no-ron-va-cnn-cho-phan-loai-anh.md)

### Module 5: Phát hiện đối tượng và dự án cuối

Sliding window, bounding box, Haar Cascade, CNN detector và dự án cuối khóa.

- [Bài toán phát hiện đối tượng, sliding window và bounding box](./05-phat-hien-doi-tuong/01-bai-toan-phat-hien-doi-tuong-sliding-window-va.md)
- [Haar Cascade và phát hiện đối tượng bằng CNN](./05-phat-hien-doi-tuong/02-haar-cascade-va-phat-hien-doi-tuong-bang-cnn.md)
- [SSD, YOLO và Faster R-CNN](./05-phat-hien-doi-tuong/03-ssd-yolo-va-faster-r-cnn.md)
- [Dự án cuối: nhận diện biển báo giao thông bằng học chuyển tiếp](./05-phat-hien-doi-tuong/04-du-an-cuoi-nhan-dien-bien-bao-giao-thong-bang-hoc.md)
- [Ôn tập: Phát hiện đối tượng và dự án cuối](./05-phat-hien-doi-tuong/05-on-tap-phat-hien-doi-tuong-va-du-an-cuoi.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi số của học viên về khóa Introduction to Computer Vision and Image Processing của IBM trên Coursera.
- Bài về SSD, YOLO, Faster R-CNN và bài dự án cuối được viết thêm theo đề cương khóa vì bản ghi chỉ nêu tên.
- Mã Python là mã minh họa; cần cài opencv-python, Pillow, scikit-learn hoặc PyTorch để chạy.
