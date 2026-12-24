---
id: "gan--05"
title: "DCGAN: GAN với mạng tích chập"
description: "Giải thích cách DCGAN dùng tích chập để sinh ảnh và vận dụng quy trình dựng, huấn luyện, theo dõi mô hình."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "dcgan", "cnn"]
objectives:
  - "Giải thích vai trò của tích chập trong DCGAN và so sánh với GAN dùng lớp dense."
  - "Mô tả luồng dữ liệu và mục tiêu của Generator, Discriminator trong DCGAN."
  - "Liệt kê các bước tiền xử lý, xây dựng, huấn luyện và trực quan hóa DCGAN."
  - "Vận dụng nguyên tắc chuẩn hóa ảnh và theo dõi ảnh sinh để lập kế hoạch huấn luyện."
prerequisites:
  - "Bài trước: Ôn tập: Nhập môn GAN"
assessment: true
---

# DCGAN: GAN với mạng tích chập
> [!SUMMARY] Tóm tắt nhanh
> DCGAN đưa mạng tích chập vào hai thành phần của GAN để khai thác cấu trúc không gian của ảnh. Bài này giải thích kiến trúc, mục tiêu đối kháng và một quy trình huấn luyện cơ bản, giúp bạn hiểu vì sao DCGAN thường phù hợp hơn với tác vụ ảnh.

## 1. Tổng quan
GAN gốc được công bố năm 2014; DCGAN được Radford và cộng sự công bố năm 2015 như một hướng dùng mạng tích chập sâu cho dữ liệu ảnh. Ý tưởng đối kháng vẫn gồm Generator và Discriminator, nhưng các lớp tích chập giúp mô hình xử lý quan hệ giữa những vùng lân cận trong ảnh. DCGAN là một mốc kiến trúc thực hành quan trọng trước khi khóa chuyển sang WGAN, vốn tập trung vào cách đo và tối ưu khoảng cách giữa phân phối ảnh thật và ảnh sinh. DCGAN có thể tạo ảnh giả trông thuyết phục hơn trong một số thiết lập, nhưng kết quả phụ thuộc dữ liệu, kiến trúc và cách huấn luyện.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của tích chập trong DCGAN và so sánh với GAN dùng lớp dense.
- [ ] Mô tả luồng dữ liệu và mục tiêu của Generator, Discriminator trong DCGAN.
- [ ] Liệt kê các bước tiền xử lý, xây dựng, huấn luyện và trực quan hóa DCGAN.
- [ ] Vận dụng nguyên tắc chuẩn hóa ảnh và theo dõi ảnh sinh để lập kế hoạch huấn luyện.

## 3. Kiến thức cần chuẩn bị
Đọc [Ôn tập: Nhập môn GAN](../01-nhap-mon-gan/04-on-tap-nhap-mon-gan.md) để nhớ rằng GAN có hai mạng cùng cải thiện qua một trò chơi đối kháng. Hai khái niệm cần nhớ: lớp dense kết nối mọi đơn vị của lớp trước với đơn vị lớp sau; lớp convolutional dùng bộ lọc trượt trên dữ liệu để phát hiện mẫu cục bộ như cạnh hoặc họa tiết. Với ảnh, vị trí và quan hệ lân cận có ý nghĩa, nên cách biểu diễn này hữu ích.

## 4. Thử đoán trước
1. Nếu ảnh đầu vào bị làm phẳng thành một vector dài, mô hình còn giữ trực tiếp cấu trúc hàng xóm của các điểm ảnh không?
2. Generator có cần nhận ảnh thật làm đầu vào trong mỗi lượt sinh ảnh không?
3. Vì sao cần xem ảnh được sinh ở nhiều thời điểm huấn luyện thay vì chỉ nhìn một giá trị loss?

## 5. Kiến thức cốt lõi

### 5.1. DCGAN là gì?
**Deep Convolutional Generative Adversarial Network** (mạng đối sinh tích chập sâu, DCGAN) kết hợp khung GAN với các mạng tích chập sâu. GAN gốc thường được trình bày bằng các lớp dense; DCGAN dùng tích chập để khai thác tương quan không gian trong ảnh. Cụm “sâu” nhấn mạnh việc xếp nhiều tầng để học biểu diễn từ đặc trưng đơn giản đến cấu trúc phức tạp hơn.

### 5.2. Hai mạng và luồng dữ liệu
Generator nhận **noise** (nhiễu ngẫu nhiên) làm đầu vào và biến nó thành ảnh giả. Discriminator nhận ảnh thật hoặc ảnh giả và xuất một giá trị trong khoảng 0 đến 1, thường được hiểu là xác suất ảnh thuộc lớp thật. Generator không cần nhìn trực tiếp ảnh thật: nó nhận tín hiệu học qua phản hồi của Discriminator. Discriminator cố phân biệt đúng hai lớp; Generator cố tạo ảnh khiến đối thủ nhận nhầm là thật.

```mermaid
flowchart LR
A["Nhiễu ngẫu nhiên"] --> B["Generator"]
B --> C["Ảnh giả"]
D["Ảnh thật"] --> E["Discriminator"]
C --> E
E --> F["Điểm thật giả"]
F --> B
```

Mũi tên phản hồi biểu diễn gradient dùng để cập nhật Generator trong lúc huấn luyện, không phải Discriminator gửi một ảnh mới trở lại.

### 5.3. Vì sao tích chập phù hợp với ảnh?
Một bộ lọc tích chập có thể phát hiện đặc trưng cục bộ ở nhiều vị trí. Các tầng sau kết hợp những đặc trưng ấy thành cấu trúc lớn hơn. Nhờ đó, mô hình tận dụng được quan hệ không gian thay vì xem mọi điểm ảnh như các phần tử rời rạc của một vector. DCGAN thường dùng tích chập ở Discriminator và phép tích chập chuyển vị để tăng dần kích thước biểu diễn ở Generator; đôi khi có lớp dense để ánh xạ vector nhiễu ban đầu sang tensor đặc trưng.

| Khía cạnh | GAN dùng dense | DCGAN |
|---|---|---|
| Cách kết nối điển hình | Mỗi đơn vị nối rộng tới lớp kế tiếp | Bộ lọc cục bộ trượt trên ảnh hoặc bản đồ đặc trưng |
| Cấu trúc ảnh | Thường phải làm phẳng ảnh, khó giữ quan hệ vị trí trực tiếp | Giữ chiều không gian qua các bản đồ đặc trưng |
| Tình huống phù hợp | Dữ liệu tổng quát hoặc biểu diễn vector | Ảnh, và các khung hình khi mô hình hóa video phù hợp |
| Kết quả | Có thể sinh mẫu giả tùy kiến trúc và dữ liệu | Có thể học mẫu ảnh hiệu quả hơn trong thiết lập thích hợp |

### 5.4. Hàm mất mát và mục tiêu
DCGAN cơ bản dùng **binary cross-entropy** (entropy chéo nhị phân) để phân loại ảnh thành thật hoặc giả. Với nhãn thật $y$ và dự đoán xác suất $p$, dạng mất mát cho một ví dụ là $-[y\log(p)+(1-y)\log(1-p)]$. Discriminator học để cho điểm cao với ảnh thật và thấp với ảnh giả; Generator được cập nhật để ảnh giả nhận điểm “thật” cao hơn. Hai mạng cùng thay đổi nên quá trình huấn luyện có thể dao động.

### 5.5. Quy trình xây dựng
Một quy trình thường gồm: tải và tiền xử lý ảnh; chia thành batch, trộn thứ tự; xây Generator; xây Discriminator; huấn luyện; rồi trực quan hóa ảnh sinh qua các epoch. Ảnh có pixel trong khoảng $[0,255]$ có thể được chuẩn hóa sang $[-1,1]$ nếu đầu ra Generator dùng hàm kích hoạt phù hợp như tanh. Generator có thể bắt đầu bằng Dense, BatchNormalization và Conv2DTranspose. Discriminator thường dùng Conv2D, BatchNormalization, LeakyReLU và tầng cuối Dense cho điểm phân loại. Trong khung như TensorFlow, gradient tape ghi phép tính để lấy gradient; Adam cập nhật tham số của cả hai mạng.

## 6. Giải thích chi tiết

### 6.1. Chuẩn hóa phải nhất quán
Nếu ảnh thật được biến đổi về $[-1,1]$, đầu ra ảnh của Generator cũng nên nằm cùng miền. Nếu một bên ở $[0,1]$ còn bên kia ở $[-1,1]$, Discriminator có thể phân loại dựa trên quy mô số học thay vì học cấu trúc thị giác. Trộn dữ liệu giúp các batch không phản ánh thứ tự cố định của tệp. Batch là nhóm mẫu được xử lý trong một bước cập nhật.

### 6.2. Vì sao ảnh sinh cần được theo dõi?
Loss của hai mạng không nhất thiết giảm đều như trong bài toán dự đoán thông thường. Generator có thể tạo ảnh giống nhau hàng loạt, hoặc Discriminator quá mạnh khiến tín hiệu học cho Generator kém hữu ích. Vì vậy, nên cố định một tập nhiễu kiểm tra và lưu ảnh sinh định kỳ. So sánh các ảnh từ cùng nhiễu qua epoch giúp thấy mô hình đang tạo chi tiết tốt hơn, đứng yên hay suy giảm.

> [!TIP] Mẹo
> Khi xem ảnh theo epoch, giữ nguyên nhiễu đầu vào và cách hiển thị. Nếu đổi cả hai, khó biết khác biệt đến từ quá trình học hay do mẫu ngẫu nhiên mới.

### 6.3. Kết quả phụ thuộc thiết lập
Mạng tích chập khai thác cấu trúc ảnh, nhưng không đảm bảo ảnh luôn đẹp hơn trong mọi dữ liệu hoặc sau một số vòng lặp cố định. Độ phân giải, số kênh, chuẩn hóa, tốc độ học và cân bằng giữa hai mạng đều ảnh hưởng kết quả. Slide minh họa GAN sau 200 epoch và DCGAN sau 100 epoch chỉ là hai ví dụ trực quan; khác số epoch không tạo thành phép so sánh công bằng vì có thể khác dữ liệu, tài nguyên và cấu hình. Theo tài liệu khóa học, hình ảnh do cả GAN lẫn DCGAN tạo ra đều là ảnh giả, không phải ảnh chụp của một đối tượng có thật.

> [!WARNING] Cảnh báo
> Không kết luận mô hình tốt hơn chỉ từ số epoch hoặc một ảnh đẹp. Cần kiểm tra nhiều mẫu, tính đa dạng và điều kiện đánh giá giống nhau.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Lớp dense không chỉ thuộc riêng GAN gốc, và DCGAN không bảo đảm chất lượng cao hơn trong mọi trường hợp. Điểm khác biệt là lựa chọn kiến trúc tích chập để khai thác cấu trúc không gian; kết quả còn tùy thiết lập.

## 7. Ví dụ minh họa
Giả sử bạn muốn huấn luyện DCGAN tạo ảnh nhỏ gồm các vật thể cùng một loại. Có thể lập kế hoạch như sau:

1. Tải ảnh và kiểm tra chúng có cùng kích thước, số kênh hay chưa. Lý do: mỗi batch cần biểu diễn tensor nhất quán.
2. Chuẩn hóa pixel về $[-1,1]$ nếu Generator kết thúc bằng tanh. Lý do: ảnh thật và ảnh sinh cùng thang giá trị.
3. Trộn ảnh rồi chia batch. Lý do: giảm phụ thuộc vào thứ tự lưu tệp.
4. Dùng vector nhiễu làm đầu vào Generator; ánh xạ nó thành bản đồ đặc trưng rồi tăng kích thước bằng Conv2DTranspose. Lý do: tạo cấu trúc ảnh theo từng tầng.
5. Cho ảnh thật và giả qua Discriminator, tính binary cross-entropy; cập nhật Discriminator rồi cập nhật Generator qua phản hồi của Discriminator. Lý do: mỗi mạng nhận mục tiêu riêng trong trò chơi đối kháng.
6. Sau từng epoch, đưa cùng một nhóm nhiễu cố định vào Generator và lưu lưới ảnh. Lý do: quan sát tiến triển theo thời gian mà không nhầm với thay đổi nhiễu.

## 8. Thực hành
Lập sơ đồ huấn luyện DCGAN cho một tập ảnh nhỏ. Nêu rõ miền pixel, đầu vào/đầu ra của từng mạng, loss và cách theo dõi ảnh sinh.

- [ ] Chọn miền pixel cho ảnh thật và giải thích cách làm đầu ra Generator tương thích.
- [ ] Ghi luồng nhiễu → Generator → ảnh giả → Discriminator.
- [ ] Nêu vai trò của ảnh thật trong việc cập nhật Discriminator.
- [ ] Chỉ ra cách so sánh ảnh sinh giữa các epoch.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Chuẩn hóa ảnh thật về $[-1,1]$ và chọn đầu ra Generator tương thích. Nhiễu đi vào Generator để tạo ảnh giả. Discriminator nhận cả ảnh thật và ảnh giả, rồi dùng binary cross-entropy để học phân biệt. Cập nhật Generator qua phản hồi của Discriminator; định kỳ dùng cùng một nhóm nhiễu cố định để tạo ảnh và so sánh tiến triển.

</details>

## 9. Những lỗi thường gặp
- **Nhầm tích chập với dense** — tích chập dùng bộ lọc cục bộ và chia sẻ trọng số theo vị trí; dense kết nối rộng giữa các đơn vị của hai lớp.
- **Nhầm Generator học từ ảnh thật trực tiếp** — Generator nhận nhiễu; tín hiệu về ảnh thật đến gián tiếp qua Discriminator và mục tiêu huấn luyện.
- **Nhầm điểm Discriminator là độ chắc chắn tuyệt đối** — giá trị 0–1 là đầu ra phân loại theo mô hình, không phải chứng nhận ảnh thật ngoài đời.
- **Nhầm nhiều epoch hơn đồng nghĩa chất lượng hơn** — số epoch không thay thế việc xem độ đa dạng, chất lượng và điều kiện đánh giá.

## 10. Giải thích bằng lời của bạn
1. Vì sao DCGAN tận dụng được quan hệ giữa các vùng lân cận của ảnh?
2. Hãy mô tả Generator và Discriminator bằng một câu cho mỗi mạng.
3. Vì sao miền giá trị của ảnh thật và ảnh sinh cần tương thích?
4. Bạn sẽ theo dõi những gì ngoài loss khi huấn luyện DCGAN?

## 11. Câu hỏi ôn tập

### Câu 1
DCGAN được công bố vào năm nào theo tài liệu khóa học?

A. 2014  
B. 2015  
C. 2016  
D. 2017  

**Đáp án:** B. **Giải thích:** DCGAN được công bố năm 2015; kiến trúc GAN gốc được công bố năm 2014.

### Câu 2
Điều gì mô tả đúng nhất khác biệt kiến trúc điển hình giữa GAN gốc và DCGAN?

A. GAN gốc chỉ dùng convolutional, còn DCGAN chỉ dùng dense.  
B. Cả hai loại bỏ Discriminator và chỉ giữ Generator.  
C. GAN gốc thường dùng dense, còn DCGAN dùng tích chập để tận dụng cấu trúc ảnh.  
D. DCGAN dùng ảnh thật làm nhiễu đầu vào của Generator.  

**Đáp án:** C. **Giải thích:** DCGAN đưa các lớp tích chập vào kiến trúc để khai thác tương quan không gian; các phương án còn lại đảo ngược hoặc mô tả sai luồng mạng.

### Câu 3
Generator của DCGAN nhận gì làm đầu vào trực tiếp?

A. Nhiễu ngẫu nhiên  
B. Nhãn thật của Discriminator  
C. Gradient đã chuẩn hóa thành ảnh  
D. Ảnh thật trong batch  

**Đáp án:** A. **Giải thích:** Generator biến nhiễu thành ảnh giả; nó học từ phản hồi của Discriminator chứ không cần nhận ảnh thật làm đầu vào.

### Câu 4
Mục nào thường xuất hiện trong Discriminator DCGAN? (chọn nhiều)

A. Conv2D để xử lý bản đồ ảnh  
B. Conv2DTranspose để tăng kích thước ảnh sinh  
C. BatchNormalization và LeakyReLU trong các tầng trung gian  
D. Dense ở cuối để đưa ra điểm phân loại  

**Đáp án:** A, C, D. **Giải thích:** Discriminator thường dùng Conv2D, có thể dùng BatchNormalization và LeakyReLU, rồi tầng cuối đưa ra điểm. Conv2DTranspose thường gắn với việc tăng kích thước trong Generator.

### Câu 5
Đúng hay sai: Generator DCGAN thường không nhìn trực tiếp ảnh thật và học thông qua phản hồi từ Discriminator.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Generator nhận nhiễu và được cập nhật dựa trên tín hiệu từ Discriminator.

### Câu 6
Vì sao cần chuẩn hóa ảnh thật và đầu ra Generator về miền tương thích?

A. Để Discriminator chỉ nhận một ảnh mỗi epoch.  
B. Để Generator không cần nhận nhiễu.  
C. Để loại bỏ hoàn toàn dao động khi huấn luyện.  
D. Để Discriminator không phân biệt dựa trên khác biệt thang giá trị ngoài ý muốn.  

**Đáp án:** D. **Giải thích:** Cùng miền giá trị giúp việc phân loại tập trung hơn vào nội dung ảnh; việc này không loại bỏ mọi dao động.

### Câu 7
Nêu ngắn gọn một quy trình huấn luyện DCGAN và cách kiểm tra tiến triển.

**Đáp án:** Chuẩn hóa và chia ảnh thành batch, xây Generator và Discriminator, rồi cập nhật hai mạng bằng binary cross-entropy và Adam qua gradient. Định kỳ sinh ảnh từ cùng một nhóm nhiễu cố định để so sánh chất lượng và độ đa dạng qua các epoch.

## 12. Tóm tắt kiến thức
- DCGAN giữ khung đối kháng của GAN nhưng dùng mạng tích chập sâu để xử lý cấu trúc ảnh.
- Generator biến nhiễu thành ảnh giả; Discriminator chấm ảnh thật và giả, cung cấp phản hồi cho Generator.
- Binary cross-entropy là loss phân loại cơ bản; Adam và gradient tape thường được dùng trong quy trình huấn luyện.
- Chuẩn hóa dữ liệu nhất quán, trộn batch và theo dõi ảnh sinh giúp phát hiện vấn đề trong huấn luyện.
- Tích chập phù hợp với nhiều tác vụ ảnh, nhưng không bảo đảm chất lượng cao hơn ở mọi thiết lập.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa *Mạng đối sinh GAN: từ DCGAN đến StyleGAN và VQGAN+CLIP*.
- *Unsupervised Representation Learning with Deep Convolutional Generative Adversarial Networks*.
- Binary cross-entropy; convolutional neural networks; Adam optimizer.

## 14. Bài học tiếp theo
Đọc [WGAN và khoảng cách Wasserstein](./02-wgan-va-khoang-cach-wasserstein.md) để tìm hiểu một cách xây dựng tín hiệu huấn luyện khác nhằm xử lý những khó khăn của GAN đối kháng.
