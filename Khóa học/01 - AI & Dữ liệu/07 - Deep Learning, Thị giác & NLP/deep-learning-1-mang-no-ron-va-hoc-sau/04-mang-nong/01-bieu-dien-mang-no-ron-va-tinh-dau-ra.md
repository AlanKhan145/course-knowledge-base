---
id: "dl1--12"
title: "Biểu diễn mạng nơ-ron và tính đầu ra"
description: "Sau bài này bạn đọc được ký hiệu của mạng nơ-ron một lớp ẩn, xác định kích thước tham số và tính đầu ra cho một mẫu bằng công thức vector hóa."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "lan-truyen-tien", "vector-hoa", "lop-an"]
objectives:
  - "Giải thích vai trò của lớp đầu vào, lớp ẩn, lớp đầu ra và đếm đúng số lớp của một mạng"
  - "Xác định kích thước của trọng số, bias, z và a ở từng lớp"
  - "Tính đầu ra của mạng một lớp ẩn cho một mẫu bằng tay và bằng NumPy"
  - "So sánh mạng một lớp ẩn với hồi quy logistic về cấu trúc và khả năng biểu diễn"
prerequisites:
  - "Bài trước: Ôn tập: Vector hóa với Python"
assessment: true
---

# Biểu diễn mạng nơ-ron và tính đầu ra

> [!SUMMARY] Tóm tắt nhanh
> Một mạng nơ-ron một lớp ẩn là nhiều đơn vị kiểu hồi quy logistic được xếp thành lớp. Nắm ký hiệu và bốn phương trình tính đầu ra là nền để hiểu cách huấn luyện mạng và các mạng sâu hơn.

## 1. Tổng quan

Hồi quy logistic cho bạn một đơn vị tính toán gọn: tổng có trọng số, rồi hàm sigmoid. Một đơn vị như vậy không đủ khi ranh giới giữa hai loại dữ liệu bị cong hoặc đan xen. Mạng nơ-ron giải quyết bằng cách ghép nhiều đơn vị thành các lớp nối tiếp nhau. Bài này mở đầu phần mạng một lớp ẩn: cách vẽ, cách đặt ký hiệu và cách tính đầu ra cho một mẫu.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của lớp đầu vào, lớp ẩn, lớp đầu ra và đếm đúng số lớp của một mạng.
- [ ] Xác định kích thước của trọng số, bias, $z$ và $a$ ở từng lớp.
- [ ] Tính đầu ra của mạng một lớp ẩn cho một mẫu bằng tay và bằng NumPy.
- [ ] So sánh mạng một lớp ẩn với hồi quy logistic về cấu trúc và khả năng biểu diễn.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: Vector hóa với Python](../03-vector-hoa/04-on-tap-vector-hoa-voi-python.md) trước khi học tiếp.

Hai điều cần nhớ:

- **Nhân ma trận**: ma trận cỡ $(p, n)$ nhân vector cỡ $(n, 1)$ cho vector cỡ $(p, 1)$. Phần tử thứ $i$ của kết quả là tích vô hướng của hàng $i$ với vector đó.
- **Hàm sigmoid**: $\sigma(z) = \dfrac{1}{1 + e^{-z}}$ đưa mọi số thực về khoảng từ 0 đến 1, và $\sigma(0) = 0{,}5$.

## 4. Thử đoán trước

1. Nếu bốn đơn vị cùng nhận một đầu vào và có trọng số giống hệt nhau, chúng cho ra mấy giá trị khác nhau?
2. Một mạng có 3 đặc trưng đầu vào và 4 nút ẩn cần bao nhiêu trọng số để nối hai lớp này?
3. Trong dữ liệu huấn luyện, bạn biết $x$ và $y$. Bạn có biết giá trị mà các nút ở giữa phải cho ra không?

## 5. Kiến thức cốt lõi

### 5.1. Nhắc lại đơn vị hồi quy logistic

Với một mẫu có vector đặc trưng $x$, trọng số $w$ và hệ số điều chỉnh $b$ (**bias**), hồi quy logistic tính theo chuỗi sau:

$$z = w^T x + b$$

$$a = \sigma(z) = \frac{1}{1 + e^{-z}}$$

Giá trị $a$ chính là dự đoán $\hat{y}$, hiểu là xác suất mẫu thuộc lớp 1. Khi có nhãn thật $y$, ta đo sai lệch bằng **hàm mất mát** (loss function). Lựa chọn phổ biến là **binary cross-entropy** (entropy chéo nhị phân), với $\log$ là logarit tự nhiên:

$$L = -\big(y \log a + (1 - y)\log(1 - a)\big)$$

### 5.2. Giới hạn của một đơn vị

Hồi quy logistic hợp với bài toán phân loại nhị phân đơn giản. Ngưỡng $a = 0{,}5$ tương ứng với $w^T x + b = 0$, là một đường thẳng trong mặt phẳng, hay một siêu phẳng khi có nhiều đặc trưng. Vì vậy nó không nắm bắt được các mẫu phức tạp, nơi hai loại dữ liệu không thể tách bằng một ranh giới phẳng.

Ví dụ minh họa: có bốn điểm $(0,0)$, $(0,1)$, $(1,0)$, $(1,1)$. Hai điểm $(0,1)$ và $(1,0)$ mang nhãn 1, hai điểm còn lại mang nhãn 0. Không đường thẳng nào đặt được hai nhóm về hai phía.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học viết rằng hồi quy logistic không mô hình hóa được dữ liệu "nhiều chiều". Thực ra nó nhận được rất nhiều đặc trưng. Giới hạn nằm ở ranh giới quyết định tuyến tính theo các đặc trưng được đưa vào.

### 5.3. Ba loại lớp của mạng nơ-ron

Một **mạng nơ-ron** (neural network) gồm nhiều **lớp** (layer, còn gọi là tầng) nối với nhau. Mỗi lớp có một hoặc nhiều **nút** (node, hay neuron).

```mermaid
flowchart LR
    X1["x1"] --> H1["a1 lớp ẩn"]
    X1 --> H2["a2 lớp ẩn"]
    X1 --> H3["a3 lớp ẩn"]
    X1 --> H4["a4 lớp ẩn"]
    X2["x2"] --> H1 & H2 & H3 & H4
    X3["x3"] --> H1 & H2 & H3 & H4
    H1 & H2 & H3 & H4 --> Y["Đầu ra y mũ"]
```

- **Input layer** (lớp đầu vào): chứa các đặc trưng $x_1, x_2, x_3$. Hình vẽ thường biểu diễn chúng bằng các vòng tròn xếp dọc. Lớp này không tính toán gì.
- **Hidden layer** (lớp ẩn): chứa các nút trung gian thực hiện tính toán.
- **Output layer** (lớp đầu ra): gồm một hoặc nhiều nút tạo ra dự đoán $\hat{y}$.

Chữ "ẩn" có nghĩa là giá trị của các nút này không được quan sát trong tập huấn luyện. Dữ liệu cho bạn $x$ và $y$, nhưng không cho biết mỗi nút ở giữa nên bằng bao nhiêu. Mạng phải tự tìm ra các giá trị đó qua quá trình học.

### 5.4. Ký hiệu và cách đếm lớp

Chỉ số trong ngoặc vuông cho biết lớp, chỉ số dưới cho biết nút trong lớp.

- $a^{[0]} = x$: **activation** (giá trị kích hoạt) của lớp đầu vào. Gom cho nhiều mẫu thì viết $A^{[0]} = X$.
- $a^{[1]}$: vector kích hoạt của lớp ẩn, gồm $a^{[1]}_1, a^{[1]}_2, a^{[1]}_3, a^{[1]}_4$.
- $a^{[2]}$: kích hoạt của lớp đầu ra, cũng chính là $\hat{y}$.

Khi đếm số lớp, ta **không tính lớp đầu vào**.

| Cấu trúc | Cách gọi |
|---|---|
| 1 lớp ẩn và 1 lớp đầu ra | Mạng 2 lớp |
| 2 lớp ẩn và 1 lớp đầu ra | Mạng 3 lớp |

Như vậy "mạng một lớp ẩn" và "mạng 2 lớp" là cùng một thứ.

### 5.5. Mỗi nút ẩn làm hai việc

Mỗi nút ẩn hoạt động như một đơn vị hồi quy logistic: tính $z$, rồi tính kích hoạt $a$. Nút thứ $i$ của lớp 1 có bộ trọng số $w^{[1]}_i$ và bias $b^{[1]}_i$ riêng:

$$z^{[1]}_i = w^{[1]T}_i x + b^{[1]}_i, \qquad a^{[1]}_i = \sigma\big(z^{[1]}_i\big), \qquad i = 1, 2, 3, 4$$

Cả bốn nút nhìn cùng một $x$. Vì trọng số khác nhau, mỗi nút có thể phản ứng với một kiểu tổ hợp đặc trưng khác nhau. Nút đầu ra cũng làm đúng hai bước này, chỉ khác là đầu vào của nó là $a^{[1]}$ thay vì $x$.

### 5.6. Vector hóa trong một lớp

Tính từng nút bằng vòng lặp `for` thì chậm. Ta xếp các vector $w^{[1]T}_i$ thành **các hàng** của một ma trận, xếp các bias thành một vector cột:

$$W^{[1]} = \begin{bmatrix} w^{[1]T}_1 \\ w^{[1]T}_2 \\ w^{[1]T}_3 \\ w^{[1]T}_4 \end{bmatrix}, \qquad b^{[1]} = \begin{bmatrix} b^{[1]}_1 \\ b^{[1]}_2 \\ b^{[1]}_3 \\ b^{[1]}_4 \end{bmatrix}$$

Khi đó cả mạng tính đầu ra chỉ bằng bốn phương trình:

$$z^{[1]} = W^{[1]} x + b^{[1]}$$

$$a^{[1]} = \sigma\big(z^{[1]}\big)$$

$$z^{[2]} = W^{[2]} a^{[1]} + b^{[2]}$$

$$a^{[2]} = \sigma\big(z^{[2]}\big) = \hat{y}$$

Hàm $\sigma$ được áp dụng lên từng phần tử của vector. Quá trình đi từ $x$ đến $\hat{y}$ này gọi là **forward propagation** (lan truyền tiến).

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Có chỗ tài liệu khóa học viết $z = W^T x + b$ cho cả một lớp. Dấu chuyển vị chỉ đúng với vector trọng số của một nút. Khi ma trận $W^{[l]}$ đã chứa mỗi nút trên một hàng, công thức đúng là $z^{[l]} = W^{[l]} a^{[l-1]} + b^{[l]}$, không chuyển vị nữa.

### 5.7. Kích thước của tham số

Quy tắc: $W^{[l]}$ có số hàng bằng số nút của lớp $l$, số cột bằng số nút của lớp đứng trước. $b^{[l]}$ có một phần tử cho mỗi nút của lớp $l$.

Với mạng trong sơ đồ (3 đặc trưng, 4 nút ẩn, 1 nút ra):

| Đại lượng | Công thức kích thước | Giá trị cụ thể |
|---|---|---|
| $x = a^{[0]}$ | (số đặc trưng, 1) | (3, 1) |
| $W^{[1]}$ | (số nút ẩn, số đặc trưng) | (4, 3) |
| $b^{[1]}$, $z^{[1]}$, $a^{[1]}$ | (số nút ẩn, 1) | (4, 1) |
| $W^{[2]}$ | (số nút ra, số nút ẩn) | (1, 4) |
| $b^{[2]}$, $z^{[2]}$, $a^{[2]}$ | (số nút ra, 1) | (1, 1) |

## 6. Giải thích chi tiết

### 6.1. Vì sao xếp lớp lại mạnh hơn

Lớp ẩn biến $x$ thành một cách biểu diễn mới là $a^{[1]}$. Nút đầu ra sau đó chạy một phép hồi quy logistic trên biểu diễn mới này, không phải trên đặc trưng thô. Ranh giới vẫn phẳng trong không gian của $a^{[1]}$, nhưng có thể cong khi nhìn lại trong không gian của $x$. Nhờ đó mạng học được các đặc trưng phức tạp hơn.

Điều này chỉ đúng khi lớp ẩn dùng hàm kích hoạt phi tuyến như sigmoid. Nếu bỏ hàm đó đi, hai phép biến đổi tuyến tính liên tiếp gộp lại vẫn là một phép biến đổi tuyến tính. Bài "Hàm kích hoạt" sẽ bàn kỹ điểm này và các lựa chọn khác ngoài sigmoid.

> [!TIP] Kiểm tra kích thước trước
> Trước khi viết mã, hãy ghi kích thước của từng ma trận ra giấy. Trong tích $W^{[2]} a^{[1]}$, số cột của $W^{[2]}$ phải bằng số hàng của $a^{[1]}$. Thêm lệnh `assert` kiểm tra `shape` giúp bắt lỗi ngay tại chỗ.

### 6.2. Tham số được học như thế nào

Ban đầu các giá trị $W$ và $b$ chưa tốt. **Backpropagation** (lan truyền ngược) giúp điều chỉnh chúng dựa trên lỗi của mô hình, qua ba bước:

1. Tính đạo hàm của hàm mất mát theo đầu ra, tức đo xem dự đoán lệch so với thực tế theo hướng nào.
2. Dùng **quy tắc chuỗi** đi ngược từ lớp ra về lớp ẩn để tính **gradient** (đạo hàm riêng) theo từng trọng số và bias ở mỗi lớp.
3. Cập nhật tham số bằng **gradient descent**:

$$W^{[l]} = W^{[l]} - \alpha \frac{\partial L}{\partial W^{[l]}}, \qquad b^{[l]} = b^{[l]} - \alpha \frac{\partial L}{\partial b^{[l]}}$$

Ở đây $\alpha$ là **learning rate** (tốc độ học). Nói chặt chẽ, lan truyền ngược là phần tính gradient, còn gradient descent là phần dùng gradient để cập nhật. Công thức đạo hàm cụ thể nằm ở bài "Gradient descent cho mạng một lớp ẩn".

> [!WARNING] Trọng số giống nhau
> Nếu mọi nút ẩn khởi đầu với trọng số và bias giống hệt nhau, chúng cho ra cùng một giá trị và được cập nhật như nhau. Bốn nút khi đó chỉ có tác dụng như một. Cách khởi tạo đúng được trình bày ở bài "Khởi tạo trọng số và lời khuyên từ Ian Goodfellow".

### 6.3. Phạm vi của công thức và giới hạn

Bốn phương trình ở trên viết cho một mẫu. Khi có $m$ mẫu, ta ghép chúng thành ma trận $X$ cỡ $(n_x, m)$, với $n_x$ là số đặc trưng. Đó là nội dung của bài kế tiếp.

Mạng nhiều lớp biểu diễn được nhiều dạng ranh giới hơn, nhưng không tự động cho kết quả tốt hơn. Nó có nhiều tham số hơn, tốn tính toán hơn và cần được huấn luyện cẩn thận. Với dữ liệu gần như tách được bằng đường thẳng, hồi quy logistic vẫn là lựa chọn hợp lý để làm mốc so sánh.

## 7. Ví dụ minh họa

Giả sử có một mạng 2 đặc trưng, 2 nút ẩn, 1 nút ra. Các tham số được chọn sẵn để dễ tính:

$$x = \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \quad W^{[1]} = \begin{bmatrix} 1 & -1 \\ 0{,}5 & 0{,}5 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} 0 \\ -0{,}5 \end{bmatrix}$$

$$W^{[2]} = \begin{bmatrix} 2 & -2 \end{bmatrix}, \quad b^{[2]} = 1, \quad y = 1$$

**Bước 1: tính $z^{[1]}$.** Mỗi hàng của $W^{[1]}$ là một nút.

- Nút 1: $1 \cdot 1 + (-1) \cdot 2 + 0 = -1$.
- Nút 2: $0{,}5 \cdot 1 + 0{,}5 \cdot 2 - 0{,}5 = 1$.

**Bước 2: tính $a^{[1]}$.** Áp sigmoid lên từng phần tử: $a^{[1]}_1 = \sigma(-1) \approx 0{,}269$ và $a^{[1]}_2 = \sigma(1) \approx 0{,}731$.

**Bước 3: tính $z^{[2]}$.** Đầu vào của lớp này là $a^{[1]}$, không phải $x$:

$$z^{[2]} = 2 \cdot 0{,}269 - 2 \cdot 0{,}731 + 1 \approx 0{,}076$$

**Bước 4: tính $a^{[2]}$.** $\hat{y} = \sigma(0{,}076) \approx 0{,}519$. Vì lớn hơn $0{,}5$, mạng dự đoán lớp 1.

**Bước 5: đo mất mát.** Do $y = 1$, công thức còn lại $L = -\log(0{,}519) \approx 0{,}656$. Dự đoán đúng lớp nhưng chỉ nhỉnh hơn ngưỡng một chút, nên mất mát vẫn đáng kể. Các số trên đều là tính tay, đã làm tròn.

Cùng phép tính đó bằng NumPy:

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

x = np.array([[1.0], [2.0]])                 # (2, 1)
W1 = np.array([[1.0, -1.0], [0.5, 0.5]])     # (2, 2)
b1 = np.array([[0.0], [-0.5]])               # (2, 1)
W2 = np.array([[2.0, -2.0]])                 # (1, 2)
b2 = np.array([[1.0]])                       # (1, 1)

z1 = W1 @ x + b1
a1 = sigmoid(z1)
z2 = W2 @ a1 + b2
a2 = sigmoid(z2)

assert a1.shape == (2, 1) and a2.shape == (1, 1)
print(a1, a2)
```

Toán tử `@` là phép nhân ma trận. Toán tử `*` trong NumPy nhân từng phần tử, nên không dùng cho bước này.

## 8. Thực hành

**Đề bài.**

Phần a. Một mạng có 3 đặc trưng đầu vào, 4 nút ẩn, 1 nút ra. Ghi kích thước của $W^{[1]}, b^{[1]}, W^{[2]}, b^{[2]}$ và tính tổng số tham số.

Phần b. Một mạng khác có 2 đặc trưng, 2 nút ẩn, 1 nút ra, dùng sigmoid ở cả hai lớp:

$$x = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad W^{[1]} = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} -2 \\ 0 \end{bmatrix}, \quad W^{[2]} = \begin{bmatrix} 2 & 4 \end{bmatrix}, \quad b^{[2]} = -3$$

Tính $\hat{y}$ và mất mát khi $y = 0$.

Phần c. Viết đoạn mã tính $z^{[1]}$ của phần b bằng vòng lặp qua từng nút, rồi so với cách vector hóa.

- [ ] Đã ghi kích thước trước khi tính.
- [ ] Đã tính đủ bốn đại lượng $z^{[1]}, a^{[1]}, z^{[2]}, a^{[2]}$.
- [ ] Đã dùng $a^{[1]}$ làm đầu vào cho lớp ra.
- [ ] Đã kiểm tra hai cách tính trong mã cho cùng kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Phần a.** $W^{[1]}$ cỡ $(4, 3)$ có 12 tham số, $b^{[1]}$ cỡ $(4, 1)$ có 4, $W^{[2]}$ cỡ $(1, 4)$ có 4, $b^{[2]}$ cỡ $(1, 1)$ có 1. Tổng là 21.

**Phần b.**

- $z^{[1]}_1 = 1 + 1 - 2 = 0$ và $z^{[1]}_2 = 1 - 1 + 0 = 0$.
- $a^{[1]} = [0{,}5;\ 0{,}5]^T$.
- $z^{[2]} = 2 \cdot 0{,}5 + 4 \cdot 0{,}5 - 3 = 0$.
- $\hat{y} = \sigma(0) = 0{,}5$.
- Với $y = 0$: $L = -\log(1 - 0{,}5) \approx 0{,}693$.

**Phần c.**

```python
import numpy as np

x = np.array([[1.0], [1.0]])
W1 = np.array([[1.0, 1.0], [1.0, -1.0]])
b1 = np.array([[-2.0], [0.0]])

z_loop = np.zeros((2, 1))
for i in range(W1.shape[0]):
    z_loop[i, 0] = np.dot(W1[i, :], x[:, 0]) + b1[i, 0]

z_vec = W1 @ x + b1
assert np.allclose(z_loop, z_vec)
```

Vòng lặp đi qua từng hàng của `W1`, tức từng nút. Bản vector hóa làm cùng việc đó trong một dòng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mạng một lớp ẩn với mạng 1 lớp** — lớp đầu vào không được đếm, nhưng lớp đầu ra thì có. Một lớp ẩn cộng một lớp ra là mạng 2 lớp.
- **Nhầm số hàng với số cột của $W^{[l]}$** — số hàng là số nút của lớp đang tính, số cột là số giá trị đi vào mỗi nút.
- **Nhầm $w^{[1]}_i$ với $W^{[1]}$** — $w^{[1]}_i$ là vector cột của một nút nên cần chuyển vị khi nhân với $x$. $W^{[1]}$ đã xếp sẵn các vector đó theo hàng nên nhân trực tiếp.
- **Nhầm chỉ số lớp với chỉ số nút** — trong $a^{[1]}_2$, số trong ngoặc vuông là lớp 1, số bên dưới là nút thứ 2.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân, không nhìn lại bài:

1. Một nút ẩn giống và khác một mô hình hồi quy logistic ở điểm nào?
2. Vì sao lớp ở giữa được gọi là "ẩn"?
3. Làm sao suy ra kích thước của $W^{[1]}$ và $W^{[2]}$ mà không cần học thuộc?
4. Bốn phương trình lan truyền tiến nối với nhau như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Một mạng nơ-ron có 1 lớp đầu vào, 3 lớp ẩn và 1 lớp đầu ra. Theo quy ước thông dụng, đây là mạng mấy lớp?

A. 3 lớp, vì chỉ đếm các lớp ẩn  
B. 5 lớp, vì đếm mọi lớp được vẽ ra  
C. 4 lớp, gồm các lớp ẩn và lớp ra  
D. 2 lớp, gồm lớp vào và lớp ra  

**Đáp án:** C. **Giải thích:** quy ước đếm các lớp ẩn và lớp đầu ra, không đếm lớp đầu vào, nên có 3 + 1 = 4 lớp. A bỏ sót lớp ra, B đếm cả lớp vào, D bỏ qua các lớp ẩn.

### Câu 2

Một mạng nhận 5 đặc trưng đầu vào và có 3 nút ở lớp ẩn. Ma trận $W^{[1]}$ có kích thước nào, biết rằng $z^{[1]} = W^{[1]} x + b^{[1]}$?

A. (3, 5)  
B. (5, 3)  
C. (3, 1)  
D. (5, 1)  

**Đáp án:** A. **Giải thích:** $W^{[1]}$ có một hàng cho mỗi nút ẩn và một cột cho mỗi đặc trưng. B bị đảo hàng và cột, C là kích thước của $b^{[1]}$ và $z^{[1]}$, D là kích thước của $x$.

### Câu 3

Vì sao các lớp nằm giữa đầu vào và đầu ra của mạng nơ-ron được gọi là lớp ẩn?

A. Vì các lớp này không có trọng số nên không xuất hiện trong mô hình  
B. Vì người lập trình không thể in giá trị của các nút này ra màn hình  
C. Vì các lớp này bị bỏ qua khi mạng dự đoán trên dữ liệu mới  
D. Vì tập huấn luyện không cho biết giá trị đúng của các nút này  

**Đáp án:** D. **Giải thích:** dữ liệu huấn luyện chỉ có đầu vào và nhãn, không có giá trị mong muốn cho các nút trung gian. A sai vì lớp ẩn có trọng số và bias. B sai vì ta vẫn in được các giá trị đó khi chạy mã. C sai vì lớp ẩn vẫn tham gia tính toán khi dự đoán.

### Câu 4

Một nút dùng hàm sigmoid có trọng số $w = [2, -1]^T$, bias $b = 1$ và nhận đầu vào $x = [1, 3]^T$. Giá trị kích hoạt $a$ của nút bằng bao nhiêu?

A. $a = 0$, bằng đúng giá trị của $z$  
B. $a = 0{,}5$, là sigmoid của 0  
C. $a \approx 0{,}731$, là sigmoid của 1  
D. $a \approx 0{,}269$, là sigmoid của âm 1  

**Đáp án:** B. **Giải thích:** $z = 2 \cdot 1 + (-1) \cdot 3 + 1 = 0$, nên $a = \sigma(0) = 0{,}5$. A quên áp hàm sigmoid. C và D ứng với $z$ bằng 1 hoặc âm 1, không đúng với phép tính trên.

### Câu 5

Xét mạng một lớp ẩn dùng sigmoid ở cả hai lớp, tính đầu ra cho một mẫu $x$. Những phát biểu nào đúng? (chọn nhiều)

A. Đầu vào của nút đầu ra là vector kích hoạt $a^{[1]}$ của lớp ẩn  
B. Các nút trong cùng lớp ẩn bắt buộc dùng chung một vector trọng số  
C. Có thể tính mọi $z$ của lớp ẩn bằng một phép nhân ma trận rồi cộng bias  
D. Kích hoạt $a^{[0]}$ là kết quả áp sigmoid lên vector đặc trưng $x$  

**Đáp án:** A, C. **Giải thích:** lớp ra nhận $a^{[1]}$, và $z^{[1]} = W^{[1]} x + b^{[1]}$ tính được cả lớp một lần. B sai vì mỗi nút có trọng số riêng. D sai vì $a^{[0]}$ chính là $x$, không qua phép biến đổi nào.

### Câu 6

Đúng hay sai: Hồi quy logistic không thể nhận đầu vào có hàng nghìn đặc trưng, nên muốn dùng dữ liệu nhiều chiều thì bắt buộc phải thêm lớp ẩn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** hồi quy logistic nhận được số đặc trưng bất kỳ, mỗi đặc trưng có một trọng số. Hạn chế của nó là ranh giới quyết định tuyến tính, không phải số chiều của đầu vào.

### Câu 7

Một mạng có 2 đặc trưng đầu vào, 3 nút ẩn và 1 nút ra. Tổng số tham số, gồm cả trọng số và bias, là bao nhiêu?

A. 9  
B. 10  
C. 13  
D. 17  

**Đáp án:** C. **Giải thích:** lớp ẩn có $3 \cdot 2 = 6$ trọng số và 3 bias, lớp ra có $1 \cdot 3 = 3$ trọng số và 1 bias, tổng là 13. A chỉ đếm trọng số. B và D không khớp với kích thước của các ma trận.

### Câu 8

Viết bốn phương trình tính đầu ra của mạng một lớp ẩn dùng sigmoid cho một mẫu $x$, và nói ngắn gọn ý nghĩa của từng cặp phương trình.

**Đáp án:** Cặp đầu $z^{[1]} = W^{[1]} x + b^{[1]}$ và $a^{[1]} = \sigma(z^{[1]})$ tính lớp ẩn từ đặc trưng đầu vào; cặp sau $z^{[2]} = W^{[2]} a^{[1]} + b^{[2]}$ và $a^{[2]} = \sigma(z^{[2]})$ tính lớp ra từ kích hoạt của lớp ẩn, với $a^{[2]}$ là dự đoán $\hat{y}$.

## 12. Tóm tắt kiến thức

- Hồi quy logistic chỉ tạo được ranh giới tuyến tính; mạng nơ-ron xếp nhiều đơn vị thành lớp để học các mẫu phức tạp hơn.
- Mạng một lớp ẩn gồm lớp đầu vào, lớp ẩn và lớp đầu ra, được gọi là mạng 2 lớp vì không đếm lớp đầu vào.
- Ký hiệu $a^{[0]} = x$, $a^{[1]}$ là kích hoạt lớp ẩn, $a^{[2]} = \hat{y}$.
- $W^{[l]}$ có cỡ (số nút lớp $l$, số nút lớp trước), $b^{[l]}$ có cỡ (số nút lớp $l$, 1).
- Đầu ra được tính bằng bốn phương trình: $z^{[1]}$, $a^{[1]}$, $z^{[2]}$, $a^{[2]}$.
- Lan truyền ngược tính gradient, gradient descent dùng gradient đó để cập nhật $W$ và $b$.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu, phần mạng nơ-ron một lớp ẩn.
- Nên tự đọc thêm: forward propagation, decision boundary, bài toán XOR, universal approximation theorem, quy tắc nhân ma trận và broadcasting trong NumPy.

## 14. Bài học tiếp theo

Tiếp theo là [Vector hóa trên nhiều mẫu](./02-vector-hoa-tren-nhieu-mau.md). Bạn sẽ mở rộng bốn phương trình vừa học để tính đầu ra cho cả $m$ mẫu cùng lúc mà không cần vòng lặp qua từng mẫu.
