---
id: "gan--14"
title: "ESRGAN: cải tiến siêu phân giải"
description: "Giải thích cách ESRGAN cải thiện kiến trúc và mục tiêu huấn luyện để tạo ảnh siêu phân giải giàu chi tiết hơn, đồng thời nhận diện giới hạn của các chi tiết được mô hình suy đoán."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "sieu-phan-giai", "esrgan"]
objectives:
  - "Giải thích vai trò của RRDB và việc loại bỏ Batch Normalization trong ESRGAN."
  - "So sánh RaGAN với GAN thông thường và mô tả cách perceptual loss được điều chỉnh."
  - "Phân biệt pixel-wise loss, perceptual loss và GAN loss trong huấn luyện siêu phân giải."
  - "Vận dụng kiến thức để đánh giá kết quả và giới hạn của ESRGAN."
prerequisites:
  - "SRGAN: tăng độ phân giải ảnh"
assessment: true
---

# ESRGAN: cải tiến siêu phân giải
> [!SUMMARY] Tóm tắt nhanh
> ESRGAN cải tiến SRGAN bằng khối RRDB, thay đổi cách dùng đặc trưng trong perceptual loss và dùng RaGAN để so sánh tính chân thực tương đối. Kết quả có thể sắc nét hơn, nhưng chi tiết mới được tạo ra vẫn là suy đoán khi thông tin gốc đã mất.

## 1. Tổng quan

Trong [SRGAN: tăng độ phân giải ảnh](./01-srgan-tang-do-phan-giai-anh.md), ta đã thấy GAN có thể tạo ảnh phóng lớn trông sắc nét hơn cách nội suy đơn giản. Tuy nhiên, ảnh siêu phân giải vẫn có thể mờ, và các chi tiết nhỏ như sợi cỏ hay lông mèo dễ bị tái tạo thiếu tự nhiên. **ESRGAN** (Enhanced Super-Resolution Generative Adversarial Network, GAN siêu phân giải cải tiến) điều chỉnh cả mạng sinh, mạng phân biệt và các hàm mất mát để cải thiện cảm nhận về chi tiết. Bài này tập trung vào các thay đổi đó và nhấn mạnh rằng ảnh sắc nét không đồng nghĩa với việc chi tiết được khôi phục chính xác.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của RRDB và việc loại bỏ Batch Normalization trong ESRGAN.
- [ ] So sánh RaGAN với GAN thông thường và mô tả cách perceptual loss được điều chỉnh.
- [ ] Phân biệt pixel-wise loss, perceptual loss và GAN loss trong huấn luyện siêu phân giải.
- [ ] Vận dụng kiến thức để đánh giá kết quả và giới hạn của ESRGAN.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ mục tiêu của SRGAN: nhận ảnh độ phân giải thấp và sinh ảnh độ phân giải cao có vẻ tự nhiên. Trong GAN, bộ sinh tạo ảnh, còn bộ phân biệt học cách phân biệt ảnh thật với ảnh sinh.

Hai ý cần nhớ: mất mát theo pixel đo độ lệch từng vị trí ảnh; mất mát cảm nhận so sánh đặc trưng mà mạng đã học, nên có thể phản ánh cấu trúc và kết cấu tốt hơn phép so pixel thuần túy.

## 4. Thử đoán trước

1. Nếu hai ảnh có nội dung gần giống nhưng lệch vài pixel, so sánh từng pixel có thể đánh giá chúng ra sao?
2. Vì sao một bộ phân biệt chỉ hỏi “ảnh này thật hay giả?” có thể bỏ qua quan hệ giữa ảnh thật và ảnh sinh?
3. Khi ảnh đầu vào không còn đủ thông tin về hoa văn, mô hình phóng lớn có thể làm gì?

## 5. Kiến thức cốt lõi

### 5.1. Đường đi từ ảnh thấp lên ảnh cao

Ảnh độ phân giải thấp (low-resolution, LR) đi qua lớp tích chập đầu để trích xuất đặc trưng cơ bản. Sau đó, các khối dày đặc dư lồng nhau xử lý đặc trưng; những lớp lấy mẫu lên tăng kích thước không gian để tạo ảnh siêu phân giải (super-resolution, SR).

```mermaid
flowchart LR
A["Ảnh độ phân giải thấp"] --> B["Tích chập trích xuất đặc trưng"]
B --> C["Chuỗi RRDB"]
C --> D["Lấy mẫu lên"]
D --> E["Ảnh siêu phân giải"]
```

### 5.2. RRDB thay cho các khối dư đơn giản

**Residual-in-Residual Dense Block** (RRDB, khối dày đặc dư lồng trong khối dư) là cải tiến kiến trúc trọng tâm. Bên trong RRDB có các khối dày đặc: đầu ra của các lớp tích chập trước được nối vào lớp sau để lớp sau có thể tái sử dụng nhiều mức đặc trưng. Leaky ReLU tạo phi tuyến. Các đường nối dư đưa thông tin đầu vào đi tiếp và kết hợp nó với phần đặc trưng được biến đổi.

Tên gọi trong một số mô tả có thể rút thành RDB, tức residual dense block. Trong ESRGAN, điểm cần nhớ là các cấu trúc dày đặc được lồng trong đường dư; RRDB không chỉ là một khối tích chập thường.

### 5.3. Bỏ Batch Normalization

**Batch Normalization** (chuẩn hóa theo lô, BN) thường chuẩn hóa kích hoạt dựa trên thống kê của một lô dữ liệu. ESRGAN bỏ BN khỏi các khối chính để tránh làm thay đổi phân bố đặc trưng theo cách có thể làm mất hoặc làm yếu thông tin về tương phản và chi tiết. Việc bỏ BN cũng giảm một nguồn biến động do thống kê lô trong mạng siêu phân giải. Điều này không có nghĩa BN luôn có hại trong mọi mạng; đây là lựa chọn kiến trúc phù hợp với mục tiêu bảo toàn đặc trưng ảnh trong ESRGAN.

### 5.4. RaGAN nhìn vào tính chân thực tương đối

**Relativistic Average GAN** (RaGAN, GAN trung bình tương đối) thay đổi cách bộ phân biệt đánh giá. Thay vì chỉ ước lượng ảnh riêng lẻ là thật hay giả, nó ước lượng khả năng ảnh thật có vẻ chân thực hơn ảnh sinh, xét tương đối với trung bình của nhóm ảnh còn lại. Vì vậy, bộ phân biệt cung cấp tín hiệu so sánh trực tiếp hơn cho bộ sinh. Đây là khác biệt về mục tiêu đối kháng, không phải lời bảo đảm rằng huấn luyện luôn ổn định.

### 5.5. Ba loại tín hiệu mất mát

**Perceptual loss** (mất mát cảm nhận) so sánh đặc trưng của ảnh sinh với ảnh độ phân giải cao chuẩn (ground truth, ảnh đích). ESRGAN điều chỉnh vị trí lấy đặc trưng: so sánh đặc trưng ngay trước hàm kích hoạt, trong khi cách SRGAN được mô tả thường lấy đặc trưng sau kích hoạt. Trước kích hoạt, thông tin về độ lớn và dấu của phản hồi có thể được giữ đầy đủ hơn.

**Pixel-wise loss** (mất mát theo từng pixel) có thể dùng sai số bình phương trung bình (mean squared error, MSE) giữa ảnh sinh và ảnh đích. Nó khuyến khích khớp giá trị pixel, nhưng một ảnh trung bình hóa nhiều khả năng có thể trông mờ. **GAN loss** (mất mát đối kháng) khuyến khích ảnh sinh trông giống ảnh thật theo đánh giá của bộ phân biệt.

| Thành phần | So sánh điều gì | Tác động thường hướng tới |
|---|---|---|
| Pixel-wise loss | Giá trị pixel tại các vị trí tương ứng | Khớp ảnh đích về mặt số học |
| Perceptual loss | Đặc trưng trích xuất từ ảnh | Giữ cấu trúc và cảm nhận nội dung |
| GAN loss | Tính chân thực theo bộ phân biệt | Tạo kết cấu trông tự nhiên hơn |

## 6. Giải thích chi tiết

Các mục tiêu trên có thể kéo mô hình theo những hướng khác nhau. MSE muốn giảm sai số pixel; GAN loss có thể chấp nhận pixel lệch nếu kết cấu trông giống ảnh thật; perceptual loss cố giữ đặc trưng cấp cao. Vì thế, thiết kế và cân bằng trọng số giữa các thành phần rất quan trọng. Trong ghi chú của khóa, tổng mất mát được mô tả là kết hợp GAN loss, perceptual loss và khoảng cách pixel. Đây là cách mô tả một cấu hình kết hợp các tín hiệu, không nên hiểu rằng mọi cách triển khai ESRGAN đều bắt buộc dùng cùng một thành phần pixel-wise.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> ESRGAN dùng RRDB, tức các khối dense lồng trong đường dư, chứ không chỉ thay một khối dư bằng một RDB bất kỳ. Cách ghi “tổng mất mát luôn gồm GAN + perceptual + pixel-wise” được hiểu là cấu hình kết hợp; thành phần pixel-wise không phải mô tả bắt buộc cho mọi cấu hình ESRGAN chuẩn.

Đặc trưng trước kích hoạt trong perceptual loss giúp mô hình nhận tín hiệu giàu thông tin hơn so với đặc trưng sau kích hoạt, nơi một số giá trị âm có thể đã bị loại bỏ. Tuy vậy, perceptual loss vẫn phụ thuộc vào mạng trích xuất đặc trưng và cách định nghĩa phép so sánh. Nó không trực tiếp xác minh từng sợi lông có đúng như ảnh gốc hay không.

RaGAN cũng thay cách đặt câu hỏi cho bộ phân biệt: “ảnh thật có chân thực hơn ảnh sinh hay không?” Cách nhìn tương đối có thể cung cấp tín hiệu hữu ích, nhưng không xóa bỏ khó khăn của GAN như mất cân bằng giữa bộ sinh và bộ phân biệt. Chất lượng còn phụ thuộc dữ liệu, kiến trúc, lịch huấn luyện và trọng số hàm mất mát.

> [!WARNING] Chi tiết được suy đoán
> Siêu phân giải không thể khôi phục chính xác thông tin đã biến mất hoàn toàn. Mô hình có thể “tưởng tượng” chi tiết hợp lý dựa trên những dấu vết còn lại, nhưng một khuôn mặt mờ có vô số cách diễn giải khả dĩ. Kết quả sắc nét hơn có thể chứa chi tiết không có trong cảnh ban đầu.

Có một giới hạn nền tảng về lấy mẫu: khi tín hiệu ảnh vượt quá những gì phép lấy mẫu còn giữ được, các thành phần tần số cao có thể bị mất hoặc nhập nhằng. Đây là lý do các kỹ thuật SR dự đoán chi tiết dựa trên thông tin đầu vào và đặc điểm đã học, chứ không thể tái dựng điều không còn căn cứ. Khi đánh giá mặt người, kết cấu cỏ hoặc chữ nhỏ, cần phân biệt “trông hợp lý” với “được xác nhận đúng”.

> [!TIP] Cách đọc kết quả
> So ảnh phóng lớn với ảnh đích ở cùng vùng và cùng tỉ lệ. Kiểm tra đường viền, kết cấu nhỏ và dấu hiệu bị bịa thêm; đừng chỉ dựa vào cảm giác ảnh nào sắc hơn.

So với SRGAN, ESRGAN thường tạo ảnh sắc nét và ít mờ hơn, đồng thời có thể gần ảnh đích hơn về kết cấu cảm nhận. Ví dụ trong tài liệu khóa học nhắc đến vùng cỏ và mặt mèo. Đây là nhận xét định tính, không phải cam kết mọi ảnh ESRGAN đều tốt hơn SRGAN. Nếu đầu vào thiếu chi tiết, hai mô hình có thể đưa ra các dự đoán khác nhau.

## 7. Ví dụ minh họa

Giả sử một ảnh mèo nhỏ bị nhòe, nhưng còn thấy đường viền mắt, mảng màu lông và hướng sáng. Ta muốn phóng ảnh lên để dùng trong một trang giới thiệu.

1. **Đưa ảnh LR vào bộ sinh.** Tích chập đầu tiên trích xuất đường biên và mảng màu còn lại. Các RRDB kết hợp đặc trưng qua nhiều lớp và đường dư, giúp xử lý kết cấu mà vẫn truyền thông tin đầu vào.
2. **Tăng độ phân giải.** Các lớp lấy mẫu lên tạo ảnh lớn hơn. Bộ sinh có thể dự đoán các vệt lông dựa trên dấu hiệu còn lại, chứ không đọc được chi tiết vốn đã mất.
3. **Đối kháng với bộ phân biệt.** RaGAN cung cấp tín hiệu về việc ảnh thật có vẻ chân thực hơn ảnh sinh hay không. Điều này khuyến khích kết cấu thuyết phục.
4. **Cân nhắc các mục tiêu.** Pixel-wise loss kéo màu và vị trí về ảnh đích; perceptual loss so đặc trưng trước kích hoạt; GAN loss khuyến khích vẻ tự nhiên. Nếu vệt lông được sinh trông hợp lý nhưng sai so với ảnh gốc, GAN loss vẫn có thể đánh giá nó là thuyết phục.
5. **Đánh giá đúng mục đích.** Nếu trang chỉ cần ảnh minh họa, kết quả có thể hữu ích. Nếu ảnh dùng để xác định danh tính hoặc bằng chứng, không nên xem chi tiết suy đoán là dữ kiện thật.

## 8. Thực hành

Một nhóm có ảnh cỏ LR và ảnh đích HR để so sánh SRGAN với ESRGAN. Hãy viết 4–6 câu trả lời: ESRGAN thay đổi những gì, mỗi loại mất mát đóng vai trò gì, và cần dè dặt ra sao khi nhận xét chi tiết mới.

Checklist:

- [ ] Nêu RRDB và việc loại bỏ BN.
- [ ] Mô tả RaGAN bằng ý so sánh tương đối.
- [ ] Phân biệt pixel-wise loss, perceptual loss và GAN loss.
- [ ] Nhắc rằng chi tiết mất hoàn toàn không thể được xác nhận là khôi phục chính xác.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

ESRGAN dùng RRDB gồm các khối dày đặc lồng trong đường dư và bỏ BN khỏi các khối chính để tránh làm yếu thông tin đặc trưng. RaGAN so tính chân thực của ảnh thật tương đối với ảnh sinh. Pixel-wise loss khớp giá trị pixel, perceptual loss so đặc trưng trước kích hoạt, còn GAN loss khuyến khích ảnh trông chân thực. Ảnh ESRGAN có thể sắc nét hơn SRGAN, nhất là ở kết cấu như cỏ, nhưng chi tiết đã mất vẫn chỉ được mô hình dự đoán chứ không thể xác nhận là đúng ảnh gốc.

</details>

## 9. Những lỗi thường gặp

- **Nhầm RRDB với một khối tích chập thường** — RRDB có cấu trúc dense và các đường dư lồng nhau.
- **Nhầm RaGAN với GAN chỉ phân loại độc lập từng ảnh** — RaGAN đưa vào cách đánh giá tương đối giữa ảnh thật và ảnh sinh.
- **Nhầm perceptual loss với MSE** — một bên so đặc trưng, bên kia so giá trị pixel tương ứng.
- **Nhầm ảnh sắc nét với ảnh chính xác** — kết cấu thuyết phục có thể là chi tiết mô hình suy đoán.

## 10. Giải thích bằng lời của bạn

1. RRDB truyền và kết hợp đặc trưng qua các lớp như thế nào?
2. Vì sao ESRGAN bỏ Batch Normalization trong các khối chính?
3. RaGAN đặt câu hỏi gì khác với cách phân biệt thật/giả thông thường?
4. Hãy giải thích vì sao ảnh siêu phân giải sắc nét vẫn có thể sai chi tiết.

## 11. Câu hỏi ôn tập

### Câu 1

Thành phần nào đặc trưng cho kiến trúc ESRGAN?

A. RRDB, kết hợp khối dày đặc với đường dư lồng nhau  
B. Một lớp pooling duy nhất thay toàn bộ mạng tích chập  
C. Bộ phân biệt bị loại bỏ trong suốt quá trình huấn luyện  
D. Mạng chỉ dùng phép nội suy cố định, không có bộ sinh  

**Đáp án:** A. **Giải thích:** RRDB là cấu trúc dày đặc dư lồng nhau. Pooling đơn, bỏ bộ phân biệt và nội suy cố định không mô tả kiến trúc ESRGAN.

### Câu 2

RaGAN khác cách GAN thông thường được mô tả ở điểm nào?

A. Chỉ so sánh kích thước ảnh vào và ảnh ra  
B. Ước lượng tính chân thực tương đối giữa ảnh thật và ảnh sinh  
C. Thay bộ sinh bằng một bộ phân loại nhãn  
D. Chỉ đánh giá sai số pixel của ảnh đầu ra  

**Đáp án:** B. **Giải thích:** RaGAN đưa vào đánh giá tương đối về tính chân thực. Các lựa chọn còn lại lần lượt mô tả phép đo kích thước, phân loại nhãn hoặc pixel loss.

### Câu 3

Perceptual loss trong ESRGAN được điều chỉnh vị trí lấy đặc trưng như thế nào?

A. Lấy đặc trưng sau bước lấy mẫu lên cuối cùng  
B. So sánh trực tiếp nhãn của bộ phân biệt  
C. Lấy đặc trưng ngay trước hàm kích hoạt  
D. Chỉ tính trung bình màu của toàn ảnh  

**Đáp án:** C. **Giải thích:** ESRGAN tính perceptual loss trên đặc trưng trước activation. Nhãn phân biệt, kích thước đầu ra và màu trung bình không phải cách điều chỉnh này.

### Câu 4

Một ảnh mờ đã mất dấu vết của hoa văn ban đầu. Điều nào mô tả đúng giới hạn siêu phân giải GAN?

A. Mô hình luôn khôi phục chính xác hoa văn gốc  
B. Bộ phân biệt có thể khôi phục dữ liệu không còn trong ảnh  
C. Tăng độ phân giải bảo đảm loại bỏ mọi nhập nhằng  
D. Mô hình có thể suy đoán hoa văn hợp lý nhưng không bảo đảm đúng  

**Đáp án:** D. **Giải thích:** Mô hình dự đoán từ dấu vết còn lại và phân bố đã học; chi tiết mất hoàn toàn không thể được xác nhận là khôi phục đúng. Ba lựa chọn kia hứa hẹn điều không thể bảo đảm.

### Câu 5

Một cấu hình huấn luyện kết hợp GAN loss, perceptual loss và pixel-wise loss (chọn nhiều). Mỗi thành phần có thể đóng góp gì?

A. GAN loss khuyến khích ảnh có vẻ chân thực  
B. Perceptual loss so sánh đặc trưng của ảnh  
C. Pixel-wise loss đo độ lệch giá trị pixel  
D. Cả ba thành phần đều chỉ đo MSE  

**Đáp án:** A, B, C. **Giải thích:** Ba thành phần lần lượt hướng tới tính chân thực, đặc trưng cảm nhận và độ khớp pixel. Chúng không cùng là MSE.

### Câu 6

Đúng hay sai: ESRGAN loại bỏ Batch Normalization khỏi các khối chính để tránh làm thay đổi đặc trưng có thể mang thông tin chi tiết.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là lý do kiến trúc được nêu cho việc bỏ BN trong các khối chính; điều đó không có nghĩa BN có hại trong mọi mạng.

### Câu 7

Vì sao ảnh ESRGAN có thể trông sắc nét hơn SRGAN nhưng vẫn không thể xem mọi chi tiết nhỏ là chính xác?

**Đáp án:** ESRGAN dùng kiến trúc và tín hiệu huấn luyện khuyến khích kết cấu sắc nét, nhưng mô hình phải suy đoán khi thông tin gốc đã mất. Vì vậy, chi tiết trông tự nhiên chưa chắc trùng với cảnh ban đầu.

## 12. Tóm tắt kiến thức

- ESRGAN cải tiến SRGAN bằng RRDB, bỏ BN khỏi các khối chính, dùng RaGAN và điều chỉnh perceptual loss.
- RRDB kết hợp các khối dày đặc với đường dư lồng nhau để xử lý và truyền đặc trưng.
- RaGAN đánh giá tính chân thực theo quan hệ tương đối giữa ảnh thật và ảnh sinh.
- Pixel-wise, perceptual và GAN loss cung cấp các tín hiệu khác nhau; cấu hình cụ thể có thể khác nhau.
- Siêu phân giải GAN có thể tạo kết cấu sắc nét hơn nhưng không thể bảo đảm khôi phục chi tiết đã mất.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Complete Guide to GANs.
- ESRGAN: Enhanced Super-Resolution Generative Adversarial Networks.
- Residual Dense Networks.
- Định lý lấy mẫu Nyquist–Shannon.

## 14. Bài học tiếp theo

Tiếp tục với [ProGAN và không gian ẩn](./03-progan-va-khong-gian-an.md) để chuyển từ cải thiện ảnh siêu phân giải sang cách tăng dần quy mô tạo ảnh và khảo sát không gian ẩn.
