---
id: "gan--04"
title: "Ôn tập: Nhập môn GAN"
description: "Hệ thống hóa khái niệm GAN và vận dụng chúng để phân tích kiến trúc, quy trình huấn luyện và ứng dụng tiêu biểu."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "generator", "discriminator"]
objectives:
  - "Giải thích vai trò của Generator và Discriminator trong GAN."
  - "Mô tả các bước huấn luyện đối kháng và ý nghĩa của đầu vào nhiễu."
  - "So sánh nhiệm vụ phân loại với nhiệm vụ sinh dữ liệu mới."
  - "Phân loại các ứng dụng GAN theo mục tiêu và kiến trúc tiêu biểu."
prerequisites:
  - "Generator, Discriminator và quá trình huấn luyện đối kháng"
assessment: true
---

# Ôn tập: Nhập môn GAN
> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối các khái niệm về mô hình sinh, hai mạng đối kháng và những ứng dụng GAN tiêu biểu. Bạn sẽ dùng bản đồ kiến thức, thuật ngữ và câu hỏi để kiểm tra xem mình đã phân biệt đúng vai trò, quy trình và mục tiêu của từng ứng dụng hay chưa.

## 1. Tổng quan

Module Nhập môn GAN bắt đầu từ câu hỏi GAN là gì, GAN khác nhiệm vụ phân loại ra sao, rồi đi đến nguồn gốc, khả năng, kiến trúc và cách huấn luyện. Trọng tâm là mối quan hệ giữa **Generator** (bộ sinh) và **Discriminator** (bộ phân biệt): một bên tạo mẫu mới, bên kia đánh giá mẫu có giống dữ liệu thật hay không. Hai mạng cùng cải thiện qua quá trình cạnh tranh.

GAN thuộc lĩnh vực trí tuệ nhân tạo sinh. Phân loại thường gán nhãn cho đầu vào có sẵn, chẳng hạn mèo hay chó; mô hình sinh tạo ra một mẫu mới, chẳng hạn ảnh chưa từng có trong tập dữ liệu. GAN có thể được ứng dụng vào tạo ảnh, video, lời nói, âm nhạc hoặc văn bản, nhưng mỗi kiến trúc thường được thiết kế cho một loại dữ liệu và mục tiêu cụ thể.

Bài ôn tập gom kiến thức thành một hệ thống để bạn tự kiểm tra trước khi học DCGAN. Không cần ghi nhớ mọi tên mô hình bằng nhau: hãy nhớ mỗi tên gắn với bài toán nào, và luôn kiểm tra xem một khẳng định đang nói về khả năng chung của GAN hay một cấu hình cụ thể.

## 2. Mục tiêu học tập

- [ ] Giải thích được vì sao GAN được gọi là mô hình đối kháng sinh.
- [ ] Mô tả được luồng dữ liệu từ nhiễu qua Generator đến Discriminator.
- [ ] So sánh được một số kiến trúc và ứng dụng GAN tiêu biểu.
- [ ] Phân tích được tình huống để xác định thành phần hoặc mục tiêu phù hợp.

## 3. Kiến thức cần chuẩn bị

Đọc lại [GAN là gì và các ứng dụng tiêu biểu](./01-gan-la-gi-va-cac-ung-dung-tieu-bieu.md) để phân biệt sinh dữ liệu với phân loại, và [Nguồn gốc, khả năng và các kiến trúc GAN phổ biến](./02-nguon-goc-kha-nang-va-cac-kien-truc-gan-pho-bien.md) để ôn các họ mô hình. Phần cần nhớ trực tiếp nhất nằm trong [Generator, Discriminator và quá trình huấn luyện đối kháng](./03-generator-discriminator-va-qua-trinh-huan-luyen-doi.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Dữ liệu thật"] --> B["Discriminator"]
C["Nhiễu ngẫu nhiên"] --> D["Generator"]
D --> E["Dữ liệu giả"]
E --> B
B --> F["Phản hồi huấn luyện"]
F --> D
G["Ứng dụng GAN"] --> H["Sinh ảnh và dịch ảnh"]
G --> I["Phục hồi và siêu phân giải"]
```

Dữ liệu thật và dữ liệu do Generator tạo ra cùng được đưa đến Discriminator để đánh giá. Nhiễu là đầu vào ngẫu nhiên, không phải một ảnh thật bị làm hỏng; Generator học cách biến đầu vào đó thành mẫu có cấu trúc. Phản hồi từ Discriminator giúp Generator điều chỉnh, còn Discriminator cũng học từ ví dụ thật và giả. Các ứng dụng trải từ dịch ảnh đến phục hồi, siêu phân giải và sinh nội dung mới.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Generative Adversarial Network (GAN)** (mạng đối sinh) | Mô hình sinh gồm hai mạng cạnh tranh: mạng sinh tạo mẫu, mạng phân biệt đánh giá thật hay giả. | Tạo ảnh khuôn mặt mới. |
| **Generative AI** (trí tuệ nhân tạo sinh) | Nhóm phương pháp tạo nội dung mới như hình ảnh, âm nhạc, lời nói hoặc văn bản. | Sinh một mô tả hoặc ảnh mới. |
| **Generator** (bộ sinh) | Mạng nhận đầu vào, thường là nhiễu ngẫu nhiên, và tạo dữ liệu giả có đặc điểm giống dữ liệu huấn luyện. | Biến một vector số thành ảnh. |
| **Discriminator** (bộ phân biệt) | Mạng nhận dữ liệu thật hoặc dữ liệu giả và ước lượng mức độ chân thực của mẫu. | Chấm ảnh đầu vào gần thật hay giả. |
| **Noise** (nhiễu ngẫu nhiên) | Đầu vào ngẫu nhiên làm cơ sở để Generator tạo ra các mẫu khác nhau. | Hai vector nhiễu có thể tạo hai khuôn mặt khác nhau. |
| **Zero-sum game** (trò chơi tổng bằng không) | Cách mô tả mục tiêu đối kháng: lợi thế của một bên gắn với bất lợi của bên kia trong mục tiêu huấn luyện. | Generator tìm cách qua mặt bộ phân biệt. |
| **Classification** (phân loại) | Nhiệm vụ xác định nhãn của dữ liệu đã cho, không nhất thiết tạo dữ liệu mới. | Gán ảnh vào lớp mèo hoặc chó. |
| **Image-to-image translation** (dịch ảnh-ảnh) | Chuyển ảnh đầu vào từ miền hoặc cách biểu diễn này sang ảnh ở miền khác. | Chuyển bản vẽ đường viền thành ảnh vật thể. |
| **Super-resolution** (siêu phân giải) | Tạo phiên bản có độ phân giải cao hơn từ ảnh độ phân giải thấp. | Làm rõ ảnh vẹt mờ. |
| **Inpainting** (điền khuyết ảnh) | Dự đoán và bổ sung nội dung vào vùng bị che hoặc thiếu trong ảnh. | Hoàn thiện phần bị khuyết của ảnh cũ. |
| **DCGAN** (GAN tích chập sâu) | Họ GAN dùng mạng tích chập, là kiến trúc cơ bản quan trọng khi học GAN cho ảnh. | Sinh ảnh bằng kiến trúc tích chập. |
| **WGAN** (GAN Wasserstein) | Biến thể GAN dùng mục tiêu Wasserstein nhằm giúp quá trình huấn luyện ổn định hơn. | Một hướng cải tiến so với GAN cơ bản. |
| **Pix2Pix** | Mô hình dịch ảnh-ảnh có dữ liệu đầu vào và đầu ra ghép cặp. | Ảnh vệ tinh sang bản đồ. |
| **CycleGAN** | Mô hình dịch giữa các miền ảnh khi không cần từng cặp ảnh tương ứng. | Ảnh ngựa thành ngựa vằn. |
| **StyleGAN** | Họ mô hình nổi bật với khả năng tạo ảnh chân thực và điều khiển phong cách. | Sinh khuôn mặt không có thật. |
| **SRGAN** | GAN hướng đến nâng độ phân giải và tạo chi tiết ảnh sắc nét hơn. | Nâng cấp ảnh nhỏ thành ảnh rõ hơn. |
| **VQGAN + CLIP** | Kết hợp mô hình sinh ảnh với tín hiệu so khớp văn bản-hình ảnh để tạo ảnh theo mô tả. | Tạo cảnh “Fantasy Kingdom”. |
| **BigGAN** | Họ GAN quy mô lớn dùng để sinh ảnh thuộc nhiều lớp đối tượng. | Sinh ảnh lâu đài hoặc hoa. |
| **GFPGAN** | Mô hình phục hồi ảnh khuôn mặt, đặc biệt hữu ích với ảnh cũ hoặc chất lượng thấp. | Cải thiện khuôn mặt trong ảnh cũ. |
| **Boundless** | Mô hình mở rộng ảnh bằng cách dự đoán phần nằm ngoài vùng ảnh ban đầu. | Mở rộng cảnh quanh một bức ảnh. |
| **SimSwap** | Phương pháp hoán đổi khuôn mặt trong ảnh hoặc video; cần cân nhắc trách nhiệm khi sử dụng. | Thay mặt trong một khung hình. |
| **Google Colab** | Môi trường notebook trực tuyến có thể dùng để chạy mã và hỗ trợ GPU tùy cấu hình khả dụng. | Thử nghiệm mô hình mà không cài thư viện cục bộ. |

GAN gốc được Ian Goodfellow cùng các nhà nghiên cứu tại Đại học Montreal đề xuất năm 2014. Tên kiến trúc thường gợi ý mục tiêu: Pix2Pix và CycleGAN liên quan dịch ảnh, SRGAN liên quan siêu phân giải, còn StyleGAN thường gắn với sinh ảnh chân thực. Đây là cách định hướng, không thay thế việc xem dữ liệu và mục tiêu huấn luyện cụ thể.

## 6. Ví dụ minh họa

**Câu 3** kiểm tra luồng dữ liệu. Hãy xác định đầu vào trực tiếp của Generator trước khi nó tạo ảnh. Đáp án nhiễu “ảnh thật từ tập huấn luyện” nghe hợp lý vì ảnh thật có mặt trong huấn luyện, nhưng ảnh thật được đưa vào Discriminator để làm ví dụ thật. Generator nhận nhiễu ngẫu nhiên và tạo ảnh giả.

**Câu 7** phân biệt Pix2Pix với CycleGAN. Từ khóa “có cặp ảnh tương ứng” là dấu hiệu để chọn Pix2Pix; “không cần ghép cặp” nghiêng về CycleGAN. Ví dụ bản vẽ và ảnh chụp của cùng một vật thể có thể làm thành cặp; ảnh ngựa và ngựa vằn từ hai bộ sưu tập riêng không cần là ảnh chụp cùng cá thể.

**Câu 10** yêu cầu chọn nhiều mục tiêu có thể dùng GAN. Không chọn phương án chỉ gán nhãn, vì đó là phân loại. Hãy chọn các phương án mô tả tạo hoặc biến đổi nội dung: sinh mẫu mới, dịch ảnh, tăng độ phân giải hoặc phục hồi vùng thiếu. GAN không tự động giải mọi bài toán chỉ vì dữ liệu là hình ảnh.

## 7. Những lỗi thường gặp

- **Mô hình sinh và phân loại:** phân loại gán nhãn cho đầu vào; sinh tạo mẫu mới. Một hệ thống có thể kết hợp cả hai nhiệm vụ, nhưng khái niệm không đồng nhất.
- **Generator và Discriminator:** Generator tạo mẫu; Discriminator đánh giá mẫu. Discriminator không phải bộ lọc hậu kỳ sửa ảnh.
- **Nhiễu và dữ liệu giả:** nhiễu là đầu vào ngẫu nhiên; dữ liệu giả là đầu ra Generator. Hai thứ không phải cùng một giai đoạn.
- **Pix2Pix và CycleGAN:** Pix2Pix dùng dữ liệu ghép cặp; CycleGAN có thể dịch giữa hai miền không ghép cặp.
- **Sinh ảnh và siêu phân giải:** sinh ảnh tạo mẫu mới; siêu phân giải nâng cấp ảnh đầu vào độ phân giải thấp.
- **WGAN và GAN gốc:** WGAN là biến thể với mục tiêu Wasserstein nhằm hỗ trợ huấn luyện ổn định hơn; không nên hiểu là mọi vấn đề hội tụ đều được giải quyết.
- **Điểm Discriminator:** giá trị gần 1 thường biểu thị mẫu được đánh giá là thật hơn, gần 0 là giả hơn trong cách diễn giải nhị phân cơ bản. Đây là đầu ra mô hình, không phải chứng nhận chắc chắn ảnh thật.

## 8. Câu hỏi ôn tập

### Câu 1

GAN khác một bộ phân loại mèo/chó ở điểm nào?

A. GAN chỉ gán nhãn cho ảnh đã có, còn bộ phân loại tạo ảnh mới.  
B. GAN có thể học tạo mẫu mới, còn phân loại chủ yếu gán nhãn đầu vào.  
C. GAN không dùng dữ liệu huấn luyện, còn phân loại luôn cần dữ liệu có nhãn.  
D. GAN chỉ xử lý ảnh, còn phân loại chỉ xử lý văn bản.  

**Đáp án:** B. **Giải thích:** GAN hướng đến sinh dữ liệu mới; phân loại xác định nhãn. Các phương án A đảo vai trò, C và D khẳng định quá mức.

### Câu 2

Thành phần nào nhận nhiễu ngẫu nhiên và tạo mẫu giả?

A. Discriminator  
B. Tập dữ liệu huấn luyện  
C. Bộ tối ưu  
D. Generator  

**Đáp án:** D. **Giải thích:** Generator biến đầu vào ngẫu nhiên thành dữ liệu giả. Discriminator đánh giá dữ liệu, còn tập dữ liệu và bộ tối ưu không phải mạng tạo mẫu.

### Câu 3

Trong một GAN ảnh cơ bản, Discriminator thường làm gì với ảnh thật và ảnh giả?

A. Đánh giá mỗi ảnh có vẻ thật hay giả.  
B. Ghép ảnh thật với ảnh giả thành một ảnh mới.  
C. Chuyển mọi ảnh về cùng độ phân giải.  
D. Tạo nhiễu để Generator sử dụng.  

**Đáp án:** A. **Giải thích:** Discriminator học phân biệt hai loại mẫu. Các việc ghép ảnh, đổi độ phân giải hoặc tạo nhiễu không phải vai trò cốt lõi của nó.

### Câu 4

Đầu ra của Discriminator trong cách diễn giải nhị phân cơ bản có ý nghĩa nào?

A. Số lớp đối tượng có trong ảnh.  
B. Độ phân giải của ảnh sau xử lý.  
C. Mức đánh giá ảnh là thật, thường biểu diễn bằng giá trị từ 0 đến 1.  
D. Số bước Generator đã được huấn luyện.  

**Đáp án:** C. **Giải thích:** Giá trị gần 1 thường biểu thị ảnh có vẻ thật hơn, gần 0 là giả hơn. Nó không đếm lớp, độ phân giải hay bước huấn luyện.

### Câu 5

Đúng hay sai: Trong huấn luyện GAN, Generator và Discriminator có mục tiêu cạnh tranh, và phản hồi của Discriminator giúp Generator cải thiện.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Generator tìm cách tạo mẫu khó phân biệt, còn Discriminator học nhận ra mẫu giả. Phản hồi đối kháng hỗ trợ cập nhật Generator.

### Câu 6

Giả sử nhóm bản đồ có ảnh vệ tinh và bản đồ tương ứng cho cùng khu vực. Nhóm muốn học ánh xạ giữa hai loại ảnh. Mô hình nào phù hợp nhất trong các lựa chọn?

A. Boundless  
B. Pix2Pix  
C. StyleGAN  
D. BigGAN  

**Đáp án:** B. **Giải thích:** Pix2Pix phù hợp dịch ảnh-ảnh có dữ liệu ghép cặp. Boundless mở rộng ảnh, StyleGAN sinh ảnh theo phong cách, BigGAN sinh ảnh nhiều lớp đối tượng.

### Câu 7

Giả sử bộ ảnh ngựa và bộ ảnh ngựa vằn không có cặp ảnh tương ứng, nhưng muốn dịch giữa hai miền. Lựa chọn nào phù hợp?

A. SRGAN  
B. Pix2Pix  
C. CycleGAN  
D. GFPGAN  

**Đáp án:** C. **Giải thích:** CycleGAN có thể học dịch giữa các miền không ghép cặp. SRGAN tập trung siêu phân giải, Pix2Pix thường dùng cặp, GFPGAN phục hồi khuôn mặt.

### Câu 8

Mô hình nào gắn trực tiếp nhất với mục tiêu tăng độ phân giải ảnh?

A. SRGAN  
B. SimSwap  
C. CycleGAN  
D. Boundless  

**Đáp án:** A. **Giải thích:** SRGAN hướng đến siêu phân giải. SimSwap hoán đổi khuôn mặt, CycleGAN dịch miền ảnh, còn Boundless mở rộng vùng ảnh.

### Câu 9

Mô hình nào được dùng để tạo ảnh khuôn mặt chân thực không thuộc về người có thật?

A. Pix2Pix  
B. WGAN-GP  
C. Boundless  
D. StyleGAN  

**Đáp án:** D. **Giải thích:** StyleGAN nổi tiếng với sinh ảnh khuôn mặt chân thực. Các lựa chọn khác tập trung vào dịch ảnh, biến thể mục tiêu huấn luyện hoặc mở rộng ảnh.

### Câu 10

GAN có thể được áp dụng vào những mục tiêu nào sau đây (chọn nhiều)?

A. Tạo nhân vật hoặc nội dung đồ họa mới.  
B. Chỉ gán nhãn mèo hay chó cho ảnh đầu vào.  
C. Phục hồi ảnh cũ hoặc điền vùng ảnh bị thiếu.  
D. Chuyển ảnh đen trắng thành ảnh màu.  

**Đáp án:** A, C, D. **Giải thích:** GAN có thể sinh nội dung, phục hồi/điền khuyết và dịch ảnh. Chỉ gán nhãn là bài toán phân loại, không phải mục tiêu sinh dữ liệu.

### Câu 11

Đúng hay sai: WGAN dùng mục tiêu Wasserstein và được đề xuất nhằm giúp huấn luyện ổn định hơn so với GAN cơ bản.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** WGAN là biến thể dùng Wasserstein loss với mục tiêu cải thiện độ ổn định. Điều đó không có nghĩa mọi trường hợp đều hội tụ hoàn hảo.

### Câu 12

Nêu hai bước chính trong một vòng huấn luyện GAN ảnh.

**Đáp án:** Generator nhận nhiễu và tạo ảnh giả. Discriminator đánh giá ảnh thật cùng ảnh giả; phản hồi từ quá trình đối kháng được dùng để cập nhật hai mạng.

### Câu 13

Kể tên hai ứng dụng GAN khác nhau và nói ngắn gọn mục tiêu của từng ứng dụng.

**Đáp án:** Ví dụ, Pix2Pix chuyển ảnh giữa hai miền với dữ liệu ghép cặp; SRGAN nâng độ phân giải ảnh. Có thể nêu các cặp hợp lý khác như phục hồi khuôn mặt bằng GFPGAN hoặc điền khuyết bằng mô hình inpainting.

### Câu 14

Đúng hay sai: Google Colab có thể hỗ trợ chạy notebook và GPU, nhưng việc có GPU không đảm bảo mọi lần chạy đều có cùng cấu hình hoặc tốc độ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Colab là môi trường trực tuyến có thể cung cấp GPU tùy khả dụng. Tài nguyên và hiệu năng phụ thuộc phiên làm việc và cấu hình.

## 9. Tóm tắt kiến thức

- GAN là mô hình sinh gồm Generator và Discriminator cạnh tranh trong huấn luyện.
- Generator nhận nhiễu và tạo dữ liệu giả; Discriminator đánh giá dữ liệu thật và giả.
- Sinh dữ liệu mới khác với phân loại đầu vào thành các nhãn có sẵn.
- Pix2Pix thường dùng dữ liệu ghép cặp; CycleGAN hỗ trợ dịch giữa các miền không ghép cặp.
- SRGAN tập trung siêu phân giải; StyleGAN sinh ảnh chân thực; GFPGAN phục hồi khuôn mặt.
- WGAN dùng mục tiêu Wasserstein để hướng đến huấn luyện ổn định hơn.
- GAN còn được dùng cho phục hồi, điền khuyết, chuyển phong cách, tạo nội dung và nhiều ứng dụng khác.

## 10. Bài học tiếp theo

Tiếp tục với [DCGAN: GAN với mạng tích chập](../02-dcgan-va-wgan/01-dcgan-gan-voi-mang-tich-chap.md) để tìm hiểu cách mạng tích chập được tổ chức trong một kiến trúc GAN dành cho ảnh.
