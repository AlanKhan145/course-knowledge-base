# Deep Learning 4: Mạng nơ-ron tích chập

Tích chập, kiến trúc kinh điển, ResNet, Inception, MobileNet, phát hiện và phân đoạn đối tượng, nhận diện khuôn mặt, chuyển phong cách. Khóa gồm 4 module, 21 bài (kèm 4 bài ôn tập).

## Mục tiêu

- Tính hình dạng đầu ra của tích chập, pooling và số tham số
- So sánh LeNet, AlexNet, VGG, ResNet, Inception, MobileNet, EfficientNet
- Giải thích YOLO, IoU, non-max suppression, U-Net
- Mô tả nhận diện khuôn mặt bằng triplet loss và neural style transfer

## Kiến thức cần có

- Python, NumPy cơ bản và đại số tuyến tính, đạo hàm phổ thông

## Nội dung

### Module 1: Nền tảng CNN

Phát hiện biên, padding, stride, tích chập trên khối và pooling.

- [Thị giác máy tính và phát hiện biên](./01-nen-tang-cnn/01-thi-giac-may-tinh-va-phat-hien-bien.md)
- [Padding và stride](./01-nen-tang-cnn/02-padding-va-stride.md)
- [Tích chập trên khối 3D và một lớp CNN](./01-nen-tang-cnn/03-tich-chap-tren-khoi-3d-va-mot-lop-cnn.md)
- [Một CNN đơn giản, pooling và lý do dùng tích chập](./01-nen-tang-cnn/04-mot-cnn-don-gian-pooling-va-ly-do-dung-tich-chap.md)
- [Ôn tập: Nền tảng CNN](./01-nen-tang-cnn/05-on-tap-nen-tang-cnn.md)

### Module 2: Kiến trúc CNN

Mạng kinh điển, ResNet, Inception, MobileNet, EfficientNet và thực hành.

- [Kiến trúc kinh điển: LeNet, AlexNet, VGG](./02-kien-truc/01-kien-truc-kinh-dien-lenet-alexnet-vgg.md)
- [ResNet và tích chập 1x1](./02-kien-truc/02-resnet-va-tich-chap-1x1.md)
- [Mạng Inception](./02-kien-truc/03-mang-inception.md)
- [MobileNet và EfficientNet](./02-kien-truc/04-mobilenet-va-efficientnet.md)
- [Dùng CNN trong thực tế: chuyển giao và tăng cường dữ liệu](./02-kien-truc/05-dung-cnn-trong-thuc-te-chuyen-giao-va-tang-cuong-du.md)
- [Ôn tập: Kiến trúc CNN](./02-kien-truc/06-on-tap-kien-truc-cnn.md)

### Module 3: Phát hiện và phân đoạn đối tượng

Định vị, sliding window, YOLO, region proposal và U-Net.

- [Định vị đối tượng và phát hiện mốc](./03-phat-hien-doi-tuong/01-dinh-vi-doi-tuong-va-phat-hien-moc.md)
- [Sliding window và ý tưởng YOLO](./03-phat-hien-doi-tuong/02-sliding-window-va-y-tuong-yolo.md)
- [IoU, non-max suppression và anchor box](./03-phat-hien-doi-tuong/03-iou-non-max-suppression-va-anchor-box.md)
- [Thuật toán YOLO và region proposal](./03-phat-hien-doi-tuong/04-thuat-toan-yolo-va-region-proposal.md)
- [Phân đoạn ngữ nghĩa và U-Net](./03-phat-hien-doi-tuong/05-phan-doan-ngu-nghia-va-u-net.md)
- [Ôn tập: Phát hiện và phân đoạn đối tượng](./03-phat-hien-doi-tuong/06-on-tap-phat-hien-va-phan-doan-doi-tuong.md)

### Module 4: Nhận diện khuôn mặt và chuyển phong cách

One-shot, Siamese, triplet loss, style transfer và tích chập 1D, 3D.

- [Nhận diện khuôn mặt: one-shot, Siamese và triplet loss](./04-khuon-mat-va-phong-cach/01-nhan-dien-khuon-mat-one-shot-siamese-va-triplet-loss.md)
- [Neural style transfer và điều mạng học được](./04-khuon-mat-va-phong-cach/02-neural-style-transfer-va-dieu-mang-hoc-duoc.md)
- [Hàm chi phí của style transfer và tích chập 1D, 3D](./04-khuon-mat-va-phong-cach/03-ham-chi-phi-cua-style-transfer-va-tich-chap-1d-3d.md)
- [Ôn tập: Nhận diện khuôn mặt và chuyển phong cách](./04-khuon-mat-va-phong-cach/04-on-tap-nhan-dien-khuon-mat-va-chuyen-phong-cach.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi của học viên chuỗi Deep Learning Specialization; hình và công thức dạng ảnh trong bản ghi được viết lại.
- Mã Python là mã minh họa; bài tập lập trình gốc của khóa không được sao chép.
