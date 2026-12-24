---
id: "dl1--03"
title: "Ôn tập: Giới thiệu học sâu"
description: "Sau bài này, người học hệ thống lại được các khái niệm nhập môn học sâu và tự kiểm tra mức độ nắm vững qua bộ câu hỏi có giải thích."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "hoc-co-giam-sat", "relu", "on-tap"]
objectives:
  - "Giải thích được mạng nơ-ron học một hàm ánh xạ từ đầu vào sang đầu ra như thế nào"
  - "So sánh được dữ liệu có cấu trúc với phi cấu trúc và chọn kiến trúc mạng phù hợp"
  - "Liệt kê và giải thích được các yếu tố khiến học sâu bùng nổ"
  - "Vận dụng hàm ReLU để tính tay đầu ra của một nơ-ron đơn giản"
prerequisites:
  - "Bài trước: Vì sao học sâu bùng nổ và lời khuyên từ người tiên phong"
assessment: true
---

# Ôn tập: Giới thiệu học sâu

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại những ý chính của module mở đầu: mạng nơ-ron làm gì, dùng vào đâu và vì sao gần đây mới mạnh. Nắm chắc phần này giúp bạn hiểu lý do đằng sau các kỹ thuật ở những module sau.

## 1. Tổng quan

Module này trả lời bốn câu hỏi. Mạng nơ-ron là gì? Nó tạo ra giá trị ở đâu trong **supervised learning** (học có giám sát)? Vì sao **deep learning** (học sâu) bùng nổ? Và người đi trước, cụ thể là Geoffrey Hinton, khuyên người mới điều gì?

Bài ôn gồm bản đồ khái niệm, bảng thuật ngữ, vài câu giải mẫu, các lỗi dễ mắc và một đề tự kiểm tra. Bạn nên làm đề trước khi đọc đáp án.

## 2. Mục tiêu học tập

- [ ] Giải thích được một mạng nơ-ron học ánh xạ từ $x$ sang $y$ qua những bước nào.
- [ ] So sánh được dữ liệu có cấu trúc và phi cấu trúc, rồi chọn kiểu mạng phù hợp cho bài toán.
- [ ] Liệt kê được các yếu tố thúc đẩy học sâu và giải thích vai trò của từng yếu tố.
- [ ] Tính tay được đầu ra của một nơ-ron dùng ReLU.

## 3. Kiến thức cần chuẩn bị

Đọc lại hai bài của module nếu còn chỗ chưa rõ:

- [Mạng nơ-ron và học có giám sát](./01-mang-no-ron-va-hoc-co-giam-sat.md): mạng nơ-ron, ReLU, các ứng dụng, các loại dữ liệu và kiến trúc.
- Bài trước, [Vì sao học sâu bùng nổ và lời khuyên từ người tiên phong](./02-vi-sao-hoc-sau-bung-no-va-loi-khuyen-tu-nguoi-tien.md): dữ liệu, tính toán, thuật toán và cuộc trò chuyện với Geoffrey Hinton.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
  A["Dữ liệu đầu vào x"] --> B["Mạng nơ-ron"]
  B --> C["Dự đoán đầu ra"]
  C --> D["Hàm mất mát so với nhãn y"]
  D --> E["Lan truyền ngược và gradient descent"]
  E --> B
  F["Dữ liệu lớn"] --> I["Học sâu bùng nổ"]
  G["Phần cứng tính toán"] --> I
  H["Thuật toán tốt hơn"] --> I
  I --> B
```

Nhánh trên là vòng học của mạng. Dữ liệu đi qua mạng để tạo dự đoán, dự đoán được so với nhãn thật. Sai lệch đó được truyền ngược để chỉnh trọng số, rồi vòng lặp chạy lại. Nhánh còn lại cho thấy ba động lực giúp vòng học này hiệu quả ở quy mô lớn: dữ liệu, phần cứng và thuật toán.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Machine learning** (học máy) | Các phương pháp để máy học quy luật từ dữ liệu | Hồi quy logistic lọc thư rác |
| **Deep learning** (học sâu) | Nhánh của học máy, huấn luyện mạng nơ-ron nhiều lớp và tự học đặc trưng từ dữ liệu | Nhận diện khuôn mặt |
| **Artificial neural network, ANN** (mạng nơ-ron nhân tạo) | Mô hình gồm các nơ-ron nối với nhau, lấy cảm hứng từ não bộ, học quan hệ giữa đầu vào và đầu ra | Dự đoán giá nhà |
| **Neuron** (nơ-ron) | Đơn vị tính toán: kết hợp đầu vào với trọng số, rồi qua hàm kích hoạt | $\max(0, wx + b)$ |
| **Perceptron** | Mô hình nơ-ron đơn giản nhất, chỉ có một lớp tính toán | Một nơ-ron quyết định có hoặc không |
| **Weight** (trọng số) và **bias** (hệ số chặn) | Các tham số được điều chỉnh khi huấn luyện | $w$ và $b$ trong $wx + b$ |
| **Activation function** (hàm kích hoạt) | Hàm biến đổi giá trị của nơ-ron, thường phi tuyến | ReLU, sigmoid, tanh |
| **ReLU** (rectified linear unit) | $\mathrm{ReLU}(z) = \max(0, z)$ | $-3$ thành $0$, $2$ giữ là $2$ |
| **Sigmoid** | $\sigma(z) = \dfrac{1}{1 + e^{-z}}$, cho giá trị trong khoảng từ 0 đến 1 | $\sigma(0) = 0.5$ |
| **Softmax** | Biến một vector điểm số thành các xác suất có tổng bằng 1 | Chọn một trong nhiều loại ảnh |
| **Input, hidden, output layer** (lớp đầu vào, lớp ẩn, lớp đầu ra) | Lớp nhận dữ liệu, các lớp xử lý trung gian, lớp trả kết quả | Diện tích nhà vào, giá nhà ra |
| **Deep neural network, DNN** (mạng nơ-ron sâu) | Mạng có nhiều lớp ẩn | Mạng phân loại ảnh |
| **Supervised learning** (học có giám sát) | Học hàm ánh xạ từ $x$ sang $y$ nhờ các cặp mẫu đã có nhãn | Quảng cáo và việc người dùng có nhấp hay không |
| **Unsupervised learning** (học không giám sát) | Học cấu trúc của dữ liệu không có nhãn | Gom nhóm khách hàng |
| **Forward propagation** (lan truyền xuôi) | Tính từ đầu vào qua các lớp đến đầu ra | Tạo dự đoán |
| **Loss function** (hàm mất mát) | Đo độ sai giữa dự đoán và kết quả thật | Bình phương sai số giá nhà |
| **Backpropagation** (lan truyền ngược) | Tính gradient của mất mát theo từng trọng số, đi từ đầu ra về đầu vào | Biết trọng số nào gây sai nhiều |
| **Gradient descent** (hạ gradient) | Cập nhật tham số ngược hướng gradient để giảm mất mát | $w := w - \alpha \dfrac{\partial J}{\partial w}$ |
| **Optimizer** (bộ tối ưu) | Thuật toán quyết định cách cập nhật tham số | Adam, RMSprop |
| **Overfitting** (quá khớp) | Mô hình khớp tốt dữ liệu huấn luyện nhưng kém trên dữ liệu mới | Học thuộc cả nhiễu |
| **Regularization** (điều chuẩn) | Kỹ thuật hạn chế quá khớp | L1, L2 |
| **Vanishing gradient** (tiêu biến gradient) | Gradient quá nhỏ nên trọng số gần như không đổi | Sigmoid bão hòa |
| **Structured data** (dữ liệu có cấu trúc) | Dữ liệu dạng bảng, mỗi trường có ý nghĩa rõ | Tuổi, số phòng ngủ |
| **Unstructured data** (dữ liệu phi cấu trúc) | Dữ liệu không chia sẵn thành các trường | Ảnh, âm thanh, văn bản |
| **CNN** (mạng nơ-ron tích chập) | Kiến trúc thường dùng cho ảnh | Phát hiện vật thể |
| **RNN** (mạng nơ-ron hồi quy) | Kiến trúc cho dữ liệu dạng chuỗi | Âm thanh, ngôn ngữ |
| **GPU, TPU, FPGA, ASIC** | Phần cứng tăng tốc tính toán | Rút ngắn thời gian huấn luyện |
| **Boltzmann machine** (máy Boltzmann) | Mạng kết nối dày đặc với thuật toán học đơn giản, do Hinton góp phần phát triển | Hệ thống đề xuất |
| **Deep belief network, DBN** (mạng tin tưởng sâu) | Mạng học dần các lớp đặc trưng ẩn, chủ yếu không cần nhãn | Học đặc trưng trước khi tinh chỉnh |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> ReLU chỉ giảm bớt hiện tượng tiêu biến gradient, không loại bỏ hoàn toàn, vì độ dốc vẫn bằng 0 khi đầu vào âm. Backpropagation không do riêng một nhóm nghĩ ra từ đầu. Công trình năm 1986 trên Nature của Rumelhart, Hinton và Williams là mốc khiến phương pháp này được biết đến rộng rãi. Người Hinton làm việc cùng ở Edinburgh có tên đúng là Christopher Longuet-Higgins.

## 6. Ví dụ minh họa

### Mẫu 1: Tính đầu ra của một nơ-ron

Ví dụ minh họa: một nơ-ron có $w = 2$, $b = -6$ và dùng ReLU. Tính đầu ra khi $x = 1$ và $x = 5$ (tính tay).

1. Tính phần tuyến tính trước: $z = 2 \cdot 1 - 6 = -4$, và $z = 2 \cdot 5 - 6 = 4$.
2. Áp dụng ReLU sau: $\max(0, -4) = 0$, và $\max(0, 4) = 4$.

Lỗi hay gặp là giữ nguyên $-4$ (quên ReLU). Lỗi khác là áp ReLU lên $x$ trước rồi mới nhân trọng số.

### Mẫu 2: Đọc đường hiệu năng theo lượng dữ liệu

Câu hỏi: khi dữ liệu có nhãn tăng rất nhiều, mô hình nào thường hưởng lợi nhiều nhất?

1. Thuật toán truyền thống như SVM hay hồi quy logistic cải thiện lúc đầu rồi chững lại. Loại.
2. Mạng nhỏ cải thiện nhưng bị giới hạn bởi số tham số ít. Loại.
3. Mạng lớn tiếp tục cải thiện lâu hơn. Đây là đáp án.

Để đạt hiệu năng cao cần cả hai: mạng đủ lớn **và** dữ liệu đủ nhiều. Khi dữ liệu ít, thứ hạng giữa các mô hình không rõ ràng.

### Mẫu 3: Vì sao ReLU giúp học nhanh hơn sigmoid

1. Đạo hàm của sigmoid là $\sigma(z)(1 - \sigma(z))$. Giá trị lớn nhất là $0.25$, tại $z = 0$. Với $z = 10$, đạo hàm chỉ khoảng $0.000045$ (tính tay).
2. Đạo hàm của ReLU bằng 1 với mọi $z > 0$, nên gradient không bị co lại khi $z$ lớn.
3. Loại lập luận "ReLU nhanh vì cho đầu ra trong khoảng 0 đến 1": ReLU không chặn trên. Loại cả "ReLU có đạo hàm khác 0 ở mọi nơi": phía âm có đạo hàm bằng 0.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Học máy và học sâu | Học sâu là một nhánh của học máy, không phải lĩnh vực tách rời |
| Lan truyền xuôi và lan truyền ngược | Xuôi để tính dự đoán, ngược để tính gradient |
| Backpropagation và gradient descent | Backpropagation tính gradient, gradient descent dùng gradient để cập nhật |
| Dữ liệu có cấu trúc và phi cấu trúc | Bảng với các cột có nghĩa là có cấu trúc; điểm ảnh, sóng âm, câu chữ là phi cấu trúc |
| CNN và RNN | CNN thường dùng cho ảnh, RNN cho chuỗi |
| Quá khớp và tiêu biến gradient | Quá khớp là kém trên dữ liệu mới; tiêu biến gradient là khó cập nhật trọng số |
| Học có giám sát và không giám sát | Có giám sát cần nhãn $y$, không giám sát thì không |

> [!WARNING] Cảnh báo
> Thêm lớp ẩn không tự động làm mô hình tốt hơn. Nếu dữ liệu ít, mạng lớn dễ quá khớp và còn tốn tài nguyên tính toán.

## 8. Câu hỏi ôn tập

### Câu 1

Phát biểu nào mô tả đúng nhất quan hệ giữa học sâu và học máy?

A. Học sâu là lĩnh vực độc lập, không dùng dữ liệu để huấn luyện như học máy  
B. Học sâu là một nhánh của học máy, dùng mạng nơ-ron nhiều lớp  
C. Học máy là một nhánh của học sâu, chuyên xử lý dữ liệu dạng bảng  
D. Học sâu là tên gọi khác của mọi thuật toán học máy chạy trên GPU  

**Đáp án:** B. **Giải thích:** Học sâu nằm trong học máy và dựa trên mạng nơ-ron nhiều lớp. A sai vì học sâu cũng học từ dữ liệu. C đảo ngược quan hệ. D sai vì phần cứng không quyết định một thuật toán có phải học sâu hay không.

### Câu 2

Một nơ-ron dự đoán theo công thức $\hat{y} = \max(0, 0.5x - 10)$. Đầu ra khi $x = 10$ và khi $x = 50$ lần lượt là bao nhiêu?

A. $-5$ và $15$  
B. $5$ và $25$  
C. $0$ và $15$  
D. $0$ và $25$  

**Đáp án:** C. **Giải thích:** Với $x = 10$ ta có $0.5 \cdot 10 - 10 = -5$, qua ReLU thành $0$. Với $x = 50$ ta có $25 - 10 = 15$. A quên áp ReLU. B lấy giá trị tuyệt đối ở trường hợp đầu và bỏ $-10$ ở trường hợp sau. D bỏ $-10$ khi $x = 50$.

### Câu 3

Những dữ liệu nào sau đây là dữ liệu phi cấu trúc? (chọn nhiều)

A. Đoạn ghi âm cuộc gọi của khách hàng  
B. Bảng diện tích và số phòng ngủ của các căn nhà  
C. Ảnh chụp X-quang phổi  
D. Bảng tuổi người dùng và mã quảng cáo đã hiển thị  

**Đáp án:** A, C. **Giải thích:** Âm thanh và ảnh không chia sẵn thành các trường có nghĩa. B và D là dữ liệu bảng, mỗi cột có ý nghĩa rõ ràng nên là dữ liệu có cấu trúc.

### Câu 4

Cách ghép bài toán với kiến trúc mạng nào sau đây hợp lý nhất?

A. Phát hiện vật thể trong ảnh dùng CNN  
B. Dự đoán giá nhà từ bảng thông số dùng CNN để quét từng cột  
C. Phiên âm giọng nói dùng mạng tiêu chuẩn, coi các thời điểm là độc lập  
D. Dịch một câu sang ngôn ngữ khác dùng perceptron chỉ có một nơ-ron  

**Đáp án:** A. **Giải thích:** CNN phù hợp với ảnh. B dùng sai công cụ, mạng tiêu chuẩn đã phù hợp với dữ liệu bảng. C bỏ mất thứ tự thời gian, trong khi âm thanh là dữ liệu chuỗi và thường dùng RNN. D quá đơn giản cho bài toán dịch.

### Câu 5

Đúng hay sai: Mạng nơ-ron chỉ tạo ra giá trị kinh tế đáng kể trên dữ liệu phi cấu trúc như ảnh và âm thanh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ứng dụng trên ảnh và âm thanh gây chú ý hơn, nhưng dữ liệu có cấu trúc cũng mang lại giá trị lớn, ví dụ quảng cáo trực tuyến, đề xuất sản phẩm và xử lý cơ sở dữ liệu.

### Câu 6

Giả sử công ty Sao Mai muốn dùng học có giám sát để dự đoán người dùng có nhấp vào một quảng cáo hay không. Cách chọn $x$ và $y$ nào đúng?

A. $x$ là việc có nhấp hay không, $y$ là tuổi của người dùng  
B. $x$ là doanh thu cuối tháng, $y$ là nội dung của quảng cáo  
C. $x$ là thông tin quảng cáo, không cần $y$ vì mạng tự đoán được  
D. $x$ là thông tin quảng cáo và người dùng, $y$ là có nhấp hay không  

**Đáp án:** D. **Giải thích:** $x$ là thứ biết trước lúc dự đoán, $y$ là điều cần đoán. A đảo hai vai trò. B không khớp với mục tiêu dự đoán lượt nhấp. C sai vì học có giám sát cần nhãn để huấn luyện.

### Câu 7

Trong một lần cập nhật khi huấn luyện mạng nơ-ron, thứ tự nào đúng?

A. Tính mất mát, lan truyền xuôi, cập nhật trọng số, lan truyền ngược  
B. Lan truyền xuôi, tính mất mát, lan truyền ngược, cập nhật trọng số  
C. Lan truyền ngược, lan truyền xuôi, tính mất mát, cập nhật trọng số  
D. Lan truyền xuôi, cập nhật trọng số, tính mất mát, lan truyền ngược  

**Đáp án:** B. **Giải thích:** Phải có dự đoán mới tính được mất mát, có mất mát mới tính được gradient, có gradient mới cập nhật. A, C và D đều dùng một đại lượng trước khi nó được tính ra.

### Câu 8

Khi lượng dữ liệu có nhãn tăng lên rất lớn, nhận định nào phù hợp nhất?

A. SVM và hồi quy logistic tăng hiệu năng đều mãi, không bao giờ chững lại  
B. Mạng nhỏ luôn vượt mạng lớn vì có ít tham số cần học hơn  
C. Mạng nơ-ron lớn thường tiếp tục cải thiện lâu hơn các thuật toán truyền thống  
D. Mọi mô hình đạt hiệu năng như nhau vì dữ liệu quyết định tất cả  

**Đáp án:** C. **Giải thích:** Mạng lớn đủ khả năng tận dụng thêm dữ liệu. A sai vì các thuật toán truyền thống thường chững lại. B sai vì mạng nhỏ bị giới hạn khả năng học. D bỏ qua vai trò của quy mô mô hình.

### Câu 9

Vì sao thay sigmoid bằng ReLU ở các lớp ẩn thường giúp huấn luyện nhanh hơn?

A. ReLU có độ dốc bằng 1 ở phía dương nên gradient không bị co nhỏ  
B. ReLU cho đầu ra từ 0 đến 1 nên các trọng số không bao giờ tăng quá lớn  
C. ReLU là hàm tuyến tính trên toàn trục số nên mạng tính đạo hàm dễ hơn  
D. ReLU có đạo hàm khác 0 tại mọi đầu vào nên mọi nơ-ron đều được cập nhật  

**Đáp án:** A. **Giải thích:** Sigmoid có vùng độ dốc gần 0 làm việc học chậm, còn ReLU giữ độ dốc 1 khi đầu vào dương. B sai vì ReLU không chặn trên. C sai vì ReLU gãy tại 0, không tuyến tính trên toàn trục. D sai vì phía âm có đạo hàm bằng 0.

### Câu 10

Đúng hay sai: Một nơ-ron ReLU nhận giá trị $z$ âm sẽ có đạo hàm của hàm kích hoạt bằng 0 tại điểm đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với $z < 0$, $\mathrm{ReLU}(z) = 0$ là hằng số nên đạo hàm bằng 0. Vì vậy ReLU giảm bớt chứ không xóa hẳn vấn đề gradient bằng 0.

### Câu 11

Giả sử một nhóm có 30 ngày để thử ý tưởng, máy chạy liên tục và các thí nghiệm chạy lần lượt. Nếu thời gian huấn luyện giảm từ 5 ngày xuống 6 giờ cho mỗi thí nghiệm, số thí nghiệm tối đa thay đổi thế nào?

A. Từ 6 lên 30  
B. Từ 5 lên 120  
C. Từ 6 lên 60  
D. Từ 6 lên 120  

**Đáp án:** D. **Giải thích:** Trước đó chạy được $30 / 5 = 6$ thí nghiệm. Sau đó mỗi ngày chạy được $24 / 6 = 4$ thí nghiệm, tổng $30 \cdot 4 = 120$. Huấn luyện nhanh giúp vòng ý tưởng, viết mã, xem kết quả quay được nhiều lần hơn.

### Câu 12

Những yếu tố nào đã thúc đẩy học sâu phát triển mạnh? (chọn nhiều)

A. Lượng dữ liệu số tăng nhờ web, ứng dụng di động và cảm biến  
B. Phần cứng như GPU và TPU giúp huấn luyện nhanh hơn  
C. Mạng nơ-ron là ý tưởng hoàn toàn mới, vừa xuất hiện vài năm gần đây  
D. Cải tiến thuật toán, ví dụ dùng ReLU thay cho sigmoid  

**Đáp án:** A, B, D. **Giải thích:** Dữ liệu, tính toán và thuật toán là ba động lực chính, đi cùng việc mở rộng quy mô mạng. C sai vì ý tưởng mạng nơ-ron đã có từ lâu.

### Câu 13

Giả sử bạn huấn luyện một mạng rất sâu trên vài trăm mẫu. Mạng gần như không sai trên tập huấn luyện nhưng sai nhiều trên dữ liệu mới. Hướng xử lý nào hợp lý nhất?

A. Thêm nhiều lớp ẩn để mạng ghi nhớ dữ liệu huấn luyện kỹ hơn  
B. Thu thêm dữ liệu hoặc áp dụng điều chuẩn như L2  
C. Bỏ hết hàm kích hoạt phi tuyến nhưng giữ nguyên các mục tiêu khác  
D. Chỉ đánh giá trên tập huấn luyện vì ở đó kết quả đã rất tốt  

**Đáp án:** B. **Giải thích:** Đây là quá khớp, thêm dữ liệu và điều chuẩn giúp mô hình tổng quát hóa tốt hơn. A thường làm quá khớp nặng thêm. C khiến mạng chỉ còn biểu diễn được quan hệ tuyến tính, không phải cách xử lý có kiểm soát. D che giấu vấn đề.

### Câu 14

Phát biểu nào đúng với những gì Geoffrey Hinton đã đóng góp hoặc chia sẻ?

A. Ông khuyên chỉ đọc lý thuyết thật kỹ và hạn chế tự viết mã  
B. Ông cho rằng học không giám sát không còn vai trò trong tương lai  
C. Ông cùng đồng tác giả công bố công trình về backpropagation năm 1986  
D. Ông phát triển máy Boltzmann như một kiến trúc chuyên xử lý ảnh bằng tích chập  

**Đáp án:** C. **Giải thích:** Công trình với David Rumelhart và Ronald Williams đăng trên Nature năm 1986. A trái với lời khuyên viết mã thường xuyên. B trái với quan điểm coi học không giám sát là tương lai của AI. D sai vì máy Boltzmann không phải mạng tích chập.

### Câu 15

Tự luận ngắn: Vì sao tốc độ tính toán lại quan trọng đối với người làm học sâu, ngoài việc đỡ phải chờ?

**Đáp án:** Phát triển mô hình là vòng lặp gồm nghĩ ý tưởng, viết mã, huấn luyện, xem kết quả rồi điều chỉnh. Huấn luyện nhanh cho phép thử nhiều ý tưởng hơn trong cùng thời gian, nhờ đó dễ tìm ra mô hình tốt hơn.

### Câu 16

Tự luận ngắn: Nêu hai lời khuyên của Geoffrey Hinton dành cho người mới học.

**Đáp án:** Đọc có chọn lọc, chú ý phân tích chỗ còn sai sót trong nghiên cứu hiện tại và tin vào trực giác, sáng tạo của mình. Viết mã thường xuyên để hiểu sâu thuật toán và mô hình qua thực hành.

## 9. Tóm tắt kiến thức

- Học sâu là nhánh của học máy, dùng mạng nơ-ron nhiều lớp để tự học đặc trưng từ dữ liệu.
- Phần lớn giá trị kinh tế của mạng nơ-ron hiện đến từ học có giám sát: học ánh xạ từ $x$ sang $y$.
- Mạng tiêu chuẩn hợp với dữ liệu bảng, CNN với ảnh, RNN với chuỗi; bài toán phức tạp như xe tự hành cần kiến trúc kết hợp.
- Huấn luyện là vòng lặp: lan truyền xuôi, tính mất mát, lan truyền ngược, cập nhật trọng số.
- Học sâu bùng nổ nhờ dữ liệu, quy mô mạng, phần cứng và thuật toán.
- ReLU giúp học nhanh hơn sigmoid vì độ dốc bằng 1 ở phía dương.
- Hinton khuyên đọc có chọn lọc, tin vào trực giác và viết mã thường xuyên.

## 10. Bài học tiếp theo

Module sau bắt đầu xây nền tảng kỹ thuật từ mô hình đơn giản nhất, có thể xem như một mạng nơ-ron thu nhỏ: [Phân loại nhị phân và hồi quy logistic](../02-hoi-quy-logistic/01-phan-loai-nhi-phan-va-hoi-quy-logistic.md).
