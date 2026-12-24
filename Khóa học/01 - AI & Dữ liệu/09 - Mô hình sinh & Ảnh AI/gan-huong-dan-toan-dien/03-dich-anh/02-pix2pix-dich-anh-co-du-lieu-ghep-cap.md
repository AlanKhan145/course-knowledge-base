---
id: "gan--10"
title: "Pix2Pix: dịch ảnh có dữ liệu ghép cặp"
description: "Giải thích cách Pix2Pix dùng cặp ảnh đầu vào–đích, U-Net, PatchGAN và tổ hợp GAN loss với L1 loss để học phép dịch ảnh."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "pix2pix", "dich-anh"]
objectives:
  - "Giải thích Pix2Pix và vai trò của dữ liệu ảnh ghép cặp."
  - "Mô tả luồng điều kiện qua Generator, Discriminator, U-Net và PatchGAN."
  - "So sánh GAN loss với L1 loss và nêu giới hạn của từng thành phần."
  - "Vận dụng quy trình tiền xử lý và huấn luyện Pix2Pix cho một bài toán dịch ảnh."
prerequisites:
  - "Bài trước: GAN có điều kiện (cGAN)"
assessment: true
---

# Pix2Pix: dịch ảnh có dữ liệu ghép cặp

> [!SUMMARY] Tóm tắt nhanh
> Pix2Pix học ánh xạ từ ảnh đầu vào sang ảnh đích bằng dữ liệu gồm các cặp tương ứng. Mô hình kết hợp đối kháng để tạo ảnh trông tự nhiên với L1 để giữ cấu trúc gần ảnh đích.

## 1. Tổng quan

Ở bài GAN có điều kiện (cGAN), ta đã thấy điều kiện có thể hướng Generator tạo kết quả theo một đầu vào cụ thể. Pix2Pix áp dụng ý tưởng đó cho dịch ảnh sang ảnh: chẳng hạn biến bản đồ cạnh thành ảnh chụp hoặc bản đồ phân đoạn thành cảnh thực. Điểm cốt yếu là mỗi ảnh đầu vào khi huấn luyện phải đi kèm ảnh đích tương ứng, nên mô hình học được cả vẻ ngoài hợp lý lẫn quan hệ giữa hai miền ảnh. Đây là một phương pháp nền tảng cho bài toán dịch ảnh có giám sát.

## 2. Mục tiêu học tập

- [ ] Giải thích Pix2Pix và vai trò của dữ liệu ảnh ghép cặp.
- [ ] Mô tả luồng điều kiện qua Generator, Discriminator, U-Net và PatchGAN.
- [ ] So sánh GAN loss với L1 loss và nêu giới hạn của từng thành phần.
- [ ] Vận dụng quy trình tiền xử lý và huấn luyện Pix2Pix cho một bài toán dịch ảnh.

## 3. Kiến thức cần chuẩn bị

Đọc [GAN có điều kiện (cGAN)](./01-gan-co-dieu-kien-cgan.md) để nhớ rằng cả bộ tạo lẫn bộ phân biệt đều có thể nhận thông tin điều kiện. Hai ý cần nhớ: Generator tạo đầu ra từ đầu vào; Discriminator đánh giá cặp điều kiện–đầu ra có giống dữ liệu thật hay không. Pix2Pix là một cGAN dành cho ảnh, được giới thiệu trong bài báo “Image-to-Image Translation with Conditional Adversarial Networks” năm 2016.

## 4. Thử đoán trước

1. Vì sao Pix2Pix cần biết ảnh đích tương ứng với mỗi ảnh đầu vào khi huấn luyện?
2. Nếu chỉ dùng L1 loss, ảnh tạo ra có nhất thiết trông tự nhiên không?
3. Discriminator của Pix2Pix cần nhìn thấy ảnh điều kiện hay chỉ ảnh đầu ra?

## 5. Kiến thức cốt lõi

### 5.1. Bài toán dịch ảnh và cặp dữ liệu

**Image-to-image translation** (dịch ảnh sang ảnh) là ánh xạ một ảnh sang ảnh khác có thuộc tính hoặc cách biểu diễn khác. Ảnh đầu vào $x$ có thể là nét vẽ, bản đồ cạnh hoặc bản đồ phân đoạn; ảnh đích $y$ là kết quả mong muốn, ví dụ ảnh chụp tương ứng. **Paired dataset** (tập dữ liệu ghép cặp) chứa những cặp $(x,y)$ đã được căn chỉnh theo nội dung: đường viền của một chiếc giày đi với ảnh chiếc giày đó, hoặc đường nét tòa nhà đi với ảnh công trình tương ứng. Pix2Pix cần các cặp như vậy để biết đáp án mong muốn khi tính sai số.

### 5.2. Hai mạng cùng nhìn điều kiện

**Generator** (bộ tạo) nhận ảnh điều kiện $x$ và tạo ảnh $\hat y=G(x)$; mô tả tổng quát có thể viết $G(x,z)$ với vector nhiễu $z$. Trong cấu hình Pix2Pix phổ biến, đầu ra thường được quyết định chủ yếu bởi $x$ và nhiễu tường minh không phải thành phần bắt buộc trong cách cài đặt. **Discriminator** (bộ phân biệt) nhìn cả điều kiện lẫn ảnh đích: nó so sánh $(x,y)$ thật với $(x,G(x))$ giả. Nhờ vậy, nó không chỉ hỏi “ảnh này có giống ảnh thật không?” mà còn hỏi “ảnh này có hợp với đầu vào không?”.

### 5.3. U-Net giữ thông tin hình học

**U-Net** là cấu trúc Encoder–Decoder có các kết nối tắt giữa tầng mã hóa và tầng giải mã tương ứng. Encoder dùng tích chập để giảm kích thước không gian và gom đặc trưng; Decoder tăng kích thước để dựng ảnh đầu ra. Các kết nối tắt chuyển chi tiết vị trí như biên, góc và đường nét trực tiếp sang phía giải mã, hữu ích khi đầu vào và đầu ra cần căn chỉnh. Một cấu hình thường gặp dùng Conv2D, Batch Normalization và ReLU ở các tầng phù hợp; chi tiết tầng có thể khác theo cách triển khai.

### 5.4. PatchGAN đánh giá các vùng ảnh

**PatchGAN** là Discriminator tạo lưới điểm thật/giả cho các vùng nhỏ thay vì chỉ một nhãn cho toàn bộ ảnh. Mạng giảm kích thước qua các tầng tích chập rồi xuất ma trận điểm; các vùng cục bộ được chấm riêng, giúp thúc đẩy kết cấu và chi tiết trông tự nhiên. Tuy vậy, điều kiện $x$ vẫn được ghép vào đầu vào của Discriminator. PatchGAN không thay thế việc kiểm tra ảnh có đúng cấu trúc tổng thể hay không; L1 và các thành phần khác góp phần giữ quan hệ toàn ảnh.

### 5.5. Hai loại mất mát bổ sung nhau

**GAN loss** (mất mát đối kháng) cho Generator thường dùng sigmoid cross-entropy để so điểm của ảnh giả với nhãn toàn số 1: Generator muốn Discriminator xem $(x,G(x))$ là thật. Discriminator có real loss giữa cặp thật và nhãn 1, cùng fake loss giữa cặp giả và nhãn 0; tổng của hai phần là discriminator loss.

**L1 loss** là sai số tuyệt đối trung bình giữa ảnh tạo và ảnh đích: $L_1=\frac{1}{N}\sum_{i=1}^{N}|\hat y_i-y_i|$, với $N$ là số giá trị điểm ảnh được so sánh. Mất mát Generator thường kết hợp hai mục tiêu: $L_G=L_{\mathrm{GAN}}+\lambda L_1$, trong đó $\lambda$ điều chỉnh mức nhấn mạnh vào độ gần ảnh đích. L1 khuyến khích giống cấu trúc; GAN loss khuyến khích kết cấu chân thực.

| Thành phần | So sánh gì | Tác dụng chính | Điểm cần nhớ |
|---|---|---|---|
| GAN loss của G | Cặp giả với nhãn thật | Tăng tính chân thực theo D | Không bảo đảm khớp chính xác từng điểm ảnh |
| L1 loss của G | Ảnh tạo với ảnh đích | Giữ nội dung và bố cục gần đích | Có thể làm chi tiết mơ hồ khi nhiều đáp án hợp lý |
| Real loss của D | Cặp thật với nhãn 1 | Nhận diện cặp dữ liệu thật | Điều kiện và đích phải đi cùng nhau |
| Fake loss của D | Cặp giả với nhãn 0 | Nhận diện ảnh G tạo | Cùng real loss tạo mục tiêu huấn luyện D |

### 5.6. Luồng dữ liệu và huấn luyện

```mermaid
flowchart LR
A["Cặp ảnh x và y"] --> B["Tách và tiền xử lý"]
B --> C["Generator nhận x"]
C --> D["Ảnh giả G x"]
A --> E["Discriminator nhận x và y"]
D --> F["Discriminator nhận x và ảnh giả"]
E --> G["Real loss"]
F --> H["Fake loss và GAN loss"]
D --> I["So sánh L1 với y"]
```

Trong huấn luyện, G tạo ảnh giả từ $x$. D nhận cặp thật $(x,y)$ và cặp giả $(x,G(x))$, rồi tính real loss và fake loss. GAN loss của G được tính từ dự đoán D trên cặp giả với mục tiêu là thật; L1 so ảnh giả với $y$. Tính gradient và cập nhật trọng số của hai mạng luân phiên. Khi suy luận, ta chỉ cần đưa ảnh đầu vào qua G để tạo ảnh.

## 6. Giải thích chi tiết

Dữ liệu ghép cặp là phần giám sát trực tiếp của Pix2Pix. Nếu ảnh cạnh và ảnh chụp không khớp vị trí, L1 sẽ phạt mô hình vì không tái tạo được đích sai lệch; D cũng nhận những cặp thiếu nhất quán. Vì vậy, việc căn chỉnh cặp ảnh quan trọng hơn việc chỉ có nhiều ảnh thuộc hai miền. Khi dữ liệu không có cặp tương ứng, Pix2Pix không thể dùng đúng mục tiêu L1 theo cách này; CycleGAN trong bài tiếp theo giải quyết trường hợp không ghép cặp bằng một mục tiêu khác.

Tiền xử lý thường bắt đầu bằng cách đọc ảnh chứa hai nửa ghép liền nhau, chẳng hạn nửa trái là bản đồ vệ tinh và nửa phải là bản đồ tương ứng. Có thể dùng `tf.io.read_file` để đọc byte và `tf.image.decode_jpeg` để giải mã JPEG. Sau đó đổi kích thước ảnh, ví dụ 256×256 theo quy trình trong tài liệu khóa học, rồi tách trái/phải theo chiều rộng. Kích thước và thứ tự nửa ảnh phải thống nhất để mỗi đầu vào đi với đúng đích. Tăng cường ngẫu nhiên (random jitter) có thể gồm thay đổi kích thước/cắt ngẫu nhiên và lật ngang, nhưng phép biến đổi hình học phải được áp dụng đồng bộ cho cả hai ảnh trong cặp. Chuẩn hóa đưa giá trị điểm ảnh về miền mà mạng mong đợi. Cuối cùng, trộn thứ tự mẫu (shuffle) và gom thành batch.

> [!TIP] Giữ cặp đồng bộ
> Khi cắt hoặc lật một mẫu, áp dụng cùng phép biến đổi cho ảnh điều kiện và ảnh đích. Nếu biến đổi riêng, mô hình sẽ học từ cặp sai vị trí.

> [!WARNING] L1 không đủ
> Chỉ tối thiểu hóa L1 có thể khiến kết quả trung bình và thiếu kết cấu sắc nét, nhất là khi một đầu vào phù hợp với nhiều ảnh đích. GAN loss giúp khuyến khích chi tiết trông thật, nhưng cũng có thể làm huấn luyện khó ổn định hơn.

Đánh giá không nên dựa riêng vào một khái niệm “phân phối điểm ảnh gần nhau”. Phân phối điểm ảnh của ảnh tạo và ảnh thật có thể tương tự nhưng ảnh vẫn đặt sai cửa sổ hoặc sai cấu trúc đối với đầu vào. Hãy xem ảnh cạnh bên ảnh tạo và ảnh đích, kiểm tra cả sự tương ứng, bố cục và kết cấu. Có thể dùng các thước đo định lượng phù hợp với nhiệm vụ, song không có một con số đơn lẻ thay thế việc xem xét chất lượng theo mục tiêu sử dụng.

> [!NOTE] Mức độ nhiễu
> Vector nhiễu $z$ xuất hiện trong mô tả tổng quát của cGAN, nhưng nhiều triển khai Pix2Pix chuẩn không dựa vào đầu vào nhiễu tường minh để đa dạng hóa kết quả. Vì thế, đừng coi việc đưa $z$ vào là yêu cầu bắt buộc của mọi mã Pix2Pix.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn biến đường viền của đôi giày thành ảnh giày thực tế.

1. **Tạo cặp dữ liệu:** với mỗi đường viền, lưu ảnh chụp đúng chiếc giày và căn chỉnh hai ảnh. Lý do: ảnh chụp đó là đích $y$ để tính L1.
2. **Chuẩn bị mẫu:** đọc ảnh ghép, đổi về kích thước thống nhất, tách phần đường viền thành $x$ và ảnh chụp thành $y$. Áp dụng jitter đồng bộ rồi chuẩn hóa.
3. **Tạo đầu ra:** U-Net nhận $x$, dùng các kết nối tắt để giữ đường nét và sinh $\hat y$. Các vùng đầu ra được D xem cùng $x$ qua PatchGAN.
4. **Cập nhật mạng:** D học chấm cặp $(x,y)$ là thật và $(x,\hat y)$ là giả. G vừa cố làm cặp giả đánh lừa D, vừa giảm L1 giữa $\hat y$ và $y$.
5. **Kiểm tra:** đặt đường viền, ảnh tạo và ảnh thật cạnh nhau. Nếu ảnh có vẻ chân thực nhưng hình dáng giày lệch khỏi đường viền, mục tiêu điều kiện chưa đạt; nếu đúng hình nhưng bề mặt nhòe, GAN loss có thể cần đóng góp hiệu quả hơn.

## 8. Thực hành

**Đề bài:** Một tập dữ liệu có ảnh ghép gồm bản đồ phân đoạn ở nửa trái và ảnh chụp khu phố tương ứng ở nửa phải. Hãy viết kế hoạch huấn luyện Pix2Pix, nêu rõ đầu vào/đích, cách chia ảnh, vai trò hai mạng và hai loại loss.

- [ ] Xác định $x$ và $y$.
- [ ] Nêu cách đổi kích thước và tách hai nửa.
- [ ] Mô tả cách áp dụng biến đổi đồng bộ, shuffle và batch.
- [ ] Nêu cặp dữ liệu D cần xem, cùng mục tiêu của GAN loss và L1.
- [ ] Nêu ít nhất hai điều cần quan sát khi đánh giá ảnh tạo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$x$ là bản đồ phân đoạn, $y$ là ảnh khu phố tương ứng. Đọc ảnh ghép, giải mã, đổi kích thước nhất quán rồi chia theo chiều rộng thành hai nửa đúng thứ tự. Nếu dùng jitter hoặc lật, áp dụng cùng phép biến đổi cho cả hai nửa; sau đó chuẩn hóa, trộn mẫu và tạo batch.

U-Net nhận $x$ và tạo $\hat y$. D nhận $(x,y)$ với nhãn thật và $(x,\hat y)$ với nhãn giả; PatchGAN chấm các vùng ảnh. GAN loss khiến G tạo cặp giả khó bị phát hiện, còn L1 kéo $\hat y$ gần $y$ về điểm ảnh. Khi đánh giá, kiểm tra bản đồ đầu vào có được chuyển đúng thành phố tương ứng hay không, đồng thời xem bố cục, biên và độ tự nhiên của kết cấu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu ghép cặp với hai thư mục ảnh độc lập** — cặp phải liên kết cùng nội dung và căn chỉnh để biết ảnh đích tương ứng.
- **Nhầm Discriminator chỉ nhìn ảnh đầu ra với nhìn cặp có điều kiện** — Pix2Pix đưa cả bản đồ đầu vào và ảnh thật/giả vào D.
- **Nhầm L1 loss với GAN loss** — L1 đo sai khác ảnh tạo–đích; GAN loss học tính chân thực qua đối kháng.
- **Nhầm PatchGAN chấm toàn ảnh bằng một nhãn với chấm các vùng** — đầu ra của nó là ma trận điểm theo patch, còn cấu trúc tổng thể cần được xem xét thêm.

## 10. Giải thích bằng lời của bạn

1. Vì sao Pix2Pix cần ảnh ghép cặp, và một ví dụ cặp hợp lệ là gì?
2. Hãy giải thích bằng lời Discriminator nhận đầu vào nào.
3. GAN loss và L1 loss mỗi loại khuyến khích điều gì?
4. Vì sao cần áp dụng cùng phép cắt hoặc lật cho hai ảnh trong một cặp?

## 11. Câu hỏi ôn tập

### Câu 1

Pix2Pix giải quyết loại bài toán nào?

A. Dịch một ảnh sang ảnh có biểu diễn khác bằng cặp tương ứng  
B. Phân loại một ảnh thành một trong nhiều nhãn cố định  
C. Tạo âm thanh từ mô tả văn bản không cần dữ liệu ảnh  
D. Nén ảnh rồi khôi phục mà không cần mục tiêu đích  

**Đáp án:** A. **Giải thích:** Pix2Pix học ánh xạ ảnh sang ảnh, ví dụ bản đồ cạnh sang ảnh thực tế. Các lựa chọn còn lại mô tả những nhiệm vụ khác.

### Câu 2

Với một mẫu huấn luyện Pix2Pix, cặp nào là ví dụ hợp lệ?

A. Hai ảnh ngẫu nhiên cùng kích thước nhưng chụp vật thể khác nhau  
B. Một bản đồ cạnh của tòa nhà và ảnh tòa nhà tương ứng  
C. Hai nhãn lớp không kèm ảnh  
D. Ảnh đầu vào và bản sao có thứ tự điểm ảnh bị xáo trộn  

**Đáp án:** B. **Giải thích:** Hai ảnh phải tương ứng về nội dung để ảnh thứ hai làm đích cho ảnh thứ nhất. Cùng kích thước không đủ tạo thành cặp.

### Câu 3

Discriminator trong Pix2Pix nhận thông tin nào để phân biệt cặp thật và giả?

A. Chỉ ảnh điều kiện, không có ảnh đích hoặc ảnh tạo  
B. Chỉ ảnh tạo, vì đầu vào đã được G xử lý  
C. Ảnh điều kiện cùng ảnh thật hoặc ảnh do G tạo  
D. Vector nhiễu cùng nhãn lớp, không cần ảnh điều kiện  

**Đáp án:** C. **Giải thích:** D đánh giá cặp có điều kiện–đầu ra. Nhìn cả hai giúp nó kiểm tra ảnh đầu ra có phù hợp với ảnh điều kiện hay không.

### Câu 4

PatchGAN đưa ra dạng đánh giá nào?

A. Một nhãn lớp duy nhất cho toàn bộ tập dữ liệu  
B. Một vector nhiễu để thay thế Generator  
C. Một giá trị L1 duy nhất giữa hai ảnh  
D. Một ma trận điểm thật/giả ứng với các vùng ảnh  

**Đáp án:** D. **Giải thích:** PatchGAN chấm các patch cục bộ và xuất lưới điểm. L1 là phép đo khác, còn PatchGAN không tạo nhiễu.

### Câu 5

(chọn nhiều) Những phát biểu nào đúng về Generator loss của Pix2Pix?

A. GAN loss khuyến khích D xem cặp giả là thật  
B. L1 đo sai khác tuyệt đối trung bình với ảnh đích  
C. L1 một mình bảo đảm mọi kết cấu đều chân thực  
D. Hai thành phần có thể kết hợp để cân bằng độ tự nhiên và độ khớp  

**Đáp án:** A, B, D. **Giải thích:** G dùng GAN loss để đánh lừa D, L1 để gần ảnh đích, và hai mục tiêu bổ trợ nhau. L1 không tự bảo đảm kết cấu chân thực.

### Câu 6

Đúng hay sai: Khi lật ngẫu nhiên một mẫu huấn luyện, có thể chỉ lật ảnh điều kiện mà giữ nguyên ảnh đích nếu muốn duy trì cặp ghép.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phép biến đổi hình học cần áp dụng đồng bộ. Nếu chỉ lật một nửa, hai ảnh không còn khớp nội dung và vị trí.

### Câu 7

Vì sao đánh giá Pix2Pix chỉ bằng việc so sánh phân phối điểm ảnh của ảnh giả và ảnh thật có thể chưa đủ?

**Đáp án:** Hai ảnh có thể có phân phối điểm ảnh gần nhau nhưng ảnh giả vẫn không khớp với điều kiện về bố cục hoặc vị trí. Cần kiểm tra cả sự tương ứng với đầu vào và chất lượng kết cấu.

## 12. Tóm tắt kiến thức

- Pix2Pix là cGAN cho dịch ảnh, được giới thiệu trong bài báo năm 2016.
- Mô hình cần dữ liệu ghép cặp, trong đó ảnh điều kiện và ảnh đích tương ứng.
- U-Net thường làm Generator; PatchGAN đánh giá các vùng của cặp điều kiện–đầu ra.
- GAN loss khuyến khích tính chân thực; L1 giữ ảnh tạo gần ảnh đích về cấu trúc và điểm ảnh.
- Tiền xử lý phải tách đúng hai nửa và biến đổi hình học đồng bộ; đánh giá cần xét cả độ khớp điều kiện lẫn vẻ tự nhiên.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “Complete Guide to GANs”.
- “Image-to-Image Translation with Conditional Adversarial Networks”.
- Conditional GAN, U-Net, PatchGAN, sigmoid cross-entropy loss và L1 loss.

## 14. Bài học tiếp theo

Tiếp tục với [CycleGAN: dịch ảnh không cần ghép cặp](./03-cyclegan-dich-anh-khong-can-ghep-cap.md) để tìm hiểu cách học phép dịch ảnh khi không có ảnh đích ghép tương ứng cho từng đầu vào.
