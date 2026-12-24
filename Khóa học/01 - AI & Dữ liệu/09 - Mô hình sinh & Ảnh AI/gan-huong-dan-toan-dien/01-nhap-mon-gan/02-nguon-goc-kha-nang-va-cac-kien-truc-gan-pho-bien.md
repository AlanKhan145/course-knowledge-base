---
id: "gan--02"
title: "Nguồn gốc, khả năng và các kiến trúc GAN phổ biến"
description: "Giải thích nguồn gốc, phân biệt GAN với phân loại và chọn kiến trúc GAN phù hợp."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "kien-truc-gan", "ung-dung"]
objectives:
  - "Giải thích nguồn gốc và khả năng tạo dữ liệu mới của GAN."
  - "Phân biệt nhiệm vụ phân loại với nhiệm vụ sinh dữ liệu."
  - "So sánh các kiến trúc GAN theo bài toán tiêu biểu."
  - "Đề xuất hướng kiến trúc cho một tình huống."
prerequisites:
  - "Bài trước: GAN là gì và các ứng dụng tiêu biểu"
assessment: true
---

# Nguồn gốc, khả năng và các kiến trúc GAN phổ biến

> [!SUMMARY] Tóm tắt nhanh
> Bài này đặt GAN vào lịch sử mô hình sinh, phân biệt việc tạo dữ liệu mới với phân loại, rồi nối kiến trúc phổ biến với dạng bài toán. Nhận diện đúng bài toán giúp bạn định hướng các chủ đề sẽ học sâu hơn trong khóa.

## 1. Tổng quan

GAN là một hướng của trí tuệ nhân tạo sinh, nổi bật nhờ hai mạng được huấn luyện trong thế đối kháng. Ý tưởng được Ian Goodfellow cùng các nhà nghiên cứu tại Đại học Montreal đề xuất năm 2014. GAN học từ dữ liệu để tạo mẫu mới, nhưng mỗi biến thể thường được thiết kế cho dạng đầu vào và đầu ra cụ thể. Bài này là bản đồ trước khi đi sâu vào cơ chế huấn luyện và các họ kiến trúc ở module sau.

## 2. Mục tiêu học tập

- [ ] Giải thích nguồn gốc và khả năng tạo dữ liệu mới của GAN.
- [ ] Phân biệt nhiệm vụ phân loại với nhiệm vụ sinh dữ liệu.
- [ ] So sánh các kiến trúc GAN theo bài toán tiêu biểu.
- [ ] Đề xuất hướng kiến trúc cho một tình huống.

## 3. Kiến thức cần chuẩn bị

Đọc [GAN là gì và các ứng dụng tiêu biểu](./01-gan-la-gi-va-cac-ung-dung-tieu-bieu.md) để nhớ mục đích chung của mô hình sinh. Dữ liệu huấn luyện là ví dụ giúp mô hình học quy luật; mẫu sinh ra có thể mới nhưng vẫn mang đặc điểm của phân bố dữ liệu đã học. GAN không đơn giản sao chép nguyên một ảnh huấn luyện.

## 4. Thử đoán trước

1. Nếu mô hình trả lời “ảnh này là mèo”, nó đã tạo ảnh mèo mới chưa?
2. Vì sao dịch ảnh từ bản đồ nhãn sang cảnh phố cần đầu vào khác với sinh ảnh từ nhiễu?
3. “Ảnh chân thực” có đồng nghĩa với “ảnh đúng theo yêu cầu” không?

## 5. Kiến thức cốt lõi

### 5.1. GAN ra đời để làm gì?

**Generative Adversarial Network (GAN)** (mạng đối sinh) là một họ mô hình sinh gồm Generator (bộ sinh) và Discriminator (bộ phân biệt). Tên “đối sinh” nhấn mạnh mục tiêu cạnh tranh: bộ sinh tạo mẫu, bộ phân biệt cố nhận ra mẫu thật hay giả. Goodfellow và cộng sự tại Đại học Montreal đề xuất GAN năm 2014. Đây là cột mốc quan trọng của mô hình sinh hiện đại, nhưng không có nghĩa mọi hệ thống sinh ngày nay đều là GAN.

GAN học từ tập dữ liệu thật. Chẳng hạn, nếu dữ liệu gồm ảnh khuôn mặt, bộ sinh có thể tạo khuôn mặt mới mang đặc trưng đã học. “Mới” không đảm bảo độc đáo tuyệt đối hay đúng sự thật về một người cụ thể; đó là mẫu được tổng hợp.

### 5.2. Sinh dữ liệu khác phân loại

**Classification** (phân loại) nhận đầu vào và chọn nhãn phù hợp. Một bộ phân loại có thể nhận ảnh rồi dự đoán mèo hoặc chó. Đầu ra chính là nhãn, không phải ảnh chưa từng có.

**Generation** (sinh dữ liệu) tạo đầu ra mới, chẳng hạn ảnh. Hai nhiệm vụ có thể cùng dùng mạng nơ-ron, nhưng câu hỏi chúng trả lời khác nhau: “Đầu vào thuộc loại nào?” so với “Có thể tạo mẫu nào phù hợp với dữ liệu đã học hoặc điều kiện được đưa vào?”

### 5.3. Hai thành phần và tín hiệu xác thực

Generator tạo dữ liệu; Discriminator đánh giá dữ liệu có giống dữ liệu thật hay không. Trong cách trình bày nhị phân cơ bản, đầu ra của Discriminator là giá trị từ 0 đến 1: gần 0 biểu thị giả, gần 1 biểu thị thật. Đây là điểm số của mô hình, không phải chứng nhận chắc chắn ảnh là thật.

Sơ đồ rút gọn:

~~~mermaid
flowchart LR
    A["Nhiễu hoặc điều kiện đầu vào"] --> B["Generator"]
    B --> C["Mẫu được tạo"]
    D["Mẫu thật từ tập huấn luyện"] --> E["Discriminator"]
    C --> E
    E --> F["Điểm thật giả"]
    F --> B
~~~

Sơ đồ chỉ mô tả luồng ý tưởng. Khi huấn luyện, bộ phân biệt cũng được cập nhật từ mẫu thật và mẫu giả; tín hiệu đánh giá giúp bộ sinh điều chỉnh. Chi tiết vòng cập nhật và hàm mục tiêu sẽ học ở bài “Generator, Discriminator và quá trình huấn luyện đối kháng”.

### 5.4. Bản đồ kiến trúc phổ biến

| Kiến trúc | Bài toán tiêu biểu | Cách hiểu ngắn |
|---|---|---|
| **DCGAN** (GAN tích chập sâu) | Sinh ảnh từ nhiễu | Dùng mạng tích chập làm nền tảng sinh ảnh |
| **Pix2Pix** | Dịch ảnh có cặp đầu vào–đầu ra | Bản đồ nhãn sang cảnh phố; ảnh đen trắng sang màu |
| **CycleGAN** | Dịch hai miền ảnh không cần cặp tương ứng | Mùa hè sang mùa đông; ngựa thường sang ngựa vằn |
| **SRGAN** (GAN siêu phân giải) | Nâng ảnh độ phân giải thấp lên cao | Tập trung tạo chi tiết nhìn sắc nét |
| **StyleGAN** | Sinh và điều khiển ảnh, nhất là chân dung | Ảnh chân thực, phong cách hóa cao |
| **VQGAN** | Biểu diễn và sinh ảnh; có thể kết hợp mô hình văn bản | VQGAN+CLIP là hướng tạo ảnh theo mô tả chữ |
| **BigGAN** | Sinh ảnh quy mô lớn, độ phân giải cao | Nhắm đến ảnh chất lượng cao ở quy mô lớn |
| **PokeGAN** | Tạo nhân vật trong miền dữ liệu cụ thể | Ví dụ minh họa là nhân vật Pokémon |

Bảng là định hướng, không phải giới hạn duy nhất của từng kiến trúc. Các bài sau về DCGAN, Pix2Pix, CycleGAN, SRGAN, StyleGAN và VQGAN+CLIP sẽ đi sâu hơn.

### 5.5. Từ bài toán đến ứng dụng

GAN được ứng dụng trong ảnh, âm nhạc, lời nói và văn bản; mức độ phù hợp khác nhau theo miền, và GAN có ảnh hưởng đặc biệt trong sinh, biến đổi ảnh. Các ví dụ gồm:

- Dịch ảnh-ảnh: bản vẽ thành ảnh thực, đường viền thành ảnh, nhãn thành cảnh phố, hoặc ngày thành đêm.
- Chuyển ảnh đen trắng sang màu; biến ảnh theo phong cách tranh Monet hoặc Van Gogh.
- Dịch miền ảnh như mùa hè sang mùa đông, ngựa thường sang ngựa vằn.
- Siêu phân giải ảnh mờ, chẳng hạn ảnh vẹt hoặc bướm có độ phân giải thấp.
- Sinh ảnh từ văn bản. Ví dụ: “Một con chim nhỏ có đầu đỏ và lông chuyển từ đỏ sang xám”; mô hình tạo ảnh phù hợp mô tả.
- Chỉnh sửa khuôn mặt: thay đổi tuổi hoặc biểu cảm từ vui sang buồn và ngược lại.
- Phục chế ảnh cũ, ảnh hỏng; **inpainting** (điền khuyết ảnh) lấp vùng bị thiếu.
- Tăng cường dữ liệu khi có ít ví dụ huấn luyện; sinh khuôn mặt, nhân vật anime hoặc đối tượng 3D không tồn tại.
- Trò chơi và hoạt hình có thể sinh nhân vật hay môi trường; khoa học, công nghiệp và y tế có thể dùng sinh dữ liệu, mô phỏng hay nâng chất lượng ảnh y tế.

### 5.6. GAN trong bức tranh AI tạo sinh

DALL·E, Stable Diffusion và Midjourney là những ví dụ nổi tiếng về công cụ tạo ảnh từ văn bản trong bức tranh AI tạo sinh hiện đại. Không nên mặc định tất cả đều là GAN: hệ thống có thể dựa trên kiến trúc khác, và cách tạo ảnh thay đổi theo phiên bản. Trong khóa này, VQGAN+CLIP là trường hợp giúp hiểu một cách kết hợp mô hình ảnh với tín hiệu văn bản.

## 6. Giải thích chi tiết

Khác biệt giữa phân loại và sinh ảnh thể hiện ở đầu ra. Bộ phân loại có thể nhận ảnh bướm rồi trả nhãn “bướm”. Mô hình sinh có thể tạo ảnh bướm mới. Một hệ thống thực tế đôi khi kết hợp nhiều thành phần, nhưng nhãn và ảnh vẫn là hai loại kết quả khác nhau.

Trong huấn luyện GAN, bộ sinh khởi đầu từ nhiễu ngẫu nhiên hoặc điều kiện như ảnh đầu vào hay văn bản. Bộ phân biệt nhìn mẫu thật từ tập dữ liệu và mẫu do bộ sinh tạo, rồi đưa ra điểm đánh giá. Qua các lượt cập nhật, bộ sinh cố tạo mẫu khiến bộ phân biệt khó phân biệt hơn. Theo tài liệu khóa học, điểm thật giả được mô tả trong khoảng 0 đến 1; cách diễn giải chính xác phụ thuộc biến thể và hàm mục tiêu.

> [!TIP] Chọn theo đầu vào
> Hãy hỏi trước: mô hình nhận nhiễu, ảnh nguồn hay văn bản? Sinh ảnh từ nhiễu, dịch ảnh có cặp và dịch hai miền không cặp là các thiết lập khác nhau, nên chọn theo cấu trúc bài toán.

Chất lượng ảnh không phải một tiêu chí đơn lẻ. Ảnh có thể sắc nét nhưng sai mô tả; kết quả đúng chủ đề có thể thiếu đa dạng. GAN còn có thể khó huấn luyện hoặc sinh ra ít kiểu mẫu nếu quá trình đối kháng mất cân bằng. Vì vậy, ảnh đẹp không chứng minh mô hình hiểu toàn bộ yêu cầu.

> [!WARNING] Cẩn trọng với ứng dụng
> Ảnh khuôn mặt, ảnh y tế và ảnh dùng làm dữ liệu bổ sung có thể gây hiểu nhầm nếu người xem tưởng đó là ảnh ghi nhận thực tế. Cần ghi rõ dữ liệu tổng hợp và kiểm tra tác động trước khi dùng vào quyết định quan trọng.

Sinh lời nói, văn bản và âm nhạc là những khả năng trong phạm vi AI sinh, nhưng không phải mọi kiến trúc GAN đều xử lý mọi loại dữ liệu. Tương tự, GAN có thể đóng góp vào mô phỏng khoa học hoặc chất lượng ảnh y tế; còn phân tích dự đoán trong tài chính, marketing hay phân loại ý định trong NLP không tự động là ứng dụng sinh của GAN. Cần nêu đúng mục tiêu thay vì gắn nhãn GAN cho mọi bài toán AI.

> [!NOTE] Phạm vi thuật ngữ
> “VQGAN sinh ảnh từ văn bản” thường là cách nói tắt cho quy trình kết hợp VQGAN với mô hình ngôn ngữ-hình ảnh như CLIP. Riêng VQGAN không tự hiểu câu chữ như một hệ thống hoàn chỉnh.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn biến ảnh đường viền căn nhà thành ảnh màu trông như ảnh chụp.

1. Đầu vào là ảnh đường viền, đầu ra là ảnh màu. Đây là dịch ảnh-ảnh, không phải phân loại vì kết quả cần là ảnh.
2. Nếu mỗi đường viền có ảnh chụp tương ứng, đây là thiết lập có cặp. Pix2Pix là kiến trúc tham khảo phù hợp.
3. Nếu chỉ có tập ảnh đường viền và tập ảnh căn nhà, không biết cặp nào tương ứng, bài toán gần với dịch hai miền không ghép cặp; CycleGAN là tham khảo.
4. Nếu chỉ cần làm ảnh chụp độ phân giải thấp rõ hơn, đó là siêu phân giải; SRGAN thuộc hướng này.
5. Đánh giá cả màu sắc, hình dạng và độ phù hợp đầu vào. Ảnh trông thật nhưng đổi cấu trúc căn nhà vẫn là kết quả kém.

Lý do chọn kiến trúc bắt đầu từ quan hệ giữa dữ liệu vào và dữ liệu ra, không phải kiến trúc nào nghe hiện đại hơn.

## 8. Thực hành

**Đề:** Với mỗi tình huống, ghi loại bài toán và kiến trúc tham khảo từ bảng. Nêu một câu giải thích.

- [ ] Tạo nhiều khuôn mặt mới từ nhiễu.
- [ ] Đổi ảnh ngựa thường thành ngựa vằn khi không có cặp ảnh tương ứng.
- [ ] Tăng độ phân giải ảnh bướm mờ.
- [ ] Tạo cảnh phố từ bản đồ nhãn có ảnh tương ứng.
- [ ] Nêu một giới hạn khi diễn giải điểm 0–1 của Discriminator.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Khuôn mặt từ nhiễu: sinh ảnh; DCGAN là kiến trúc nền tảng tham khảo, còn StyleGAN phù hợp khi cần điều khiển phong cách chân dung.
- Ngựa thường sang ngựa vằn không có cặp: dịch miền không ghép cặp; CycleGAN.
- Ảnh bướm mờ: siêu phân giải; SRGAN.
- Bản đồ nhãn có ảnh tương ứng: dịch ảnh có cặp; Pix2Pix.
- Điểm số là đánh giá của mô hình theo thiết lập huấn luyện, không xác minh chắc chắn ngoài đời rằng ảnh là thật.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phân loại với sinh dữ liệu** — phân loại trả nhãn như “mèo”; sinh dữ liệu tạo mẫu mới như ảnh mèo.
- **Nhầm Pix2Pix với CycleGAN** — Pix2Pix thường học từ cặp ảnh tương ứng; CycleGAN thường dùng hai miền không ghép cặp.
- **Nhầm điểm Discriminator với xác suất sự thật khách quan** — điểm 0–1 là đầu ra mô hình, không chứng thực nguồn gốc ảnh.
- **Nhầm mọi công cụ tạo ảnh hiện đại là GAN** — công cụ có thể dùng kiến trúc khác; phân biệt tên ứng dụng với họ mô hình.

## 10. Giải thích bằng lời của bạn

1. GAN khác bộ phân loại ở loại đầu ra như thế nào?
2. Vì sao Generator và Discriminator được gọi là hai mạng đối kháng?
3. Dữ liệu có cặp ảnh ảnh hưởng thế nào đến lựa chọn Pix2Pix hay CycleGAN?
4. Nêu một ứng dụng GAN và một giới hạn cần nhớ khi dùng kết quả.

## 11. Câu hỏi ôn tập

### Câu 1

GAN được đề xuất bởi ai và vào năm nào?

A. Ian Goodfellow cùng các nhà nghiên cứu tại Đại học Montreal, năm 2014  
B. Nhóm nghiên cứu tại Đại học Montreal, năm 2020  
C. Ian Goodfellow cùng cộng sự tại Đại học Stanford, năm 2014  
D. Nhóm tác giả của DCGAN, năm 2012  

**Đáp án:** A. **Giải thích:** GAN được Ian Goodfellow và các nhà nghiên cứu tại Đại học Montreal đề xuất năm 2014; lựa chọn khác sai về năm hoặc đơn vị.

### Câu 2

Đầu ra nào mô tả nhiệm vụ sinh dữ liệu thay vì phân loại?

A. Gán nhãn “mèo” cho ảnh đầu vào  
B. Tạo một ảnh mèo mới dựa trên quy luật đã học  
C. Đếm số vật thể trong ảnh  
D. Chọn ảnh thuộc lớp chó hay mèo  

**Đáp án:** B. **Giải thích:** Sinh dữ liệu tạo mẫu mới; A, C và D là phân tích hoặc phân loại đầu vào.

### Câu 3

Kiến trúc nào là tham khảo cho dịch ảnh có cặp, như bản đồ nhãn sang cảnh phố?

A. CycleGAN  
B. BigGAN  
C. Pix2Pix  
D. SRGAN  

**Đáp án:** C. **Giải thích:** Pix2Pix nhắm đến dịch ảnh có cặp; CycleGAN thường dùng hai miền không ghép cặp, BigGAN sinh ảnh quy mô lớn, SRGAN làm siêu phân giải.

### Câu 4

Kiến trúc nào phù hợp với nâng ảnh độ phân giải thấp lên cao?

A. StyleGAN  
B. Pix2Pix  
C. DCGAN  
D. SRGAN  

**Đáp án:** D. **Giải thích:** SRGAN được thiết kế cho hướng siêu phân giải; các lựa chọn khác gắn với mục tiêu sinh hoặc dịch ảnh khác.

### Câu 5

Khi không có cặp ảnh ngựa thường và ngựa vằn tương ứng, lựa chọn nào phù hợp cho dịch giữa hai miền ảnh? (chọn nhiều)

A. CycleGAN  
B. Pix2Pix  
C. BigGAN  
D. Mô hình dịch ảnh hai miền không ghép cặp  

**Đáp án:** A, D. **Giải thích:** CycleGAN và mô tả tổng quát ở D phù hợp với hai miền không ghép cặp; Pix2Pix thường dùng cặp, BigGAN tập trung sinh ảnh quy mô lớn.

### Câu 6

Đúng hay sai: Điểm Discriminator từ 0 đến 1 chứng minh chắc chắn rằng một ảnh được chụp ngoài đời.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Điểm số là đánh giá của mô hình trong thiết lập cụ thể, không phải chứng cứ chắc chắn về nguồn gốc ảnh.

### Câu 7

Nêu một khác biệt giữa sinh ảnh từ nhiễu và dịch ảnh-ảnh.

**Đáp án:** Sinh ảnh từ nhiễu tạo mẫu mà không nhất thiết có ảnh nguồn cụ thể, còn dịch ảnh-ảnh nhận một ảnh đầu vào và tạo phiên bản thuộc miền đích, chẳng hạn đổi ảnh đen trắng sang ảnh màu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> DALL·E, Stable Diffusion và Midjourney là ví dụ AI tạo ảnh hiện đại nhưng không thể xếp tất cả vào GAN. Phân tích dự đoán tài chính, marketing và phân loại ý định NLP cũng không mặc nhiên là tác vụ sinh của GAN.

## 12. Tóm tắt kiến thức

- GAN là mô hình sinh đối kháng, được Ian Goodfellow và các nhà nghiên cứu tại Đại học Montreal đề xuất năm 2014.
- Phân loại chọn nhãn; sinh dữ liệu tạo mẫu mới dựa trên quy luật đã học.
- Generator tạo mẫu; Discriminator đánh giá thật giả, không chứng nhận sự thật khách quan.
- DCGAN, Pix2Pix, CycleGAN, SRGAN, StyleGAN, VQGAN và BigGAN gắn với mục tiêu khác nhau.
- Chọn kiến trúc dựa vào đầu vào, đầu ra và việc dữ liệu có cặp hay không.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “Complete Guide to GANs”.
- Generative Adversarial Nets
- Deep Convolutional Generative Adversarial Networks
- Image-to-Image Translation with Conditional Adversarial Networks
- Unpaired Image-to-Image Translation using Cycle-Consistent Adversarial Networks
- VQGAN+CLIP

## 14. Bài học tiếp theo

Đọc [Generator, Discriminator và quá trình huấn luyện đối kháng](./03-generator-discriminator-va-qua-trinh-huan-luyen-doi.md) để theo dõi cách hai mạng cập nhật và tác động qua lại trong lúc huấn luyện.
