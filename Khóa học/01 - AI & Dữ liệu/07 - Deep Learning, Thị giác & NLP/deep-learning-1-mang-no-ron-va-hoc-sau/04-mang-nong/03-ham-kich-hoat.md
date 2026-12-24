---
id: "dl1--14"
title: "Hàm kích hoạt"
description: "Sau bài này bạn chọn được hàm kích hoạt cho từng lớp, tính được đạo hàm của chúng và giải thích được vì sao mạng cần tính phi tuyến."
order: 3
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "ham-kich-hoat", "relu", "dao-ham"]
objectives:
  - "So sánh sigmoid, tanh, ReLU và Leaky ReLU về miền giá trị, đạo hàm và nhược điểm"
  - "Vận dụng quy tắc chọn hàm kích hoạt cho lớp ẩn và lớp đầu ra theo loại bài toán"
  - "Giải thích vì sao mạng chỉ dùng hàm tuyến tính không học được quan hệ phi tuyến"
  - "Tính đạo hàm của bốn hàm kích hoạt để dùng trong lan truyền ngược"
prerequisites:
  - "Bài trước: Vector hóa trên nhiều mẫu"
assessment: true
---

# Hàm kích hoạt

> [!SUMMARY] Tóm tắt nhanh
> Hàm kích hoạt quyết định mỗi nơ-ron biến tổng có trọng số thành đầu ra như thế nào. Chọn đúng hàm giúp mạng học được quan hệ phức tạp và học nhanh hơn.

## 1. Tổng quan

Trong mạng một lớp ẩn, mỗi nơ-ron tính tổng có trọng số $z$ rồi đưa $z$ qua một hàm để ra giá trị $a$. Đến giờ hàm đó thường là sigmoid, nhưng đây chỉ là một trong nhiều lựa chọn. Bài này so sánh các hàm phổ biến, giải thích vì sao phải có tính phi tuyến và đưa ra quy tắc chọn. Cuối cùng là đạo hàm của từng hàm, thứ cần có để huấn luyện mạng bằng gradient descent.

## 2. Mục tiêu học tập

- [ ] So sánh sigmoid, tanh, ReLU và Leaky ReLU về miền giá trị, đạo hàm và nhược điểm
- [ ] Vận dụng quy tắc chọn hàm kích hoạt cho lớp ẩn và lớp đầu ra theo loại bài toán
- [ ] Giải thích vì sao mạng chỉ dùng hàm tuyến tính không học được quan hệ phi tuyến
- [ ] Tính đạo hàm của bốn hàm kích hoạt để dùng trong lan truyền ngược

## 3. Kiến thức cần chuẩn bị

Bài trước: [Vector hóa trên nhiều mẫu](./02-vector-hoa-tren-nhieu-mau.md).

Hai điều cần nhớ:

- Mỗi lớp $l$ tính hai bước: $Z^{[l]} = W^{[l]}A^{[l-1]} + b^{[l]}$, rồi $A^{[l]} = g^{[l]}(Z^{[l]})$, với $A^{[0]} = X$ có hình $(n_x, m)$.
- Đạo hàm cho biết đầu ra thay đổi nhanh hay chậm khi đầu vào thay đổi một chút. Gradient descent dùng thông tin này để cập nhật trọng số.

## 4. Thử đoán trước

1. Nếu bỏ hết hàm kích hoạt, một mạng 10 lớp có mạnh hơn mạng 1 lớp không?
2. Khi $z = 10$, đường cong sigmoid đang dốc hay gần như nằm ngang?
3. Muốn dự đoán nhiệt độ, có thể âm, thì lớp đầu ra có nên dùng sigmoid không?

## 5. Kiến thức cốt lõi

### 5.1. Hàm kích hoạt là gì

**Activation function** (hàm kích hoạt) là hàm toán học áp dụng lên đầu ra phần tuyến tính của mỗi nơ-ron:

$$z = w^T x + b, \qquad a = g(z)$$

Hàm này có hai vai trò. Vai trò quan trọng nhất là đưa **non-linearity** (tính phi tuyến) vào mạng để học được các quan hệ phức tạp. Vai trò thứ hai, có ở một số hàm, là giới hạn đầu ra trong một khoảng nhất định, ví dụ $(0, 1)$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Giới hạn khoảng giá trị không phải mục đích chung của mọi hàm kích hoạt. ReLU và Leaky ReLU không bị chặn trên, nhưng vẫn là hàm kích hoạt rất hữu ích nhờ tính phi tuyến.

### 5.2. Sigmoid

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

- Đầu ra nằm trong khoảng $(0, 1)$, nên đọc được như một xác suất trong **binary classification** (phân loại nhị phân).
- Khi $z$ rất lớn hoặc rất nhỏ, đạo hàm gần bằng 0. Đây là **vanishing gradient** (gradient biến mất), làm việc học chậm lại.

Nên dùng sigmoid chủ yếu ở lớp đầu ra của bài toán phân loại nhị phân.

### 5.3. Tanh

**Hyperbolic tangent** (tang hyperbolic), viết tắt là tanh:

$$\tanh(z) = \frac{e^{z} - e^{-z}}{e^{z} + e^{-z}}$$

- Đầu ra nằm trong khoảng $(-1, 1)$.
- Giá trị kích hoạt có trung bình gần 0, giúp lớp sau học nhanh hơn so với khi dùng sigmoid.
- Vẫn bị vanishing gradient khi $z$ quá lớn hoặc quá nhỏ.

Ở lớp ẩn, tanh thường tốt hơn sigmoid.

### 5.4. ReLU

**Rectified Linear Unit** (đơn vị tuyến tính chỉnh lưu):

$$g(z) = \max(0, z)$$

- Nếu $z > 0$ thì $a = z$, đạo hàm bằng 1.
- Nếu $z < 0$ thì $a = 0$, đạo hàm bằng 0.
- Mạng thường học nhanh hơn so với sigmoid hay tanh, vì phía dương không bị bão hòa: đạo hàm không co về 0 khi $z$ lớn.
- Nhược điểm là **dead neurons** (nơ-ron chết). Nếu một nơ-ron có $z < 0$ với mọi mẫu, gradient của trọng số đi vào nó bằng 0 và nó ngừng học.

ReLU là lựa chọn phổ biến nhất cho lớp ẩn.

### 5.5. Leaky ReLU

$$g(z) = \max(0.01z, z)$$

Khi $z < 0$, đầu ra không bằng 0 mà là một giá trị âm nhỏ $0.01z$. Đạo hàm phía âm là $0.01$, nên nơ-ron vẫn nhận được tín hiệu để điều chỉnh. Hàm này giải quyết vấn đề nơ-ron chết, nhưng ít được dùng hơn ReLU tiêu chuẩn.

### 5.6. Bảng so sánh

| Hàm | Miền giá trị | Đạo hàm | Hạn chế chính | Nơi hay dùng |
|---|---|---|---|---|
| Sigmoid | $(0, 1)$ | $a(1-a)$ | Bão hòa hai đầu | Đầu ra phân loại nhị phân |
| Tanh | $(-1, 1)$ | $1-a^2$ | Bão hòa hai đầu | Lớp ẩn |
| ReLU | $[0, +\infty)$ | 0 hoặc 1 | Nơ-ron có thể chết | Lớp ẩn, mặc định |
| Leaky ReLU | $(-\infty, +\infty)$ | 0.01 hoặc 1 | Ít phổ biến hơn ReLU | Lớp ẩn, thay ReLU |
| Tuyến tính | $(-\infty, +\infty)$ | 1 | Không có tính phi tuyến | Đầu ra hồi quy |

### 5.7. Cách chọn

```mermaid
flowchart TD
    A["Chọn hàm kích hoạt"] --> B["Lớp ẩn"]
    A --> C["Lớp đầu ra"]
    B --> D["Mặc định dùng ReLU"]
    D --> E["Gặp nơ-ron chết thì thử Leaky ReLU"]
    B --> F["Cần trung bình quanh 0 thì thử tanh"]
    C --> G["Phân loại nhị phân dùng sigmoid"]
    C --> H["Hồi quy số thực dùng hàm tuyến tính"]
    C --> I["Hồi quy không âm có thể dùng ReLU"]
```

Nếu chưa chắc chắn, hãy bắt đầu với ReLU cho lớp ẩn. Với phân loại nhị phân, dùng sigmoid cho lớp đầu ra.

## 6. Giải thích chi tiết

### 6.1. Vì sao không thể chỉ dùng hàm tuyến tính

**Linear activation** (hàm kích hoạt tuyến tính), ở dạng đơn giản nhất là **identity function** (hàm đồng nhất) $g(z) = z$, giữ nguyên đầu vào. Dùng nó cũng giống như không có hàm kích hoạt. Khi đó mỗi lớp chỉ thực hiện một phép biến đổi tuyến tính (chính xác hơn là affine, vì có thêm $b$).

Xét mạng hai lớp đều dùng $g(z) = z$:

$$a^{[1]} = z^{[1]} = W^{[1]}x + b^{[1]}$$

$$a^{[2]} = z^{[2]} = W^{[2]}a^{[1]} + b^{[2]}$$

Thay $a^{[1]}$ vào dòng dưới:

$$a^{[2]} = W^{[2]}\left(W^{[1]}x + b^{[1]}\right) + b^{[2]} = \left(W^{[2]}W^{[1]}\right)x + \left(W^{[2]}b^{[1]} + b^{[2]}\right)$$

Đặt $W' = W^{[2]}W^{[1]}$ và $b' = W^{[2]}b^{[1]} + b^{[2]}$, ta được $a^{[2]} = W'x + b'$. Kết quả vẫn chỉ là một hàm tuyến tính của $x$. Thêm bao nhiêu lớp nữa cũng gộp lại được theo cách này.

Hai hệ quả cụ thể:

- Mọi lớp đều tuyến tính, kể cả đầu ra: cả mạng chỉ tương đương một mô hình **linear regression** (hồi quy tuyến tính).
- Lớp ẩn tuyến tính, đầu ra sigmoid: mô hình không mạnh hơn **logistic regression** (hồi quy logistic) thông thường.

Nhờ các hàm phi tuyến như ReLU, tanh hay sigmoid ở lớp ẩn, các lớp không còn gộp được thành một, và mạng mới học được quan hệ phi tuyến giữa đầu vào và đầu ra.

### 6.2. Khi nào dùng hàm tuyến tính

Hàm tuyến tính hợp với lớp đầu ra của bài toán **regression** (hồi quy), tức dự đoán một giá trị thực liên tục như nhiệt độ hay giá nhà. Nó cho phép đầu ra $y$ nhận mọi giá trị từ âm vô cùng đến dương vô cùng.

Nếu đại lượng cần dự đoán không thể âm, ví dụ giá nhà luôn $\ge 0$, có thể dùng ReLU ở đầu ra để bảo đảm điều đó. Các lớp ẩn vẫn phải phi tuyến.

### 6.3. Đạo hàm cho lan truyền ngược

**Backpropagation** (lan truyền ngược) cần đạo hàm $g'(z)$ của từng hàm kích hoạt để tính gradient, từ đó gradient descent cập nhật trọng số.

**Sigmoid.** $g'(z) = \frac{d}{dz}g(z) = g(z)\,(1 - g(z))$. Nếu đã có $a = g(z)$ thì $g'(z) = a(1-a)$. Kiểm tra ba điểm:

- $z = 10$: $a \approx 1$ nên $g'(z) \approx 1 \cdot (1-1) = 0$.
- $z = -10$: $a \approx 0$ nên $g'(z) \approx 0 \cdot (1-0) = 0$.
- $z = 0$: $a = 0.5$ nên $g'(0) = 0.5 \cdot 0.5 = 0.25$, cũng là giá trị lớn nhất của đạo hàm này.

**Tanh.** $g'(z) = 1 - g(z)^2 = 1 - a^2$.

- $z = 10$: $a \approx 1$ nên $g'(z) \approx 1 - 1^2 = 0$.
- $z = -10$: $a \approx -1$ nên $g'(z) \approx 1 - (-1)^2 = 0$.
- $z = 0$: $a = 0$ nên $g'(0) = 1$.

**ReLU.** $g'(z) = 0$ nếu $z < 0$, và $g'(z) = 1$ nếu $z > 0$.

**Leaky ReLU.** $g'(z) = 0.01$ nếu $z < 0$, và $g'(z) = 1$ nếu $z > 0$.

Tại $z = 0$, đạo hàm của ReLU và Leaky ReLU không xác định. Khi lập trình, ta tự gán một giá trị: 0 hoặc 1 cho ReLU, 0.01 hoặc 1 cho Leaky ReLU. Lựa chọn này hầu như không ảnh hưởng đến kết quả.

> [!TIP] Dùng lại giá trị kích hoạt
> Lan truyền tiến đã tính sẵn $A^{[l]}$. Với sigmoid và tanh, hãy tính đạo hàm trực tiếp từ $A^{[l]}$ để không phải tính lại hàm mũ.

> [!WARNING] Gradient nhỏ dần
> Đạo hàm sigmoid không vượt quá 0.25. Khi nhiều lớp dùng sigmoid, các thừa số nhỏ này nhân với nhau trong lan truyền ngược và có thể làm gradient ở các lớp đầu rất nhỏ. Độ lớn của trọng số cũng ảnh hưởng đến hiện tượng này.

> [!NOTE] Mỗi lớp một hàm
> Các lớp không bắt buộc dùng chung hàm kích hoạt. Ký hiệu $g^{[l]}$ chỉ hàm của lớp $l$, ví dụ $g^{[1]}$ là ReLU còn $g^{[2]}$ là sigmoid.

## 7. Ví dụ minh họa

Giả sử bạn cần dự đoán một email có phải thư rác hay không, với 2 đặc trưng và một lớp ẩn 2 nơ-ron. Đây là phân loại nhị phân, nên chọn ReLU cho lớp ẩn và sigmoid cho đầu ra. Các trọng số dưới đây là số tự đặt để tính tay:

$$x = \begin{bmatrix} 1 \\ 2 \end{bmatrix},\quad W^{[1]} = \begin{bmatrix} 1 & -1 \\ 0.5 & 0.5 \end{bmatrix},\quad b^{[1]} = \begin{bmatrix} 0 \\ -1 \end{bmatrix},\quad W^{[2]} = \begin{bmatrix} 2 & 4 \end{bmatrix},\quad b^{[2]} = -1$$

**Bước 1: phần tuyến tính của lớp ẩn.**

$$z^{[1]} = \begin{bmatrix} 1 - 2 + 0 \\ 0.5 + 1 - 1 \end{bmatrix} = \begin{bmatrix} -1 \\ 0.5 \end{bmatrix}$$

**Bước 2: áp dụng ReLU** cho từng phần tử, được $a^{[1]} = (0,\ 0.5)$. Nơ-ron thứ nhất đang tắt với mẫu này. Điều đó chưa có nghĩa nó đã chết, vì mẫu khác vẫn có thể cho $z > 0$.

**Bước 3: lớp đầu ra.** $z^{[2]} = 2 \cdot 0 + 4 \cdot 0.5 - 1 = 1$, nên $a^{[2]} = \sigma(1) \approx 0.731$. Mô hình ước lượng xác suất thư rác khoảng 73%.

**Bước 4: đạo hàm cho lan truyền ngược.**

- Lớp ẩn: $z^{[1]}$ có dấu âm rồi dương, nên đạo hàm ReLU là $(0,\ 1)$. Với mẫu này, gradient không đi qua nơ-ron thứ nhất.
- Đầu ra: $a(1-a) \approx 0.731 \cdot 0.269 \approx 0.197$.

Nếu đầu ra là một đại lượng thực bất kỳ, ta chỉ đổi $g^{[2]}$ thành hàm tuyến tính. Khi đó $a^{[2]} = z^{[2]} = 1$.

## 8. Thực hành

**Đề bài.** Viết bằng NumPy bốn hàm kích hoạt và đạo hàm của chúng. Sau đó tính tay giá trị và đạo hàm tại $z = -2$ và $z = 2$, rồi đối chiếu với mã.

- [ ] Mỗi hàm nhận được một mảng NumPy và trả về mảng cùng hình
- [ ] Không dùng vòng lặp `for` trên từng phần tử
- [ ] Đạo hàm của ReLU và Leaky ReLU có quy ước rõ ràng tại $z = 0$
- [ ] Kết quả tính tay khớp với kết quả của mã
- [ ] Chỉ ra được hàm nào cho đạo hàm bằng 0 tại $z = -2$

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

def relu(z):
    return np.maximum(0, z)

def leaky_relu(z):
    return np.maximum(0.01 * z, z)

def d_sigmoid(z):
    a = sigmoid(z)
    return a * (1 - a)

def d_tanh(z):
    return 1 - np.tanh(z) ** 2

def d_relu(z):
    return np.where(z > 0, 1.0, 0.0)

def d_leaky_relu(z):
    return np.where(z > 0, 1.0, 0.01)

z = np.array([-2.0, 2.0])
for f in (sigmoid, np.tanh, relu, leaky_relu):
    print(f(z))
for df in (d_sigmoid, d_tanh, d_relu, d_leaky_relu):
    print(df(z))
```

Vòng lặp ở cuối chỉ duyệt qua các hàm, không duyệt từng phần tử. Giá trị tính tay, làm tròn:

| Hàm | $a$ tại -2 | $a$ tại 2 | $g'$ tại -2 | $g'$ tại 2 |
|---|---|---|---|---|
| Sigmoid | 0.119 | 0.881 | 0.105 | 0.105 |
| Tanh | -0.964 | 0.964 | 0.071 | 0.071 |
| ReLU | 0 | 2 | 0 | 1 |
| Leaky ReLU | -0.02 | 2 | 0.01 | 1 |

Chỉ ReLU có đạo hàm bằng đúng 0 tại $z = -2$. Sigmoid và tanh cho đạo hàm nhỏ nhưng khác 0.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mạng nhiều lớp với mạng phi tuyến** — số lớp không tạo ra tính phi tuyến. Hãy kiểm tra các lớp ẩn có dùng hàm phi tuyến hay không.
- **Nhầm nơ-ron đang tắt với nơ-ron chết** — ReLU cho 0 với một vài mẫu là bình thường. Nơ-ron chết khi nó cho 0 với mọi mẫu và không còn được cập nhật qua gradient.
- **Nhầm $a$ với $z$ khi tính đạo hàm** — công thức $a(1-a)$ và $1-a^2$ dùng giá trị sau kích hoạt. Đưa thẳng $z$ vào sẽ ra kết quả sai.
- **Nhầm hàm cho lớp ẩn với hàm cho đầu ra** — lớp đầu ra được chọn theo miền giá trị của nhãn. Lớp ẩn được chọn theo khả năng học, thường là ReLU.

## 10. Giải thích bằng lời của bạn

Viết câu trả lời ngắn vào ghi chú cá nhân:

1. Hàm kích hoạt làm gì, và mạng mất gì nếu không có nó?
2. Vì sao tanh thường hơn sigmoid ở lớp ẩn, và cả hai cùng gặp khó khăn gì?
3. ReLU giúp học nhanh nhờ đâu, và khi nào nên thử Leaky ReLU?
4. Với một bài toán bạn quan tâm, lớp đầu ra nên dùng hàm nào và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao lớp ẩn của mạng nơ-ron cần hàm kích hoạt phi tuyến?

A. Để mọi giá trị đầu ra của lớp ẩn luôn là số dương  
B. Để số tham số cần học giảm đi so với mạng tuyến tính  
C. Để mạng học được quan hệ phi tuyến giữa đầu vào và đầu ra  
D. Để không còn phải tính đạo hàm khi lan truyền ngược  

**Đáp án:** C. **Giải thích:** Không có phi tuyến thì các lớp gộp lại thành một phép biến đổi tuyến tính. A sai vì tanh có thể cho số âm. B sai vì hàm kích hoạt không làm đổi số tham số. D sai vì lan truyền ngược vẫn cần đạo hàm.

### Câu 2

Một nơ-ron dùng sigmoid có giá trị kích hoạt $a = 0.8$. Đạo hàm $g'(z)$ tại đó bằng bao nhiêu?

A. 0.16  
B. 0.36  
C. 0.64  
D. 0.80  

**Đáp án:** A. **Giải thích:** $g'(z) = a(1-a) = 0.8 \cdot 0.2 = 0.16$. B là $1 - 0.8^2$, tức công thức của tanh. C là $a^2$. D là chính giá trị $a$.

### Câu 3

Những nhận định nào sau đây đúng? (chọn nhiều)

A. Đầu ra của tanh luôn nằm trong khoảng từ 0 đến 1  
B. Sigmoid và tanh đều có đạo hàm gần 0 khi giá trị tuyệt đối của $z$ rất lớn  
C. Đạo hàm của ReLU bằng $z$ khi $z$ dương  
D. Leaky ReLU với hệ số 0.01 vẫn có đạo hàm khác 0 khi $z$ âm  

**Đáp án:** B, D. **Giải thích:** B đúng vì cả hai hàm bão hòa ở hai đầu. D đúng vì đạo hàm phía âm là 0.01. A sai vì tanh có miền $(-1, 1)$. C sai vì đạo hàm của ReLU khi $z$ dương bằng 1.

### Câu 4

Đúng hay sai: Một mạng có nhiều lớp ẩn dùng hàm đồng nhất và lớp đầu ra dùng sigmoid có khả năng biểu diễn mạnh hơn hồi quy logistic.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Các lớp ẩn tuyến tính gộp được thành một phép biến đổi $W'x + b'$. Đưa kết quả qua sigmoid chính là dạng của hồi quy logistic.

### Câu 5

Giả sử một công ty cần dự đoán mức thay đổi nhiệt độ so với hôm trước, có thể âm hoặc dương. Lớp đầu ra nên dùng hàm nào?

A. Sigmoid, vì đầu ra của nó có thể đọc như một xác suất  
B. ReLU, vì nó không bị chặn trên khi giá trị đầu vào tăng  
C. Tanh, vì nó cho được cả giá trị âm lẫn giá trị dương  
D. Hàm tuyến tính, vì nó cho được mọi giá trị thực  

**Đáp án:** D. **Giải thích:** Đại lượng cần dự đoán là số thực bất kỳ. A giới hạn đầu ra trong $(0, 1)$. B không cho được giá trị âm. C bị chặn trong $(-1, 1)$.

### Câu 6

Giả sử khi huấn luyện một mạng dùng ReLU, bạn thấy nhiều nơ-ron ẩn cho đầu ra 0 với mọi mẫu. Thay đổi nào nhắm đúng vào vấn đề này?

A. Đổi hàm kích hoạt của các lớp ẩn sang hàm đồng nhất  
B. Đổi hàm kích hoạt của các lớp ẩn sang Leaky ReLU  
C. Đổi hàm kích hoạt của lớp đầu ra sang hàm tuyến tính  
D. Đổi quy ước đạo hàm của ReLU tại điểm 0 từ 0 thành 1  

**Đáp án:** B. **Giải thích:** Leaky ReLU giữ đạo hàm 0.01 ở phía âm nên nơ-ron vẫn có thể học. A làm mạng mất tính phi tuyến. C không tác động đến hàm của lớp ẩn. D chỉ ảnh hưởng khi $z$ bằng đúng 0, không giúp khi $z$ âm.

### Câu 7

Cho mạng hai lớp dùng $g(z) = z$, với $a^{[1]} = W^{[1]}x + b^{[1]}$ và $a^{[2]} = W^{[2]}a^{[1]} + b^{[2]}$. Hãy chứng tỏ đầu ra vẫn là hàm tuyến tính của $x$.

**Đáp án:** Thay $a^{[1]}$ vào ta được $a^{[2]} = (W^{[2]}W^{[1]})x + (W^{[2]}b^{[1]} + b^{[2]})$, có dạng $W'x + b'$ nên vẫn là hàm tuyến tính (affine) của $x$.

### Câu 8

Một nơ-ron dùng tanh có giá trị kích hoạt $a = -0.6$. Đạo hàm $g'(z)$ tại đó bằng bao nhiêu?

A. -0.96  
B. 0.36  
C. 0.64  
D. 1.36  

**Đáp án:** C. **Giải thích:** $g'(z) = 1 - a^2 = 1 - 0.36 = 0.64$. A là $a(1-a)$, công thức của sigmoid. B mới là $a^2$. D do cộng $a^2$ thay vì trừ.

## 12. Tóm tắt kiến thức

- Hàm kích hoạt biến $z$ thành $a = g(z)$; tính phi tuyến của nó giúp mạng học được quan hệ phức tạp.
- Sigmoid cho đầu ra trong $(0, 1)$, hợp với đầu ra phân loại nhị phân; tanh cho $(-1, 1)$ và thường tốt hơn ở lớp ẩn.
- ReLU là mặc định cho lớp ẩn; Leaky ReLU là phương án thay thế khi gặp nơ-ron chết.
- Mạng chỉ gồm các lớp tuyến tính gộp được thành một phép biến đổi tuyến tính duy nhất.
- Hàm tuyến tính dùng ở đầu ra cho hồi quy; ReLU có thể dùng khi đầu ra không được âm.
- Đạo hàm lần lượt là $a(1-a)$, $1-a^2$, 0 hoặc 1 với ReLU, 0.01 hoặc 1 với Leaky ReLU.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu, phần Hàm kích hoạt.
- Nên tự đọc thêm: chương về mạng truyền thẳng trong sách Deep Learning của Goodfellow, Bengio và Courville; các khái niệm vanishing gradient, dying ReLU, Parametric ReLU, softmax.

## 14. Bài học tiếp theo

Học tiếp: [Gradient descent cho mạng một lớp ẩn](./04-gradient-descent-cho-mang-mot-lop-an.md). Bạn sẽ ghép các đạo hàm vừa học vào lan truyền ngược để cập nhật trọng số của cả hai lớp.
