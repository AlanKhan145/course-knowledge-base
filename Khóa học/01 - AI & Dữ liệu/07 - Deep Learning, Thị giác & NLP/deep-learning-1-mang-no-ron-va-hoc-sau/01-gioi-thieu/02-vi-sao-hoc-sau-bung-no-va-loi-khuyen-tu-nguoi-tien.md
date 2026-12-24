---
id: "dl1--02"
title: "Vì sao học sâu bùng nổ và lời khuyên từ người tiên phong"
description: "Giải thích được những động lực khiến học sâu phát triển nhanh và rút ra cách tự học từ kinh nghiệm của Geoffrey Hinton."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "du-lieu-lon", "relu", "geoffrey-hinton"]
objectives:
  - "Giải thích được quan hệ giữa lượng dữ liệu, kích thước mô hình và hiệu suất"
  - "So sánh được đạo hàm của sigmoid và ReLU và tác động của chúng đến tốc độ học"
  - "Giải thích được vì sao tốc độ huấn luyện quyết định số ý tưởng có thể thử"
  - "Liệt kê được các đóng góp chính và lời khuyên học tập của Geoffrey Hinton"
prerequisites:
  - "Bài trước: Mạng nơ-ron và học có giám sát"
assessment: true
---

# Vì sao học sâu bùng nổ và lời khuyên từ người tiên phong

> [!SUMMARY] Tóm tắt nhanh
> Ý tưởng mạng nơ-ron đã có từ lâu, nhưng chỉ phát huy mạnh khi có đủ dữ liệu, sức tính toán và thuật toán tốt hơn. Hiểu các động lực này giúp bạn biết khi nào nên dùng học sâu và nên cải thiện điều gì.

## 1. Tổng quan

Mạng nơ-ron không phải phát minh mới, vậy vì sao học sâu chỉ bùng nổ trong thời gian gần đây? Câu trả lời nằm ở ba thứ cùng tiến lên: dữ liệu, tính toán và thuật toán. Bài này phân tích từng yếu tố, sau đó giới thiệu Geoffrey Hinton, một người tiên phong của lĩnh vực, cùng lời khuyên dành cho người mới. Đây là bài nội dung cuối của phần giới thiệu, trước khi khóa học đi vào hồi quy logistic và cách huấn luyện mô hình.

## 2. Mục tiêu học tập

- [ ] Giải thích được quan hệ giữa lượng dữ liệu, kích thước mô hình và hiệu suất.
- [ ] So sánh được đạo hàm của sigmoid và ReLU và tác động của chúng đến tốc độ học.
- [ ] Giải thích được vì sao tốc độ huấn luyện quyết định số ý tưởng có thể thử.
- [ ] Liệt kê được các đóng góp chính và lời khuyên học tập của Geoffrey Hinton.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc trước [Mạng nơ-ron và học có giám sát](./01-mang-no-ron-va-hoc-co-giam-sat.md). Hai điều cần nhớ:

- **Học có giám sát** là học một ánh xạ từ đầu vào $x$ sang đầu ra $y$ dựa trên các ví dụ đã có nhãn.
- **Mạng nơ-ron** gồm nhiều đơn vị tính toán đơn giản xếp thành lớp. Mỗi đơn vị tính một tổ hợp tuyến tính của đầu vào rồi đưa qua một hàm kích hoạt.

## 4. Thử đoán trước

1. Nếu tăng dữ liệu huấn luyện lên gấp nhiều lần, mọi thuật toán có tốt lên như nhau không?
2. Đổi một hàm toán học bên trong mạng có thể làm mạng học nhanh hơn không? Vì sao?
3. Huấn luyện mất một tháng và mất một giờ khác nhau thế nào đối với người làm mô hình, ngoài chuyện chờ đợi?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu nhiều lên, hiệu suất thay đổi ra sao

Hãy hình dung một đồ thị: trục ngang là lượng dữ liệu có nhãn, trục dọc là hiệu suất của mô hình.

Với **traditional algorithms** (thuật toán truyền thống) như **SVM** (máy vector hỗ trợ) hay **logistic regression** (hồi quy logistic), khi dữ liệu còn ít, thêm dữ liệu giúp hiệu suất tăng dần. Đến một mức nhất định, đường cong chững lại. Các thuật toán này không tận dụng tốt được lượng dữ liệu rất lớn.

Với **artificial neural network**, viết tắt ANN (mạng nơ-ron nhân tạo), kết quả còn phụ thuộc kích thước mạng:

| Mô hình | Khi dữ liệu tăng mạnh |
|---|---|
| Thuật toán truyền thống | Tăng lúc đầu, sau đó chững lại |
| Mạng nơ-ron nhỏ | Không vượt trội nhiều so với thuật toán truyền thống |
| Mạng nơ-ron trung bình | Cải thiện hơn |
| Mạng nơ-ron lớn | Tiếp tục tăng mạnh, khó chạm trần hơn nhiều |

Vì vậy muốn đạt hiệu suất cao theo hướng này, bạn thường cần cả hai: mạng đủ lớn và dữ liệu đủ nhiều. Trong khóa học, số mẫu huấn luyện được ký hiệu là $m$.

### 5.2. Dữ liệu lớn từ đâu ra

Xã hội ngày càng số hóa. Mỗi hoạt động trên máy tính, website hay ứng dụng di động đều để lại dữ liệu. Camera điện thoại, **accelerometer** (cảm biến gia tốc) và các cảm biến **IoT** (Internet vạn vật) ghi nhận liên tục.

Trước đây dữ liệu ít, nên thuật toán truyền thống hoạt động tốt và đủ dùng. Hiện nay dữ liệu lớn, nên mạng nơ-ron có lợi thế rõ rệt.

### 5.3. Mạng lớn hơn học được nhiều hơn

Các mô hình hiện đại có nhiều **hidden layers** (tầng ẩn), nhiều **parameters** (tham số) và nhiều kết nối. Nhờ đó chúng biểu diễn được những mẫu phức tạp hơn và nhận ra những đặc trưng tinh vi hơn trong dữ liệu.

Ví dụ minh họa: với bài toán nhận diện mèo trong ảnh, một mô hình rất đơn giản khó mô tả được sự đa dạng về tư thế, ánh sáng và góc chụp. Một mạng lớn có thể ghép dần các chi tiết như cạnh, rồi tai và mắt, rồi cả khuôn mặt.

### 5.4. Phần cứng mạnh hơn

**GPU** (bộ xử lý đồ họa) thực hiện rất nhiều phép tính giống nhau cùng lúc, hợp với các phép nhân ma trận của mạng nơ-ron. Ngoài ra còn có phần cứng chuyên dụng:

- **TPU** (bộ xử lý tensor): chip do Google thiết kế cho học máy.
- **FPGA**: chip có thể cấu hình lại mạch sau khi sản xuất.
- **ASIC**: chip thiết kế riêng cho một loại công việc. TPU là một loại ASIC.

Kết nối mạng nhanh hơn cũng giúp truyền và xử lý dữ liệu lớn dễ dàng hơn. Theo tài liệu khóa học, có những việc huấn luyện trước đây mất hàng tháng, nay rút xuống còn vài giờ. Con số cụ thể phụ thuộc mô hình, dữ liệu và phần cứng.

### 5.5. Thuật toán tốt hơn: từ sigmoid sang ReLU

Hàm **sigmoid** và đạo hàm của nó là:

$$\sigma(z) = \frac{1}{1+e^{-z}}, \qquad \sigma'(z) = \sigma(z)\,(1-\sigma(z))$$

Khi $z$ rất lớn hoặc rất âm, đường sigmoid gần như nằm ngang, đạo hàm gần 0. Quá trình học dựa vào **gradient** (độ dốc) để cập nhật tham số, nên độ dốc nhỏ khiến tham số thay đổi rất chậm.

**ReLU** (Rectified Linear Unit, đơn vị tuyến tính chỉnh lưu) được định nghĩa là:

$$\text{ReLU}(z) = \max(0, z)$$

Với $z > 0$, đạo hàm của ReLU luôn bằng 1, không nhỏ dần khi $z$ lớn. Nhờ vậy thuật toán thường hội tụ nhanh hơn. Thay đổi đơn giản này đã giúp mạng nơ-ron học nhanh hơn rất nhiều.

| $z$ | Đạo hàm sigmoid (tính tay, làm tròn) | Đạo hàm ReLU |
|---|---|---|
| 0 | 0,25 | Không xác định tại đúng điểm này |
| 5 | 0,0066 | 1 |
| 10 | 0,000045 | 1 |

### 5.6. Tốc độ tính toán và vòng lặp thử nghiệm

Làm mô hình học sâu hiếm khi đúng ngay lần đầu. Công việc là một vòng lặp:

```mermaid
flowchart LR
    A["Nghĩ ra ý tưởng"] --> B["Viết mã"]
    B --> C["Huấn luyện mô hình"]
    C --> D["Xem kết quả và điều chỉnh"]
    D --> A
```

Nếu mỗi mô hình mất vài tháng để huấn luyện, bạn chỉ thử được rất ít ý tưởng. Nếu chỉ mất vài giờ hoặc vài phút, bạn thử được nhiều mô hình, học từ từng kết quả và tìm ra phương án tốt nhanh hơn. Tính toán nhanh vì thế cũng giúp các thuật toán mới ra đời nhanh hơn.

### 5.7. Bốn động lực và dự báo

Có thể gom lại thành bốn yếu tố: dữ liệu ngày càng lớn, mạng nơ-ron quy mô lớn hơn, phần cứng tính toán mạnh hơn, và cải tiến thuật toán giúp mô hình chạy nhanh hơn.

Ba xu hướng nền vẫn đang tiếp diễn: xã hội tạo ra thêm dữ liệu, GPU và phần cứng tiếp tục cải tiến, cộng đồng nghiên cứu không ngừng tối ưu thuật toán. Do đó học sâu được dự báo còn phát triển mạnh trong nhiều năm tới.

### 5.8. Geoffrey Hinton và con đường đến với AI

**Geoffrey Hinton** được mệnh danh là "cha đẻ" của học sâu. Công trình tiên phong của Hinton về mạng nơ-ron nhân tạo đặt nền tảng cho nhiều hệ thống AI hiện đại và có ảnh hưởng sâu rộng đến ngành khoa học dữ liệu.

Con đường đó không thẳng:

- Thời trung học, Hinton có một người bạn cùng lớp rất giỏi toán, nhờ đó sớm tiếp xúc với tư duy khoa học.
- Hinton bị cuốn hút bởi câu hỏi não bộ lưu trữ thông tin thế nào. Các nghiên cứu của Karl Lashley về trí nhớ gợi ra nhiều câu hỏi về cách não ghi nhớ và xử lý thông tin.
- Ban đầu Hinton học sinh lý học và vật lý, rồi chuyển sang triết học và tâm lý học để tìm hiểu nhận thức và trí thông minh.
- Có một giai đoạn gián đoạn, Hinton làm thợ mộc trước khi quay lại nghiên cứu.
- Sau đó Hinton học AI tại Đại học Edinburgh, làm việc với Christopher Longuet-Higgins. Thời ấy AI có hai hướng lớn: mạng nơ-ron và **symbolic AI** (AI biểu tượng, dựa trên ký hiệu và luật suy diễn).

### 5.9. Các đóng góp chính

**Backpropagation** (lan truyền ngược) là thuật toán tính xem mỗi trọng số góp bao nhiêu vào sai số, đi ngược từ đầu ra về đầu vào. Theo tài liệu khóa học, Hinton cùng David Rumelhart và Ronald Williams phát triển nó từ năm 1982 và công bố trên tạp chí Nature năm 1986. Đây là bước ngoặt trong việc huấn luyện mạng nơ-ron.

Công trình này quan trọng vì:

- Phá bỏ một rào cản lớn của AI thời đó: làm sao huấn luyện các tầng ẩn.
- Cho thấy mạng có thể tự học **semantic representations** (biểu diễn ngữ nghĩa) của từ.
- Đặt nền cho các phát triển về sau như Word2Vec, BERT, GPT, mở đường cho **NLP** (xử lý ngôn ngữ tự nhiên), thị giác máy tính và nhiều hệ thống AI mạnh hơn.

Hai đóng góp khác:

- **Boltzmann machine** (máy Boltzmann): một thuật toán học đơn giản cho mạng nơ-ron kết nối dày đặc. Ý tưởng này được ứng dụng rộng, từ hệ thống đề xuất trong cuộc thi Netflix Prize đến nghiên cứu AI hiện đại.
- **Deep Belief Networks**, viết tắt DBN (mạng tin tưởng sâu): mở ra cách học từng lớp đặc trưng ẩn, tạo nền cho các mô hình học sâu hiện đại và đóng góp lớn cho học không giám sát.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Rumelhart, Hinton và Williams không phải những người đầu tiên nghĩ ra lan truyền ngược, vì đã có các công trình đi trước. Bài báo năm 1986 của họ có vai trò làm phương pháp này được biết đến rộng rãi. Ngoài ra, mô hình dùng trong Netflix Prize là biến thể **Restricted Boltzmann Machine** (máy Boltzmann giới hạn), không phải dạng kết nối dày đặc ban đầu.

### 5.10. Quan điểm và lời khuyên của Hinton

Về hướng phát triển của AI, Hinton nhấn mạnh sự khác biệt giữa học có giám sát (học từ dữ liệu có nhãn) và **unsupervised learning** (học không giám sát, tìm cấu trúc trong dữ liệu không nhãn). Hinton tin học không giám sát sẽ là tương lai của AI. Thách thức còn lại là làm cho AI học giống con người hơn, và cần các phương pháp học không giám sát hiệu quả hơn.

Lời khuyên cho người mới:

- Đọc tài liệu có chọn lọc. Đừng chỉ tiếp thu, hãy phân tích xem nghiên cứu hiện tại sai hoặc thiếu ở đâu.
- Tin vào trực giác và sự sáng tạo của mình.
- Viết code thường xuyên để hiểu sâu thuật toán và mô hình. Học qua thực hành là cách nhanh nhất để nắm vững AI.

## 6. Giải thích chi tiết

### Vì sao thuật toán truyền thống chững lại

Hồi quy logistic chỉ vẽ được một ranh giới tuyến tính trên các đặc trưng được đưa vào. Nếu quy luật thật phức tạp hơn thế, thêm một triệu mẫu cũng không làm ranh giới bớt thẳng. SVM với kernel vẽ được ranh giới cong, nhưng chi phí huấn luyện thường tăng rất nhanh theo số mẫu. Mạng nơ-ron có thể tăng số tầng và số đơn vị để theo kịp độ phức tạp của dữ liệu.

> [!WARNING] Đừng hiểu quá mức
> Mạng lớn không tăng hiệu suất vô hạn. Hiệu suất vẫn bị giới hạn bởi chất lượng nhãn, lượng thông tin có trong đầu vào và khả năng huấn luyện mạng. Thêm một triệu ảnh mờ gắn nhãn sai chưa chắc giúp ích.

Khi dữ liệu ít, thứ hạng giữa các phương pháp không cố định. Một SVM với đặc trưng được thiết kế khéo hoàn toàn có thể hơn một mạng nơ-ron lớn. Lợi thế của mạng lớn lộ rõ ở vùng dữ liệu nhiều.

### Vì sao ReLU giúp học nhanh

Gradient descent cập nhật trọng số theo dạng $w := w - \alpha \, \dfrac{\partial J}{\partial w}$, trong đó $\alpha$ là tốc độ học và $J$ là hàm chi phí. Đạo hàm của hàm kích hoạt là một thừa số trong $\dfrac{\partial J}{\partial w}$. Đạo hàm sigmoid không bao giờ vượt quá 0,25, và qua nhiều tầng các thừa số nhỏ này nhân dồn với nhau. Phần dương của ReLU có đạo hàm bằng 1 nên không làm gradient co lại.

> [!NOTE] Giới hạn của ReLU
> Với $z < 0$, đạo hàm ReLU bằng 0. Một đơn vị luôn nhận giá trị âm trên mọi mẫu sẽ không được cập nhật trọng số đi vào. Sigmoid cũng chưa bị bỏ: nó vẫn hay dùng ở tầng đầu ra của bài toán phân loại nhị phân vì cho giá trị trong khoảng từ 0 đến 1.

### Các yếu tố hỗ trợ lẫn nhau

Dữ liệu lớn làm mạng lớn có đất dùng. Mạng lớn cần phần cứng mạnh. Thuật toán tốt giảm số bước huấn luyện cần thiết. Cả hai điều sau rút ngắn vòng lặp thử nghiệm, nhờ đó người làm nghiên cứu lại tìm ra thêm cải tiến.

> [!TIP] Mẹo tự học
> Sau mỗi ý mới, hãy viết một đoạn code nhỏ để kiểm chứng, rồi tự hỏi: ý này sai hoặc yếu trong trường hợp nào? Cách đó kết hợp cả hai lời khuyên về đọc có phê phán và viết code thường xuyên.

## 7. Ví dụ minh họa

Ví dụ minh họa: Giả sử một nhóm xây mô hình nhận diện sản phẩm lỗi từ ảnh. Họ đang dùng hồi quy logistic. Số ảnh có nhãn đã tăng nhiều lần nhưng độ chính xác gần như đứng yên. Mỗi lần huấn luyện một mạng nơ-ron thử nghiệm trên máy hiện có mất 30 ngày.

**Bước 1: Đọc tín hiệu từ dữ liệu.** Thêm dữ liệu mà hiệu suất không đổi cho thấy mô hình có thể đã chạm trần. Lý do: hồi quy logistic quá đơn giản so với quy luật trong ảnh, nên thu thập thêm ảnh ít có khả năng giúp.

**Bước 2: Chọn hướng cải thiện.** Nhóm chuyển sang mạng nơ-ron và tăng dần kích thước. Lý do: họ đã có nhiều dữ liệu, đúng điều kiện để mạng lớn phát huy.

**Bước 3: Chọn hàm kích hoạt.** Các tầng ẩn dùng ReLU, tầng đầu ra dùng sigmoid. Lý do: ReLU giúp gradient không co lại ở phần dương, còn sigmoid cho đầu ra dạng xác suất "lỗi hay không".

**Bước 4: Rút ngắn vòng lặp.** Giả sử chuyển sang GPU, thời gian mỗi lần huấn luyện còn 3 giờ. Tính tay, trong 30 ngày và chạy nối tiếp:

- Trước: $30 / 30 = 1$ lần thử.
- Sau: $30 \times 24 / 3 = 240$ lần thử.

Lý do bước này quan trọng: con số 240 là giới hạn về máy, thực tế còn cần thời gian phân tích. Nhưng nhóm đã có thể sửa sai ngay trong ngày thay vì chờ cả tháng.

## 8. Thực hành

**Đề bài.** Hãy làm ba việc sau.

1. Tính tay đạo hàm của sigmoid và của ReLU tại $z = 2$ và $z = -2$. Dùng $\sigma(2) \approx 0{,}881$ và $\sigma(-2) \approx 0{,}119$.
2. Giả sử mỗi lần huấn luyện mất 2 ngày, sau khi đổi phần cứng còn 4 giờ. Trong 24 ngày chạy nối tiếp, mỗi trường hợp thử được tối đa bao nhiêu lần?
3. Viết đoạn code NumPy tính hai đạo hàm trên cho một mảng giá trị $z$ để kiểm tra kết quả.

- [ ] Đã tính đủ bốn giá trị đạo hàm.
- [ ] Đã đổi về cùng đơn vị thời gian trước khi chia.
- [ ] Đã chạy code và đối chiếu với phép tính tay.
- [ ] Đã nêu được một câu về ảnh hưởng của đạo hàm nhỏ đến việc học.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Câu 1.** Sigmoid: tại $z = 2$, $0{,}881 \times 0{,}119 \approx 0{,}105$. Tại $z = -2$, $0{,}119 \times 0{,}881 \approx 0{,}105$. ReLU: đạo hàm bằng 1 tại $z = 2$ và bằng 0 tại $z = -2$.

**Câu 2.** 24 ngày là 576 giờ. Mỗi lần 2 ngày cho $24 / 2 = 12$ lần. Mỗi lần 4 giờ cho $576 / 4 = 144$ lần.

**Câu 3.**

```python
import numpy as np

z = np.array([-10.0, -2.0, 2.0, 10.0])

s = 1 / (1 + np.exp(-z))
d_sigmoid = s * (1 - s)
d_relu = (z > 0).astype(float)

print(d_sigmoid)
print(d_relu)
```

Đạo hàm nhỏ làm mỗi bước cập nhật trọng số nhỏ, nên mô hình học chậm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm "nhiều dữ liệu" với "chắc chắn tốt hơn"**: mô hình quá đơn giản vẫn chững lại. Hãy xem cả kích thước mô hình và chất lượng nhãn.
- **Nhầm đạo hàm của ReLU với giá trị của ReLU**: với $z = 5$, giá trị ReLU là 5, còn đạo hàm là 1.
- **Nhầm tốc độ tính toán với độ chính xác**: phần cứng nhanh không tự làm một lần huấn luyện y hệt cho kết quả tốt hơn. Lợi ích đến từ việc thử được nhiều ý tưởng và huấn luyện được mô hình lớn hơn.
- **Nhầm lan truyền ngược với toàn bộ quá trình học**: lan truyền ngược tính gradient, còn gradient descent dùng gradient đó để cập nhật trọng số.

## 10. Giải thích bằng lời của bạn

1. Vẽ lại đồ thị hiệu suất theo lượng dữ liệu và giải thích từng đường cho một người chưa học.
2. Vì sao đổi sigmoid sang ReLU ở tầng ẩn thường giúp mạng học nhanh hơn?
3. Trong công việc hoặc dự án của bạn, vòng lặp thử nghiệm đang chậm ở bước nào?
4. Lời khuyên nào của Hinton bạn sẽ áp dụng trong tuần này, và áp dụng bằng việc làm cụ thể gì?

## 11. Câu hỏi ôn tập

### Câu 1

Khi lượng dữ liệu có nhãn tăng rất lớn, điều nào thường đúng?

A. Hồi quy logistic tăng hiệu suất đều đặn và không có điểm chững lại  
B. Mạng nơ-ron lớn thường còn cải thiện khi thuật toán truyền thống đã chững  
C. Mạng nơ-ron nhỏ luôn vượt xa mạng lớn vì có ít tham số phải học hơn  
D. Mọi mô hình đạt cùng một hiệu suất vì dữ liệu quyết định toàn bộ kết quả  

**Đáp án:** B. **Giải thích:** mạng lớn đủ khả năng tận dụng thêm dữ liệu. A sai vì thuật toán truyền thống thường chững lại. C sai vì mạng nhỏ bị hạn chế khả năng biểu diễn. D sai vì kích thước và loại mô hình vẫn ảnh hưởng đến kết quả.

### Câu 2

Vì sao dùng sigmoid ở các tầng ẩn có thể làm quá trình học chậm?

A. Đầu ra của sigmoid có thể âm rất lớn, khiến các phép nhân ma trận bị tràn số  
B. Sigmoid không có đạo hàm, nên không thể áp dụng thuật toán lan truyền ngược  
C. Đạo hàm của sigmoid gần 0 khi đầu vào rất lớn hoặc rất âm  
D. Đạo hàm của sigmoid luôn bằng 1, khiến mỗi bước cập nhật trọng số quá lớn  

**Đáp án:** C. **Giải thích:** ở hai đầu, đường sigmoid gần như phẳng nên gradient rất nhỏ và trọng số thay đổi chậm. A sai vì đầu ra sigmoid nằm giữa 0 và 1. B sai vì sigmoid có đạo hàm tại mọi điểm. D sai vì đạo hàm sigmoid lớn nhất chỉ là 0,25.

### Câu 3

Những yếu tố nào đã thúc đẩy học sâu phát triển? (chọn nhiều)

A. Lượng dữ liệu số tăng từ website, ứng dụng và cảm biến  
B. GPU và phần cứng chuyên dụng giúp huấn luyện nhanh hơn  
C. Mạng nơ-ron không còn cần dữ liệu có nhãn cho bất kỳ bài toán nào  
D. Cải tiến thuật toán, chẳng hạn dùng ReLU thay sigmoid ở tầng ẩn  

**Đáp án:** A, B, D. **Giải thích:** dữ liệu, phần cứng và thuật toán đều là động lực. C sai vì học có giám sát vẫn cần dữ liệu có nhãn.

### Câu 4

Đúng hay sai: Ở mọi lượng dữ liệu, một mạng nơ-ron lớn luôn cho hiệu suất cao hơn một SVM.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** khi dữ liệu ít, thứ hạng phụ thuộc nhiều vào cách thiết kế đặc trưng và bài toán cụ thể, nên SVM có thể tốt hơn. Lợi thế của mạng lớn rõ nhất khi dữ liệu nhiều.

### Câu 5

Lợi ích chính của việc rút thời gian huấn luyện từ vài tháng xuống vài giờ đối với người phát triển mô hình là gì?

A. Không còn phải viết lại mã khi muốn thay đổi kiến trúc của mạng nơ-ron  
B. Bảo đảm mô hình đầu tiên được huấn luyện sẽ đạt kết quả tốt nhất có thể  
C. Cho phép bỏ bước xem kết quả vì mô hình tự điều chỉnh sau mỗi lần chạy  
D. Thử được nhiều ý tưởng hơn và điều chỉnh sớm hơn  

**Đáp án:** D. **Giải thích:** vòng lặp ý tưởng, viết mã, huấn luyện, xem kết quả được rút ngắn. A, B, C sai vì tốc độ tính toán không thay người viết mã, không bảo đảm lần đầu tốt nhất và không bỏ được việc phân tích kết quả.

### Câu 6

Công trình nào do Geoffrey Hinton cùng David Rumelhart và Ronald Williams công bố trên tạp chí Nature năm 1986?

A. Thuật toán lan truyền ngược để huấn luyện mạng nơ-ron  
B. Hàm kích hoạt ReLU để thay thế sigmoid trong các tầng ẩn  
C. Máy vector hỗ trợ dùng để phân loại dữ liệu có hai nhãn  
D. Mạng tin tưởng sâu được huấn luyện lần lượt theo từng lớp  

**Đáp án:** A. **Giải thích:** bài báo năm 1986 trình bày lan truyền ngược và làm phương pháp này được biết đến rộng rãi. B và C không phải công trình của bài báo đó. D là đóng góp của Hinton ở giai đoạn sau.

### Câu 7

Giả sử An mới học học sâu và muốn làm theo lời khuyên của Geoffrey Hinton. Cách học nào phù hợp nhất?

A. Đọc hết mọi bài báo trong lĩnh vực rồi mới bắt đầu viết dòng mã đầu tiên  
B. Đọc chọn lọc, tìm chỗ chưa ổn và tự viết mã kiểm chứng  
C. Chấp nhận toàn bộ kết luận đã công bố và tránh đặt câu hỏi theo trực giác riêng  
D. Chỉ gọi thư viện có sẵn và không cần tìm hiểu thuật toán chạy bên trong  

**Đáp án:** B. **Giải thích:** lời khuyên là đọc có phê phán, tin vào trực giác và lập trình thường xuyên. A trì hoãn thực hành, C bỏ tư duy phê phán, D không giúp hiểu sâu.

### Câu 8

Hãy giải thích ngắn gọn vì sao cần cả dữ liệu lớn lẫn mạng nơ-ron lớn để khai thác thế mạnh của học sâu.

**Đáp án:** Mạng lớn có khả năng học các mẫu phức tạp nhưng cần nhiều dữ liệu để học được những mẫu đó một cách đáng tin cậy. Ngược lại, khi dữ liệu rất nhiều, một mô hình quá nhỏ không đủ khả năng tận dụng và hiệu suất sẽ chững lại.

## 12. Tóm tắt kiến thức

- Thuật toán truyền thống thường chững lại khi dữ liệu lớn, còn mạng nơ-ron lớn tiếp tục cải thiện mạnh.
- Bốn động lực của học sâu là dữ liệu, quy mô mạng, phần cứng và thuật toán.
- ReLU có đạo hàm bằng 1 ở phần dương, giúp học nhanh hơn so với vùng gần phẳng của sigmoid.
- Huấn luyện nhanh rút ngắn vòng lặp ý tưởng, viết mã, thử nghiệm và điều chỉnh.
- Geoffrey Hinton có đóng góp lớn về lan truyền ngược, máy Boltzmann và mạng tin tưởng sâu, đồng thời đặt kỳ vọng vào học không giám sát.
- Người mới nên đọc có phê phán, tin vào trực giác và viết code thường xuyên.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu.
- Nên tự đọc thêm: bài báo "Learning representations by back-propagating errors" của Rumelhart, Hinton và Williams; các khái niệm vanishing gradient, Restricted Boltzmann Machine, Deep Belief Networks.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Giới thiệu học sâu](./03-on-tap-gioi-thieu-hoc-sau.md). Bài ôn giúp bạn củng cố các ý về học có giám sát và động lực của học sâu trước khi bắt đầu với hồi quy logistic.
