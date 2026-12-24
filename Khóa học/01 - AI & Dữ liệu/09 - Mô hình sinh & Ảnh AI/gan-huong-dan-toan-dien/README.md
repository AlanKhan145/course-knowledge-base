# Mạng đối sinh GAN: từ DCGAN đến StyleGAN và VQGAN+CLIP

Nguyên lý huấn luyện đối kháng, DCGAN, WGAN, cGAN, Pix2Pix, CycleGAN, SRGAN, ESRGAN, ProGAN, StyleGAN, VQGAN+CLIP, BigGAN, GFP-GAN, SimSwap và GAN cho video. Khóa gồm 5 module, 23 bài (kèm 5 bài ôn tập).

## Mục tiêu

- Giải thích cách Generator và Discriminator học đối kháng, và vì sao huấn luyện GAN khó ổn định
- So sánh DCGAN, WGAN, WGAN-GP và các hàm mất mát của chúng
- Chọn đúng kiến trúc cho dịch ảnh, siêu phân giải, tạo khuôn mặt và tạo ảnh từ văn bản
- Nhận biết rủi ro deepfake và cách ứng xử có trách nhiệm

## Kiến thức cần có

- kiến thức cơ bản về mạng nơ-ron, CNN và Python

## Nội dung

### Module 1: Nhập môn GAN

GAN là gì, ứng dụng và cơ chế huấn luyện đối kháng.

- [GAN là gì và các ứng dụng tiêu biểu](./01-nhap-mon-gan/01-gan-la-gi-va-cac-ung-dung-tieu-bieu.md)
- [Nguồn gốc, khả năng và các kiến trúc GAN phổ biến](./01-nhap-mon-gan/02-nguon-goc-kha-nang-va-cac-kien-truc-gan-pho-bien.md)
- [Generator, Discriminator và quá trình huấn luyện đối kháng](./01-nhap-mon-gan/03-generator-discriminator-va-qua-trinh-huan-luyen-doi.md)
- [Ôn tập: Nhập môn GAN](./01-nhap-mon-gan/04-on-tap-nhap-mon-gan.md)

### Module 2: DCGAN và WGAN

Kiến trúc tích chập cho GAN và cách làm huấn luyện ổn định hơn.

- [DCGAN: GAN với mạng tích chập](./02-dcgan-va-wgan/01-dcgan-gan-voi-mang-tich-chap.md)
- [WGAN và khoảng cách Wasserstein](./02-dcgan-va-wgan/02-wgan-va-khoang-cach-wasserstein.md)
- [WGAN-GP: phạt gradient thay cho cắt trọng số](./02-dcgan-va-wgan/03-wgan-gp-phat-gradient-thay-cho-cat-trong-so.md)
- [Ôn tập: DCGAN và WGAN](./02-dcgan-va-wgan/04-on-tap-dcgan-va-wgan.md)

### Module 3: GAN có điều kiện và dịch ảnh

cGAN, Pix2Pix và CycleGAN.

- [GAN có điều kiện (cGAN)](./03-dich-anh/01-gan-co-dieu-kien-cgan.md)
- [Pix2Pix: dịch ảnh có dữ liệu ghép cặp](./03-dich-anh/02-pix2pix-dich-anh-co-du-lieu-ghep-cap.md)
- [CycleGAN: dịch ảnh không cần ghép cặp](./03-dich-anh/03-cyclegan-dich-anh-khong-can-ghep-cap.md)
- [Ôn tập: GAN có điều kiện và dịch ảnh](./03-dich-anh/04-on-tap-gan-co-dieu-kien-va-dich-anh.md)

### Module 4: Siêu phân giải và tạo ảnh chất lượng cao

SRGAN, ESRGAN, ProGAN và StyleGAN.

- [SRGAN: tăng độ phân giải ảnh](./04-sieu-phan-giai-va-tao-anh/01-srgan-tang-do-phan-giai-anh.md)
- [ESRGAN: cải tiến siêu phân giải](./04-sieu-phan-giai-va-tao-anh/02-esrgan-cai-tien-sieu-phan-giai.md)
- [ProGAN và không gian ẩn](./04-sieu-phan-giai-va-tao-anh/03-progan-va-khong-gian-an.md)
- [StyleGAN và các phiên bản](./04-sieu-phan-giai-va-tao-anh/04-stylegan-va-cac-phien-ban.md)
- [Ôn tập: Siêu phân giải và tạo ảnh chất lượng cao](./04-sieu-phan-giai-va-tao-anh/05-on-tap-sieu-phan-giai-va-tao-anh-chat-luong-cao.md)

### Module 5: VQGAN+CLIP, GAN khác và trách nhiệm

Tạo ảnh từ văn bản, BigGAN, phục chế khuôn mặt, mở rộng ảnh, hoán đổi khuôn mặt và video.

- [VQGAN và CLIP: tạo ảnh từ văn bản](./05-mo-hinh-lon-va-ung-dung/01-vqgan-va-clip-tao-anh-tu-van-ban.md)
- [BigGAN: sinh ảnh quy mô lớn](./05-mo-hinh-lon-va-ung-dung/02-biggan-sinh-anh-quy-mo-lon.md)
- [GFP-GAN phục chế khuôn mặt và Boundless mở rộng ảnh](./05-mo-hinh-lon-va-ung-dung/03-gfp-gan-phuc-che-khuon-mat-va-boundless-mo-rong-anh.md)
- [SimSwap, deepfake và trách nhiệm](./05-mo-hinh-lon-va-ung-dung/04-simswap-deepfake-va-trach-nhiem.md)
- [GAN cho video](./05-mo-hinh-lon-va-ung-dung/05-gan-cho-video.md)
- [Ôn tập: VQGAN+CLIP, GAN khác và trách nhiệm](./05-mo-hinh-lon-va-ung-dung/06-on-tap-vqgan-clip-gan-khac-va-trach-nhiem.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi của học viên và bộ slide khóa GAN tổng quan; hình trong slide không được đưa vào.
- Bài GAN cho video và phần mở rộng về SimSwap được viết thêm vì bản ghi chỉ nêu tên.
- Mã Python là mã minh họa theo PyTorch.
