---
id: "gan--13"
title: "SRGAN: tăng độ phân giải ảnh"
description: "Giải thích cách SRGAN tái tạo ảnh độ phân giải cao bằng mạng sinh và hàm mất mát cảm nhận, đồng thời nhận biết giới hạn của ảnh sắc nét do mô hình tạo ra."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "sieu-phan-giai", "xu-ly-anh"]
objectives:
  - "Giải thích nhiệm vụ siêu phân giải và quy trình Generator–Discriminator của SRGAN."
  - "Phân biệt content loss và adversarial loss trong hàm mất mát cảm nhận."
  - "So sánh Bicubic, ResNet và SRGAN về cách tạo ảnh phóng lớn."
  - "Vận dụng quy trình SRGAN để phân tích một tình huống phục hồi ảnh."
prerequisites:
  - "Ôn tập: GAN có điều kiện và dịch ảnh"
assessment: true
---

# SRGAN: tăng độ phân giải ảnh

> [!SUMMARY] Tóm tắt nhanh
> SRGAN nhận ảnh độ phân giải thấp và tạo ảnh độ phân giải cao có vẻ tự nhiên hơn bằng cách kết hợp mất mát nội dung với tín hiệu đối kháng. Bài học giải thích vì sao ảnh sắc nét có thể trông thật hơn nhưng không nhất thiết khôi phục chính xác mọi chi tiết đã mất.

## 1. Tổng quan

Ảnh độ phân giải thấp thường thiếu chi tiết do thu nhỏ, nén, rung máy hoặc giới hạn của thiết bị chụp. **Super-resolution** (siêu phân giải, SR) là nhiệm vụ tái tạo ảnh độ phân giải cao từ ảnh độ phân giải thấp. SRGAN áp dụng ý tưởng GAN cho nhiệm vụ này: Generator phóng lớn ảnh, còn Discriminator giúp kết quả giống ảnh tự nhiên. Đây là bước chuyển từ GAN dịch ảnh đã học sang tạo ảnh chất lượng cao; bài tiếp theo sẽ xem ESRGAN cải tiến hướng tiếp cận này.

## 2. Mục tiêu học tập

- [ ] Giải thích nhiệm vụ siêu phân giải và quy trình Generator–Discriminator của SRGAN.
- [ ] Phân biệt content loss và adversarial loss trong hàm mất mát cảm nhận.
- [ ] So sánh Bicubic, ResNet và SRGAN về cách tạo ảnh phóng lớn.
- [ ] Vận dụng quy trình SRGAN để phân tích một tình huống phục hồi ảnh.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Ôn tập: GAN có điều kiện và dịch ảnh](../03-dich-anh/04-on-tap-gan-co-dieu-kien-va-dich-anh.md). Cần nhớ Generator tạo đầu ra, còn Discriminator học phân biệt ảnh thật và ảnh sinh. Với ảnh, **CNN** (mạng nơ-ron tích chập) khai thác mẫu cục bộ như cạnh, kết cấu và vùng màu; một ảnh đầu vào có thể điều kiện hóa đầu ra mà không cần nhiễu ngẫu nhiên.

## 4. Thử đoán trước

1. Vì sao phóng ảnh bằng nội suy có thể tạo nhiều pixel hơn mà vẫn không phục hồi được chi tiết?
2. Nếu chỉ khuyến khích ảnh trông thật, mô hình có thể mắc lỗi gì?
3. SRGAN có cần nhận một vector nhiễu ngẫu nhiên như GAN sinh ảnh thông thường không?

## 5. Kiến thức cốt lõi

### 5.1. Siêu phân giải giải quyết việc gì?

Mục tiêu SR là suy ra ảnh độ phân giải cao (HR) từ ảnh độ phân giải thấp (LR). Tăng kích thước chỉ làm lưới pixel lớn hơn; phục hồi chi tiết đòi hỏi mô hình dự đoán cấu trúc có khả năng đã tồn tại trong ảnh. Vì thông tin bị mất có thể không còn trong LR, kết quả là một ước lượng hợp lý chứ không phải bản ghi chắc chắn của cảnh gốc.

Ứng dụng có thể gồm nâng chất lượng ảnh cũ hoặc ảnh thiếu chi tiết, chỉnh sửa ảnh, hình ảnh y tế và giám sát an ninh. Học sâu khiến SR nhận được nhiều quan tâm trong thị giác máy tính vì mạng có thể học mẫu hình ảnh phức tạp thay vì chỉ áp dụng một quy tắc nội suy cố định.

### 5.2. SRGAN phối hợp hai mạng

**SRGAN** (Super-Resolution GAN, GAN siêu phân giải) được Ledig và cộng sự công bố năm 2017. Cách tiếp cận kết hợp phương pháp truyền thống với GAN: thao tác phóng lớn tạo khung ảnh, còn mạng học sâu dự đoán chi tiết và tín hiệu đối kháng khuyến khích kết quả tự nhiên.

Đầu vào Generator là ảnh LR, đầu ra là ảnh SR (ảnh siêu phân giải). Khác với GAN tạo ảnh từ nhiễu, Generator ở đây được điều kiện hóa trực tiếp bởi ảnh LR; nó không cần số ngẫu nhiên làm đầu vào. Discriminator nhận ảnh SR và ảnh HR thật trong huấn luyện rồi học phân biệt chúng.

```mermaid
flowchart LR
A["Ảnh LR"] --> B["Generator"]
B --> C["Ảnh SR"]
C --> D["Discriminator"]
E["Ảnh HR thật"] --> D
D --> F["Tín hiệu đối kháng"]
F --> B
```

Trong sơ đồ, mũi tên phản hồi thể hiện việc cập nhật Generator dựa trên tín hiệu Discriminator khi huấn luyện. Khi suy luận, thường chỉ cần Generator để phóng lớn ảnh mới.

### 5.3. Generator có khối dư

Generator SRGAN dùng **residual blocks** (khối dư) và **skip connections** (kết nối tắt). Kết nối tắt đưa thông tin từ phần trước sang phần sau, giúp mạng giữ lại đặc trưng đã học và học phần biến đổi cần thiết thay vì phải tái tạo mọi thứ từ đầu. Qua nhiều lớp, cách này hỗ trợ học đặc trưng sâu và cho phép mạng kết hợp thích nghi nhiều đặc trưng.

Một quy trình khái quát là trích xuất đặc trưng từ LR, xử lý qua các khối dư, rồi tăng kích thước đặc trưng để tạo ảnh SR. Chi tiết số lớp hoặc cách tăng kích thước tùy cấu hình mô hình; không nên xem một sơ đồ khái quát là toàn bộ đặc tả của mọi bản SRGAN.

### 5.4. Discriminator đánh giá ảnh

Discriminator của SRGAN dựa trên CNN. Trong cách trình bày nhị phân cơ bản, lớp cuối dùng **sigmoid** để ánh xạ điểm số về khoảng 0 đến 1. Giá trị gần 1 biểu thị ảnh được đánh giá là thật; gần 0 biểu thị ảnh giả. Đây là đầu ra phục vụ mục tiêu phân loại trong huấn luyện, không phải một phép đo khách quan rằng ảnh “đẹp” hay đúng với cảnh thật.

### 5.5. Hàm mất mát cảm nhận

**Perceptual loss** (hàm mất mát cảm nhận) của SRGAN kết hợp **content loss** (mất mát nội dung) và **adversarial loss** (mất mát đối kháng). Content loss giữ nội dung, adversarial loss đẩy kết quả về phía phân bố ảnh tự nhiên thông qua Discriminator. Hai mục tiêu bổ trợ nhau: giữ ảnh liên quan đến đầu vào và tạo kết cấu trông hợp lý.

Trong SRGAN, content loss thường dựa trên đặc trưng do mạng VGG trích xuất. So sánh đặc trưng ở tầng sâu có thể phù hợp với tương đồng cảm nhận hơn so với so sánh trực tiếp từng pixel. Mất mát đối kháng không xác nhận rằng chi tiết mới là chính xác; nó chỉ khuyến khích ảnh giống ảnh thật theo những mẫu Discriminator học được.

### 5.6. So sánh các cách tăng độ phân giải

| Phương pháp | Cách hoạt động | Điểm mạnh và hạn chế |
|---|---|---|
| Bicubic | Nội suy giá trị pixel lân cận, không dùng mạng nơ-ron | Đơn giản, nhưng thường cho ảnh mềm hoặc không sắc nét |
| ResNet | Mạng dư học ánh xạ từ LR sang HR | Có thể tốt hơn Bicubic, nhưng kết quả vẫn phụ thuộc dữ liệu và mục tiêu tối ưu |
| SRGAN | Generator phóng ảnh, huấn luyện thêm với Discriminator và mất mát cảm nhận | Có thể tạo ảnh sắc nét, nhiều chi tiết trông tự nhiên; chi tiết có thể là dự đoán |

## 6. Giải thích chi tiết

Ảnh mờ có thể tương ứng với nhiều ảnh rõ khác nhau. Chẳng hạn, vài pixel của một vùng lông thú không xác định chính xác từng sợi lông. Content loss dựa trên đặc trưng VGG cho Generator tín hiệu về cấu trúc và nội dung cấp cao; adversarial loss khuyến khích kết cấu trông giống ảnh thật. Khi chỉ tối ưu sai số pixel, dự đoán trung bình giữa nhiều khả năng có thể làm ảnh trông mượt. Thêm mục tiêu đối kháng thường làm chi tiết nổi bật hơn, nhưng không giải quyết được tính không xác định của ảnh gốc.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Content loss dựa trên VGG được hiểu là so sánh đặc trưng trích xuất từ các tầng mạng, không phải mất mát pixel-wise thuần túy. Cách diễn đạt “pixel-wise” trong phần trình bày dễ gây lẫn giữa không gian pixel và không gian đặc trưng.

Một điểm thực tế là “trông thật” và “đúng với ảnh gốc” không đồng nghĩa. Discriminator có thể khuyến khích kết cấu giống ảnh tự nhiên, nhưng các nét nhỏ được tạo ra có thể không có căn cứ đủ mạnh từ LR. Ví dụ, ảnh khuôn mặt có thể sắc hơn nhưng hình dạng một chi tiết nhỏ bị thay đổi. Trong y tế hoặc giám sát, cần cân nhắc kỹ mục tiêu sử dụng và kiểm tra đầu ra với chuyên gia hay dữ liệu gốc nếu quyết định phụ thuộc vào chi tiết đó.

> [!WARNING] Chi tiết có thể sai
> Xem ảnh SR như một ước lượng được mô hình tạo ra. Không coi chi tiết mới là bằng chứng chắc chắn về cảnh gốc, nhất là khi dùng ảnh cho chẩn đoán, nhận dạng hoặc điều tra.

SRGAN hữu ích khi chất lượng cảm nhận quan trọng, ví dụ phục hồi ảnh cũ để xem hoặc trình bày. Nếu yêu cầu là đo đạc chính xác từng pixel, đánh giá chỉ bằng độ sắc nét là chưa đủ. Cần chọn thước đo và quy trình kiểm tra phù hợp với mục tiêu, đồng thời xem xét ảnh tham chiếu HR nếu có.

> [!TIP] Đọc đầu ra
> Khi so sánh ảnh LR, ảnh Bicubic và ảnh SR, hãy nhìn cả cấu trúc lớn lẫn chi tiết nhỏ. Kiểm tra xem đường nét, vật thể và nội dung còn hợp lý hay chỉ có kết cấu trông sắc hơn.

## 7. Ví dụ minh họa

Giả sử một thư viện muốn phóng lớn ảnh cũ của một con mèo để người xem nhìn rõ hơn. Ảnh LR còn thấy đầu, thân và hướng nhìn, nhưng lông và ria mép bị nhòe.

1. **Xác định đầu vào và đầu ra.** Ảnh LR được đưa vào Generator; mục tiêu là ảnh SR có kích thước cao hơn. Không đưa nhiễu ngẫu nhiên vào như với GAN sinh ảnh tự do, vì ảnh LR đã cung cấp điều kiện về con mèo.
2. **Tạo ảnh ban đầu.** Generator trích xuất đặc trưng, xử lý qua các khối dư và tạo các pixel mới. Kết nối tắt giúp thông tin từ tầng trước tiếp tục được dùng.
3. **Giữ nội dung.** Content loss dựa trên đặc trưng VGG khuyến khích đầu ra vẫn giữ hình dạng và bố cục của con mèo, thay vì biến thành một vật thể khác.
4. **Tăng tính tự nhiên.** Discriminator so sánh ảnh SR với ảnh HR thật trong huấn luyện. Adversarial loss khuyến khích kết cấu lông trông tự nhiên.
5. **Đánh giá giới hạn.** Ria mép rõ hơn có thể chỉ là dự đoán hợp lý. Người phụ trách nên xem nó như chi tiết được mô hình tái tạo, không khẳng định đó chính xác là ria mép trong ảnh gốc.

## 8. Thực hành

**Đề bài:** Một nhóm đang phóng lớn ảnh mờ về một chiếc xe đạp. Hãy mô tả đường đi dữ liệu qua SRGAN, nêu vai trò của hai thành phần mất mát và chỉ ra một giới hạn cần nói với người xem.

- [ ] Nêu rõ ảnh nào đi vào Generator và đầu ra là gì.
- [ ] Giải thích content loss giữ điều gì.
- [ ] Giải thích adversarial loss khuyến khích điều gì.
- [ ] Nêu một lý do khiến chi tiết mới có thể không chính xác.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ảnh LR chiếc xe đạp đi vào Generator và ảnh SR đi ra. Content loss dựa trên đặc trưng VGG giúp bảo toàn nội dung, chẳng hạn bố cục và hình dạng chiếc xe. Adversarial loss dùng tín hiệu từ Discriminator để khuyến khích ảnh SR trông giống ảnh tự nhiên. Vì ảnh LR đã mất thông tin, một nan hoa hoặc mắt xích sắc nét có thể là chi tiết mô hình dự đoán chứ không phải chi tiết được khôi phục chắc chắn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm siêu phân giải với phóng to đơn thuần** — phóng to tăng số pixel; SR học cách dự đoán cấu trúc và chi tiết.
- **Nhầm content loss với adversarial loss** — content loss giữ tương đồng nội dung; adversarial loss khuyến khích đầu ra giống ảnh tự nhiên.
- **Nhầm ảnh sắc nét với ảnh chính xác** — kết cấu rõ có thể hợp lý về thị giác nhưng không được xác nhận bởi ảnh gốc.
- **Nhầm SRGAN với GAN sinh từ nhiễu** — SRGAN nhận ảnh LR làm điều kiện đầu vào cho Generator.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích SR cho người chỉ biết rằng ảnh có chiều rộng và chiều cao theo pixel.
2. Hãy mô tả vì sao SRGAN dùng cả content loss lẫn adversarial loss.
3. Hãy giải thích kết nối tắt trong Generator có ích như thế nào.
4. Hãy nêu một trường hợp cần thận trọng khi dùng ảnh SR và lý do.

## 11. Câu hỏi ôn tập

### Câu 1

Nhiệm vụ chính của siêu phân giải là gì?

A. Tái tạo ảnh độ phân giải cao từ ảnh độ phân giải thấp  
B. Phân loại ảnh thành các lớp vật thể  
C. Xóa mọi nhiễu bằng cách làm ảnh đơn sắc  
D. Tạo nhãn cho từng pixel của ảnh  

**Đáp án:** A. **Giải thích:** SR suy ra ảnh HR từ LR; các lựa chọn còn lại mô tả phân loại, xử lý màu hoặc phân đoạn.

### Câu 2

Trong SRGAN, Generator nhận dữ liệu nào làm đầu vào chính?

A. Chỉ một vector nhiễu ngẫu nhiên  
B. Ảnh HR thật cùng nhãn lớp  
C. Ảnh LR cần được tăng độ phân giải  
D. Điểm số do Discriminator vừa dự đoán  

**Đáp án:** C. **Giải thích:** Ảnh LR là điều kiện để tạo ảnh SR; SRGAN không cần nhiễu ngẫu nhiên làm đầu vào chính.

### Câu 3

Mục tiêu phù hợp nhất của content loss trong SRGAN là gì?

A. Làm Discriminator luôn trả về xác suất bằng nhau  
B. Giữ tương đồng nội dung bằng tín hiệu cảm nhận, thường dựa trên đặc trưng VGG  
C. Tăng độ phân giải bằng nội suy Bicubic  
D. Tạo biến thiên ngẫu nhiên giữa các lần sinh ảnh  

**Đáp án:** B. **Giải thích:** Content loss giữ nội dung và thường so sánh đặc trưng VGG; các phương án khác không mô tả mục tiêu này.

### Câu 4

Adversarial loss giúp SRGAN theo cách nào?

A. Đảm bảo mọi pixel của ảnh SR trùng ảnh HR  
B. Loại bỏ nhu cầu dùng Generator  
C. Chỉ đo kích thước đầu ra mà không xét hình ảnh  
D. Khuyến khích ảnh SR trông tự nhiên qua tín hiệu Discriminator  

**Đáp án:** D. **Giải thích:** Discriminator phân biệt ảnh SR với ảnh HR thật, tạo tín hiệu thúc đẩy tính tự nhiên; nó không đảm bảo trùng pixel.

### Câu 5

Chọn các nhận định đúng về kiến trúc và huấn luyện SRGAN (chọn nhiều).

A. Generator dùng các khối dư và kết nối tắt để tận dụng thông tin từ tầng trước.  
B. Khi suy luận, Discriminator bắt buộc phải tạo ảnh SR từ nhiễu.  
C. Discriminator dựa trên CNN và trong cách phân loại nhị phân cơ bản có thể dùng sigmoid ở lớp cuối.  
D. SRGAN được công bố năm 2017 và kết hợp mất mát nội dung với đối kháng.  

**Đáp án:** A, C, D. **Giải thích:** A, C và D mô tả đúng các ý chính; B sai vì Generator nhận ảnh LR và Discriminator không tạo ảnh.

### Câu 6

Đúng hay sai: nếu ảnh SR có chi tiết sắc nét hơn, các chi tiết đó chắc chắn đã tồn tại chính xác trong ảnh gốc.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ảnh LR có thể đã mất thông tin; SRGAN có thể tạo chi tiết hợp lý về thị giác nhưng không xác nhận chúng chính xác.

### Câu 7

Nêu khác biệt chính giữa Bicubic và SRGAN khi tăng độ phân giải ảnh.

**Đáp án:** Bicubic nội suy pixel theo quy tắc cố định và không dùng mạng nơ-ron. SRGAN học ánh xạ từ ảnh LR sang ảnh SR, đồng thời dùng tín hiệu đối kháng để tạo kết cấu trông tự nhiên hơn.

## 12. Tóm tắt kiến thức

- SR tái tạo ảnh HR từ ảnh LR; nội dung bị mất khiến kết quả chỉ là ước lượng.
- SRGAN được công bố năm 2017, nhận ảnh LR làm đầu vào Generator và không cần nhiễu ngẫu nhiên.
- Generator dùng khối dư và kết nối tắt; Discriminator dựa trên CNN để phân biệt ảnh SR với ảnh HR thật.
- Perceptual loss kết hợp content loss dựa trên đặc trưng cảm nhận và adversarial loss thúc đẩy tính tự nhiên.
- Ảnh sắc nét không đồng nghĩa với chi tiết chính xác; cần xem xét mục đích sử dụng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “Mạng đối sinh GAN: từ DCGAN đến StyleGAN và VQGAN+CLIP”.
- “Photo-Realistic Single Image Super-Resolution Using a Generative Adversarial Network”.
- Khái niệm: siêu phân giải ảnh, perceptual loss, VGG, residual block.

## 14. Bài học tiếp theo

Tiếp tục với [ESRGAN: cải tiến siêu phân giải](./02-esrgan-cai-tien-sieu-phan-giai.md) để tìm hiểu các thay đổi nhằm cải thiện chất lượng ảnh và cách huấn luyện so với SRGAN.
