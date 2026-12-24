---
id: "dl1--20"
title: "Lan truyền ngược, siêu tham số và liên hệ với não bộ"
description: "Sau bài này bạn viết được các công thức lan truyền ngược cho mạng nhiều lớp, chọn hướng chỉnh siêu tham số và đánh giá đúng mức phép so sánh với não bộ."
order: 3
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "lan-truyen-nguoc", "sieu-tham-so", "vector-hoa"]
objectives:
  - "Vận dụng công thức lan truyền tiến và lan truyền ngược để tính gradient cho một mạng nhiều lớp"
  - "Phân biệt tham số với siêu tham số và liệt kê các siêu tham số quan trọng"
  - "Đề xuất cách điều chỉnh tốc độ học, số lớp, số đơn vị và hàm kích hoạt dựa trên hành vi của mô hình"
  - "Giải thích điểm giống và khác giữa nơ-ron nhân tạo và nơ-ron sinh học"
prerequisites:
  - "Bài trước: Vì sao cần mạng sâu và các khối xây dựng"
assessment: true
---

# Lan truyền ngược, siêu tham số và liên hệ với não bộ

> [!SUMMARY] Tóm tắt nhanh
> Lan truyền ngược cho biết mỗi trọng số cần đổi theo hướng nào để giảm lỗi, còn siêu tham số quyết định việc học diễn ra ra sao. Nắm cả hai thì bạn mới huấn luyện và sửa được một mạng sâu.

## 1. Tổng quan

Một mạng sâu học bằng cách lặp lại một vòng: tính dự đoán, đo sai số, tính gradient rồi cập nhật trọng số. Bạn đã biết mỗi lớp có một khối tiến và một khối ngược ghép với nhau qua bộ đệm. Bài này viết ra đầy đủ công thức bên trong hai khối đó. Sau đó là những lựa chọn mà thuật toán không tự học được, gọi là siêu tham số. Cuối bài trả lời câu hỏi thường gặp: học sâu có thật sự giống bộ não không.

## 2. Mục tiêu học tập

- [ ] Vận dụng công thức lan truyền tiến và lan truyền ngược để tính gradient cho mạng nhiều lớp.
- [ ] Phân biệt tham số với siêu tham số và liệt kê các siêu tham số quan trọng.
- [ ] Đề xuất cách điều chỉnh tốc độ học, số lớp, số đơn vị và hàm kích hoạt.
- [ ] Giải thích điểm giống và khác giữa nơ-ron nhân tạo và nơ-ron sinh học.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước [Vì sao cần mạng sâu và các khối xây dựng](./02-vi-sao-can-mang-sau-va-cac-khoi-xay-dung.md). Hai điều cần nhớ:

- Lớp $l$ có trọng số $W^{[l]}$ cỡ $(n^{[l]}, n^{[l-1]})$ và độ chệch $b^{[l]}$ cỡ $(n^{[l]}, 1)$.
- Quy tắc chuỗi: đạo hàm của một hàm hợp bằng tích các đạo hàm của từng bước.

## 4. Thử đoán trước

1. Để tính đạo hàm theo $W^{[l]}$, bạn cần giữ lại giá trị nào từ lượt tính tiến?
2. Số lớp ẩn là thứ mô hình tự học, hay bạn phải chọn trước?
3. Nếu hàm chi phí ngày càng tăng khi huấn luyện, bạn chỉnh gì đầu tiên?

## 5. Kiến thức cốt lõi

### 5.1. Lan truyền tiến

**Forward propagation** (lan truyền tiến) tính đầu ra của mạng. Khối tiến của lớp $l$ nhận $a^{[l-1]}$, trả ra $a^{[l]}$ và lưu bộ đệm (**cache**):

$$z^{[l]} = W^{[l]} a^{[l-1]} + b^{[l]}, \qquad a^{[l]} = g^{[l]}(z^{[l]})$$

Bộ đệm chứa $z^{[l]}$. Khi viết mã, bạn nên cất thêm $a^{[l-1]}$, $W^{[l]}$, $b^{[l]}$ để khối ngược nhận đủ dữ liệu trong một lần gọi.

Với $m$ mẫu xếp theo cột, công thức vector hóa là:

$$Z^{[l]} = W^{[l]} A^{[l-1]} + b^{[l]}, \qquad A^{[l]} = g^{[l]}(Z^{[l]})$$

Hàm $g^{[l]}$ áp dụng lên từng phần tử của $Z^{[l]}$. Quá trình bắt đầu với $A^{[0]} = X$, đi lần lượt qua từng lớp và kết thúc ở $A^{[L]} = \hat{Y}$.

### 5.2. Lan truyền ngược cho một mẫu

**Backward propagation** (lan truyền ngược) đi theo chiều ngược lại. Ta viết tắt $da^{[l]}$ là đạo hàm của hàm mất mát theo $a^{[l]}$, và tương tự cho $dz$, $dW$, $db$.

Khối ngược của lớp $l$ nhận $da^{[l]}$, trả ra $da^{[l-1]}$, $dW^{[l]}$ và $db^{[l]}$:

$$dz^{[l]} = da^{[l]} \circ g^{[l]\prime}(z^{[l]})$$

$$dW^{[l]} = dz^{[l]} \, a^{[l-1]T}, \qquad db^{[l]} = dz^{[l]}$$

$$da^{[l-1]} = W^{[l]T} dz^{[l]}$$

Ký hiệu $\circ$ là **element-wise product** (tích từng phần tử). Ký hiệu $T$ là chuyển vị.

### 5.3. Lan truyền ngược vector hóa

Với $m$ mẫu:

$$dZ^{[l]} = dA^{[l]} \circ g^{[l]\prime}(Z^{[l]})$$

$$dW^{[l]} = \frac{1}{m} dZ^{[l]} A^{[l-1]T}$$

$$db^{[l]} = \frac{1}{m} \sum_{i=1}^{m} dz^{[l](i)}$$

$$dA^{[l-1]} = W^{[l]T} dZ^{[l]}$$

Phép cộng trong $db^{[l]}$ chạy theo cột, tức là theo các mẫu. Trong NumPy, đó là `np.sum(dZ, axis=1, keepdims=True)`. Vector hóa thay vòng lặp qua từng mẫu bằng phép nhân ma trận, nên tính nhanh hơn nhiều.

### 5.4. Ghép thành một mạng ba lớp

Xét mạng phân loại nhị phân: lớp 1 dùng ReLU, lớp 2 dùng ReLU, lớp 3 dùng sigmoid để cho ra $\hat{y}$.

```mermaid
flowchart LR
    X["Đầu vào X"] --> F1["Lớp 1 ReLU"]
    F1 --> F2["Lớp 2 ReLU"]
    F2 --> F3["Lớp 3 sigmoid"]
    F3 --> J["Mất mát so với y"]
    J --> B3["Ngược lớp 3"]
    B3 --> B2["Ngược lớp 2"]
    B2 --> B1["Ngược lớp 1"]
    B1 --> U["Cập nhật W và b"]
```

Lượt tiến tính lần lượt ba lớp rồi tính mất mát từ $\hat{y}$ và nhãn thật $y$. Lượt ngược cần một giá trị khởi đầu ở lớp cuối. Với mất mát cross-entropy và $a = a^{[L]}$:

$$da^{[L]} = -\frac{y}{a} + \frac{1-y}{1-a}$$

Từ đó, mỗi lớp tính $dz$, $dW$, $db$, $da^{[l-1]}$ theo các công thức trên. Cuối cùng cập nhật với tốc độ học $\alpha$:

$$W^{[l]} := W^{[l]} - \alpha \, dW^{[l]}, \qquad b^{[l]} := b^{[l]} - \alpha \, db^{[l]}$$

> [!NOTE] Hiệu chỉnh công thức khởi đầu
> Tài liệu khóa học ghi $da^{[L]} = y/a - (1-y)/(1-a)$, bị ngược dấu. Với mất mát $-[y \log a + (1-y)\log(1-a)]$, công thức đúng là $-y/a + (1-y)/(1-a)$. Dùng sai dấu thì gradient descent sẽ làm mất mát tăng.

Tóm lại, lan truyền tiến tạo ra dự đoán. Lan truyền ngược tính gradient để bước cập nhật làm giảm lỗi.

### 5.5. Tham số và siêu tham số

**Parameters** (tham số) là những giá trị mô hình tự học trong khi huấn luyện. Trong mạng sâu có hai loại:

- $W$ (**weights**, trọng số): điều chỉnh mức ảnh hưởng của từng đầu vào.
- $b$ (**bias**, độ chệch): dịch ngưỡng kích hoạt của đơn vị.

**Hyperparameters** (siêu tham số) là những giá trị bạn phải đặt trước. Chúng ảnh hưởng đến việc $W$ và $b$ được tối ưu thành giá trị nào.

| Siêu tham số | Quyết định điều gì |
|---|---|
| Tốc độ học $\alpha$ (**learning rate**) | Độ lớn của mỗi bước cập nhật |
| Số vòng lặp hoặc số epoch | Thuật toán chạy bao lâu |
| Số lớp ẩn | Độ sâu của mạng |
| Số đơn vị mỗi lớp | Khả năng biểu diễn của từng lớp |
| Hàm kích hoạt | Tín hiệu và gradient truyền qua mạng ra sao |

Một **iteration** (vòng lặp) là một lần cập nhật tham số. Một **epoch** là một lượt đi qua toàn bộ tập huấn luyện. Hai con số bằng nhau khi mỗi lần cập nhật dùng cả tập. Nếu chia dữ liệu thành nhiều lô nhỏ, một epoch gồm nhiều vòng lặp.

> [!NOTE] Cách đếm số lớp
> Chữ $L$ là tổng số lớp, gồm các lớp ẩn và lớp đầu ra, không tính đầu vào. Vì vậy số lớp ẩn là $L - 1$, dù tài liệu khóa học ghi số lớp ẩn là $L$.

## 6. Giải thích chi tiết

### 6.1. Vì sao công thức ngược có dạng đó

Đi ngược qua một lớp là áp dụng quy tắc chuỗi hai lần. Bước đầu đi qua hàm kích hoạt: mỗi phần tử $z$ chỉ ảnh hưởng đến phần tử $a$ tương ứng, nên ta nhân từng phần tử. Bước sau đi qua phép tuyến tính $z = Wa + b$. Đạo hàm của $z$ theo $W$ liên quan đến $a$ ở lớp trước, theo $a$ liên quan đến $W$, còn theo $b$ bằng 1.

Cách kiểm tra nhanh nhất là nhìn kích thước. $dW^{[l]}$ phải cùng cỡ với $W^{[l]}$. Thật vậy, $dZ^{[l]}$ cỡ $(n^{[l]}, m)$ nhân $A^{[l-1]T}$ cỡ $(m, n^{[l-1]})$ cho ma trận $(n^{[l]}, n^{[l-1]})$.

> [!TIP] Vị trí của 1/m
> Ở đây $dA$ và $dZ$ là đạo hàm của mất mát từng mẫu. Phép lấy trung bình chỉ xuất hiện khi tính $dW$ và $db$. Đừng chia thêm $m$ ở $dA^{[l-1]}$, nếu không các lớp đầu sẽ bị chia nhiều lần.

### 6.2. Siêu tham số sai thì hỏng thế nào

| Lựa chọn | Hệ quả thường gặp |
|---|---|
| $\alpha$ quá nhỏ | Hội tụ chậm, huấn luyện mất nhiều thời gian |
| $\alpha$ quá lớn | Không hội tụ, chi phí dao động hoặc tăng không kiểm soát |
| Quá ít lớp ẩn | Mô hình không đủ phức tạp để học dữ liệu |
| Quá nhiều lớp ẩn | Dễ **overfitting** (quá khớp) |
| Hàm kích hoạt không hợp | Tín hiệu và gradient truyền kém qua mạng |

### 6.3. Cách điều chỉnh

**Tốc độ học.** Một cách làm theo tài liệu khóa học là chạy thử với $\alpha = 0.01$ và quan sát đường chi phí. Nếu chi phí giảm chậm, tăng lên 0.05 hoặc 0.1. Nếu chi phí tăng hoặc dao động mạnh, giảm xuống 0.001 hoặc 0.0001. Đây là điểm xuất phát, không phải giá trị đúng cho mọi bài toán.

**Số lớp và số đơn vị.** Tài liệu khóa học gợi ý bắt đầu vừa phải, ví dụ 3–5 lớp ẩn, mỗi lớp 50–100 đơn vị. Sau đó đo trên tập **validation** (tập kiểm định, dữ liệu không dùng để cập nhật trọng số). Nếu mô hình chưa đủ tốt, thử tăng số lớp hoặc số đơn vị. Nếu mô hình quá phức tạp và quá khớp, giảm bớt.

**Hàm kích hoạt.**

- ReLU phổ biến nhất cho lớp ẩn và hiệu quả với mạng sâu.
- Sigmoid và tanh dùng được trong mạng nông, nhưng ở mạng sâu dễ gây **vanishing gradient** (gradient tiêu biến).
- Softmax thường đặt ở lớp đầu ra của bài toán phân loại nhiều lớp. Phân loại nhị phân dùng sigmoid.

### 6.4. Học sâu mang tính thực nghiệm

Không có công thức cố định cho siêu tham số. Bạn đề ra ý tưởng, cài đặt, đo kết quả rồi chỉnh tiếp. Ba cách tìm giá trị thường gặp:

| Phương pháp | Cách làm | Khi nào hợp |
|---|---|---|
| **Grid search** | Thử lần lượt mọi tổ hợp trong tập giá trị định sẵn | Rất ít siêu tham số |
| **Random search** | Chọn ngẫu nhiên các tổ hợp rồi đo | Nhiều siêu tham số, chưa biết cái nào quan trọng |
| **Bayesian optimization** | Dựa vào kết quả đã thử để chọn điểm thử tiếp theo | Mỗi lần huấn luyện tốn kém |

Giá trị tốt còn phụ thuộc vào bài toán. Theo tài liệu khóa học, **computer vision** (thị giác máy tính) thường dùng nhiều lớp ẩn hơn, còn **NLP** (xử lý ngôn ngữ tự nhiên) thường cần số đơn vị lớn. Hãy coi đây là xu hướng tham khảo, không phải quy tắc.

Công nghệ cũng làm lựa chọn thay đổi. GPU mạnh hơn cho phép thử mạng lớn hơn. Tập dữ liệu lớn hơn đòi hỏi xem lại số epoch.

> [!WARNING] Đừng chỉ nhìn tập huấn luyện
> Mạng càng lớn thường càng khớp tốt dữ liệu huấn luyện. Nếu chọn siêu tham số theo chi phí huấn luyện, bạn dễ chọn mô hình quá khớp. Hãy so sánh trên tập kiểm định.

### 6.5. Học sâu liên quan gì đến não bộ

Các phương trình lan truyền tiến và ngược khó giải thích bằng trực giác. Câu nói "nó hoạt động như bộ não" đơn giản hơn nhiều, nghe hấp dẫn, nên truyền thông rất hay dùng.

Phép so sánh đặt một đơn vị hồi quy logistic (dùng sigmoid) cạnh một nơ-ron sinh học. Nơ-ron sinh học nhận tín hiệu điện từ các nơ-ron khác, thực hiện một kiểu tính ngưỡng. Nếu đạt ngưỡng, nó phát xung điện theo **axon** (sợi trục) đến các nơ-ron khác.

| Khía cạnh | Nơ-ron nhân tạo | Nơ-ron sinh học |
|---|---|---|
| Đầu vào | Các số $x_1, x_2, x_3$ hoặc $a_1, a_2, a_3$ | Tín hiệu từ các nơ-ron khác |
| Xử lý | Tổng có trọng số rồi qua hàm kích hoạt | Phức tạp hơn nhiều, chưa được hiểu rõ |
| Đầu ra | Một số | Xung điện dọc sợi trục |
| Cách học | Gradient descent với lan truyền ngược | Vẫn còn là bí ẩn |

Nơ-ron nhân tạo chỉ mô phỏng rất thô một nơ-ron thật. Không ai chắc não có dùng thuật toán giống lan truyền ngược hay gradient descent. Có thể não học theo một nguyên lý hoàn toàn khác.

Vì vậy, nên hiểu học sâu là công cụ rất mạnh để học các hàm phức tạp, tức là ánh xạ từ đầu vào $X$ sang đầu ra $Y$ trong học có giám sát. Phép so sánh với não đang mất dần giá trị và nhiều nhà nghiên cứu ít dùng hơn trước. Thị giác máy tính có thể đã lấy cảm hứng từ cách mắt và não xử lý hình ảnh. Ở các lĩnh vực khác, mối liên hệ rất hạn chế.

## 7. Ví dụ minh họa

Giả sử mạng có một đầu vào, một đơn vị ReLU rồi một đơn vị sigmoid. Cho $x = 2$, $y = 1$, $W^{[1]} = 0.5$, $b^{[1]} = 0$, $W^{[2]} = 1$, $b^{[2]} = -1$, $\alpha = 0.1$. Mọi số dưới đây là tính tay.

**Bước 1: tính tiến.** Cần có trước các giá trị trung gian cho lượt ngược.

- $z^{[1]} = 0.5 \times 2 + 0 = 1$, nên $a^{[1]} = 1$.
- $z^{[2]} = 1 \times 1 - 1 = 0$, nên $a^{[2]} = 0.5$.
- Mất mát là $-\log 0.5 \approx 0.693$.

**Bước 2: khởi đầu lượt ngược.** Vì $y = 1$ nên $da^{[2]} = -1/0.5 = -2$.

**Bước 3: ngược lớp 2.** Đạo hàm sigmoid là $a(1-a) = 0.25$.

- $dz^{[2]} = -2 \times 0.25 = -0.5$.
- $dW^{[2]} = -0.5 \times a^{[1]} = -0.5$ và $db^{[2]} = -0.5$.
- $da^{[1]} = W^{[2]} \times dz^{[2]} = -0.5$. Phải dùng $W^{[2]}$ trước khi cập nhật.

**Bước 4: ngược lớp 1.** Vì $z^{[1]} = 1 > 0$, đạo hàm ReLU bằng 1.

- $dz^{[1]} = -0.5$.
- $dW^{[1]} = -0.5 \times x = -1$ và $db^{[1]} = -0.5$.

**Bước 5: cập nhật.** $W^{[1]} = 0.6$, $b^{[1]} = 0.05$, $W^{[2]} = 1.05$, $b^{[2]} = -0.95$.

**Bước 6: kiểm tra.** Tính tiến lại được $a^{[1]} = 1.25$, $z^{[2]} = 0.3625$, $a^{[2]} \approx 0.590$. Mất mát còn khoảng $0.528$, giảm so với $0.693$. Dự đoán đã tiến gần nhãn 1.

Khi viết mã, khối ngược của một lớp vector hóa trông như sau:

```python
import numpy as np

def relu_grad(Z):
    return (Z > 0).astype(float)

def backward_relu_layer(dA, Z, A_prev, W):
    m = A_prev.shape[1]
    dZ = dA * relu_grad(Z)
    dW = dZ @ A_prev.T / m
    db = np.sum(dZ, axis=1, keepdims=True) / m
    dA_prev = W.T @ dZ
    return dA_prev, dW, db
```

Dấu `*` là tích từng phần tử, còn `@` là nhân ma trận.

## 8. Thực hành

**Đề bài.** Mạng gồm một đơn vị ReLU rồi một đơn vị sigmoid. Cho $x = 3$, $y = 0$, $W^{[1]} = 1$, $b^{[1]} = -2$, $W^{[2]} = 2$, $b^{[2]} = -2$, $\alpha = 0.05$. Hãy tính một bước gradient descent.

- [ ] Tính $z^{[1]}$, $a^{[1]}$, $z^{[2]}$, $a^{[2]}$ và mất mát.
- [ ] Tính $da^{[2]}$, $dz^{[2]}$, $dW^{[2]}$, $db^{[2]}$.
- [ ] Tính $da^{[1]}$, $dz^{[1]}$, $dW^{[1]}$, $db^{[1]}$.
- [ ] Cập nhật bốn tham số và kiểm tra mất mát có giảm không.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Lượt tiến: $z^{[1]} = 1$, $a^{[1]} = 1$, $z^{[2]} = 0$, $a^{[2]} = 0.5$. Mất mát là $-\log(1 - 0.5) \approx 0.693$.

Lớp 2: $da^{[2]} = 1/(1-0.5) = 2$. Do đó $dz^{[2]} = 2 \times 0.25 = 0.5$, $dW^{[2]} = 0.5$, $db^{[2]} = 0.5$.

Lớp 1: $da^{[1]} = 2 \times 0.5 = 1$. Đạo hàm ReLU bằng 1 nên $dz^{[1]} = 1$, $dW^{[1]} = 1 \times 3 = 3$, $db^{[1]} = 1$.

Cập nhật: $W^{[1]} = 0.85$, $b^{[1]} = -2.05$, $W^{[2]} = 1.975$, $b^{[2]} = -2.025$.

Kiểm tra: $a^{[1]} = 0.5$, $z^{[2]} = -1.0375$, $a^{[2]} \approx 0.262$. Mất mát còn khoảng $0.303$, đã giảm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tích từng phần tử với nhân ma trận**: $dZ$ dùng `*`, còn $dW$ và $dA^{[l-1]}$ dùng `@`. Kiểm tra kích thước kết quả sau mỗi dòng.
- **Nhầm $g'(Z)$ với $g(Z)$**: khối ngược cần đạo hàm của hàm kích hoạt, tính tại $Z$ của đúng lớp đó.
- **Nhầm tham số với siêu tham số**: nếu gradient descent tự cập nhật nó thì là tham số; nếu bạn đặt trước khi chạy thì là siêu tham số.
- **Nhầm phép ví von với sự thật sinh học**: mạng nơ-ron chạy được không chứng tỏ não học theo cách đó.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Khối ngược của một lớp nhận gì, trả ra gì và cần lấy gì từ bộ đệm?
2. Vì sao $db^{[l]}$ phải cộng theo các mẫu rồi chia cho $m$?
3. Khi đường chi phí dao động mạnh, bạn sẽ làm gì và theo dõi điều gì?
4. Bạn sẽ trả lời thế nào khi một người bạn hỏi mạng nơ-ron có giống bộ não không?

## 11. Câu hỏi ôn tập

### Câu 1

Một mạng phân loại nhị phân dùng sigmoid ở lớp cuối và mất mát cross-entropy. Với đầu ra $a$ và nhãn $y$, giá trị khởi đầu $da^{[L]}$ của lan truyền ngược là gì?

A. $\frac{y}{a} - \frac{1-y}{1-a}$  
B. $-\frac{y}{a} + \frac{1-y}{1-a}$  
C. $-\frac{a}{y} + \frac{1-a}{1-y}$  
D. $-y \log a - (1-y) \log(1-a)$  

**Đáp án:** B. **Giải thích:** đây là đạo hàm của mất mát cross-entropy theo $a$. A bị ngược dấu, C đảo vai trò của $a$ và $y$, còn D là bản thân hàm mất mát chứ chưa phải đạo hàm.

### Câu 2

Lớp $l$ có 4 đơn vị, lớp trước nó có 5 đơn vị, và lô dữ liệu có 100 mẫu. Ma trận $dW^{[l]}$ có kích thước nào?

A. $(5, 4)$  
B. $(4, 100)$  
C. $(5, 100)$  
D. $(4, 5)$  

**Đáp án:** D. **Giải thích:** $dW^{[l]}$ cùng cỡ với $W^{[l]}$, tức $(4, 5)$. A là cỡ của $W^{[l]T}$, B là cỡ của $dZ^{[l]}$, C là cỡ của $dA^{[l-1]}$.

### Câu 3

Những giá trị nào sau đây là siêu tham số? (chọn nhiều)

A. Tốc độ học $\alpha$  
B. Ma trận trọng số $W^{[2]}$  
C. Số đơn vị trong mỗi lớp ẩn  
D. Loại hàm kích hoạt của lớp ẩn  

**Đáp án:** A, C, D. **Giải thích:** ba giá trị này do người huấn luyện đặt trước. B sai vì $W^{[2]}$ là tham số, được gradient descent cập nhật.

### Câu 4

Đúng hay sai: Với cách ký hiệu trong đó $dZ$ chứa đạo hàm của mất mát từng mẫu, công thức $dW^{[l]}$ có hệ số $1/m$ còn công thức $dA^{[l-1]} = W^{[l]T} dZ^{[l]}$ không có hệ số này.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** $dW$ là gradient của chi phí trung bình trên $m$ mẫu nên phải chia $m$. Mỗi cột của $dA^{[l-1]}$ vẫn thuộc về một mẫu riêng nên chưa lấy trung bình.

### Câu 5

Giả sử bạn huấn luyện một mạng và thấy hàm chi phí dao động mạnh rồi tăng dần qua các vòng lặp. Bước thử hợp lý đầu tiên là gì?

A. Tăng tốc độ học để vượt nhanh qua vùng dao động  
B. Tăng số vòng lặp và giữ nguyên mọi thiết lập khác  
C. Giảm tốc độ học rồi quan sát lại đường chi phí  
D. Thêm nhiều lớp ẩn để mạng có khả năng biểu diễn cao hơn  

**Đáp án:** C. **Giải thích:** chi phí tăng và dao động là dấu hiệu bước cập nhật quá lớn. A làm bước lớn hơn nữa, B chỉ kéo dài tình trạng phân kỳ, D không xử lý kích thước bước. Nếu giảm $\alpha$ vẫn không hết, nên kiểm tra mã tính gradient.

### Câu 6

Một đơn vị sigmoid có đầu ra $a = 0.25$ và nhận $da = -4$ từ phía sau. Giá trị $dz$ bằng bao nhiêu?

A. $-0.75$  
B. $-1$  
C. $0.75$  
D. $-3$  

**Đáp án:** A. **Giải thích:** đạo hàm sigmoid là $a(1-a) = 0.1875$, nên $dz = -4 \times 0.1875 = -0.75$. B nhân với $a$, C sai dấu, D nhân với $1-a$.

### Câu 7

Nhận xét nào mô tả đúng nhất quan hệ giữa mạng nơ-ron nhân tạo và não người?

A. Mỗi đơn vị sigmoid tái hiện đầy đủ hoạt động của một nơ-ron sinh học  
B. Đơn vị nhân tạo chỉ là mô phỏng rất thô, còn cách não học vẫn chưa được hiểu rõ  
C. Khoa học thần kinh đã chứng minh não cập nhật kết nối bằng lan truyền ngược  
D. Mọi lĩnh vực của học sâu đều được thiết kế bằng cách sao chép cấu trúc của não  

**Đáp án:** B. **Giải thích:** nơ-ron thật phức tạp hơn nhiều và chưa được hiểu rõ. A phóng đại khả năng của mô hình, C khẳng định điều chưa ai chứng minh, D sai vì ngoài thị giác máy tính, mối liên hệ rất hạn chế.

### Câu 8

Câu tự luận ngắn: Vì sao khối tiến của mỗi lớp cần lưu bộ đệm cho lượt ngược?

**Đáp án:** Khối ngược cần $Z^{[l]}$ để tính đạo hàm hàm kích hoạt, cần $A^{[l-1]}$ để tính $dW^{[l]}$ và cần $W^{[l]}$ để tính $dA^{[l-1]}$. Lưu lại từ lượt tiến giúp không phải tính lại và giữ đúng giá trị trước khi cập nhật.

## 12. Tóm tắt kiến thức

- Lan truyền tiến tính $Z^{[l]}$ và $A^{[l]}$ từ $A^{[0]} = X$ đến $\hat{Y}$, đồng thời lưu bộ đệm.
- Lan truyền ngược bắt đầu từ $dA^{[L]}$, lần lượt tính $dZ$, $dW$, $db$ và $dA$ của lớp trước.
- $W$ và $b$ là tham số được học; $\alpha$, số vòng lặp, số lớp, số đơn vị và hàm kích hoạt là siêu tham số.
- Chọn siêu tham số bằng thử nghiệm và đo trên tập kiểm định, có thể dùng grid search, random search hoặc Bayesian optimization.
- Nơ-ron nhân tạo chỉ giống nơ-ron sinh học ở mức rất thô.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu.
- Nên tự đọc thêm: quy tắc chuỗi trong giải tích nhiều biến, kiểm tra gradient bằng phương pháp số, sách Deep Learning của Goodfellow, Bengio và Courville.

## 14. Bài học tiếp theo

Tiếp theo là [Dự án: tự xây mạng nơ-ron sâu bằng NumPy](./04-du-an-tu-xay-mang-no-ron-sau-bang-numpy.md). Tự ghép các khối tiến và ngược thành một mạng chạy được là cách chắc nhất để kiểm tra bạn đã hiểu các công thức này.
