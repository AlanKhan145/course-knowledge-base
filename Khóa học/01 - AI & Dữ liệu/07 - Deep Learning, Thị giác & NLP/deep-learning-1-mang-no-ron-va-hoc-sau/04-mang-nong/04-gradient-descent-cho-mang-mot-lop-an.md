---
id: "dl1--15"
title: "Gradient descent cho mạng một lớp ẩn"
description: "Sau bài này bạn viết được trọn một vòng lặp gradient descent cho mạng một lớp ẩn: lan truyền tiến, lan truyền ngược và cập nhật tham số."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "gradient-descent", "backpropagation", "numpy"]
objectives:
  - "Xác định đúng kích thước của mọi tham số và gradient trong mạng một lớp ẩn"
  - "Giải thích ý nghĩa từng công thức lan truyền ngược"
  - "Vận dụng các công thức để tính tay một bước gradient descent"
  - "Cài đặt vòng lặp huấn luyện đã vector hóa bằng NumPy"
prerequisites:
  - "Bài trước: Hàm kích hoạt"
assessment: true
---

# Gradient descent cho mạng một lớp ẩn

> [!SUMMARY] Tóm tắt nhanh
> Mạng một lớp ẩn học bằng cách lặp ba việc: tính dự đoán, tính gradient ngược từ đầu ra về đầu vào, rồi chỉnh tham số. Nắm được vòng lặp này là nắm được lõi của việc huấn luyện mạng nơ-ron.

## 1. Tổng quan

Bạn đã biết mạng một lớp ẩn biến đầu vào thành dự đoán như thế nào và nên chọn hàm kích hoạt nào. Nhưng với trọng số ngẫu nhiên, dự đoán đó chưa dùng được. Bài này trả lời câu hỏi: chỉnh từng trọng số theo hướng nào và nhiều hay ít để mạng đoán đúng hơn. Công cụ là **gradient descent** (hạ dốc theo gradient), kết hợp với **backpropagation** (lan truyền ngược) để tính gradient cho cả hai lớp.

## 2. Mục tiêu học tập

- [ ] Xác định đúng kích thước của mọi tham số và gradient trong mạng một lớp ẩn.
- [ ] Giải thích ý nghĩa từng công thức lan truyền ngược.
- [ ] Vận dụng các công thức để tính tay một bước gradient descent.
- [ ] Cài đặt vòng lặp huấn luyện đã vector hóa bằng NumPy.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Hàm kích hoạt](./03-ham-kich-hoat.md). Hai điều cần nhớ:

- **Đạo hàm của hàm kích hoạt.** Với $a = g(z)$: sigmoid có $g'(z) = a(1-a)$; tanh có $g'(z) = 1 - a^2$; ReLU có $g'(z) = 1$ khi $z > 0$ và $0$ khi $z < 0$.
- **Quy tắc cập nhật.** Gradient chỉ hướng làm hàm chi phí tăng nhanh nhất, nên ta đi theo hướng ngược lại: tham số mới bằng tham số cũ trừ đi tốc độ học nhân gradient.

## 4. Thử đoán trước

1. Mạng có 3 đặc trưng đầu vào và 4 đơn vị ẩn. Ma trận trọng số của lớp ẩn có bao nhiêu hàng, bao nhiêu cột?
2. Nếu dự đoán là 0,9 còn nhãn thật là 0, bạn muốn giá trị trước kích hoạt ở đầu ra tăng hay giảm?
3. Lớp ẩn không có nhãn thật. Làm sao biết một đơn vị ẩn đã "sai" bao nhiêu?

## 5. Kiến thức cốt lõi

### 5.1. Tham số và kích thước

Mạng một lớp ẩn có bốn nhóm **parameters** (tham số): $W^{[1]}, b^{[1]}$ của lớp ẩn và $W^{[2]}, b^{[2]}$ của lớp đầu ra. Gọi $n_x = n^{[0]}$ là số đặc trưng đầu vào, $n^{[1]}$ là số đơn vị ẩn, $n^{[2]}$ là số đầu ra (phân loại nhị phân thì $n^{[2]} = 1$) và $m$ là số mẫu.

| Đại lượng | Kích thước | Gradient cùng kích thước |
|---|---|---|
| $W^{[1]}$ | $(n^{[1]}, n^{[0]})$ | $dW^{[1]}$ |
| $b^{[1]}$ | $(n^{[1]}, 1)$ | $db^{[1]}$ |
| $W^{[2]}$ | $(n^{[2]}, n^{[1]})$ | $dW^{[2]}$ |
| $b^{[2]}$ | $(n^{[2]}, 1)$ | $db^{[2]}$ |
| $Z^{[1]}, A^{[1]}$ | $(n^{[1]}, m)$ | $dZ^{[1]}$ |
| $Z^{[2]}, A^{[2]}$ | $(n^{[2]}, m)$ | $dZ^{[2]}$ |

Ở đây $dW^{[1]}$ là cách viết gọn của $\partial J / \partial W^{[1]}$, và các ký hiệu khác cũng vậy. Gradient của một tham số luôn có đúng kích thước của tham số đó, vì mỗi con số cần một hướng chỉnh riêng.

### 5.2. Hàm mất mát và hàm chi phí

**Loss function** (hàm mất mát) đo độ lệch giữa dự đoán $\hat{y}$ và giá trị thật $y$ trên một mẫu. Với phân loại nhị phân, ta thường dùng **binary cross-entropy**:

$$L(\hat{y}, y) = -\left[y \log \hat{y} + (1-y)\log(1-\hat{y})\right]$$

**Cost function** (hàm chi phí) là trung bình mất mát trên $m$ mẫu, với $\hat{y} = A^{[2]}$:

$$J = \frac{1}{m}\sum_{i=1}^{m} L(\hat{y}^{(i)}, y^{(i)})$$

Mục tiêu huấn luyện là tìm $W^{[1]}, b^{[1]}, W^{[2]}, b^{[2]}$ làm $J$ nhỏ đi.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu viết rằng nếu dùng sigmoid thì hàm mất mát chính là binary cross-entropy. Nói chính xác: sigmoid là hàm kích hoạt ở đầu ra, còn binary cross-entropy là hàm mất mát được chọn đi kèm. Dùng sigmoid không tự động quyết định hàm mất mát, nhưng đây là cặp chuẩn cho phân loại nhị phân.

### 5.3. Một vòng lặp gradient descent

Trước vòng lặp, khởi tạo trọng số bằng các số ngẫu nhiên nhỏ, không đặt tất cả bằng 0. Riêng $b$ có thể bằng 0. Sau đó mỗi vòng lặp đi qua các bước sau.

```mermaid
flowchart LR
    A["Khởi tạo tham số"] --> B["Lan truyền tiến"]
    B --> C["Tính chi phí J"]
    C --> D["Lan truyền ngược"]
    D --> E["Cập nhật tham số"]
    E --> B
```

Tính chi phí không bắt buộc để cập nhật, nhưng nên làm để theo dõi mạng có đang học hay không.

### 5.4. Lan truyền tiến

**Forward propagation** (lan truyền tiến) tính dự đoán từ đầu vào $X$ có kích thước $(n_x, m)$:

$$Z^{[1]} = W^{[1]}X + b^{[1]}, \quad A^{[1]} = g^{[1]}(Z^{[1]})$$

$$Z^{[2]} = W^{[2]}A^{[1]} + b^{[2]}, \quad A^{[2]} = g^{[2]}(Z^{[2]})$$

$g^{[1]}$ là hàm kích hoạt của lớp ẩn. Với phân loại nhị phân, $g^{[2]}$ thường là sigmoid để đầu ra nằm trong khoảng từ 0 đến 1.

### 5.5. Lan truyền ngược

Lan truyền ngược áp dụng **chain rule** (quy tắc dây chuyền) để tính gradient, bắt đầu từ đầu ra rồi đi lùi. Các công thức dưới đây dùng cho đầu ra sigmoid cùng binary cross-entropy.

**Bước 1: sai số ở đầu ra.**

$$dZ^{[2]} = A^{[2]} - Y$$

**Bước 2: gradient của lớp đầu ra.**

$$dW^{[2]} = \frac{1}{m}\, dZ^{[2]} A^{[1]T}, \quad db^{[2]} = \frac{1}{m}\sum_{i=1}^{m} dZ^{[2](i)}$$

**Bước 3: đưa sai số về lớp ẩn.**

$$dZ^{[1]} = \left(W^{[2]T} dZ^{[2]}\right) * g^{[1]\prime}(Z^{[1]})$$

$$dW^{[1]} = \frac{1}{m}\, dZ^{[1]} X^{T}, \quad db^{[1]} = \frac{1}{m}\sum_{i=1}^{m} dZ^{[1](i)}$$

Trong các công thức này, hai ma trận viết liền nhau là **phép nhân ma trận**. Dấu $*$ là **element-wise product** (nhân từng phần tử). Phép cộng $\sum$ cộng theo chiều các mẫu, tức cộng dọc theo từng hàng, cho ra một vector cột.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Phần lưu ý trong tài liệu dùng cùng một dấu sao cho cả phép nhân ma trận lẫn phép nhân từng phần tử. Ở đây tách rõ: phép nhân ma trận viết liền (trong NumPy là `np.dot` hoặc `@`), còn $*$ chỉ dành cho nhân từng phần tử (trong NumPy là `*`).

### 5.6. Cập nhật tham số

Với $\alpha$ là **learning rate** (tốc độ học):

$$W^{[1]} := W^{[1]} - \alpha\, dW^{[1]}, \quad b^{[1]} := b^{[1]} - \alpha\, db^{[1]}$$

$$W^{[2]} := W^{[2]} - \alpha\, dW^{[2]}, \quad b^{[2]} := b^{[2]} - \alpha\, db^{[2]}$$

Lặp lại nhiều lần cho đến khi mô hình **hội tụ** (converge), nghĩa là chi phí gần như không giảm thêm.

## 6. Giải thích chi tiết

### 6.1. Vì sao $dZ^{[2]}$ gọn đến vậy

Xét một mẫu, đặt $a = \sigma(z)$. Đạo hàm của mất mát theo $a$ và của $a$ theo $z$ là:

$$\frac{\partial L}{\partial a} = -\frac{y}{a} + \frac{1-y}{1-a} = \frac{a-y}{a(1-a)}, \quad \frac{\partial a}{\partial z} = a(1-a)$$

Nhân hai vế, phần $a(1-a)$ triệt tiêu và còn lại $a - y$. Dự đoán cao hơn nhãn thì sai số dương, nên gradient descent kéo $z$ xuống. Dự đoán thấp hơn nhãn thì ngược lại.

Sự gọn gàng này chỉ có khi hàm đầu ra và hàm mất mát khớp nhau. Nếu đổi một trong hai, bạn phải tính lại $dZ^{[2]}$.

### 6.2. Lớp ẩn nhận lỗi bằng cách nào

Lớp ẩn không có nhãn thật, nên lỗi của nó được suy ra từ lỗi đầu ra. Công thức $dZ^{[1]}$ gồm hai phần:

- $W^{[2]T} dZ^{[2]}$ chia trách nhiệm: đơn vị ẩn nào nối với đầu ra bằng trọng số có độ lớn càng cao thì nhận phần lỗi càng nhiều. Dấu của trọng số cho biết nên chỉnh theo chiều nào.
- $g^{[1]\prime}(Z^{[1]})$ đo độ nhạy: nếu đơn vị đang ở vùng phẳng của hàm kích hoạt, thay đổi $z$ hầu như không đổi đầu ra, nên gradient gần 0.

> [!TIP] Mẹo dò kích thước
> Khi không nhớ phải chuyển vị ma trận nào, hãy viết kích thước ra. $dW^{[2]}$ phải là $(n^{[2]}, n^{[1]})$. Bạn có $dZ^{[2]}$ cỡ $(n^{[2]}, m)$ và $A^{[1]}$ cỡ $(n^{[1]}, m)$, nên chỉ tích $dZ^{[2]} A^{[1]T}$ cho đúng kích thước.

### 6.3. Vì sao chia cho m, và chia ở đâu

$J$ là trung bình trên $m$ mẫu, nên gradient của tham số cũng là trung bình. Trong các công thức trên, $dZ^{[1]}$ và $dZ^{[2]}$ giữ lỗi riêng của từng mẫu và chưa chia cho $m$. Phép chia chỉ xuất hiện một lần, khi gộp các mẫu thành $dW$ và $db$.

> [!WARNING] Đừng chia hai lần
> Nếu bạn chia $dZ^{[2]}$ cho $m$ rồi lại chia $dW^{[2]}$ cho $m$, gradient sẽ nhỏ đi $m$ lần. Code không báo lỗi, chỉ là mạng học rất chậm.

### 6.4. Vì sao không khởi tạo trọng số bằng 0

Nếu mọi trọng số bằng 0, các đơn vị ẩn tính ra giá trị giống hệt nhau và nhận gradient giống hệt nhau. Sau mỗi lần cập nhật chúng vẫn là bản sao của nhau, nên nhiều đơn vị ẩn chỉ có giá trị như một. Khởi tạo ngẫu nhiên phá vỡ sự đối xứng này.

### 6.5. Giới hạn cần biết

Tốc độ học quá lớn có thể làm chi phí dao động hoặc tăng. Quá nhỏ thì cần rất nhiều vòng lặp. Chi phí của mạng có lớp ẩn cũng không phải hàm lồi như ở hồi quy logistic, nên gradient descent không bảo đảm tìm được điểm thấp nhất toàn cục. Các lần khởi tạo khác nhau có thể cho kết quả khác nhau.

> [!NOTE] Thứ tự tính và cập nhật
> Hãy tính đủ bốn gradient rồi mới cập nhật. $dZ^{[1]}$ cần $W^{[2]}$ của đúng lần lan truyền tiến vừa rồi, không phải $W^{[2]}$ đã chỉnh.

## 7. Ví dụ minh họa

Ví dụ minh họa: mạng có 2 đầu vào, 2 đơn vị ẩn dùng ReLU, 1 đầu ra sigmoid, huấn luyện trên một mẫu ($m = 1$). Mọi số dưới đây là tính tay.

$$x = \begin{bmatrix}1\\2\end{bmatrix},\; y = 1,\; W^{[1]} = \begin{bmatrix}0.5 & -0.2\\0.3 & 0.1\end{bmatrix},\; b^{[1]} = \begin{bmatrix}0.1\\-0.1\end{bmatrix}$$

$$W^{[2]} = \begin{bmatrix}1 & -0.5\end{bmatrix},\; b^{[2]} = 0,\; \alpha = 0.1$$

**Bước 1: lan truyền tiến.** Phải có các giá trị trung gian thì mới tính được gradient.

- $z^{[1]} = [0.5 - 0.4 + 0.1,\; 0.3 + 0.2 - 0.1]^T = [0.2,\; 0.4]^T$. Cả hai đều dương nên $a^{[1]} = [0.2,\; 0.4]^T$.
- $z^{[2]} = 1 \times 0.2 - 0.5 \times 0.4 = 0$, nên $a^{[2]} = 0.5$.
- Mất mát: $-\log 0.5 \approx 0.693$.

**Bước 2: gradient lớp đầu ra.** Mạng đoán 0,5 trong khi nhãn là 1.

- $dz^{[2]} = 0.5 - 1 = -0.5$.
- $dW^{[2]} = dz^{[2]} a^{[1]T} = [-0.1,\; -0.2]$.
- $db^{[2]} = -0.5$.

**Bước 3: gradient lớp ẩn.** Đạo hàm ReLU tại hai giá trị dương đều bằng 1.

- $dz^{[1]} = [1 \times (-0.5),\; (-0.5) \times (-0.5)]^T * [1,\; 1]^T = [-0.5,\; 0.25]^T$.
- $dW^{[1]} = dz^{[1]} x^T = \begin{bmatrix}-0.5 & -1\\0.25 & 0.5\end{bmatrix}$.
- $db^{[1]} = [-0.5,\; 0.25]^T$.

**Bước 4: cập nhật.** Lấy tham số cũ trừ 0,1 lần gradient.

- $W^{[1]} = \begin{bmatrix}0.55 & -0.1\\0.275 & 0.05\end{bmatrix}$, $b^{[1]} = [0.15,\; -0.125]^T$.
- $W^{[2]} = [1.01,\; -0.48]$, $b^{[2]} = 0.05$.

**Bước 5: kiểm tra.** Lan truyền tiến lại cho $a^{[1]} = [0.5,\; 0.25]^T$, $z^{[2]} = 0.435$ và $a^{[2]} \approx 0.607$. Mất mát giảm từ khoảng 0,693 xuống khoảng 0,499. Một bước đã đẩy dự đoán về gần nhãn 1.

Khi có nhiều mẫu, công thức không đổi, chỉ cần xếp các mẫu thành cột. Đoạn mã sau huấn luyện mạng trên bài toán XOR, một bài mà hồi quy logistic đơn thuần không tách được.

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

X = np.array([[0, 0, 1, 1], [0, 1, 0, 1]], dtype=float)  # (2, 4)
Y = np.array([[0, 1, 1, 0]], dtype=float)                # (1, 4)
m = X.shape[1]

rng = np.random.default_rng(1)
W1, b1 = rng.standard_normal((4, 2)) * 0.5, np.zeros((4, 1))
W2, b2 = rng.standard_normal((1, 4)) * 0.5, np.zeros((1, 1))
alpha = 0.5

for i in range(5000):
    A1 = np.tanh(W1 @ X + b1)
    A2 = sigmoid(W2 @ A1 + b2)

    dZ2 = A2 - Y
    dW2 = dZ2 @ A1.T / m
    db2 = np.sum(dZ2, axis=1, keepdims=True) / m
    dZ1 = (W2.T @ dZ2) * (1 - A1 ** 2)
    dW1 = dZ1 @ X.T / m
    db1 = np.sum(dZ1, axis=1, keepdims=True) / m

    W1, b1 = W1 - alpha * dW1, b1 - alpha * db1
    W2, b2 = W2 - alpha * dW2, b2 - alpha * db2

print(np.round(A2, 3))
```

Vì lớp ẩn dùng tanh, đạo hàm của nó được viết là `1 - A1 ** 2`. Tham số `keepdims=True` giữ `db1` và `db2` ở dạng vector cột, tránh lỗi broadcasting.

## 8. Thực hành

**Đề bài.** Mạng có 2 đầu vào, 2 đơn vị ẩn dùng ReLU, 1 đầu ra sigmoid, $m = 1$. Cho $x = [2,\; 1]^T$, $y = 0$, $\alpha = 0.1$ và:

$$W^{[1]} = \begin{bmatrix}0.4 & 0.2\\-0.1 & 0.5\end{bmatrix},\; b^{[1]} = \begin{bmatrix}0\\0.7\end{bmatrix},\; W^{[2]} = \begin{bmatrix}0.6 & -0.6\end{bmatrix},\; b^{[2]} = 0$$

Hãy thực hiện một bước gradient descent bằng tay.

- [ ] Tính $a^{[1]}$, $a^{[2]}$ và mất mát.
- [ ] Tính $dz^{[2]}$, $dW^{[2]}$, $db^{[2]}$.
- [ ] Tính $dz^{[1]}$, $dW^{[1]}$, $db^{[1]}$.
- [ ] Cập nhật cả bốn tham số.
- [ ] Lan truyền tiến lại và kiểm tra mất mát có giảm không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Lan truyền tiến.** $z^{[1]} = [1,\; 1]^T$ nên $a^{[1]} = [1,\; 1]^T$. $z^{[2]} = 0.6 - 0.6 = 0$ nên $a^{[2]} = 0.5$. Mất mát là $-\log(1 - 0.5) \approx 0.693$.

**Lớp đầu ra.** $dz^{[2]} = 0.5 - 0 = 0.5$, $dW^{[2]} = [0.5,\; 0.5]$, $db^{[2]} = 0.5$.

**Lớp ẩn.** $dz^{[1]} = [0.3,\; -0.3]^T$. Suy ra $dW^{[1]} = \begin{bmatrix}0.6 & 0.3\\-0.6 & -0.3\end{bmatrix}$ và $db^{[1]} = [0.3,\; -0.3]^T$.

**Cập nhật.** $W^{[1]} = \begin{bmatrix}0.34 & 0.17\\-0.04 & 0.53\end{bmatrix}$, $b^{[1]} = [-0.03,\; 0.73]^T$, $W^{[2]} = [0.55,\; -0.65]$, $b^{[2]} = -0.05$.

**Kiểm tra.** $a^{[1]} = [0.82,\; 1.18]^T$, $z^{[2]} = -0.366$, $a^{[2]} \approx 0.41$. Mất mát còn khoảng 0,527, tức đã giảm. Dự đoán đã nhích về phía nhãn 0.

</details>

## 9. Những lỗi thường gặp

- **Nhầm nhân ma trận với nhân từng phần tử** — trong $dZ^{[1]}$, phần $W^{[2]T} dZ^{[2]}$ dùng `@`, còn phép nhân với đạo hàm kích hoạt dùng `*`.
- **Nhầm đạo hàm của hàm kích hoạt này với hàm khác** — `1 - A1 ** 2` chỉ đúng cho tanh. Đổi lớp ẩn sang ReLU thì phải đổi thành `(Z1 > 0)`.
- **Nhầm tổng theo mẫu với tổng toàn ma trận** — `np.sum(dZ1)` gộp mọi đơn vị thành một số. Cần `axis=1, keepdims=True` để mỗi đơn vị có một gradient riêng.
- **Nhầm cộng gradient với trừ gradient** — cập nhật phải là trừ. Cộng vào sẽ đẩy chi phí đi lên.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân, không nhìn lại bài:

1. Một vòng lặp gradient descent gồm những việc gì, và vì sao phải theo thứ tự đó?
2. Đơn vị ẩn không có nhãn thật, vậy nó nhận tín hiệu lỗi bằng cách nào?
3. Vì sao $dW^{[1]}$ phải có cùng kích thước với $W^{[1]}$?
4. Điều gì xảy ra nếu tốc độ học quá lớn hoặc quá nhỏ?

## 11. Câu hỏi ôn tập

### Câu 1

Một mạng một lớp ẩn có 3 đặc trưng đầu vào, 4 đơn vị ẩn và 1 đầu ra. Ma trận $W^{[1]}$ có kích thước nào?

A. (3, 4)  
B. (4, 3)  
C. (4, 1)  
D. (1, 4)  

**Đáp án:** B. **Giải thích:** $W^{[1]}$ có kích thước $(n^{[1]}, n^{[0]}) = (4, 3)$. (3, 4) là chuyển vị của nó; (4, 1) là kích thước của $b^{[1]}$; (1, 4) là kích thước của $W^{[2]}$.

### Câu 2

Trong mạng một lớp ẩn, công thức nào tính đúng $dZ^{[1]}$? Dấu $*$ là nhân từng phần tử.

A. $(W^{[1]T} dZ^{[2]}) * g^{[1]\prime}(Z^{[1]})$  
B. $(W^{[2]T} dZ^{[2]}) * g^{[2]\prime}(Z^{[2]})$  
C. $(W^{[2]T} dZ^{[2]}) * g^{[1]\prime}(Z^{[1]})$  
D. $(dZ^{[2]} A^{[1]T}) * g^{[1]\prime}(Z^{[1]})$  

**Đáp án:** C. **Giải thích:** lỗi đi từ đầu ra về lớp ẩn qua $W^{[2]}$, rồi nhân với đạo hàm kích hoạt của lớp ẩn. A dùng sai ma trận trọng số; B dùng đạo hàm của lớp đầu ra; D dùng tích vốn để tính $dW^{[2]}$.

### Câu 3

Những phát biểu nào đúng về việc huấn luyện mạng một lớp ẩn bằng gradient descent? (chọn nhiều)

A. Gradient của mỗi tham số có cùng kích thước với tham số đó  
B. Đặt mọi trọng số bằng 0 giúp các đơn vị ẩn học những đặc trưng khác nhau  
C. Mỗi vòng lặp cần lan truyền tiến trước khi lan truyền ngược  
D. Tốc độ học quá lớn có thể làm hàm chi phí tăng thay vì giảm  

**Đáp án:** A, C, D. **Giải thích:** mỗi phần tử tham số cần một gradient riêng; lan truyền ngược dùng các giá trị do lan truyền tiến tính ra; bước nhảy quá dài có thể vượt qua vùng thấp. B sai vì trọng số bằng 0 khiến các đơn vị ẩn giống hệt nhau.

### Câu 4

Đúng hay sai: Trong một vòng lặp, nên cập nhật $W^{[2]}$ trước, rồi dùng $W^{[2]}$ mới đó để tính $dZ^{[1]}$.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** mọi gradient phải được tính tại cùng một bộ tham số đã dùng khi lan truyền tiến. Tính đủ bốn gradient xong mới cập nhật.

### Câu 5

Mạng dùng đầu ra sigmoid và binary cross-entropy, huấn luyện trên một mẫu. Biết $y = 1$, $a^{[2]} = 0.8$ và $a^{[1]} = [0.5,\; 1.0]^T$. Giá trị $dW^{[2]}$ là bao nhiêu?

A. $[0.1,\; 0.2]$  
B. $[-0.4,\; -0.8]$  
C. $[0.4,\; 0.8]$  
D. $[-0.1,\; -0.2]$  

**Đáp án:** D. **Giải thích:** $dz^{[2]} = 0.8 - 1 = -0.2$, nên $dW^{[2]} = -0.2 \times [0.5,\; 1.0] = [-0.1,\; -0.2]$. A sai dấu; B dùng $-0.8$ thay cho sai số; C dùng $0.8$ thay cho sai số.

### Câu 6

Mảng NumPy `dZ1` có kích thước $(n^{[1]}, m)$. Lệnh nào tính đúng `db1`?

A. `np.sum(dZ1, axis=1, keepdims=True) / m`  
B. `np.sum(dZ1, axis=0, keepdims=True) / m`  
C. `np.sum(dZ1, keepdims=True) / m`  
D. `np.sum(dZ1, axis=1, keepdims=True) * m`  

**Đáp án:** A. **Giải thích:** cần cộng theo chiều mẫu (`axis=1`) rồi chia cho $m$, được kích thước $(n^{[1]}, 1)$. B cộng theo chiều đơn vị ẩn; C gộp cả ma trận thành một số; D nhân với $m$ thay vì chia.

### Câu 7

Giả sử bạn An huấn luyện mạng một lớp ẩn với tốc độ học nhỏ và thấy hàm chi phí tăng đều sau mỗi vòng lặp. Lỗi nào trong code giải thích hợp lý nhất hiện tượng này?

A. Trọng số được khởi tạo bằng các số ngẫu nhiên nhỏ thay vì bằng 0  
B. Gradient được chia cho số mẫu trước khi dùng để cập nhật tham số  
C. Tham số được cập nhật bằng cách cộng tốc độ học nhân gradient  
D. Cả bốn gradient được tính xong rồi mới bắt đầu cập nhật tham số  

**Đáp án:** C. **Giải thích:** cộng gradient là đi theo hướng làm chi phí tăng. A, B và D đều là cách làm đúng.

### Câu 8

Câu hỏi tự luận: vì sao với đầu ra sigmoid và binary cross-entropy, ta có $dZ^{[2]} = A^{[2]} - Y$?

**Đáp án:** Theo quy tắc dây chuyền, đạo hàm của mất mát theo $a$ là $\frac{a-y}{a(1-a)}$, còn đạo hàm của sigmoid theo $z$ là $a(1-a)$. Nhân hai đại lượng này, phần $a(1-a)$ triệt tiêu và còn lại $a - y$ cho từng mẫu.

## 12. Tóm tắt kiến thức

- Mạng một lớp ẩn có bốn nhóm tham số $W^{[1]}, b^{[1]}, W^{[2]}, b^{[2]}$; gradient có cùng kích thước với tham số.
- Mỗi vòng lặp gồm lan truyền tiến, lan truyền ngược và cập nhật tham số.
- Với sigmoid và binary cross-entropy, sai số đầu ra là $A^{[2]} - Y$.
- Sai số lớp ẩn được truyền về qua $W^{[2]T}$ rồi nhân từng phần tử với $g^{[1]\prime}(Z^{[1]})$.
- Khởi tạo trọng số ngẫu nhiên, lặp cho đến khi chi phí gần như không giảm thêm.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu.
- Nên tự đọc thêm: quy tắc dây chuyền trong giải tích nhiều biến, thuật toán backpropagation, gradient checking (kiểm tra gradient bằng phương pháp số).

## 14. Bài học tiếp theo

Học tiếp: [Khởi tạo trọng số và lời khuyên từ Ian Goodfellow](./05-khoi-tao-trong-so-va-loi-khuyen-tu-ian-goodfellow.md). Bài đó làm rõ vì sao điểm xuất phát của trọng số ảnh hưởng đến việc vòng lặp bạn vừa viết có học được hay không.
