---
id: "gan--23"
title: "Ôn tập: VQGAN+CLIP, GAN khác và trách nhiệm"
description: "Hệ thống hóa các mô hình tạo, phục hồi và mở rộng ảnh, đồng thời vận dụng nguyên tắc trách nhiệm khi dùng nội dung tổng hợp."
order: 6
duration: 28
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "vqgan-clip", "trach-nhiem"]
objectives:
  - "Giải thích vai trò của VQGAN và CLIP trong tạo ảnh từ văn bản."
  - "So sánh BigGAN, GFP-GAN, Boundless và SimSwap."
  - "Nhận diện giới hạn của phục hồi ảnh và rủi ro deepfake."
  - "Chọn mô hình phù hợp và nêu trách nhiệm khi dùng đầu ra."
prerequisites:
  - "Bài trước: GAN cho video"
assessment: true
---

# Ôn tập: VQGAN+CLIP, GAN khác và trách nhiệm

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối các mô hình tạo ảnh, phục hồi ảnh, mở rộng ảnh và hoán đổi khuôn mặt. Hiểu đúng mục tiêu và giới hạn giúp ta tránh xem ảnh tổng hợp như bằng chứng xác thực.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module đi từ tạo ảnh theo văn bản đến các mô hình chuyên biệt. VQGAN+CLIP kết hợp mô hình tạo ảnh với mô hình so khớp ảnh-văn bản. BigGAN nhắm tới ảnh chất lượng cao trên dữ liệu quy mô lớn. GFP-GAN phục hồi khuôn mặt, Boundless dự đoán phần ảnh bị thiếu, còn SimSwap đưa khuôn mặt nguồn vào ảnh đích.

Các mô hình không giải cùng một bài toán. Chọn sai mô hình có thể tạo kết quả không phù hợp dù nhìn có vẻ thuyết phục. Bài ôn tập giúp phân biệt mục tiêu và suy nghĩ về xác thực, quyền riêng tư, sự đồng thuận và công bố nội dung tổng hợp.

## 2. Mục tiêu học tập — danh sách ô kiểm (3–4 mục).

- [ ] Giải thích cách VQGAN tạo ảnh và CLIP đánh giá độ khớp ảnh-văn bản.
- [ ] So sánh BigGAN, GFP-GAN, Boundless và SimSwap theo mục tiêu.
- [ ] Phân tích vì sao ảnh phục hồi không nhất thiết là bằng chứng xác thực.
- [ ] Chọn cách xử lý phù hợp và nêu giới hạn cần công khai.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module) + bài trước.

Nên xem lại [VQGAN và CLIP: tạo ảnh từ văn bản](./01-vqgan-va-clip-tao-anh-tu-van-ban.md), [GFP-GAN phục chế khuôn mặt và Boundless mở rộng ảnh](./03-gfp-gan-phuc-che-khuon-mat-va-boundless-mo-rong-anh.md) và [SimSwap, deepfake và trách nhiệm](./04-simswap-deepfake-va-trach-nhiem.md). Bài gần nhất là [GAN cho video](./05-gan-cho-video.md). Hãy phân biệt mục tiêu mô hình với vẻ ngoài của đầu ra.

## 4. Bản đồ kiến thức của module — sơ đồ nối các khái niệm chính.

```mermaid
flowchart LR
A["Văn bản"] --> B["CLIP so khớp ảnh và văn bản"]
B --> C["VQGAN tạo ảnh"]
D["Dữ liệu lớn"] --> E["BigGAN"]
F["Ảnh mặt xuống cấp"] --> G["GFP-GAN phục hồi"]
H["Ảnh bị cắt"] --> I["Boundless mở rộng"]
J["Khuôn mặt nguồn"] --> K["SimSwap hoán đổi"]
```

VQGAN tạo ảnh, còn CLIP đo độ phù hợp với mô tả để hướng tối ưu. BigGAN sinh ảnh từ những gì đã học; GFP-GAN và Boundless xử lý hai kiểu thiếu hụt khác nhau. SimSwap thay đổi danh tính khuôn mặt trong ảnh đích nên cần cân nhắc sự đồng thuận. Đầu ra có thể chứa chi tiết suy đoán; vẻ chân thực không chứng minh ảnh ghi lại sự kiện thật.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **VQGAN** (mạng đối sinh lượng tử hóa vector) | Vector Quantized Generative Adversarial Network; mô hình đối sinh dùng biểu diễn lượng tử hóa. Tài liệu khóa học gắn với Taming Transformers (2020). | Tạo ảnh từ biểu diễn mã hóa. |
| **VQ-VAE** (bộ tự mã hóa biến phân lượng tử hóa vector) | Họ kiến trúc dùng mã hóa, lượng tử hóa và giải mã để tái tạo dữ liệu. | Mã hóa ảnh thành mã rời rạc rồi dựng lại. |
| **Encoder** (bộ mã hóa) | Ánh xạ đầu vào sang biểu diễn gọn hơn. | Nén biểu diễn ảnh. |
| **Decoder** (bộ giải mã) | Dựng lại dữ liệu từ biểu diễn đã mã hóa. | Chuyển mã ảnh thành ảnh. |
| **CLIP** (tiền huấn luyện tương phản ngôn ngữ-hình ảnh) | Contrastive Language-Image Pretraining; biểu diễn ảnh và văn bản thành vector để đo tương đồng. | So ảnh với câu mô tả. |
| **CNN** (mạng nơ-ron tích chập) | Kiến trúc thường dùng xử lý ảnh, học đặc trưng qua phép tích chập. | Nhận diện cạnh và vùng ảnh. |
| **Transformer** (kiến trúc biến áp) | Kiến trúc dùng cơ chế chú ý, phổ biến trong NLP và nhiều lĩnh vực. | Mô hình hóa quan hệ trong chuỗi. |
| **Dynamic Training** (huấn luyện động) | Tối ưu đầu ra theo câu nhắc mới; không mặc nhiên huấn luyện lại mọi trọng số từ đầu. | Đổi câu nhắc, tối ưu ảnh mới. |
| **Style Transfer** (chuyển đổi phong cách) | Biến đổi ảnh để chuyển đặc điểm phong cách. | Giữ chủ thể, đổi sang nét vẽ. |
| **ImageNet** | Bộ dữ liệu ảnh có nhãn; tài liệu khóa học nhắc 1.000 lớp trong bối cảnh phân loại đóng lớp. | Bộ phân loại chọn trong danh sách định trước. |
| **BigGAN** | GAN hướng tới ảnh chi tiết, sống động và xử lý tập dữ liệu lớn. | Sinh ảnh thuộc lớp đã học. |
| **Truncated latent space** (không gian ẩn bị cắt cụt) | Giới hạn vùng lấy mẫu trong không gian ẩn để điều khiển đầu ra, đánh đổi với độ đa dạng. | Thu hẹp vùng lấy mẫu. |
| **GFP** (Generative Facial Prior, tiên nghiệm khuôn mặt sinh) | Kiến thức đã học về cấu trúc khuôn mặt, dùng làm thiên hướng khi phục hồi. | Dựng mặt rõ hơn từ ảnh hỏng. |
| **GFPGAN** | Mô hình phục hồi khuôn mặt tận dụng tiên nghiệm khuôn mặt sinh. | Làm rõ mặt trong ảnh cũ. |
| **Super Resolution GANs** (GAN siêu phân giải) | GAN nâng độ phân giải ảnh, có thể xử lý đối tượng tổng quát hơn khuôn mặt. | Phóng lớn ảnh phong cảnh. |
| **HiFaceGAN, DFDNet, PSP** | Tên kỹ thuật trong so sánh phục hồi khuôn mặt; kết quả tùy dữ liệu và tiêu chí. | So độ rõ và mức giữ đặc điểm. |
| **Boundless** | GAN mở rộng ảnh bằng cách dự đoán vùng bị cắt hoặc chưa có. | Bổ sung nền ngoài mép ảnh. |
| **SimSwap** | Phương pháp hoán đổi khuôn mặt, cố giữ tóc, màu sắc và bối cảnh ảnh đích. | Chuyển mặt nguồn vào khung hình đích. |
| **Deepfake** (nội dung giả tổng hợp) | Ảnh, âm thanh hoặc video được tạo hay chỉnh sửa để mô phỏng người hoặc sự kiện. | Video khiến người xem tưởng ai đó nói điều họ chưa nói. |
| **Pre-trained model** (mô hình tiền huấn luyện) | Mô hình đã huấn luyện trước, dùng làm điểm khởi đầu hoặc suy luận. | Dùng trọng số có sẵn. |
| **AWS** (Amazon Web Services) | Nền tảng dịch vụ đám mây; boto3 hỗ trợ Python làm việc với dịch vụ AWS. | Ứng dụng gọi dịch vụ đám mây. |
| **NLP** (xử lý ngôn ngữ tự nhiên) | Lĩnh vực xử lý ngôn ngữ con người bằng máy tính. | Biểu diễn câu thành vector. |

Các mức 75% ảnh có sẵn/25% cần hoàn thành, 50%/50% và 25%/75% trong tài liệu khóa học minh họa độ khó của phép thử Boundless, không phải cam kết chất lượng. Kết quả so sánh mô hình phụ thuộc dữ liệu, phiên bản và tiêu chí đánh giá.

## 6. Ví dụ minh họa

**Câu 4** phân biệt tạo ảnh với chấm độ phù hợp. CLIP biến ảnh và văn bản thành vector rồi so tương đồng; nó không tự đóng vai trò bộ giải mã VQGAN. Vì vậy, phương án nói CLIP trực tiếp dựng ảnh là sai.

**Câu 11** phân biệt phần được dự đoán với phần đã quan sát. Khi chỉ còn 25% ảnh, mô hình có ít ngữ cảnh hơn và nhiều cách hoàn thiện có thể hợp lý. Không thể kết luận nó biết chính xác nội dung lịch sử đã bị cắt.

**Câu 15** nhắc rằng SimSwap có thể khiến người xem tin một người đã phát biểu. Cần quyền sử dụng và sự đồng thuận phù hợp, công bố rõ nội dung tổng hợp, và không trình bày nó như bằng chứng thật.

## 7. Những lỗi thường gặp

- **VQGAN và CLIP:** VQGAN tạo/biểu diễn ảnh; CLIP so khớp ảnh với văn bản, không phải bộ giải mã.
- **VQGAN và VQ-VAE:** VQ-VAE là họ ý tưởng mã hóa lượng tử hóa và tái tạo; VQGAN bổ sung mục tiêu đối sinh.
- **Tối ưu theo câu nhắc và huấn luyện lại:** “Huấn luyện động” không nhất thiết là huấn luyện mọi tham số từ đầu.
- **BigGAN và Boundless:** BigGAN sinh ảnh theo phân bố đã học; Boundless hoàn thiện vùng ảnh thiếu.
- **GFP-GAN và siêu phân giải tổng quát:** GFP-GAN chuyên khuôn mặt; ảnh rõ hơn vẫn có thể đổi chi tiết.
- **Boundless và khôi phục sự thật:** Phần thêm vào là dự đoán theo ngữ cảnh, không phải thông tin chắc chắn về cảnh bị cắt.
- **SimSwap và chỉnh sửa vô hại:** Hoán đổi mặt có thể ảnh hưởng danh tính, uy tín và quyền riêng tư.
- **Độ giống thật và tính xác thực:** Ảnh thuyết phục về thị giác vẫn có thể là tổng hợp.
- **CLIP và phân loại đóng lớp:** CNN truyền thống có thể chọn trong danh sách lớp định trước, chẳng hạn 1.000 lớp ImageNet được nhắc trong tài liệu. CLIP so văn bản linh hoạt hơn nhưng vẫn có thể sai.

## 8. Câu hỏi ôn tập

### Câu 1

VQGAN là tên viết tắt của cụm nào?

A. Vector Quantized Generative Adversarial Network  
B. Visual Query Guided Attention Network  
C. Variational Quality Generator and Network  
D. Vector Query Generation and Annotation Network  

**Đáp án:** A. **Giải thích:** VQGAN là Vector Quantized Generative Adversarial Network.

### Câu 2

Trong VQGAN+CLIP, vai trò chính của CLIP là gì?

A. Nén ảnh thành mã rồi giải mã  
B. Đo độ tương đồng giữa biểu diễn ảnh và văn bản  
C. Hoán đổi khuôn mặt giữa ảnh  
D. Bổ sung pixel ở vùng bị cắt  

**Đáp án:** B. **Giải thích:** CLIP biểu diễn ảnh và văn bản thành vector để so độ khớp; các lựa chọn còn lại mô tả chức năng khác.

### Câu 3

Trong bộ mã hóa và giải mã, thành phần nào dựng ảnh từ biểu diễn đã mã hóa?

A. Bộ phân loại ImageNet  
B. Bộ mã hóa  
C. Bộ giải mã  
D. Bộ so khớp văn bản  

**Đáp án:** C. **Giải thích:** Bộ giải mã tái tạo ảnh từ mã; bộ mã hóa tạo biểu diễn gọn hơn.

### Câu 4

Điều nào mô tả đúng quy trình VQGAN+CLIP tạo ảnh theo văn bản?

A. CLIP tạo ảnh, VQGAN chỉ gắn nhãn  
B. VQGAN dịch văn bản, CLIP nén ảnh  
C. CNN phân loại ảnh và không dùng mô tả  
D. VQGAN tạo biểu diễn/ảnh, CLIP cung cấp tín hiệu độ khớp  

**Đáp án:** D. **Giải thích:** VQGAN đảm nhiệm tạo ảnh, CLIP đánh giá độ phù hợp với mô tả.

### Câu 5

“Dynamic Training” trong quy trình VQGAN+CLIP gần nhất với ý nào?

A. Tối ưu đầu ra mới theo câu nhắc mới  
B. Huấn luyện mọi trọng số lại từ đầu mỗi lần  
C. CLIP tự sinh ảnh mà không cần mô hình tạo ảnh  
D. Chỉ giữ lại một ảnh duy nhất  

**Đáp án:** A. **Giải thích:** Cách gọi này nhấn mạnh tối ưu theo câu nhắc; không mặc nhiên huấn luyện lại toàn bộ mô hình.

### Câu 6

Đặc điểm nào phù hợp với BigGAN?

A. Chỉ phục hồi mặt trong ảnh cũ  
B. Chỉ mở rộng vùng ngoài khung  
C. Tạo ảnh chi tiết và xử lý tập dữ liệu lớn  
D. Chỉ so khớp ảnh với câu chữ  

**Đáp án:** C. **Giải thích:** BigGAN hướng tới ảnh chất lượng cao trên dữ liệu lớn.

### Câu 7

Truncated latent space trong BigGAN là gì?

A. Xóa bộ giải mã khỏi kiến trúc  
B. Giới hạn vùng lấy mẫu trong không gian ẩn để điều khiển đầu ra  
C. Cắt ảnh để Boundless hoàn thiện  
D. Rút câu mô tả còn một từ  

**Đáp án:** B. **Giải thích:** Đây là giới hạn vùng lấy mẫu trong không gian ẩn, không phải cắt ảnh hay văn bản.

### Câu 8

Một ảnh chân dung cũ bị mờ và cần làm khuôn mặt rõ hơn. Nên thử mô hình nào?

A. Boundless để thay danh tính  
B. BigGAN vì mọi GAN đều chuyên phục hồi  
C. CLIP để phóng lớn ảnh  
D. GFP-GAN vì mô hình tập trung phục hồi khuôn mặt  

**Đáp án:** D. **Giải thích:** GFP-GAN chuyên phục hồi khuôn mặt; các mô hình khác có mục tiêu khác.

### Câu 9

Trường hợp nào GAN siêu phân giải tổng quát có thể phù hợp hơn GFP-GAN?

A. Nâng độ phân giải cảnh vật không phải khuôn mặt  
B. Đo độ khớp ảnh với câu mô tả  
C. Chuyển mặt nguồn vào ảnh đích  
D. Dự đoán nền ngoài mép ảnh  

**Đáp án:** A. **Giải thích:** GFP-GAN tập trung vào mặt, còn siêu phân giải tổng quát có thể xử lý vật thể rộng hơn.

### Câu 10

Boundless thường được dùng để làm gì?

A. Gắn nhãn lớp cho vật thể  
B. Hoàn thiện phần ảnh bị cắt bằng nội dung dự đoán  
C. Phục hồi riêng danh tính khuôn mặt  
D. So ảnh với câu chữ  

**Đáp án:** B. **Giải thích:** Boundless dự đoán phần ảnh còn thiếu dựa trên nội dung quan sát được.

### Câu 11

Một phép thử Boundless để lại 25% ảnh và cần hoàn thành 75%. Vì sao đây là trường hợp khó hơn so với chỉ cần hoàn thành 25%?

A. Mô hình bắt buộc phải biết chính xác cảnh đã mất  
B. Ảnh ít hơn luôn làm độ phân giải tăng  
C. Ít ngữ cảnh quan sát hơn khiến có nhiều cách hoàn thiện hợp lý  
D. CLIP không thể nhận ảnh có vùng trống  

**Đáp án:** C. **Giải thích:** Phần quan sát ít làm tín hiệu ràng buộc yếu hơn; không thể suy ra mô hình biết chính xác cảnh đã mất.

### Câu 12

SimSwap nhằm thực hiện thao tác nào?

A. Thay toàn bộ bối cảnh bằng cảnh ngẫu nhiên  
B. Gắn nhãn lớp cho khuôn mặt  
C. Nâng độ phân giải mọi vật thể  
D. Đưa khuôn mặt nguồn vào ảnh đích, cố giữ các yếu tố khác  

**Đáp án:** D. **Giải thích:** SimSwap hoán đổi khuôn mặt và cố giữ tóc, màu sắc, bối cảnh.

### Câu 13

Đúng hay sai: Khuôn mặt phục hồi rõ nét bằng GFP-GAN chắc chắn giữ chính xác mọi chi tiết nhỏ của ảnh ban đầu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mô hình có thể suy đoán chi tiết dựa trên tiên nghiệm đã học; độ rõ không chứng minh độ chính xác lịch sử.

### Câu 14

Đúng hay sai: CLIP chỉ có thể so ảnh với đúng 1.000 nhãn ImageNet cố định.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** CLIP có thể so ảnh với mô tả linh hoạt hơn danh sách lớp cố định, nhưng vẫn có giới hạn.

### Câu 15

Giả sử một nhóm muốn đăng video SimSwap khiến một người trông như đang phát biểu. Cách xử lý nào có trách nhiệm hơn?

A. Đăng như tin thật nếu hình ảnh tự nhiên  
B. Không cần thông báo vì người xem tự đoán được  
C. Không quan tâm quyền sử dụng nếu chỉ chia sẻ trực tuyến  
D. Có quyền và đồng thuận phù hợp, ghi rõ nội dung tổng hợp, không trình bày như bằng chứng thật  

**Đáp án:** D. **Giải thích:** Hoán đổi mặt có thể đánh lừa và ảnh hưởng danh tiếng; cần quyền, đồng thuận và công bố minh bạch.

### Câu 16

Nêu một khác biệt giữa VQGAN+CLIP và Boundless.

**Đáp án:** VQGAN+CLIP dùng mô tả văn bản để hướng tạo ảnh phù hợp; Boundless dự đoán vùng ảnh thiếu dựa trên phần còn lại.

### Câu 17

Vì sao cần ghi rõ khi ảnh tư liệu đã được phục hồi hoặc mở rộng bằng mô hình?

**Đáp án:** Chi tiết được phục hồi hoặc mở rộng có thể là suy đoán. Ghi rõ giúp người xem phân biệt phần quan sát với phần tổng hợp, tránh xem đầu ra là ảnh nguyên gốc.

## 9. Tóm tắt kiến thức

- VQGAN tạo ảnh từ biểu diễn mã hóa; CLIP so độ phù hợp giữa ảnh và văn bản để hướng tối ưu.
- CNN thường dùng trong xử lý ảnh; Transformer dùng rộng trong ngôn ngữ và các lĩnh vực khác.
- BigGAN hướng tới ảnh chất lượng cao trên dữ liệu lớn; truncation điều chỉnh vùng lấy mẫu trong không gian ẩn.
- GFP-GAN phục hồi khuôn mặt, nhưng chi tiết rõ hơn có thể là suy đoán.
- Boundless mở rộng vùng ảnh thiếu; phần thêm vào không phải bằng chứng chắc chắn về cảnh đã mất.
- SimSwap hoán đổi khuôn mặt; cần chú ý quyền, đồng thuận, nhãn và nguy cơ gây hiểu nhầm.
- Ảnh trông thật không đồng nghĩa ảnh xác thực; đánh giá cần xét đúng mục tiêu và giới hạn.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo gợi ý là học mô hình khuếch tán (diffusion) để so sánh cách chúng tạo ảnh với GAN, nhất là quá trình sinh, điều kiện đầu vào và cách đánh giá đầu ra.
