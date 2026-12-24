---
id: "dl1--19"
title: "Vì sao cần mạng sâu và các khối xây dựng"
description: "Sau bài này, bạn giải thích được lợi thế của mạng nhiều tầng và ghép được khối lan truyền tiến, lan truyền ngược của từng lớp thành một vòng huấn luyện."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "mang-sau", "lan-truyen-nguoc", "gradient-descent"]
objectives:
  - "Giải thích cách mạng sâu học đặc trưng từ đơn giản đến phức tạp qua ví dụ khuôn mặt và giọng nói"
  - "So sánh số đơn vị ẩn mà mạng sâu và mạng nông cần cho cùng một hàm, qua bài toán XOR nhiều biến"
  - "Liệt kê đầu vào, đầu ra và cache của khối tiến và khối ngược ở một lớp"
  - "Vận dụng các công thức theo lớp để tính tay một vòng huấn luyện của mạng nhỏ"
prerequisites:
  - "Bài trước: Mạng nơ-ron sâu và lan truyền tiến"
assessment: true
---

# Vì sao cần mạng sâu và các khối xây dựng

> [!SUMMARY] Tóm tắt nhanh
> Mạng sâu xây đặc trưng phức tạp từ đặc trưng đơn giản, và với một số hàm thì cần ít đơn vị hơn hẳn mạng nông. Mỗi lớp gồm một khối tiến và một khối ngược, ghép lại thành toàn bộ quá trình huấn luyện.

## 1. Tổng quan

Bạn đã biết cách tính đầu ra của một mạng có nhiều lớp. Câu hỏi tiếp theo là vì sao phải xếp nhiều lớp, thay vì chỉ làm một lớp ẩn thật rộng. Bài này trả lời bằng trực giác về phân cấp đặc trưng và một ví dụ từ lý thuyết mạch logic. Sau đó bài tách mạng thành các khối xây dựng theo từng lớp, gồm lan truyền tiến, lan truyền ngược, cache và cập nhật tham số. Đây là khung để bạn tự viết một mạng sâu ở phần dự án của khóa.

## 2. Mục tiêu học tập

- [ ] Giải thích cách mạng sâu học đặc trưng từ đơn giản đến phức tạp.
- [ ] So sánh mạng sâu và mạng nông về số đơn vị cần dùng cho cùng một hàm.
- [ ] Liệt kê đầu vào, đầu ra và cache của khối tiến và khối ngược.
- [ ] Vận dụng công thức theo lớp để tính tay một vòng huấn luyện.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Mạng nơ-ron sâu và lan truyền tiến](./01-mang-no-ron-sau-va-lan-truyen-tien.md).

Hai điều cần nhớ:

- Mạng có $L$ lớp. Lớp $l$ có $n^{[l]}$ đơn vị, tham số $W^{[l]}$, $b^{[l]}$ và hàm kích hoạt $g^{[l]}$.
- Đầu vào được xem là $A^{[0]} = X$, có hình $(n_x, m)$ với $m$ là số mẫu. Đầu ra của lớp cuối $A^{[L]}$ chính là dự đoán $\hat{y}$.

## 4. Thử đoán trước

1. Trong một mạng nhận diện khuôn mặt, lớp đầu tiên nhiều khả năng phát hiện thứ gì: cả khuôn mặt, con mắt hay các đường cạnh?
2. Một mạng chỉ có một lớp ẩn, nếu đủ rộng, có thua mạng sâu ở khả năng biểu diễn hàm số không?
3. Khi tính gradient cho lớp $l$, bạn cần giữ lại những giá trị nào từ lượt tính tiến?

## 5. Kiến thức cốt lõi

### 5.1. Mạng sâu là gì

**Deep neural network** (mạng nơ-ron sâu) là mạng nơ-ron nhân tạo có nhiều tầng ẩn. Loại mạng này được dùng rộng rãi cho các bài toán phức tạp như nhận diện hình ảnh, nhận diện giọng nói và **natural language processing** (xử lý ngôn ngữ tự nhiên).

Điểm đáng chú ý: một mạng lớn (nhiều nơ-ron) chưa chắc đã đủ. Với nhiều bài toán, mạng còn cần đủ **sâu**, tức là có nhiều tầng ẩn.

Cái tên **deep learning** (học sâu) thực chất là cách gọi hấp dẫn hơn cho việc dùng mạng nơ-ron nhiều tầng. Ý tưởng bên dưới vẫn là những lớp tính toán bạn đã học.

### 5.2. Phân cấp đặc trưng: từ đơn giản đến phức tạp

Giả sử bạn đưa một bức ảnh khuôn mặt vào mạng. Có thể hình dung các lớp làm việc nối tiếp nhau như sau:

- Lớp đầu phát hiện các đặc trưng cơ bản như cạnh và đường viền.
- Lớp kế tiếp nhóm các cạnh thành bộ phận như mắt, mũi, miệng.
- Lớp sau đó kết hợp các bộ phận để nhận ra cả khuôn mặt.

Nhận diện giọng nói cũng theo cách tương tự:

| Cấp độ | Với ảnh khuôn mặt | Với giọng nói |
|---|---|---|
| Lớp đầu | Cạnh, đường viền | Đặc trưng cơ bản của sóng âm: âm lượng, tần số, nhịp điệu |
| Lớp giữa | Mắt, mũi, miệng | **Phoneme** (âm vị), ví dụ ba âm ứng với C, A, T trong từ CAT |
| Lớp sau | Toàn bộ khuôn mặt | Ghép âm vị thành từ, rồi ghép từ thành câu hoàn chỉnh |

Quy luật chung là lớp đầu học đặc trưng đơn giản, lớp giữa học đặc trưng trung gian, lớp cuối học đặc trưng phức tạp nhất. Mỗi lớp dùng lại kết quả của lớp trước, nên không phải học mọi thứ từ điểm ảnh hay sóng âm thô. Nhờ vậy, ở nhiều bài toán thực tế mạng sâu tổng quát hóa tốt và hoạt động hiệu quả.

### 5.3. Mạng sâu tiết kiệm đơn vị tính toán

Một số hàm có thể được tính gọn bằng mạng sâu, nhưng nếu ép vào mạng nông thì số đơn vị ẩn phải tăng theo cấp số nhân. Ví dụ kinh điển là **XOR** (exclusive OR, phép hoặc loại trừ) của nhiều biến:

$$y = x_1 \oplus x_2 \oplus \dots \oplus x_n$$

Kết quả bằng 1 khi có một số lẻ đầu vào bằng 1.

- **Cách sâu:** XOR từng cặp, rồi XOR các kết quả với nhau, giống một cây đấu loại. Cần $n - 1$ khối XOR, xếp thành khoảng $\log_2 n$ tầng khối.
- **Cách nông:** chỉ có một tầng ẩn dùng cổng logic đơn giản. Tầng này phải liệt kê từng tổ hợp đầu vào cho kết quả 1, tức $2^{n-1}$ đơn vị.

| Số biến $n$ | Cây XOR, số khối (tính tay) | Một tầng ẩn, số đơn vị (tính tay) |
|---|---|---|
| 4 | 3 | 8 |
| 8 | 7 | 128 |
| 20 | 19 | 524288 |

Khi số đơn vị tăng theo cấp số nhân, mô hình nông nhanh chóng trở nên không khả thi về mặt tính toán.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> XOR của hai biến vẫn tính dễ dàng bằng một mạng có một lớp ẩn nhỏ. Khó khăn chỉ xuất hiện khi XOR rất nhiều biến.
> Mạng nông cũng không phải "không thể" tính hàm phức tạp: một lớp ẩn đủ rộng có thể xấp xỉ mọi hàm liên tục trên miền bị chặn. Vấn đề là số đơn vị cần dùng có thể quá lớn.
> Các con số ở bảng trên đúng cho mạch cổng logic kiểu AND, OR, NOT. Chúng minh họa ý tưởng, không phải cận dưới cho mọi loại hàm kích hoạt.

### 5.4. Khối xây dựng của một lớp

Mỗi lớp $l$ có hai khối đi theo hai chiều.

**Khối lan truyền tiến** (**forward propagation**) nhận $A^{[l-1]}$ và trả ra $A^{[l]}$:

$$Z^{[l]} = W^{[l]} A^{[l-1]} + b^{[l]}, \qquad A^{[l]} = g^{[l]}(Z^{[l]})$$

**Khối lan truyền ngược** (**backpropagation**) nhận $dA^{[l]}$, tức đạo hàm của hàm mất mát theo đầu ra lớp $l$, và trả ra $dA^{[l-1]}$ cùng gradient của tham số:

$$dZ^{[l]} = dA^{[l]} * g^{[l]\prime}(Z^{[l]})$$

$$dW^{[l]} = \frac{1}{m}\, dZ^{[l]} A^{[l-1]T}, \qquad db^{[l]} = \frac{1}{m} \sum_{i=1}^{m} dZ^{[l](i)}$$

$$dA^{[l-1]} = W^{[l]T} dZ^{[l]}$$

Dấu $*$ là nhân từng phần tử. Tổng trong $db^{[l]}$ cộng theo các mẫu, tức theo các cột của $dZ^{[l]}$.

**Cache** (bộ nhớ đệm) là nơi khối tiến cất các giá trị để khối ngược của cùng lớp dùng lại.

```mermaid
flowchart LR
    A0["A của lớp trước"] --> F["Khối tiến lớp l"]
    P["W và b lớp l"] --> F
    F --> A1["A của lớp l"]
    F --> C["Cache lớp l"]
    C --> B["Khối ngược lớp l"]
    D1["dA của lớp l"] --> B
    B --> D0["dA của lớp trước"]
    B --> G["dW và db lớp l"]
```

### 5.5. Một vòng huấn luyện đầy đủ

1. **Lan truyền tiến:** nhận $X$, tính lần lượt từ lớp 1 đến lớp $L$ để được $\hat{y}$, đồng thời lưu cache.
2. **Tính mất mát:** so $\hat{y}$ với giá trị thật $y$ bằng **loss function** (hàm mất mát), ví dụ **cross-entropy** cho phân loại hoặc **MSE** (sai số bình phương trung bình) cho hồi quy.
3. **Lan truyền ngược:** đi từ lớp $L$ về lớp 1, tính $dW^{[l]}$ và $db^{[l]}$.
4. **Cập nhật tham số** bằng **gradient descent**, với $\alpha$ là **learning rate** (tốc độ học):

$$W^{[l]} = W^{[l]} - \alpha \, dW^{[l]}, \qquad b^{[l]} = b^{[l]} - \alpha \, db^{[l]}$$

Bốn bước này được lặp lại nhiều lần. Qua mỗi vòng, tham số được điều chỉnh để mất mát giảm dần và dự đoán tốt hơn.

## 6. Giải thích chi tiết

### 6.1. Vì sao độ sâu giúp ích

Có hai lý lẽ bổ sung cho nhau. Lý lẽ thứ nhất là **tái sử dụng**: một bộ phát hiện cạnh có ích cho cả mắt, mũi và miệng. Lý lẽ thứ hai là **ghép tầng**: cây XOR tận dụng kết quả trung gian, còn mạng một tầng phải xử lý từng tổ hợp đầu vào một cách riêng rẽ.

> [!NOTE] Trực giác, không phải luật
> Chuỗi "cạnh, bộ phận, khuôn mặt" là cách hình dung đơn giản hóa. Mạng tự học đặc trưng từ dữ liệu. Không có gì bắt buộc lớp thứ hai phải đúng là bộ phát hiện mắt, và mạng thật thường cần nhiều hơn ba lớp.

### 6.2. Sâu hơn không phải lúc nào cũng tốt hơn

Thêm lớp làm tăng chi phí tính toán, có thể khiến việc huấn luyện khó hơn và dễ quá khớp khi dữ liệu ít. Số tầng là một **hyperparameter** (siêu tham số) bạn phải chọn.

> [!TIP] Cách chọn số tầng
> Bắt đầu từ mô hình đơn giản, chẳng hạn hồi quy logistic hoặc một, hai lớp ẩn. Sau đó tăng dần độ sâu và so kết quả trên tập dữ liệu kiểm định, tức phần dữ liệu không dùng để huấn luyện.

### 6.3. Cache chứa gì và vì sao

Nhìn vào các công thức ngược, khối ngược của lớp $l$ cần:

| Giá trị | Dùng để tính |
|---|---|
| $Z^{[l]}$ | $g^{[l]\prime}(Z^{[l]})$ trong $dZ^{[l]}$ |
| $A^{[l-1]}$ | $dW^{[l]}$ |
| $W^{[l]}$ | $dA^{[l-1]}$ |
| $b^{[l]}$ | Không xuất hiện trong công thức gradient, lưu kèm cho tiện |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Chỉ lưu $Z^{[l]}$ là chưa đủ, kể cả về lý thuyết: khối ngược còn cần $A^{[l-1]}$ và $W^{[l]}$. Riêng $b^{[l]}$ được cất cùng để việc lập trình gọn hơn.
> Ngoài ra, khi có $m$ mẫu, $db^{[l]}$ là tổng các $dZ^{[l]}$ theo mẫu rồi chia cho $m$, không chỉ là tổng.

### 6.4. Điểm bắt đầu của lan truyền ngược

Khối ngược của lớp cuối cần $dA^{[L]}$. Với bài toán phân loại nhị phân dùng sigmoid và cross-entropy, giá trị cho từng mẫu là:

$$dA^{[L]} = -\frac{Y}{A^{[L]}} + \frac{1 - Y}{1 - A^{[L]}}$$

Nhân với đạo hàm sigmoid, kết quả rút gọn thành $dZ^{[L]} = A^{[L]} - Y$.

> [!WARNING] Kiểm tra kích thước
> $dW^{[l]}$ phải cùng hình $(n^{[l]}, n^{[l-1]})$ với $W^{[l]}$, còn $db^{[l]}$ cùng hình $(n^{[l]}, 1)$ với $b^{[l]}$. Các ma trận $Z^{[l]}$, $A^{[l]}$, $dZ^{[l]}$, $dA^{[l]}$ có hình $(n^{[l]}, m)$. Quên `keepdims=True` khi tính $db^{[l]}$ sẽ làm mất một chiều của mảng.

### 6.5. Hai khối viết bằng NumPy

Đoạn mã dưới dùng ReLU cho một lớp ẩn:

```python
import numpy as np

def forward_relu(A_prev, W, b):
    Z = W @ A_prev + b
    A = np.maximum(0, Z)
    cache = (A_prev, W, b, Z)
    return A, cache

def backward_relu(dA, cache):
    A_prev, W, b, Z = cache
    m = A_prev.shape[1]
    dZ = dA * (Z > 0)
    dW = dZ @ A_prev.T / m
    db = np.sum(dZ, axis=1, keepdims=True) / m
    dA_prev = W.T @ dZ
    return dA_prev, dW, db
```

## 7. Ví dụ minh họa

Ví dụ minh họa: mạng có một đầu vào, một đơn vị ẩn dùng ReLU và một đơn vị đầu ra dùng sigmoid. Chỉ có một mẫu ($m = 1$) với $x = 2$, $y = 1$. Tham số ban đầu là $W^{[1]} = 0{,}5$, $b^{[1]} = 0$, $W^{[2]} = 1$, $b^{[2]} = -1$. Tốc độ học $\alpha = 0{,}1$. Mọi số dưới đây là tính tay.

**Bước 1. Lan truyền tiến.** Tính từng lớp và giữ lại giá trị cho cache.

- $z^{[1]} = 0{,}5 \cdot 2 + 0 = 1$, nên $a^{[1]} = 1$.
- $z^{[2]} = 1 \cdot 1 - 1 = 0$, nên $a^{[2]} = \sigma(0) = 0{,}5$.

**Bước 2. Tính mất mát.** Vì $y = 1$, cross-entropy là $-\ln a^{[2]} = -\ln 0{,}5 \approx 0{,}693$.

**Bước 3. Lan truyền ngược, lớp 2.** Dùng công thức rút gọn cho lớp đầu ra.

- $dz^{[2]} = a^{[2]} - y = -0{,}5$.
- $dW^{[2]} = dz^{[2]} \cdot a^{[1]} = -0{,}5$ và $db^{[2]} = -0{,}5$.
- $da^{[1]} = W^{[2]} \cdot dz^{[2]} = -0{,}5$.

**Bước 4. Lan truyền ngược, lớp 1.** Vì $z^{[1]} > 0$ nên đạo hàm ReLU bằng 1.

- $dz^{[1]} = -0{,}5 \cdot 1 = -0{,}5$.
- $dW^{[1]} = dz^{[1]} \cdot x = -1$ và $db^{[1]} = -0{,}5$.

**Bước 5. Cập nhật.** Chỉ cập nhật sau khi đã có đủ gradient, vì $da^{[1]}$ phải dùng $W^{[2]}$ cũ.

- $W^{[1]} = 0{,}6$, $b^{[1]} = 0{,}05$.
- $W^{[2]} = 1{,}05$, $b^{[2]} = -0{,}95$.

**Bước 6. Kiểm tra.** Tính tiến lại: $a^{[1]} = 1{,}25$, $z^{[2]} = 0{,}3625$, $a^{[2]} \approx 0{,}590$. Mất mát còn khoảng $0{,}528$, thấp hơn $0{,}693$. Dự đoán đã tiến gần nhãn đúng.

## 8. Thực hành

**Đề bài.** Dùng cùng kiến trúc: một đầu vào, một đơn vị ẩn ReLU, một đầu ra sigmoid, mất mát cross-entropy. Cho $x = 1$, $y = 0$, $W^{[1]} = 2$, $b^{[1]} = -1$, $W^{[2]} = 1$, $b^{[2]} = -1$, $\alpha = 0{,}2$. Hãy chạy một vòng huấn luyện. Sau đó trả lời: với XOR của 6 biến, cây XOR cần bao nhiêu khối và mạch một tầng ẩn cần bao nhiêu đơn vị?

- [ ] Tính $a^{[1]}$, $a^{[2]}$ và mất mát ban đầu.
- [ ] Tính đủ $dW$, $db$ cho cả hai lớp.
- [ ] Cập nhật bốn tham số.
- [ ] Tính tiến lại và xác nhận mất mát giảm.
- [ ] Trả lời phần XOR 6 biến.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Lan truyền tiến:** $z^{[1]} = 2 - 1 = 1$, $a^{[1]} = 1$. $z^{[2]} = 1 - 1 = 0$, $a^{[2]} = 0{,}5$. Vì $y = 0$, mất mát là $-\ln(1 - 0{,}5) \approx 0{,}693$.

**Lan truyền ngược:** $dz^{[2]} = 0{,}5 - 0 = 0{,}5$, nên $dW^{[2]} = 0{,}5$ và $db^{[2]} = 0{,}5$. Tiếp theo $da^{[1]} = 1 \cdot 0{,}5 = 0{,}5$, $dz^{[1]} = 0{,}5$, nên $dW^{[1]} = 0{,}5$ và $db^{[1]} = 0{,}5$.

**Cập nhật:** $W^{[1]} = 1{,}9$, $b^{[1]} = -1{,}1$, $W^{[2]} = 0{,}9$, $b^{[2]} = -1{,}1$.

**Kiểm tra:** $a^{[1]} = 0{,}8$, $z^{[2]} = 0{,}9 \cdot 0{,}8 - 1{,}1 = -0{,}38$, $a^{[2]} \approx 0{,}406$. Mất mát là $-\ln(1 - 0{,}406) \approx 0{,}521$, đã giảm.

**XOR 6 biến:** cây cần $6 - 1 = 5$ khối XOR. Mạch một tầng ẩn cần $2^{5} = 32$ đơn vị.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mạng lớn với mạng sâu** — mạng lớn nói về tổng số đơn vị hoặc tham số, mạng sâu nói về số tầng. Một mạng có thể rất rộng mà vẫn nông.
- **Nhầm "mạng nông không tính được" với "mạng nông tính tốn kém"** — một lớp ẩn đủ rộng vẫn xấp xỉ được hàm liên tục, nhưng số đơn vị có thể lớn đến mức không dùng được.
- **Nhầm $dZ$ với $dA$** — $dA^{[l]}$ là đầu vào của khối ngược. Phải nhân từng phần tử với $g^{[l]\prime}(Z^{[l]})$ mới được $dZ^{[l]}$.
- **Nhầm cache với tham số được học** — cache chỉ giữ giá trị tạm của lượt tính hiện tại. Gradient descent chỉ cập nhật $W$ và $b$.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao một mạng nhiều lớp có thể học từ đặc trưng đơn giản đến phức tạp? Lấy một ví dụ ngoài khuôn mặt và giọng nói.
2. Bài toán XOR nhiều biến cho thấy điều gì về độ sâu, và không cho thấy điều gì?
3. Khối tiến và khối ngược của một lớp nhận gì, trả gì, và liên lạc với nhau bằng gì?
4. Một vòng huấn luyện gồm những bước nào, và vì sao thứ tự đó không đổi chỗ được?

## 11. Câu hỏi ôn tập

### Câu 1

Trong cách hình dung phân cấp đặc trưng của mạng nhận diện khuôn mặt, lớp đầu tiên thường phát hiện gì?

A. Danh tính của người trong ảnh  
B. Các cạnh và đường viền  
C. Các bộ phận hoàn chỉnh như mắt, mũi, miệng  
D. Hình dáng tổng thể của cả khuôn mặt  

**Đáp án:** B. **Giải thích:** Lớp đầu làm việc trực tiếp với điểm ảnh nên học đặc trưng đơn giản như cạnh. A và D là đặc trưng phức tạp ở các lớp sau. C là đặc trưng trung gian, được ghép từ các cạnh.

### Câu 2

Phát biểu nào mô tả đúng lợi thế của mạng sâu so với mạng chỉ có một lớp ẩn?

A. Mạng một lớp ẩn không thể biểu diễn bất kỳ hàm phi tuyến nào dù rộng đến đâu  
B. Mạng sâu luôn đạt kết quả tốt hơn trên mọi bộ dữ liệu, bất kể lượng dữ liệu  
C. Mạng sâu không cần hàm kích hoạt vì các lớp tự tạo ra tính phi tuyến  
D. Một số hàm cần ít đơn vị hơn rất nhiều khi được tính qua nhiều tầng  

**Đáp án:** D. **Giải thích:** Có những hàm mà mạng nông cần số đơn vị tăng theo cấp số nhân, còn mạng sâu tính gọn. A sai vì một lớp ẩn có kích hoạt phi tuyến vẫn biểu diễn được hàm phi tuyến. B sai vì sâu hơn không phải lúc nào cũng tốt hơn. C sai vì thiếu kích hoạt phi tuyến thì nhiều lớp chỉ tương đương một phép biến đổi tuyến tính.

### Câu 3

Khối lan truyền ngược của lớp $l$ cần những giá trị nào đã lưu từ lượt tính tiến để tính $dZ^{[l]}$, $dW^{[l]}$ và $dA^{[l-1]}$, khi đã nhận $dA^{[l]}$? (chọn nhiều)

A. $Z^{[l]}$  
B. $dW^{[l]}$ của vòng lặp trước  
C. $A^{[l-1]}$ và $W^{[l]}$  
D. Nhãn $Y$ cho riêng từng lớp ẩn  

**Đáp án:** A, C. **Giải thích:** $Z^{[l]}$ dùng để tính đạo hàm kích hoạt, $A^{[l-1]}$ dùng cho $dW^{[l]}$, còn $W^{[l]}$ dùng cho $dA^{[l-1]}$. B sai vì gradient được tính mới ở mỗi vòng. D sai vì lớp ẩn không có nhãn riêng, thông tin về nhãn đi vào qua $dA^{[l]}$.

### Câu 4

Đúng hay sai: Với cùng một bài toán, tăng thêm số tầng của mạng luôn làm kết quả trên dữ liệu mới tốt hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Số tầng là siêu tham số cần chọn bằng thử nghiệm. Mạng quá sâu có thể tốn tính toán, khó huấn luyện hoặc quá khớp.

### Câu 5

Một lớp có $n^{[l-1]} = 5$, $n^{[l]} = 3$ và được huấn luyện trên một lô 10 mẫu. Ma trận $dW^{[l]}$ có hình nào?

A. $(5, 3)$  
B. $(3, 10)$  
C. $(3, 5)$  
D. $(5, 10)$  

**Đáp án:** C. **Giải thích:** $dW^{[l]}$ cùng hình với $W^{[l]}$ là $(n^{[l]}, n^{[l-1]}) = (3, 5)$. A là hình của $W^{[l]T}$. B là hình của $dZ^{[l]}$. D là hình của $A^{[l-1]}$.

### Câu 6

Một đơn vị đầu ra dùng sigmoid và mất mát cross-entropy cho một mẫu có dự đoán $a = 0{,}8$, nhãn $y = 1$. Đầu vào của lớp này là 3. Gradient của trọng số bằng bao nhiêu?

A. $-0{,}6$  
B. $0{,}6$  
C. $-0{,}2$  
D. $2{,}4$  

**Đáp án:** A. **Giải thích:** $dz = a - y = -0{,}2$, rồi nhân với đầu vào 3 được $-0{,}6$. B sai dấu. C mới là $dz$, cũng là gradient của hệ số dịch. D là tích của dự đoán với đầu vào, chưa trừ nhãn.

### Câu 7

Giải thích ngắn gọn vì sao XOR của rất nhiều biến là ví dụ ủng hộ việc dùng mạng sâu.

**Đáp án:** Mạng sâu có thể XOR từng cặp theo dạng cây, chỉ cần số đơn vị tăng tuyến tính theo số biến và số tầng tăng theo logarit. Một mạch cổng logic chỉ có một tầng ẩn phải liệt kê các tổ hợp đầu vào, nên cần số đơn vị tăng theo cấp số nhân.

### Câu 8

Giả sử bạn đang viết vòng lặp huấn luyện cho một mạng sâu và vừa tính xong dự đoán ở lượt lan truyền tiến. Trình tự tiếp theo nào đúng?

A. Cập nhật tham số, tính mất mát, rồi lan truyền ngược  
B. Lan truyền ngược, cập nhật tham số, rồi mới tính mất mát để lấy gradient  
C. Tính mất mát, cập nhật tham số, rồi lan truyền ngược  
D. Tính mất mát, lan truyền ngược, rồi cập nhật tham số  

**Đáp án:** D. **Giải thích:** Mất mát đo độ sai lệch, lan truyền ngược tính gradient của mất mát, sau đó gradient descent mới dùng gradient để cập nhật. A và C cập nhật khi chưa có gradient mới. B lấy gradient trước khi xác định mất mát của lượt này.

## 12. Tóm tắt kiến thức

- Mạng sâu có nhiều tầng ẩn và học đặc trưng theo cấp độ, từ đơn giản đến phức tạp.
- Một số hàm, như XOR nhiều biến, tính bằng mạng sâu tiết kiệm đơn vị hơn hẳn mạng nông.
- Sâu hơn không tự động tốt hơn; số tầng là siêu tham số cần thử và so sánh.
- Khối tiến của mỗi lớp tính $Z^{[l]}$, $A^{[l]}$ và lưu cache.
- Khối ngược nhận $dA^{[l]}$, trả ra $dA^{[l-1]}$, $dW^{[l]}$, $db^{[l]}$.
- Một vòng huấn luyện gồm lan truyền tiến, tính mất mát, lan truyền ngược và cập nhật tham số.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu, phần mạng nơ-ron sâu.
- Nên tự đọc thêm: khóa Neural Networks and Deep Learning của DeepLearning.AI; sách Deep Learning của Goodfellow, Bengio và Courville; định lý xấp xỉ phổ quát (universal approximation theorem); lý thuyết mạch (circuit theory) về hàm chẵn lẻ (parity).

## 14. Bài học tiếp theo

Tiếp tục với [Lan truyền ngược, siêu tham số và liên hệ với não bộ](./03-lan-truyen-nguoc-sieu-tham-so-va-lien-he-voi-nao-bo.md). Bài đó đi kỹ hơn vào lượt tính ngược và cách chọn các siêu tham số như số tầng và tốc độ học.
