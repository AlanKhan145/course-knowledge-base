---
id: "dl1--13"
title: "Vector hóa trên nhiều mẫu"
description: "Sau bài này bạn viết được lan truyền tiến của mạng một lớp ẩn cho toàn bộ m mẫu bằng phép toán ma trận và kiểm tra được kích thước từng ma trận."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "vector-hoa", "lan-truyen-tien", "numpy"]
objectives:
  - "Viết được công thức lan truyền tiến của mạng một lớp ẩn cho m mẫu dưới dạng ma trận"
  - "Xác định được kích thước của X, W, b, Z, A ở từng lớp"
  - "Giải thích được ý nghĩa của hàng và cột trong các ma trận Z và A"
  - "So sánh được cách dùng vòng lặp for với cách vector hóa và chuyển được mã từ cách này sang cách kia"
prerequisites:
  - "Bài trước: Biểu diễn mạng nơ-ron và tính đầu ra"
assessment: true
---

# Vector hóa trên nhiều mẫu

> [!SUMMARY] Tóm tắt nhanh
> Xếp m mẫu thành các cột của một ma trận, bạn tính được đầu ra của mạng cho cả tập dữ liệu bằng bốn dòng phép toán, không cần vòng lặp theo mẫu. Đây là cách mạng nơ-ron được cài đặt trong thực tế.

## 1. Tổng quan

Với một mẫu đầu vào, mạng một lớp ẩn tính đầu ra qua hai bước ở lớp ẩn và hai bước ở lớp đầu ra. Tập huấn luyện thật lại có rất nhiều mẫu, và cách làm tự nhiên nhất là viết vòng lặp for chạy qua từng mẫu. Cách đó đúng nhưng chậm trong Python. Bài này gom tất cả mẫu vào một ma trận để tính cùng lúc, một kỹ thuật bạn đã gặp với hồi quy logistic và giờ áp dụng cho mạng có lớp ẩn.

## 2. Mục tiêu học tập

- [ ] Viết được công thức lan truyền tiến của mạng một lớp ẩn cho m mẫu dưới dạng ma trận.
- [ ] Xác định được kích thước của X, W, b, Z, A ở từng lớp.
- [ ] Giải thích được ý nghĩa của hàng và cột trong các ma trận Z và A.
- [ ] So sánh được cách dùng vòng lặp for với cách vector hóa và chuyển được mã từ cách này sang cách kia.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc trước [Biểu diễn mạng nơ-ron và tính đầu ra](./01-bieu-dien-mang-no-ron-va-tinh-dau-ra.md).

Hai điều cần nhớ:

- Với một mẫu $x$ có hình $(n_x, 1)$, lớp ẩn tính $z^{[1]} = W^{[1]}x + b^{[1]}$ rồi $a^{[1]} = \sigma(z^{[1]})$, trong đó $\sigma$ là hàm sigmoid.
- Trong phép nhân ma trận, ma trận $(p, q)$ nhân ma trận $(q, r)$ cho kết quả $(p, r)$.

## 4. Thử đoán trước

1. Nếu lớp ẩn có 4 đơn vị và bạn đưa vào 100 mẫu cùng lúc, ma trận kết quả của lớp ẩn có bao nhiêu hàng, bao nhiêu cột?
2. Khi tăng số mẫu từ 100 lên 10.000, ma trận trọng số $W^{[1]}$ có to ra không?
3. Vector $b^{[1]}$ chỉ có một cột. Làm sao cộng nó vào một ma trận có 100 cột?

## 5. Kiến thức cốt lõi

### 5.1. Cách làm thông thường: lặp qua từng mẫu

Ký hiệu $x^{(i)}$ là mẫu huấn luyện thứ $i$. Chỉ số trong ngoặc tròn chỉ **mẫu**, chỉ số trong ngoặc vuông chỉ **lớp**. Vậy $a^{[2](i)}$ là đầu ra của lớp 2 ứng với mẫu thứ $i$.

Với $m$ mẫu, ta lặp $i$ từ 1 đến $m$ và mỗi lần tính:

$$z^{[1](i)} = W^{[1]}x^{(i)} + b^{[1]}, \quad a^{[1](i)} = \sigma(z^{[1](i)})$$

$$z^{[2](i)} = W^{[2]}a^{[1](i)} + b^{[2]}, \quad a^{[2](i)} = \sigma(z^{[2](i)})$$

Cách này có hai hạn chế. Thứ nhất, nó chậm vì phải lặp lại từng bước cho từng mẫu. Thứ hai, mỗi lần chỉ xử lý một lượng nhỏ số liệu nên không tận dụng được khả năng tính song song của CPU hay GPU.

### 5.2. Xếp các mẫu thành ma trận

**Vectorization** (vector hóa) là thay vòng lặp tường minh bằng phép toán trên cả mảng. Bước đầu tiên là đặt các mẫu cạnh nhau, **mỗi cột là một mẫu**:

$$X = \begin{bmatrix} x^{(1)} & x^{(2)} & \cdots & x^{(m)} \end{bmatrix}$$

$X$ có kích thước $(n_x, m)$, với $n_x$ là số đặc trưng của một mẫu. Làm tương tự với kết quả trung gian: các vector cột $z^{[1](i)}$ ghép lại thành $Z^{[1]}$, các vector $a^{[1](i)}$ ghép lại thành $A^{[1]}$.

### 5.3. Bốn phương trình cho cả tập dữ liệu

$$Z^{[1]} = W^{[1]}X + b^{[1]}$$

$$A^{[1]} = \sigma(Z^{[1]})$$

$$Z^{[2]} = W^{[2]}A^{[1]} + b^{[2]}$$

$$A^{[2]} = \sigma(Z^{[2]})$$

So với công thức cho một mẫu, chữ thường $x, z, a$ đổi thành chữ hoa $X, Z, A$, còn $W$ và $b$ giữ nguyên. Hàm sigmoid được áp dụng riêng cho từng phần tử của ma trận.

```mermaid
flowchart LR
    X["X kích thước n_x x m"] --> Z1["Z1 = W1 X + b1"]
    Z1 --> A1["A1 = sigmoid của Z1"]
    A1 --> Z2["Z2 = W2 A1 + b2"]
    Z2 --> A2["A2 = dự đoán cho m mẫu"]
```

### 5.4. Đọc ma trận theo hàng và theo cột

Trong $Z^{[1]}$ và $A^{[1]}$, hai chiều mang hai ý nghĩa khác nhau:

- **Theo chiều ngang**, quét từ trái sang phải, bạn đi qua các **mẫu huấn luyện** khác nhau.
- **Theo chiều dọc**, quét từ trên xuống dưới, bạn đi qua các **đơn vị** (neuron) trong cùng một lớp.

Ví dụ, phần tử ở hàng 1, cột 1 của $A^{[1]}$ là đầu ra của đơn vị ẩn thứ nhất trên mẫu thứ nhất. Sang phải một ô là vẫn đơn vị đó nhưng trên mẫu thứ hai. Xuống một ô là vẫn mẫu đó nhưng ở đơn vị ẩn thứ hai.

Với $X$, chiều ngang cũng là các mẫu, còn chiều dọc là các đặc trưng đầu vào.

### 5.5. Bảng kích thước

Gọi $n_1$ là số đơn vị lớp ẩn và $n_2$ là số đơn vị lớp đầu ra.

| Ma trận | Kích thước | Mỗi hàng ứng với | Mỗi cột ứng với |
|---|---|---|---|
| $X$ | $(n_x, m)$ | một đặc trưng | một mẫu |
| $W^{[1]}$ | $(n_1, n_x)$ | một đơn vị ẩn | một đặc trưng |
| $b^{[1]}$ | $(n_1, 1)$ | một đơn vị ẩn | chỉ có một cột |
| $Z^{[1]}, A^{[1]}$ | $(n_1, m)$ | một đơn vị ẩn | một mẫu |
| $W^{[2]}$ | $(n_2, n_1)$ | một đơn vị đầu ra | một đơn vị ẩn |
| $b^{[2]}$ | $(n_2, 1)$ | một đơn vị đầu ra | chỉ có một cột |
| $Z^{[2]}, A^{[2]}$ | $(n_2, m)$ | một đơn vị đầu ra | một mẫu |

Số mẫu $m$ chỉ xuất hiện trong kích thước của $X$, $Z$ và $A$. Tham số $W$, $b$ không phụ thuộc vào $m$ vì mọi mẫu dùng chung một bộ tham số.

## 6. Giải thích chi tiết

### 6.1. Vì sao xếp theo cột lại cho kết quả đúng

Phép nhân ma trận xử lý từng cột của ma trận bên phải một cách độc lập:

$$W^{[1]}\begin{bmatrix} x^{(1)} & x^{(2)} & \cdots & x^{(m)} \end{bmatrix} = \begin{bmatrix} W^{[1]}x^{(1)} & W^{[1]}x^{(2)} & \cdots & W^{[1]}x^{(m)} \end{bmatrix}$$

Cột thứ $i$ của kết quả đúng bằng phép tính bạn làm riêng cho mẫu thứ $i$. Cộng thêm $b^{[1]}$ vào mỗi cột, bạn được $z^{[1](i)}$. Như vậy vector hóa không đổi phép toán và không xấp xỉ gì cả. Nó chỉ đổi cách tổ chức phép tính.

Việc cộng $b^{[1]}$ vào mọi cột do **broadcasting** (tự mở rộng kích thước) của Python với NumPy đảm nhận. Mảng $(n_1, 1)$ cộng với mảng $(n_1, m)$ thì cột duy nhất được dùng lại cho cả $m$ cột. Bạn không phải tự sao chép.

### 6.2. Một nguyên tắc cho mọi lớp

Nếu đặt $A^{[0]} = X$, hai phương trình tính $Z$ có cùng một dạng. Công thức tổng quát cho lớp $l$ là:

$$Z^{[l]} = W^{[l]}A^{[l-1]} + b^{[l]}, \quad A^{[l]} = g^{[l]}(Z^{[l]})$$

Ở đây $g^{[l]}$ là hàm kích hoạt của lớp $l$. Trong bài này cả hai lớp dùng sigmoid. Mọi lớp làm việc theo cùng nguyên tắc: nhận đầu ra của lớp trước, nhân trọng số, cộng độ lệch, qua hàm kích hoạt. Mạng có nhiều lớp hơn chỉ lặp lại bước này nhiều lần hơn.

> [!TIP] Mẹo kiểm tra kích thước
> Trước khi chạy mã, viết kích thước ngay dưới từng ma trận. Ở phép nhân $W^{[l]}A^{[l-1]}$, hai số ở giữa phải bằng nhau. Kết quả luôn có số hàng bằng số đơn vị của lớp $l$ và số cột bằng $m$.

### 6.3. So sánh hai cách tính

| Tiêu chí | Không vector hóa | Vector hóa |
|---|---|---|
| Cách tiếp cận | Vòng lặp for xử lý từng mẫu | Xử lý mọi mẫu bằng ma trận |
| Tốc độ | Chậm, tốn thời gian | Nhanh hơn nhờ tính toán song song |
| Tổ chức dữ liệu | Nhiều vector riêng lẻ | Một ma trận cho mỗi đại lượng |
| Khả năng mở rộng | Khó dùng cho tập dữ liệu lớn | Dễ mở rộng cho tập dữ liệu lớn hơn |

Mức tăng tốc cụ thể phụ thuộc phiên bản thư viện, kích thước dữ liệu và phần cứng. Lợi ích đến từ việc các thư viện như NumPy chạy vòng lặp bên trong bằng mã đã biên dịch và tối ưu, thay vì để trình thông dịch Python xử lý từng bước.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học cho rằng vector hóa tiết kiệm bộ nhớ hơn vì chỉ cần một ma trận lớn. Điều này không đúng nói chung. Cùng số liệu thì một ma trận lớn hay nhiều vector nhỏ đều chứa bấy nhiêu phần tử. Vector hóa còn giữ kết quả trung gian của cả $m$ mẫu cùng lúc, nên có thể cần nhiều bộ nhớ hơn so với xử lý lần lượt rồi bỏ đi. Ưu điểm chính của nó là tốc độ và mã gọn.

### 6.4. Giới hạn cần biết

Khi $m$ rất lớn, $X$ và các ma trận $A^{[l]}$ có thể không vừa bộ nhớ của máy. Cách xử lý phổ biến là chia dữ liệu thành các **mini-batch** (lô nhỏ) và vector hóa trong từng lô. Khi đó vẫn có một vòng lặp qua các lô, và điều đó bình thường.

Vector hóa theo mẫu cũng không xóa được mọi vòng lặp. Việc đi qua lần lượt các lớp, hay lặp gradient descent nhiều bước, vẫn cần vòng lặp vì bước sau dùng kết quả của bước trước.

> [!WARNING] Cảnh báo nhân ma trận
> Trong NumPy, toán tử `*` nhân từng phần tử, còn `@` hoặc `np.dot` mới là nhân ma trận. Viết nhầm `W1 * X` có thể báo lỗi kích thước, hoặc tệ hơn là chạy được nhờ broadcasting và cho kết quả sai mà không báo gì.

## 7. Ví dụ minh họa

Ví dụ minh họa: mạng có $n_x = 2$ đầu vào, 2 đơn vị ẩn, 1 đơn vị đầu ra, và $m = 3$ mẫu. Các số dưới đây được chọn để dễ tính tay.

$$X = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \end{bmatrix}, \quad W^{[1]} = \begin{bmatrix} 1 & -1 \\ 2 & 0 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} 0 \\ -1 \end{bmatrix}$$

$$W^{[2]} = \begin{bmatrix} 1 & 1 \end{bmatrix}, \quad b^{[2]} = -1$$

**Bước 1: tính $Z^{[1]}$.** Kích thước là $(2, 2)$ nhân $(2, 3)$, ra $(2, 3)$. Hàng thứ nhất lấy đặc trưng 1 trừ đặc trưng 2. Hàng thứ hai lấy hai lần đặc trưng 1 rồi trừ 1.

$$Z^{[1]} = \begin{bmatrix} 1 & -1 & 1 \\ 1 & -1 & 3 \end{bmatrix}$$

**Bước 2: áp dụng sigmoid từng phần tử** (tính tay, làm tròn 4 chữ số).

$$A^{[1]} \approx \begin{bmatrix} 0.7311 & 0.2689 & 0.7311 \\ 0.7311 & 0.2689 & 0.9526 \end{bmatrix}$$

**Bước 3: tính $Z^{[2]}$.** Kích thước là $(1, 2)$ nhân $(2, 3)$, ra $(1, 3)$. Vì $W^{[2]}$ gồm hai số 1, ta cộng hai phần tử trong mỗi cột rồi trừ 1.

$$Z^{[2]} \approx \begin{bmatrix} 0.4621 & -0.4621 & 0.6836 \end{bmatrix}$$

**Bước 4: sigmoid lần nữa.**

$$A^{[2]} \approx \begin{bmatrix} 0.6135 & 0.3865 & 0.6645 \end{bmatrix}$$

Mỗi cột của $A^{[2]}$ là dự đoán cho một mẫu. Nếu dùng ngưỡng 0,5 để phân loại nhị phân, mẫu 1 và mẫu 3 được gán lớp 1, mẫu 2 được gán lớp 0.

Đoạn mã sau tính cùng bài toán theo hai cách và kiểm tra chúng khớp nhau:

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

X = np.array([[1, 0, 2], [0, 1, 1]])
W1 = np.array([[1, -1], [2, 0]])
b1 = np.array([[0], [-1]])
W2 = np.array([[1, 1]])
b2 = np.array([[-1]])

m = X.shape[1]                 # Cách 1: lặp qua từng mẫu
A2_loop = np.zeros((1, m))
for i in range(m):
    x = X[:, i:i + 1]          # giữ hình (2, 1)
    a1 = sigmoid(W1 @ x + b1)
    a2 = sigmoid(W2 @ a1 + b2)
    A2_loop[:, i:i + 1] = a2

A1 = sigmoid(W1 @ X + b1)      # Cách 2: vector hóa
A2 = sigmoid(W2 @ A1 + b2)

print(np.allclose(A2_loop, A2))
```

So sánh với vòng lặp là một cách kiểm thử tốt. Bản dùng vòng lặp dễ đọc và khó sai, nên bạn có thể dùng nó để đối chiếu bản vector hóa trên vài mẫu.

## 8. Thực hành

Cho mạng có 2 đầu vào, lớp ẩn 2 đơn vị dùng sigmoid, và 2 mẫu $x^{(1)} = (2, 0)$, $x^{(2)} = (-1, 3)$, viết dưới dạng vector cột. Tham số lớp ẩn:

$$W^{[1]} = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} 1 \\ -2 \end{bmatrix}$$

- [ ] Viết ma trận $X$ và ghi kích thước của nó.
- [ ] Tính tay $Z^{[1]}$ và $A^{[1]}$.
- [ ] Cho biết phần tử ở hàng 1, cột 2 của $A^{[1]}$ có nghĩa gì.
- [ ] Viết mã NumPy tính $A^{[1]}$ không dùng vòng lặp.
- [ ] Nếu thêm lớp đầu ra 1 đơn vị, ghi kích thước của $W^{[2]}$, $b^{[2]}$ và $A^{[2]}$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mỗi mẫu là một cột, nên $X$ có kích thước $(2, 2)$:

$$X = \begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix}$$

Hàng 1 của $Z^{[1]}$ là đặc trưng 1 cộng 1. Hàng 2 là tổng hai đặc trưng trừ 2.

$$Z^{[1]} = \begin{bmatrix} 3 & 0 \\ 0 & 0 \end{bmatrix}, \quad A^{[1]} \approx \begin{bmatrix} 0.9526 & 0.5 \\ 0.5 & 0.5 \end{bmatrix}$$

Phần tử hàng 1, cột 2 bằng 0,5. Đó là đầu ra của đơn vị ẩn thứ nhất trên mẫu thứ hai.

```python
import numpy as np

X = np.array([[2, -1], [0, 3]])
W1 = np.array([[1, 0], [1, 1]])
b1 = np.array([[1], [-2]])

Z1 = W1 @ X + b1
A1 = 1 / (1 + np.exp(-Z1))
print(A1.shape)
```

Với lớp đầu ra 1 đơn vị: $W^{[2]}$ là $(1, 2)$, $b^{[2]}$ là $(1, 1)$, $A^{[2]}$ là $(1, 2)$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm xếp mẫu theo hàng với xếp theo cột** — quy ước ở đây là $X$ có hình $(n_x, m)$. Nhiều bảng dữ liệu lại để mỗi hàng một mẫu, khi đó cần chuyển vị bằng `X.T` trước khi dùng các công thức này.
- **Nhầm chỉ số mẫu với chỉ số lớp** — $(i)$ trong ngoặc tròn là mẫu thứ $i$, còn $[l]$ trong ngoặc vuông là lớp thứ $l$.
- **Nhầm nhân từng phần tử với nhân ma trận** — dùng `@` hoặc `np.dot` cho $W^{[l]}A^{[l-1]}$, không dùng `*`.
- **Nhầm rằng tham số tăng theo số mẫu** — $W^{[l]}$ và $b^{[l]}$ giữ nguyên kích thước dù $m$ bằng 1 hay một triệu.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao xếp các mẫu thành cột rồi nhân với $W^{[1]}$ cho đúng kết quả như khi tính từng mẫu?
2. Đi ngang và đi dọc trong ma trận $A^{[1]}$ khác nhau ở điểm nào?
3. Vì sao $b^{[1]}$ chỉ có một cột mà vẫn cộng được vào ma trận có $m$ cột?
4. Vector hóa đem lại lợi ích gì, và khi nào bạn vẫn phải dùng vòng lặp?

## 11. Câu hỏi ôn tập

### Câu 1

Một mạng có 3 đặc trưng đầu vào và lớp ẩn 4 đơn vị. Đưa 200 mẫu vào cùng lúc, mỗi mẫu là một cột của X. Ma trận $Z^{[1]}$ có kích thước nào?

A. $(3, 200)$  
B. $(4, 200)$  
C. $(200, 4)$  
D. $(4, 3)$  

**Đáp án:** B. **Giải thích:** $W^{[1]}$ có hình $(4, 3)$, nhân với $X$ hình $(3, 200)$ cho $(4, 200)$. A là kích thước của X. C đảo hàng và cột. D là kích thước của $W^{[1]}$.

### Câu 2

Trong ma trận $A^{[1]}$ được tính cho nhiều mẫu cùng lúc, phần tử ở hàng 3, cột 7 biểu thị điều gì?

A. Đầu ra của đơn vị ẩn thứ 7 khi mạng xử lý mẫu huấn luyện thứ 3  
B. Giá trị của đặc trưng đầu vào thứ 3 trong mẫu huấn luyện thứ 7  
C. Đầu ra của đơn vị ẩn thứ 3 trên mẫu thứ 7  
D. Trọng số nối đặc trưng đầu vào thứ 7 với đơn vị ẩn thứ 3  

**Đáp án:** C. **Giải thích:** hàng của $A^{[1]}$ ứng với đơn vị ẩn, cột ứng với mẫu. A đảo vai trò hàng và cột. B mô tả một phần tử của $X$. D mô tả một phần tử của $W^{[1]}$.

### Câu 3

Đúng hay sai: Trong NumPy, trước khi cộng $b^{[1]}$ có hình $(n_1, 1)$ vào $W^{[1]}X$ có hình $(n_1, m)$, bắt buộc phải tự sao chép $b^{[1]}$ thành ma trận $(n_1, m)$.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** broadcasting tự dùng cột duy nhất của $b^{[1]}$ cho cả $m$ cột, nên không cần sao chép thủ công.

### Câu 4

Khi tăng số mẫu huấn luyện đưa vào mạng từ 100 lên 1.000, những đại lượng nào giữ nguyên kích thước? (chọn nhiều)

A. Ma trận trọng số $W^{[1]}$  
B. Ma trận kích hoạt $A^{[1]}$  
C. Vector độ lệch $b^{[2]}$  
D. Ma trận $Z^{[2]}$  

**Đáp án:** A, C. **Giải thích:** $W$ và $b$ là tham số dùng chung cho mọi mẫu nên không phụ thuộc $m$. $A^{[1]}$ và $Z^{[2]}$ có một cột cho mỗi mẫu, nên số cột tăng từ 100 lên 1.000.

### Câu 5

X có hình (3, 50) và W1 có hình (4, 3). Dòng lệnh NumPy nào tính đúng $Z^{[1]}$, với b1 có hình (4, 1)?

A. `Z1 = W1 * X + b1`, vì NumPy tự hiểu đây là phép nhân ma trận  
B. `Z1 = X @ W1 + b1`, vì dữ liệu đầu vào phải đứng trước trọng số  
C. `Z1 = W1.T @ X + b1`, vì trọng số cần được chuyển vị trước  
D. `Z1 = W1 @ X + b1`  

**Đáp án:** D. **Giải thích:** $(4, 3)$ nhân $(3, 50)$ cho $(4, 50)$, rồi $b$ được broadcasting. A dùng phép nhân từng phần tử và hai hình này không tương thích. B nhân $(3, 50)$ với $(4, 3)$ nên lệch kích thước. C tạo $W^{T}$ hình $(3, 4)$, không nhân được với $(3, 50)$.

### Câu 6

Đặt $A^{[0]} = X$. Công thức nào tính đúng $Z^{[l]}$ cho một lớp $l$ bất kỳ khi xử lý nhiều mẫu cùng lúc?

A. $Z^{[l]} = W^{[l]}A^{[l-1]} + b^{[l]}$  
B. $Z^{[l]} = W^{[l-1]}A^{[l]} + b^{[l-1]}$  
C. $Z^{[l]} = A^{[l-1]}W^{[l]} + b^{[l]}$  
D. $Z^{[l]} = W^{[l]}X + b^{[l]}$  

**Đáp án:** A. **Giải thích:** lớp $l$ dùng tham số của chính nó và nhận đầu ra của lớp trước. B lấy sai chỉ số lớp. C đảo thứ tự nhân ma trận. D chỉ đúng với lớp đầu tiên.

### Câu 7

Giả sử bạn nhận bảng dữ liệu `data` hình (500, 6), mỗi hàng là một khách hàng và mỗi cột là một đặc trưng. Mạng của bạn dùng $Z^{[1]} = W^{[1]}X + b^{[1]}$ với X hình $(n_x, m)$. Bạn nên tạo X thế nào?

A. Giữ nguyên bằng `X = data` và xem 500 là số đặc trưng đầu vào  
B. Dùng `X = data.reshape(6, 500)` để đổi hình trực tiếp  
C. Dùng `X = data.T` để mỗi khách hàng thành một cột  
D. Giữ `X = data` rồi chuyển vị $b^{[1]}$ để phép cộng khớp hình  

**Đáp án:** C. **Giải thích:** chuyển vị cho hình $(6, 500)$ và giữ đúng số liệu của từng khách hàng trong một cột. A hiểu sai số đặc trưng. B cho đúng hình nhưng xáo trộn số liệu giữa các khách hàng vì reshape chỉ đọc lại các phần tử theo thứ tự. D không sửa được việc dữ liệu đang xếp sai chiều.

### Câu 8

Vì sao có thể thay vòng lặp qua $m$ mẫu bằng một phép nhân $W^{[1]}X$ mà kết quả không đổi?

**Đáp án:** Vì phép nhân ma trận xử lý từng cột của X một cách độc lập, nên cột thứ i của $W^{[1]}X$ đúng bằng $W^{[1]}x^{(i)}$. Sau khi cộng $b^{[1]}$ vào mọi cột, ta được đúng các giá trị mà vòng lặp tính ra, chỉ khác là phép tính được tổ chức để chạy nhanh hơn.

## 12. Tóm tắt kiến thức

- Xếp $m$ mẫu thành các cột của $X$, kích thước $(n_x, m)$.
- Lan truyền tiến của mạng một lớp ẩn gồm bốn phương trình tính $Z^{[1]}, A^{[1]}, Z^{[2]}, A^{[2]}$.
- Trong $Z$ và $A$, chiều ngang là các mẫu, chiều dọc là các đơn vị của lớp.
- Công thức chung cho mọi lớp là $Z^{[l]} = W^{[l]}A^{[l-1]} + b^{[l]}$, sau đó áp dụng hàm kích hoạt.
- $W$ và $b$ không phụ thuộc số mẫu. $b$ được cộng vào mọi cột nhờ broadcasting.
- Vector hóa giúp tính nhanh hơn và mã gọn hơn, nhưng không tự làm giảm bộ nhớ cần dùng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu.
- Nên đọc thêm: phép nhân ma trận theo cột trong đại số tuyến tính; quy tắc broadcasting trong tài liệu NumPy; mini-batch gradient descent.

## 14. Bài học tiếp theo

Tiếp theo: [Hàm kích hoạt](./03-ham-kich-hoat.md). Đến đây mọi lớp đều dùng sigmoid, và bài tiếp theo cho thấy bạn có những lựa chọn nào khác cho $g^{[l]}$ cùng lý do nên chọn chúng.
