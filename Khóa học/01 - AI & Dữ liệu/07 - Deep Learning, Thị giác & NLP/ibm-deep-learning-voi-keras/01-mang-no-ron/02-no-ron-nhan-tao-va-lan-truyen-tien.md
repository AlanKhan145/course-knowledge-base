---
id: "ibm-keras--02"
title: "Nơ-ron nhân tạo và lan truyền tiến"
description: "Bạn sẽ giải thích cấu tạo nơ-ron nhân tạo, phân biệt các lớp và tính đầu ra của mạng bằng lan truyền tiến."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "neural-networks", "forward-propagation"]
objectives:
  - "Giải thích cách đầu vào, trọng số và bias tạo nên tổng có trọng số của một nơ-ron."
  - "Phân biệt chức năng của lớp đầu vào, lớp ẩn và lớp đầu ra."
  - "Mô tả vai trò của hàm kích hoạt và lan truyền tiến."
  - "Vận dụng công thức để tính đầu ra của một hoặc nhiều nơ-ron."
prerequisites:
  - "Deep Learning là gì và nơ-ron sinh học"
assessment: true
---

# Nơ-ron nhân tạo và lan truyền tiến
> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích cách một mạng nơ-ron biến đầu vào thành đầu ra bằng các phép tính có trọng số và hàm kích hoạt. Nắm được luồng tính toán này là nền tảng để hiểu các bài học về huấn luyện mô hình sau đó.

## 1. Tổng quan
Ở bài [Deep Learning là gì và nơ-ron sinh học](./01-deep-learning-la-gi-va-no-ron-sinh-hoc.md), bạn đã gặp ý tưởng mô phỏng một phần cách nơ-ron xử lý tín hiệu. Bài này chuyển ý tưởng đó thành phép tính cụ thể: mỗi nơ-ron nhận các giá trị, cân nhắc chúng bằng trọng số, cộng bias rồi tạo đầu ra. Nhiều nơ-ron được nối thành các lớp để xử lý dữ liệu theo từng bước. Quá trình tính từ đầu vào đến kết quả cuối gọi là lan truyền tiến.

## 2. Mục tiêu học tập
- [ ] Giải thích cách đầu vào, trọng số và bias tạo nên tổng có trọng số của một nơ-ron.
- [ ] Phân biệt chức năng của lớp đầu vào, lớp ẩn và lớp đầu ra.
- [ ] Mô tả vai trò của hàm kích hoạt và lan truyền tiến.
- [ ] Vận dụng công thức để tính đầu ra của một hoặc nhiều nơ-ron.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Deep Learning là gì và nơ-ron sinh học](./01-deep-learning-la-gi-va-no-ron-sinh-hoc.md). Bạn chỉ cần nhớ rằng dữ liệu có thể được biểu diễn bằng các giá trị số và mạng nơ-ron gồm những đơn vị tính toán kết nối với nhau. Đại số cơ bản giúp bạn tính tổng và nhân các số; bài này sẽ giải thích ký hiệu cần dùng.

## 4. Thử đoán trước
1. Nếu một đầu vào tăng nhưng trọng số của nó âm, tổng đầu vào của nơ-ron thay đổi theo hướng nào?
2. Vì sao một nơ-ron cần hàm kích hoạt sau khi tính tổng có trọng số?
3. Trong mạng nhiều lớp, đầu ra của lớp ẩn sẽ được dùng ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Một nơ-ron nhân tạo tính gì?
**Artificial neuron** (nơ-ron nhân tạo) là đơn vị tính toán nhận một hay nhiều đầu vào. Với các đầu vào $x_1, x_2, \ldots$, nó nhân mỗi giá trị với trọng số tương ứng $w_1, w_2, \ldots$, cộng các tích lại và thêm **bias** (độ lệch) $b$. Kết quả trung gian được gọi là tổng có trọng số:

$$z = w_1x_1 + w_2x_2 + \cdots + b$$

Trọng số thể hiện mức độ và chiều ảnh hưởng của một đầu vào trong phép tính. Trọng số dương làm đầu vào đóng góp theo chiều tăng; trọng số âm làm nó đóng góp theo chiều giảm. Bias dịch chuyển tổng trước khi áp dụng hàm kích hoạt, nên nơ-ron không bị buộc phải dựa vào đầu vào mới tạo ra phản hồi.

Trong perceptron cơ bản, sau khi tính $z$, ta so sánh tổng với một ngưỡng để cho đầu ra 0 hoặc 1. Có thể viết phép quyết định đơn giản là đầu ra 1 nếu $z$ vượt ngưỡng, còn lại là 0. Đây là cách nhìn trực quan về một nơ-ron phân loại nhị phân; các mạng hiện đại thường dùng hàm kích hoạt và đầu ra phù hợp với nhiệm vụ thay vì chỉ dùng quy tắc ngưỡng cứng.

### 5.2. Các lớp trong mạng
**Input layer** (lớp đầu vào) nhận các đặc trưng của dữ liệu và chuyển chúng vào mạng. **Hidden layer** (lớp ẩn) thực hiện các phép tính trung gian; mạng có thể có một hoặc nhiều lớp ẩn. **Output layer** (lớp đầu ra) tạo kết quả cuối mà ta cần, chẳng hạn một giá trị dự đoán hoặc điểm số.

| Thành phần | Vai trò | Điều cần nhớ |
|---|---|---|
| Lớp đầu vào | Nhận các giá trị đặc trưng | Mỗi giá trị đầu vào tương ứng một đặc trưng |
| Lớp ẩn | Biến đổi thông tin qua các nơ-ron | Có thể có nhiều lớp trung gian |
| Lớp đầu ra | Trả kết quả của mạng | Hình thức đầu ra tùy nhiệm vụ |

### 5.3. Hàm kích hoạt
**Activation function** (hàm kích hoạt) biến tổng $z$ thành đầu ra $a$. Hàm này có thể tạo quan hệ phi tuyến, giúp mạng biểu diễn những mối quan hệ phức tạp hơn phép cộng và nhân tuyến tính đơn thuần. Hai ví dụ quen thuộc là sigmoid và ReLU; các hàm này sẽ được học kỹ hơn trong phần nền tảng.

Hàm sigmoid được định nghĩa là:

$$\operatorname{sigmoid}(z) = \frac{1}{1 + \exp(-z)}$$

Sigmoid đưa một số thực về khoảng từ 0 đến 1. Trong bài này, ta dùng sigmoid để minh họa cách tính đầu ra: $a = \operatorname{sigmoid}(z)$. Không nên hiểu rằng mọi nơ-ron ở mọi bài toán đều bắt buộc dùng sigmoid.

### 5.4. Lan truyền tiến
**Forward propagation** (lan truyền tiến) là quá trình đưa dữ liệu từ lớp đầu vào qua các lớp trung gian đến lớp đầu ra. Với mỗi nơ-ron, mạng tính $z$, áp dụng hàm kích hoạt để có $a$, rồi dùng $a$ làm đầu vào cho lớp kế tiếp. Các trọng số và bias được coi là đã có sẵn trong quá trình tính này.

```mermaid
flowchart LR
A["Đầu vào x"] --> B["Tính tổng z"]
B --> C["Hàm kích hoạt"]
C --> D["Đầu ra a"]
D --> E["Nơ-ron lớp kế"]
E --> F["Kết quả cuối"]
```

**Backpropagation** (lan truyền ngược) là khái niệm khác: thông tin về sai số được truyền ngược qua mạng để điều chỉnh trọng số và bias khi huấn luyện. Bài này tập trung vào chiều tính tiến; lan truyền ngược sẽ được trình bày sau.

## 6. Giải thích chi tiết
Một cách hình dung nơ-ron là một bộ trộn tín hiệu có điều chỉnh. Đầu vào là các tín hiệu, trọng số quyết định mỗi tín hiệu được tính mạnh hay nhẹ và theo chiều nào, còn bias dịch ngưỡng phản hồi. Nơ-ron trước hết tạo một con số $z$. Hàm kích hoạt sau đó biến con số này thành $a$, là giá trị có thể truyền tiếp.

Trong một mạng có nhiều nơ-ron, mỗi lớp nhận một tập giá trị từ lớp trước. Vì thế, đầu ra của một lớp không phải kết quả cuối nếu còn lớp tiếp theo. Lan truyền tiến lặp lại cùng kiểu tính toán qua các lớp cho đến khi tới lớp đầu ra. Với trọng số và bias đã biết, một đầu vào cụ thể luôn dẫn đến một đầu ra xác định theo các phép tính của mạng.

> [!TIP] Mẹo
> Khi tính tay, hãy ghi riêng từng bước: tính các tích trọng số–đầu vào, cộng chúng với bias để được $z$, rồi mới tính hàm kích hoạt để được $a$. Cách này giúp tránh nhầm đầu ra trung gian với kết quả đã kích hoạt.

> [!WARNING] Cảnh báo
> Đầu ra sigmoid nằm trong khoảng 0 đến 1, nhưng không tự động có nghĩa là xác suất đã được hiệu chỉnh tốt. Cách diễn giải đầu ra còn phụ thuộc vào cấu hình mô hình, dữ liệu và cách huấn luyện.

> [!NOTE] Ghi chú
> Lan truyền tiến chỉ mô tả cách mạng tính kết quả. Nó không tự điều chỉnh trọng số. Việc điều chỉnh thuộc quá trình huấn luyện, trong đó có lan truyền ngược và phương pháp tối ưu.

## 7. Ví dụ minh họa
Giả sử một nơ-ron nhận đầu vào $x = 0.1$, có trọng số $w = 0.15$ và bias $b = 0.4$. Nơ-ron dùng sigmoid làm hàm kích hoạt.

**Bước 1: Tính tổng có trọng số.** Vì chỉ có một đầu vào, ta có $z = wx + b = 0.15 \times 0.1 + 0.4 = 0.415$. Tích $0.015$ biểu thị phần đóng góp của đầu vào sau khi nhân trọng số; cộng bias được tổng $0.415$.

**Bước 2: Áp dụng sigmoid.** Ta tính $a = 1/(1 + \exp(-0.415)) \approx 0.60$. Giá trị xấp xỉ này được ghi trong tài liệu khóa học; nó là đầu ra của nơ-ron sau kích hoạt.

**Bước 3: Truyền sang nơ-ron tiếp theo.** Nếu nơ-ron thứ hai có trọng số $w_2$ và bias $b_2$, đầu ra $a$ của nơ-ron thứ nhất trở thành đầu vào của nơ-ron thứ hai. Khi đó $z_2 = w_2a + b_2$, rồi $a_2 = \operatorname{sigmoid}(z_2)$. Chưa có giá trị cụ thể của $w_2$ và $b_2$, nên ta chỉ có thể viết công thức, chưa thể tính con số $a_2$.

## 8. Thực hành
Một nơ-ron dùng sigmoid nhận đầu vào $x = 0.2$, trọng số $w = 0.5$ và bias $b = -0.1$. Hãy tự tính tổng $z$, sau đó ước lượng đầu ra $a$ bằng sigmoid. Cuối cùng, nêu đầu ra này sẽ được dùng thế nào nếu còn một nơ-ron ở lớp kế tiếp.

- [ ] Tính tích $wx$.
- [ ] Cộng bias để tìm $z$.
- [ ] Áp dụng công thức sigmoid và làm tròn đến hai chữ số thập phân.
- [ ] Mô tả vai trò của $a$ trong lớp kế tiếp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $wx = 0.5 \times 0.2 = 0.1$, nên $z = 0.1 - 0.1 = 0$. Vì sigmoid của 0 bằng 0.5, đầu ra $a = 0.50$. Nếu có nơ-ron ở lớp kế tiếp, $a$ được dùng làm một đầu vào của nơ-ron đó cùng với trọng số tương ứng.
</details>

## 9. Những lỗi thường gặp
- **Nhầm tổng có trọng số với đầu ra nơ-ron** — $z$ mới là kết quả trước kích hoạt; $a$ là kết quả sau khi áp dụng hàm kích hoạt.
- **Nhầm bias với trọng số của một đầu vào** — bias được cộng trực tiếp vào tổng, không cần nhân với một đặc trưng đầu vào đang xét.
- **Nhầm lan truyền tiến với lan truyền ngược** — lan truyền tiến tính đầu ra theo chiều từ đầu vào đến đầu ra; lan truyền ngược dùng thông tin sai số để cập nhật tham số khi huấn luyện.
- **Cho rằng mọi nơ-ron đều dùng sigmoid** — sigmoid là một lựa chọn minh họa; hàm kích hoạt được chọn theo kiến trúc và nhiệm vụ.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả một nơ-ron nhân tạo biến các đầu vào thành tổng $z$ như thế nào.
2. Trọng số và bias khác nhau ở điểm nào?
3. Hãy giải thích luồng dữ liệu qua lớp đầu vào, lớp ẩn và lớp đầu ra.
4. Vì sao cần phân biệt giá trị trước và sau hàm kích hoạt?

## 11. Câu hỏi ôn tập

### Câu 1
Một nơ-ron cơ bản nhận các đầu vào $x_i$. Phép tính nào tạo ra tổng có trọng số $z$?

A. Cộng các đầu vào rồi nhân tổng với bias  
B. Nhân từng đầu vào với trọng số tương ứng, cộng các tích và thêm bias  
C. Lấy đầu vào lớn nhất rồi trừ trọng số của nó  
D. Áp dụng sigmoid riêng lên từng trọng số rồi cộng các đầu vào  

**Đáp án:** B. **Giải thích:** Tổng là $z = \sum_i w_ix_i + b$. Các lựa chọn khác không thực hiện phép nhân theo cặp đầu vào–trọng số rồi cộng bias.

### Câu 2
Lớp nào nhận dữ liệu ban đầu và chuyển các giá trị đặc trưng vào mạng?

A. Lớp ẩn  
B. Lớp đầu ra  
C. Lớp đầu vào  
D. Lớp lan truyền ngược  

**Đáp án:** C. **Giải thích:** Lớp đầu vào nhận các đặc trưng ban đầu. Lớp ẩn xử lý trung gian, lớp đầu ra trả kết quả; lan truyền ngược là một quá trình huấn luyện, không phải lớp dữ liệu.

### Câu 3
Một nơ-ron có $z = 0$. Dùng công thức sigmoid, đầu ra $a$ là bao nhiêu?

A. 0.5  
B. 0  
C. 1  
D. Không xác định nếu chưa biết bias riêng  

**Đáp án:** A. **Giải thích:** $\operatorname{sigmoid}(0) = 1/(1 + \exp(0)) = 1/2 = 0.5$. Khi đã biết $z$, không cần biết riêng bias để tính sigmoid.

### Câu 4
Những phát biểu nào mô tả đúng lan truyền tiến? (chọn nhiều)

A. Đầu ra của nơ-ron lớp trước có thể làm đầu vào cho lớp kế tiếp.  
B. Trọng số và bias đã có thể được dùng để tính đầu ra cho một đầu vào.  
C. Sai số được truyền ngược để cập nhật trọng số là toàn bộ nội dung của lan truyền tiến.  
D. Mạng tính lần lượt từ đầu vào qua các lớp đến kết quả đầu ra.  

**Đáp án:** A, B, D. **Giải thích:** Lan truyền tiến đưa dữ liệu về phía trước, dùng tham số hiện có và chuyển đầu ra giữa các lớp. Truyền sai số ngược để cập nhật tham số thuộc lan truyền ngược.

### Câu 5
Đúng hay sai: Với một nơ-ron dùng sigmoid, đầu ra $a$ được tính bằng cách áp dụng sigmoid lên tổng $z$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Theo công thức, $a = \operatorname{sigmoid}(z)$. Nếu dùng hàm kích hoạt khác thì công thức đầu ra sẽ thay đổi.

### Câu 6
Trong một mạng, lớp ẩn có thể có nhiều hơn một lớp. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mạng có thể gồm nhiều lớp xử lý trung gian. Mỗi lớp nhận thông tin từ lớp trước và chuyển đầu ra về phía lớp tiếp theo.

### Câu 7
Giả sử một nơ-ron có tổng $z = 0.415$ và dùng sigmoid. Hãy nêu đầu ra xấp xỉ và giải thích ngắn gọn cách giá trị này được tạo ra.

**Đáp án:** Đầu ra xấp xỉ $0.60$. Nơ-ron đưa tổng $z = 0.415$ vào công thức sigmoid $1/(1 + \exp(-z))$ để biến tổng thành giá trị sau kích hoạt.

## 12. Tóm tắt kiến thức
- Nơ-ron nhân tạo nhân từng đầu vào với trọng số tương ứng, cộng các tích và bias để tạo $z$.
- Lớp đầu vào nhận dữ liệu, lớp ẩn xử lý trung gian và lớp đầu ra tạo kết quả cuối.
- Hàm kích hoạt biến $z$ thành $a$; sigmoid là một ví dụ có đầu ra trong khoảng 0 đến 1.
- Lan truyền tiến tính dữ liệu theo chiều từ đầu vào đến đầu ra, chuyển đầu ra lớp trước làm đầu vào lớp sau.
- Lan truyền ngược dùng thông tin sai số để điều chỉnh trọng số và bias khi huấn luyện.

## 13. Tài liệu tham khảo
- Introduction to Deep Learning & Neural Networks with Keras (IBM)
- Perceptron
- Forward propagation
- Sigmoid function

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Deep Learning và mạng nơ-ron](./03-on-tap-deep-learning-va-mang-no-ron.md) để củng cố cách nơ-ron và luồng tính toán của mạng phối hợp với nhau.
