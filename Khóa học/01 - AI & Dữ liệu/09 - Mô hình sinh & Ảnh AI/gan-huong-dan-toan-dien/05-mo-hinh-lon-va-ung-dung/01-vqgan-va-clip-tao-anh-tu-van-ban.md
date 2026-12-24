---
id: "gan--18"
title: "VQGAN và CLIP: tạo ảnh từ văn bản"
description: "Giải thích cách VQGAN tạo ảnh, CLIP chấm mức khớp văn bản–ảnh và cách phối hợp hai mô hình để tạo ảnh theo prompt."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "clip", "tao-anh"]
objectives:
  - "Giải thích vai trò của encoder, decoder và lượng tử hóa vector trong VQGAN."
  - "Mô tả cách CLIP biểu diễn văn bản, hình ảnh và đánh giá độ tương đồng."
  - "So sánh tạo ảnh VQGAN+CLIP với suy luận thông thường của GAN và phân loại CNN."
  - "Vận dụng quy trình lặp để xây dựng prompt và đánh giá giới hạn của kết quả."
prerequisites:
  - "Ôn tập: Siêu phân giải và tạo ảnh chất lượng cao"
assessment: true
---

# VQGAN và CLIP: tạo ảnh từ văn bản

> [!SUMMARY] Tóm tắt nhanh
> VQGAN tạo ảnh từ biểu diễn ẩn rời rạc, còn CLIP đo mức độ phù hợp giữa ảnh và mô tả. Kết hợp chúng cho phép tối ưu ảnh theo prompt mà không đồng nghĩa với việc huấn luyện lại toàn bộ GAN.

## 1. Tổng quan

Các GAN đã học trước thường nhận nhiễu hoặc điều kiện có cấu trúc, rồi tạo ảnh bằng bộ sinh đã huấn luyện. Nhưng làm sao hướng một ảnh đến mô tả tự do như “thành phố kính hình học lúc hoàng hôn”? VQGAN cung cấp cơ chế tạo và tái tạo ảnh; CLIP cung cấp tín hiệu đánh giá ảnh có gần với văn bản hay không. Quy trình VQGAN+CLIP lặp lại việc chỉnh biểu diễn ảnh để tăng độ phù hợp đó. Đây là cách ghép mô hình sinh với mô hình biểu diễn đa phương thức, khác với việc xem CLIP như một bộ sinh ảnh độc lập.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của encoder, decoder và lượng tử hóa vector trong VQGAN.
- [ ] Mô tả cách CLIP biểu diễn văn bản, hình ảnh và đánh giá độ tương đồng.
- [ ] So sánh tạo ảnh VQGAN+CLIP với suy luận thông thường của GAN và phân loại CNN.
- [ ] Vận dụng quy trình lặp để xây dựng prompt và đánh giá giới hạn của kết quả.

## 3. Kiến thức cần chuẩn bị

Đọc [Ôn tập: Siêu phân giải và tạo ảnh chất lượng cao](../04-sieu-phan-giai-va-tao-anh/05-on-tap-sieu-phan-giai-va-tao-anh-chat-luong-cao.md). Cần nhớ GAN có bộ sinh tạo mẫu và bộ phân biệt cung cấp tín hiệu học, còn **latent representation** (biểu diễn ẩn) là dạng mã gọn mà mô hình dùng để biểu diễn dữ liệu. Ở VQGAN, biểu diễn ẩn được lượng tử hóa thành các mã rời rạc thay vì chỉ là một vector liên tục.

## 4. Thử đoán trước

1. Nếu CLIP nhận cả ảnh lẫn câu mô tả, nó có nhất thiết phải vẽ ảnh không?
2. Vì sao một mô hình tạo ảnh có thể cần nhiều lần chỉnh mã ẩn cho một prompt?
3. “Không giới hạn ở 1.000 lớp” có nghĩa CLIP luôn hiểu đúng mọi mô tả không?

## 5. Kiến thức cốt lõi

### 5.1. VQGAN là gì?

**VQGAN** là viết tắt của **Vector Quantized Generative Adversarial Network** (mạng đối sinh lượng tử hóa vector). Kiến trúc được giới thiệu trong công trình *Taming Transformers* năm 2020. Nó dựa trên **VQ-VAE** (bộ tự mã hóa biến phân lượng tử hóa vector): encoder nén ảnh thành biểu diễn ẩn, các vùng biểu diễn được ánh xạ tới mã gần nhất trong một **codebook** (bảng mã), rồi decoder dùng các mã đó để dựng ảnh. Bộ phân biệt đối kháng giúp ảnh tái tạo có vẻ tự nhiên hơn.

VQGAN kết hợp CNN, vốn hiệu quả trong xử lý cấu trúc không gian của ảnh, với Transformer, có khả năng mô hình hóa quan hệ giữa các mã ở phạm vi rộng. Trong thiết lập tạo ảnh từ văn bản, VQGAN đã được huấn luyện trước. Nó không nhận trực tiếp một câu rồi tự hiểu ngữ nghĩa như con người.

### 5.2. CLIP biểu diễn ảnh và văn bản

**CLIP** là **Contrastive Language-Image Pretraining** (tiền huấn luyện tương phản ngôn ngữ–hình ảnh), một mạng nơ-ron do OpenAI phát triển. Một bộ mã hóa biến ảnh thành vector đặc trưng, một bộ mã hóa khác biến văn bản thành vector. Hai vector được so sánh trong không gian chung; độ tương đồng cao cho thấy cặp ảnh–văn bản phù hợp hơn theo những gì mô hình đã học.

CLIP học khái niệm thị giác từ giám sát bằng ngôn ngữ tự nhiên. Khác bộ phân loại ảnh truyền thống được thiết kế quanh một danh sách nhãn cố định, CLIP có thể so sánh ảnh với các mô tả mới. Điều đó không bảo đảm nó hiểu mọi prompt, không loại bỏ thiên lệch dữ liệu, và cũng không khiến CLIP tự tạo ảnh.

### 5.3. Vòng lặp VQGAN+CLIP

Prompt được mã hóa thành vector văn bản. VQGAN giải mã một trạng thái ẩn thành ảnh; CLIP mã hóa ảnh đó và tính độ tương đồng với prompt. Tín hiệu sai khác được dùng để cập nhật trạng thái ẩn, rồi chu trình lặp lại. Thông thường các trọng số mô hình đã huấn luyện được giữ cố định; phần được tối ưu là mã hoặc biểu diễn ẩn của ảnh cho prompt cụ thể.

```mermaid
flowchart LR
A["Prompt văn bản"] --> B["CLIP mã hóa văn bản"]
C["Mã ẩn ảnh"] --> D["Decoder VQGAN tạo ảnh"]
D --> E["CLIP mã hóa ảnh"]
B --> F["Độ tương đồng và tín hiệu tối ưu"]
E --> F
F --> C
```

### 5.4. So sánh vai trò

| Thành phần | Đầu vào chính | Đầu ra | Vai trò trong quy trình |
|---|---|---|---|
| VQGAN | Mã ẩn hoặc mã rời rạc | Ảnh | Tạo và tái tạo cấu trúc ảnh |
| CLIP | Ảnh và văn bản | Vector đặc trưng, độ tương đồng | Đánh giá mức khớp ngữ nghĩa |
| VQGAN+CLIP | Prompt và trạng thái khởi tạo | Ảnh được cập nhật lặp | Dùng tín hiệu CLIP để hướng việc tạo ảnh |

### 5.5. Ứng dụng và phạm vi

CLIP có thể hỗ trợ phân loại ảnh bằng cách so ảnh với các nhãn viết thành văn bản, tạo chú thích ảnh, đo độ tương đồng, xếp hạng, kiểm duyệt nội dung và tìm kiếm ảnh. VQGAN+CLIP được dùng để tạo ảnh từ văn bản và thử chuyển phong cách; một ảnh khởi đầu có thể được đưa vào để giữ một phần bố cục hoặc làm điểm xuất phát cho **style transfer** (chuyển đổi phong cách). Các ví dụ prompt gồm thành phố kính hình học lúc chạng vạng, ốc đảo giữa sa mạc, vẹt trong lồng theo phong cách lập thể nhiều màu, hoặc con chim như trẻ nhỏ vẽ.

## 6. Giải thích chi tiết

### Tại sao ghép hai mô hình?

VQGAN biết cách chuyển mã ẩn thành ảnh có cấu trúc thị giác hợp lý. Nhưng riêng nó không có tín hiệu trực tiếp cho biết ảnh hiện tại khớp câu “ốc đảo giữa sa mạc” đến đâu. CLIP cung cấp phép đo đó. Khi ảnh tạo ra gần prompt hơn trong không gian đặc trưng, quá trình tối ưu điều chỉnh mã ẩn theo hướng làm tăng độ tương đồng. Có thể hình dung VQGAN là họa sĩ có bảng màu và kỹ năng vẽ đã học, còn CLIP là người chấm mức độ phù hợp với đề bài; người chấm không tự cầm cọ.

Trong suy luận GAN thông thường, mô hình đã huấn luyện một lần rồi dùng nhiều lần: lấy nhiễu, sinh ảnh. Với quy trình VQGAN+CLIP phổ biến, hai mạng nền cũng đã được huấn luyện trước, nhưng mỗi prompt cần một vòng tối ưu riêng trên mã ẩn. Nói “huấn luyện động” chỉ nên hiểu theo nghĩa cập nhật lặp cho mục tiêu prompt cụ thể, không phải mặc định huấn luyện lại trọng số của toàn bộ VQGAN và CLIP. Kết quả phụ thuộc phiên bản, cách khởi tạo, hàm mục tiêu và cấu hình tối ưu.

> [!NOTE] Hiệu chỉnh
> CLIP không hướng dẫn GAN bằng cách tự sinh ảnh và không phải bộ sinh ảnh. VQGAN+CLIP thường tối ưu biểu diễn ẩn theo prompt; mô tả “mỗi lần tái huấn luyện mô hình” dễ khiến người đọc tưởng toàn bộ trọng số được huấn luyện lại.

> [!TIP] Viết prompt
> Nêu chủ thể, bối cảnh, bố cục và phong cách bằng các cụm cụ thể. Nếu prompt chỉ ghi “chim”, kết quả có nhiều hướng diễn giải hơn “chim nhỏ màu xanh đậu trên cành, tranh màu nước”.

> [!WARNING] Độ khớp
> Điểm tương đồng cao không chứng minh ảnh đúng sự thật hay thể hiện chính xác mọi quan hệ trong câu. CLIP có thể ưu tiên vài từ nổi bật, bỏ qua thuộc tính nhỏ, hoặc phản ánh thiên lệch trong dữ liệu huấn luyện.

### So với phân loại CNN

Một bộ phân loại CNN truyền thống có thể được huấn luyện để nhận diện 1.000 lớp ImageNet, theo con số nêu trong tài liệu khóa học. CLIP không bị ràng buộc theo cùng cách vào đúng danh sách lớp cố định: có thể so sánh ảnh với mô tả văn bản chưa gặp. Tuy nhiên “không giới hạn” không có nghĩa là năng lực vô hạn; chất lượng vẫn phụ thuộc dữ liệu, cách viết prompt và khả năng biểu diễn của mô hình. CLIP đánh giá cặp ảnh–văn bản; để có ảnh mới trong thiết lập này vẫn cần VQGAN hoặc một mô hình sinh khác.

## 7. Ví dụ minh họa

Giả sử một người muốn tạo ảnh “ốc đảo giữa sa mạc lúc bình minh, phong cách tranh màu nước”. Họ dùng VQGAN+CLIP và khởi đầu bằng mã ẩn ngẫu nhiên.

1. Prompt được CLIP biến thành vector văn bản. Cụm “ốc đảo”, “sa mạc”, “bình minh” và “tranh màu nước” góp phần xác định hướng so khớp.
2. Decoder VQGAN biến mã ẩn hiện tại thành một ảnh thử. Ảnh có thể còn lẫn lộn vì mã ban đầu chưa được điều chỉnh.
3. CLIP biến ảnh thử thành vector ảnh rồi tính mức tương đồng với vector prompt. Đây là tín hiệu đánh giá, không phải lời mô tả hoàn chỉnh của ảnh.
4. Bộ tối ưu cập nhật mã ẩn để ảnh tiếp theo có đặc trưng gần prompt hơn. Lặp lại bước tạo ảnh và đánh giá; trọng số VQGAN, CLIP thường không phải thứ đang được cập nhật.
5. Người dùng xem kết quả, điều chỉnh prompt nếu ảnh thiếu hồ nước hoặc bình minh. Thêm cụm “hồ nước phản chiếu ánh sáng hồng” làm mục tiêu rõ hơn, nhưng không bảo đảm mọi chi tiết xuất hiện chính xác.

Lý do cần kiểm tra bằng mắt là điểm CLIP chỉ là một tín hiệu. Một ảnh có thể gợi được “sa mạc” và “màu nước” nhưng đặt ốc đảo sai vị trí hoặc tạo vật thể méo. Người dùng chọn kết quả phù hợp mục đích thay vì xem điểm tương đồng như chứng nhận chất lượng.

## 8. Thực hành

Tự thiết kế quy trình cho prompt “một thành phố kính hình học trong tương lai lúc chạng vạng”. Không cần chạy mô hình; hãy ghi cách bạn sẽ đánh giá và tinh chỉnh.

- [ ] Viết prompt gồm chủ thể, thời điểm và phong cách hoặc thuộc tính hình học.
- [ ] Ghi rõ phần việc của VQGAN và phần việc của CLIP.
- [ ] Nêu điều gì được cập nhật trong vòng lặp, và điều gì thường giữ nguyên.
- [ ] Đưa ra hai lỗi hình ảnh mà điểm khớp văn bản không đủ để phát hiện.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Prompt có thể là “thành phố tương lai bằng các khối kính hình học, nhìn từ đường phố lúc chạng vạng”. VQGAN giải mã mã ẩn thành ảnh; CLIP mã hóa ảnh và prompt để đo độ tương đồng; bộ tối ưu cập nhật mã ẩn, còn trọng số các mô hình tiền huấn luyện thường giữ nguyên. Cần kiểm tra các lỗi như cửa sổ biến dạng, đường phố không hợp phối cảnh, hoặc ảnh thiếu chi tiết dù vẫn gợi đúng thành phố và kính. Có thể bổ sung thuộc tính cụ thể vào prompt, nhưng nên xem lại ảnh thay vì mặc định CLIP đảm bảo độ chính xác.

</details>

## 9. Những lỗi thường gặp

- **Nhầm CLIP với bộ sinh ảnh** — CLIP mã hóa và so khớp ảnh–văn bản; VQGAN mới giải mã biểu diễn ẩn thành ảnh.
- **Nhầm tối ưu mã ẩn với huấn luyện lại trọng số** — vòng lặp theo prompt thường cập nhật biểu diễn ảnh, không phải toàn bộ mạng nền.
- **Nhầm mã ẩn liên tục với mã codebook rời rạc** — VQ-VAE lượng tử hóa biểu diễn thành các mã rời rạc; một số quy trình tối ưu dùng biến thể biểu diễn có thể cập nhật được.
- **Nhầm khả năng mở prompt với hiểu biết không giới hạn** — CLIP có thể so khớp mô tả mới, nhưng vẫn có thể bỏ sót quan hệ, chi tiết và thiên lệch.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích bằng một ví dụ vì sao VQGAN và CLIP được ghép với nhau.
2. Mô tả đường đi từ prompt đến ảnh qua các bước chính.
3. Phân biệt huấn luyện trước mô hình với tối ưu cho một prompt.
4. Vì sao độ tương đồng CLIP cao chưa đủ chứng minh ảnh hoàn toàn đúng yêu cầu?

## 11. Câu hỏi ôn tập

### Câu 1

VQGAN là viết tắt của cụm nào?

A. Vector Quantized Generative Adversarial Network  
B. Visual Query Guided Attention Network  
C. Variational Quality Generative Alignment Network  
D. Vector Query Graph Adversarial Network  

**Đáp án:** A. **Giải thích:** Tên đầy đủ của VQGAN là Vector Quantized Generative Adversarial Network; các cụm còn lại không phải tên mô hình.

### Câu 2

CLIP nhận ảnh và văn bản trong nhiệm vụ so khớp để tạo ra điều gì?

A. Một bộ ảnh đã được chỉnh sửa hoàn chỉnh  
B. Vector đặc trưng và mức tương đồng giữa hai đầu vào  
C. Trọng số VQGAN mới cho mọi prompt  
D. Danh sách cố định đúng 1.000 nhãn ImageNet  

**Đáp án:** B. **Giải thích:** Hai bộ mã hóa đưa ảnh và văn bản vào biểu diễn có thể so sánh; CLIP không tự sinh ảnh, huấn luyện lại VQGAN hay bị buộc vào danh sách nhãn cố định đó.

### Câu 3

Trong quy trình VQGAN+CLIP phổ biến, thành phần nào thường được cập nhật lặp theo prompt?

A. Toàn bộ dữ liệu tiền huấn luyện của CLIP  
B. Bộ phân biệt được viết lại thủ công  
C. Mã hoặc biểu diễn ẩn của ảnh  
D. Danh sách lớp của ImageNet  

**Đáp án:** C. **Giải thích:** Tín hiệu khớp CLIP dùng để tối ưu mã ẩn; các lựa chọn khác không mô tả bước thông thường của quy trình.

### Câu 4

Đâu là cách diễn giải hợp lý nhất về khả năng “không giới hạn ở 1.000 lớp” của CLIP? (chọn nhiều)

A. Có thể so ảnh với mô tả văn bản mới thay vì chỉ chọn từ danh sách lớp cố định  
B. Luôn hiểu đúng mọi câu tiếng Việt, kể cả mô tả mâu thuẫn  
C. Có thể hỗ trợ xếp hạng hoặc tìm ảnh theo mô tả  
D. Tự tạo ảnh hoàn chỉnh mà không cần mô hình sinh  

**Đáp án:** A, C. **Giải thích:** CLIP so khớp mô tả mở và có thể hỗ trợ xếp hạng, tìm kiếm. Nó không bảo đảm hiểu mọi prompt và không phải bộ sinh ảnh.

### Câu 5

Đúng hay sai: CLIP tự vẽ ảnh, còn VQGAN chỉ chấm độ phù hợp giữa ảnh và văn bản.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** VQGAN giải mã mã ẩn để tạo ảnh; CLIP mã hóa và đo mức khớp giữa ảnh với văn bản.

### Câu 6

Trong VQ-VAE, codebook được dùng chủ yếu để làm gì?

A. Lưu danh sách prompt đã nhập  
B. Chọn nhãn lớp ImageNet cho ảnh  
C. Đánh giá ảnh có đúng sự thật hay không  
D. Lượng tử hóa biểu diễn ẩn thành các mã rời rạc  

**Đáp án:** D. **Giải thích:** Codebook cung cấp các mã rời rạc gần với biểu diễn encoder; các vai trò còn lại thuộc nhiệm vụ khác hoặc không phải chức năng của codebook.

### Câu 7

Vì sao người dùng vẫn cần xem xét ảnh do VQGAN+CLIP tạo ra dù mức tương đồng với prompt cao?

**Đáp án:** Mức tương đồng là tín hiệu so khớp, không bảo đảm mọi chi tiết và quan hệ trong prompt đều chính xác. Ảnh vẫn có thể méo, bỏ sót thuộc tính hoặc phản ánh thiên lệch của mô hình.

## 12. Tóm tắt kiến thức

- VQGAN dựa trên VQ-VAE, mã hóa ảnh thành biểu diễn ẩn lượng tử hóa rồi giải mã thành ảnh; cơ chế đối kháng giúp ảnh tự nhiên hơn.
- CLIP mã hóa ảnh và văn bản thành vector để đo độ tương đồng; nó có thể làm việc với mô tả mới mà không chỉ dựa vào danh sách lớp cố định.
- VQGAN+CLIP lặp việc tạo ảnh và đánh giá khớp prompt, thường tối ưu mã ẩn thay vì huấn luyện lại toàn bộ trọng số.
- CNN góp phần xử lý cấu trúc ảnh hiệu quả, còn Transformer mô hình hóa quan hệ rộng hơn giữa các thành phần.
- Điểm CLIP không đảm bảo sự thật, chất lượng hay độ chính xác của mọi chi tiết; cần kiểm tra kết quả và giới hạn thiên lệch.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa *Mạng đối sinh GAN: từ DCGAN đến StyleGAN và VQGAN+CLIP*.
- *Taming Transformers for High-Resolution Image Synthesis*.
- *Learning Transferable Visual Models From Natural Language Supervision*.
- VQ-VAE và lượng tử hóa vector.

## 14. Bài học tiếp theo

Đọc [BigGAN: sinh ảnh quy mô lớn](./02-biggan-sinh-anh-quy-mo-lon.md) để tìm hiểu một hướng GAN khác, tập trung vào sinh ảnh quy mô lớn và điều kiện lớp.
