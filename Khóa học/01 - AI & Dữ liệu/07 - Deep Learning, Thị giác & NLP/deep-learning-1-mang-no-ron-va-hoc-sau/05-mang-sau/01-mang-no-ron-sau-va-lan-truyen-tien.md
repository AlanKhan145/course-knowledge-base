---
id: "dl1--18"
title: "Mạng nơ-ron sâu và lan truyền tiến"
description: "Sau bài này bạn biết ký hiệu mạng L lớp, tự tính được lan truyền tiến cho một hoặc nhiều mẫu và kiểm tra được kích thước mọi ma trận."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "mang-sau", "lan-truyen-tien", "kich-thuoc-ma-tran"]
objectives:
  - "Phân biệt mô hình nông với mô hình sâu và đếm đúng số lớp của một mạng"
  - "Viết được công thức lan truyền tiến tổng quát cho mạng L lớp, cho một mẫu và cho m mẫu"
  - "Xác định kích thước của W, b, Z, A và các đạo hàm tương ứng ở mọi lớp"
  - "Cài đặt lan truyền tiến bằng NumPy với một vòng lặp qua các lớp"
prerequisites:
  - "Bài trước: Ôn tập: Mạng nơ-ron một lớp ẩn"
assessment: true
---

# Mạng nơ-ron sâu và lan truyền tiến

> [!SUMMARY] Tóm tắt nhanh
> Mạng sâu là mạng một lớp ẩn được xếp chồng thêm nhiều lớp, mỗi lớp lặp lại cùng hai phép tính. Nắm được ký hiệu và kích thước ma trận, bạn viết được lan truyền tiến cho mạng có số lớp bất kỳ.

## 1. Tổng quan

Với mạng một lớp ẩn, bạn đã tính đầu ra qua hai bước: một lần cho lớp ẩn, một lần cho lớp đầu ra. Mạng nơ-ron sâu chỉ kéo dài chuỗi bước đó ra nhiều lớp hơn. Cái khó không nằm ở toán mới mà ở việc giữ cho ký hiệu và kích thước ma trận không bị lẫn. Bài này mở đầu phần mạng nơ-ron sâu, đặt nền ký hiệu cho lan truyền ngược và cho dự án tự xây mạng bằng NumPy.

## 2. Mục tiêu học tập

- [ ] Phân biệt mô hình nông với mô hình sâu và đếm đúng số lớp của một mạng
- [ ] Viết được công thức lan truyền tiến tổng quát cho mạng L lớp, cho một mẫu và cho m mẫu
- [ ] Xác định kích thước của W, b, Z, A và các đạo hàm tương ứng ở mọi lớp
- [ ] Cài đặt lan truyền tiến bằng NumPy với một vòng lặp qua các lớp

## 3. Kiến thức cần chuẩn bị

Bài trước: [Ôn tập: Mạng nơ-ron một lớp ẩn](../04-mang-nong/06-on-tap-mang-no-ron-mot-lop-an.md).

Hai điều cần nhớ:

- Mỗi lớp làm hai việc: tính tổ hợp tuyến tính $z = Wa + b$, rồi đưa qua **activation function** (hàm kích hoạt) để được $a = g(z)$.
- Khi có nhiều mẫu, ta xếp mỗi mẫu thành một cột của ma trận $X$.

## 4. Thử đoán trước

1. Một mạng có lớp đầu vào, 5 lớp ẩn và lớp đầu ra được gọi là mạng mấy lớp?
2. Lớp trước có 4 nơ-ron, lớp hiện tại có 3 nơ-ron. Ma trận trọng số của lớp hiện tại có bao nhiêu hàng, bao nhiêu cột?
3. Khi số mẫu huấn luyện tăng gấp đôi, số tham số của mạng có thay đổi không?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình nông và mô hình sâu

**Hồi quy logistic** là một mô hình **shallow** (nông): dữ liệu vào đi thẳng tới đầu ra, không có lớp ẩn nào. **Deep neural network** (mạng nơ-ron sâu) có nhiều lớp ẩn nằm giữa đầu vào và đầu ra.

| Tiêu chí | Mô hình nông | Mô hình sâu |
|---|---|---|
| Số lớp ẩn | Không có hoặc rất ít | Nhiều, thường từ 2 trở lên |
| Ví dụ | Hồi quy logistic, mạng một lớp ẩn | Mạng nhiều lớp ẩn, CNN, RNN và các biến thể |
| Khả năng biểu diễn | Hợp với quan hệ đơn giản | Hợp với quan hệ phức tạp, nhiều tầng trừu tượng |

Trong bảng, **CNN** là mạng nơ-ron tích chập, **RNN** là mạng nơ-ron hồi tiếp. "Nông" và "sâu" chỉ là khái niệm tương đối, không có ranh giới cố định. Quy ước thường gặp là từ 2 lớp ẩn trở lên thì gọi là sâu.

### 5.2. Cách đếm số lớp

Khi đếm lớp, **không tính lớp đầu vào**, nhưng tính tất cả lớp ẩn và lớp đầu ra.

| Số lớp ẩn | Gọi là |
|---|---|
| 0 (hồi quy logistic) | Mạng 1 lớp |
| 1 | Mạng 2 lớp |
| 2 | Mạng 3 lớp |
| 5 | Mạng 6 lớp |

### 5.3. Ký hiệu cho mạng L lớp

- $L$: tổng số lớp của mạng.
- $n^{[l]}$: số nơ-ron của lớp $l$. Lớp đầu vào là lớp 0, nên $n^{[0]} = n_x$, tức số đặc trưng đầu vào. Lớp ẩn thứ nhất, thứ hai, thứ ba có $n^{[1]}, n^{[2]}, n^{[3]}$ nơ-ron. Lớp đầu ra có $n^{[L]}$ nơ-ron.
- $W^{[l]}$ và $b^{[l]}$: ma trận trọng số và **bias** (hệ số bù) của lớp $l$.
- $z^{[l]}$: tổng có trọng số, tính trước khi áp dụng hàm kích hoạt.
- $a^{[l]} = g^{[l]}(z^{[l]})$: **activation** (giá trị kích hoạt) của lớp $l$. Hàm $g^{[l]}$ có thể là sigmoid, tanh, ReLU và có thể khác nhau giữa các lớp.

Hai đầu mút có tên riêng: $a^{[0]} = x$ là đầu vào và $a^{[L]} = \hat{y}$ là dự đoán của mạng.

Ví dụ minh họa: một mạng 4 lớp có số nơ-ron lần lượt là 2, 3, 5, 2, 1.

```mermaid
flowchart LR
    A0["Đầu vào - 2 đặc trưng"] --> A1["Lớp 1 ẩn - 3 nơ-ron"]
    A1 --> A2["Lớp 2 ẩn - 5 nơ-ron"]
    A2 --> A3["Lớp 3 ẩn - 2 nơ-ron"]
    A3 --> A4["Lớp 4 đầu ra - 1 nơ-ron"]
```

Ở đây $L = 4$, $n^{[0]} = 2$, $n^{[1]} = 3$, $n^{[2]} = 5$, $n^{[3]} = 2$ và $n^{[4]} = 1$.

### 5.4. Lan truyền tiến cho một mẫu

**Forward propagation** (lan truyền tiến, còn gọi là lan truyền xuôi) là quá trình tính từ đầu vào ra dự đoán, lần lượt từng lớp.

Lớp 1 nhận đầu vào $x$:

$$z^{[1]} = W^{[1]}x + b^{[1]}, \quad a^{[1]} = g^{[1]}(z^{[1]})$$

Lớp 2 nhận đầu ra của lớp 1:

$$z^{[2]} = W^{[2]}a^{[1]} + b^{[2]}, \quad a^{[2]} = g^{[2]}(z^{[2]})$$

Cứ thế đến lớp cuối. Với mạng 4 lớp:

$$z^{[4]} = W^{[4]}a^{[3]} + b^{[4]}, \quad \hat{y} = a^{[4]} = g^{[4]}(z^{[4]})$$

Vì $x$ chính là $a^{[0]}$, mọi lớp đều dùng chung một cặp công thức:

$$z^{[l]} = W^{[l]}a^{[l-1]} + b^{[l]}, \quad a^{[l]} = g^{[l]}(z^{[l]})$$

### 5.5. Vector hóa trên toàn bộ tập huấn luyện

Thay vì chạy từng mẫu, ta xử lý cả $m$ mẫu một lúc. Xếp các mẫu thành cột của $X$, và đặt $A^{[0]} = X$. Khi đó:

$$Z^{[l]} = W^{[l]}A^{[l-1]} + b^{[l]}, \quad A^{[l]} = g^{[l]}(Z^{[l]})$$

Với mạng 4 lớp, ta tính $Z^{[1]} = W^{[1]}X + b^{[1]}$, rồi $A^{[1]}$, rồi $Z^{[2]}$, cho đến $\hat{Y} = A^{[4]}$. Mỗi cột của $\hat{Y}$ là dự đoán cho mẫu ở cột tương ứng của $X$. Công thức gần như giữ nguyên, chỉ chữ thường đổi thành chữ hoa.

### 5.6. Kích thước của các ma trận

| Đại lượng | Một mẫu | m mẫu |
|---|---|---|
| $W^{[l]}$ và $dW^{[l]}$ | $(n^{[l]}, n^{[l-1]})$ | $(n^{[l]}, n^{[l-1]})$ |
| $b^{[l]}$ và $db^{[l]}$ | $(n^{[l]}, 1)$ | $(n^{[l]}, 1)$ |
| $z^{[l]}, a^{[l]}$ và đạo hàm của chúng | $(n^{[l]}, 1)$ | $(n^{[l]}, m)$ |
| Đầu vào $x$ hoặc $X$ | $(n^{[0]}, 1)$ | $(n^{[0]}, m)$ |

Khi có $m$ mẫu, $b^{[l]}$ vẫn được lưu với hình $(n^{[l]}, 1)$. **Broadcasting** của NumPy tự lặp cột này thành $(n^{[l]}, m)$ lúc cộng.

Ví dụ với lớp 1 có 3 nơ-ron và đầu vào 2 đặc trưng: $W^{[1]}$ là $(3, 2)$, $b^{[1]}$ là $(3, 1)$. Với một mẫu, $x$ là $(2, 1)$ nên $z^{[1]}$ là $(3, 1)$. Với $m$ mẫu, $X$ là $(2, m)$ nên $Z^{[1]}$ là $(3, m)$.

### 5.7. Cài đặt bằng vòng lặp qua các lớp

```python
import numpy as np

def relu(z):
    return np.maximum(0, z)

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

def forward(X, W, b):
    L = len(W)          # W và b là dict có khóa 1, 2, đến L
    A = X               # A^[0] = X
    for l in range(1, L + 1):
        Z = np.dot(W[l], A) + b[l]
        g = sigmoid if l == L else relu
        A = g(Z)
    return A            # Y_hat = A^[L]

layer_dims = [2, 3, 5, 2, 1]
rng = np.random.default_rng(1)
W, b = {}, {}
for l in range(1, len(layer_dims)):
    W[l] = rng.standard_normal((layer_dims[l], layer_dims[l - 1])) * 0.01
    b[l] = np.zeros((layer_dims[l], 1))

X = rng.standard_normal((2, 6))   # 6 mẫu giả lập
Y_hat = forward(X, W, b)
print(Y_hat.shape)                # (1, 6)
```

Hàm này giả định lớp ẩn dùng ReLU và lớp đầu ra dùng sigmoid, phù hợp với phân loại nhị phân.

## 6. Giải thích chi tiết

### Vì sao cần độ sâu

Mạng sâu có thể học những hàm phức tạp mà mô hình nông khó học được. Lý do trực giác: mỗi lớp xây trên kết quả của lớp trước, nên càng sâu thì mạng càng có khả năng tạo ra biểu diễn trừu tượng. Giả sử bài toán nhận diện khuôn mặt: lớp đầu có thể phản ứng với cạnh, lớp sau ghép cạnh thành mắt và mũi, lớp sau nữa ghép chúng thành khuôn mặt. Đây là hình dung để hiểu, không phải quy tắc mà mạng nào cũng tuân theo.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học viết rằng mạng sâu học được các hàm mà mô hình nông không thể học. Nói chính xác hơn: điều đó đúng với hồi quy logistic, nhưng mạng một lớp ẩn đủ rộng vẫn có thể xấp xỉ mọi hàm liên tục trên miền bị chặn. Lợi thế của độ sâu là nhiều hàm được biểu diễn với ít nơ-ron hơn hẳn. Tương tự, sâu hơn làm tăng khả năng biểu diễn, nhưng không bảo đảm kết quả tốt hơn.

### Chọn độ sâu thế nào

Không thể biết trước độ sâu tối ưu cho một bài toán, nên phải thử. Số lớp ẩn là một **hyperparameter** (siêu tham số): bạn chọn nó, mạng không tự học ra. Quy trình hợp lý:

1. Thử hồi quy logistic để xem mô hình đơn giản có giải quyết được không.
2. Thử mạng một lớp ẩn.
3. Tăng dần số lớp ẩn, thử nhiều giá trị khác nhau.
4. So sánh trên **development set** (tập phát triển, hay tập kiểm định) và chọn mô hình tốt nhất.

> [!TIP] Bắt đầu đơn giản
> Mô hình đơn giản chạy đầu tiên cho bạn một mốc so sánh. Nếu mạng 5 lớp không hơn hồi quy logistic trên tập phát triển, có thể vấn đề nằm ở dữ liệu hoặc ở cách huấn luyện, chứ thêm lớp chưa chắc giúp được.

### Vì sao vòng lặp qua lớp là chấp nhận được

Ta thường tránh vòng `for` khi lập trình mạng nơ-ron, vì phép toán ma trận của NumPy nhanh hơn nhiều so với lặp trong Python. Vòng lặp qua $m$ mẫu bỏ được, vì các mẫu độc lập với nhau. Vòng lặp qua các lớp thì không: muốn tính $A^{[2]}$ phải có $A^{[1]}$ trước. Số lớp lại nhỏ so với số mẫu, nên vòng lặp này không đáng lo.

> [!WARNING] Nhân ma trận
> Trong công thức, $W^{[l]}A^{[l-1]}$ là phép nhân ma trận. Trong NumPy phải viết `np.dot(W, A)` hoặc `W @ A`. Toán tử `*` nhân từng phần tử, có thể báo lỗi kích thước, hoặc tệ hơn là broadcasting âm thầm cho ra kết quả sai.

### Kiểm tra kích thước để bắt lỗi

Phép nhân $W^{[l]}A^{[l-1]}$ chỉ hợp lệ khi số cột của $W^{[l]}$ bằng số hàng của $A^{[l-1]}$, tức $n^{[l-1]}$. Kết quả có số hàng bằng số hàng của $W^{[l]}$, tức $n^{[l]}$. Viết kích thước ra giấy trước khi viết mã giúp:

- Tránh lỗi lệch kích thước khi chạy.
- Phát hiện sai sót trong cả lan truyền tiến lẫn lan truyền ngược, vì $dW^{[l]}$, $db^{[l]}$, $dZ^{[l]}$, $dA^{[l]}$ phải cùng hình với $W^{[l]}$, $b^{[l]}$, $Z^{[l]}$, $A^{[l]}$.
- Hạn chế nhầm lẫn khi chuyển từ một mẫu sang nhiều mẫu.

Trong mã, một dòng như `assert Z.shape == (W[l].shape[0], X.shape[1])` là cách kiểm tra rẻ và hiệu quả. Lưu ý rằng kích thước đúng chưa chứng minh công thức đúng, nó chỉ loại được một nhóm lỗi.

## 7. Ví dụ minh họa

Giả sử có mạng 3 lớp với $n^{[0]} = 2$, $n^{[1]} = 3$, $n^{[2]} = 2$, $n^{[3]} = 1$. Lớp 1 và 2 dùng ReLU, lớp 3 dùng sigmoid. Ta đưa vào $m = 2$ mẫu cùng lúc. Các số dưới đây được tính tay.

$$X = \begin{bmatrix} 1 & 2 \\ 3 & 0 \end{bmatrix}$$

Cột thứ nhất là mẫu 1, cột thứ hai là mẫu 2.

**Bước 1: lớp 1.** $W^{[1]}$ phải là $(3, 2)$, $b^{[1]}$ là $(3, 1)$.

$$W^{[1]} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & -1 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} 0 \\ -1 \\ 0 \end{bmatrix}$$

$$Z^{[1]} = \begin{bmatrix} 1 & 2 \\ 2 & -1 \\ -2 & 2 \end{bmatrix}, \quad A^{[1]} = \begin{bmatrix} 1 & 2 \\ 2 & 0 \\ 0 & 2 \end{bmatrix}$$

ReLU đổi mọi số âm thành 0. Kích thước $(3, 2)$ đúng bằng $(n^{[1]}, m)$.

**Bước 2: lớp 2.** Đầu vào của lớp này là $A^{[1]}$, không phải $X$.

$$W^{[2]} = \begin{bmatrix} 1 & 1 & 0 \\ 0 & -1 & 1 \end{bmatrix}, \quad b^{[2]} = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$$

$$Z^{[2]} = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix}, \quad A^{[2]} = \begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}$$

**Bước 3: lớp đầu ra.** Chọn $W^{[3]} = \begin{bmatrix} 1 & -1 \end{bmatrix}$ và $b^{[3]} = 0$.

$$Z^{[3]} = \begin{bmatrix} 2 & -2 \end{bmatrix}, \quad \hat{Y} = \sigma(Z^{[3]}) \approx \begin{bmatrix} 0.881 & 0.119 \end{bmatrix}$$

Nếu ngưỡng phân loại là 0.5, mẫu 1 được gán nhãn 1 và mẫu 2 được gán nhãn 0. Qua cả ba lớp, số cột luôn là 2 vì có 2 mẫu; chỉ số hàng thay đổi theo số nơ-ron.

## 8. Thực hành

**Đề bài.** Cho mạng có số nơ-ron các lớp là 3, 4, 2, 1 (số đầu là đầu vào) và $m = 10$ mẫu.

- [ ] Cho biết $L$ và số lớp ẩn
- [ ] Ghi kích thước của $W^{[l]}$, $b^{[l]}$, $Z^{[l]}$, $A^{[l]}$ ở mỗi lớp
- [ ] Tính tổng số tham số của mạng
- [ ] Viết mã NumPy lan truyền tiến và dùng `assert` kiểm tra kích thước sau mỗi lớp

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mạng có $L = 3$ lớp, trong đó 2 lớp ẩn.

| Lớp | W | b | Z và A | Số tham số |
|---|---|---|---|---|
| 1 | (4, 3) | (4, 1) | (4, 10) | 12 + 4 = 16 |
| 2 | (2, 4) | (2, 1) | (2, 10) | 8 + 2 = 10 |
| 3 | (1, 2) | (1, 1) | (1, 10) | 2 + 1 = 3 |

Tổng cộng 29 tham số (tính tay). Con số này không phụ thuộc $m$.

```python
import numpy as np

dims = [3, 4, 2, 1]
m = 10
rng = np.random.default_rng(0)
A = rng.standard_normal((dims[0], m))

for l in range(1, len(dims)):
    W = rng.standard_normal((dims[l], dims[l - 1])) * 0.01
    b = np.zeros((dims[l], 1))
    Z = W @ A + b
    if l == len(dims) - 1:
        A = 1 / (1 + np.exp(-Z))
    else:
        A = np.maximum(0, Z)
    assert Z.shape == (dims[l], m)
    assert A.shape == Z.shape
    print(l, W.shape, b.shape, A.shape)
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm số lớp với số cột nơ-ron vẽ trên sơ đồ** — lớp đầu vào là lớp 0 và không được tính vào $L$.
- **Nhầm $W^{[l]}$ hình $(n^{[l]}, n^{[l-1]})$ với $(n^{[l-1]}, n^{[l]})$** — nhớ rằng số hàng ứng với lớp đang tính, số cột ứng với lớp đưa dữ liệu vào.
- **Nhầm $X$ với đầu vào của mọi lớp** — chỉ lớp 1 nhận $X$; lớp $l$ nhận $A^{[l-1]}$.
- **Nhầm $b^{[l]}$ cần có $m$ cột** — tham số không phụ thuộc số mẫu; $b^{[l]}$ giữ hình $(n^{[l]}, 1)$ và được broadcasting khi cộng.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Một mạng "sâu" khác hồi quy logistic ở điểm nào, và cách đếm lớp ra sao?
2. Vì sao chỉ cần một cặp công thức để tính mọi lớp của mạng?
3. Làm sao suy ra kích thước của $W^{[l]}$ từ phép nhân ma trận mà không cần học thuộc?
4. Vì sao bỏ được vòng lặp qua mẫu nhưng không bỏ được vòng lặp qua lớp?

## 11. Câu hỏi ôn tập

### Câu 1

Một mạng nơ-ron gồm lớp đầu vào, 4 lớp ẩn và 1 lớp đầu ra. Giá trị L của mạng là bao nhiêu?

A. 4, vì chỉ đếm các lớp ẩn  
B. 5, vì đếm lớp ẩn và lớp đầu ra  
C. 6, vì đếm cả đầu vào và đầu ra  
D. 3, vì không đếm hai lớp ẩn ở hai đầu  

**Đáp án:** B. **Giải thích:** L gồm 4 lớp ẩn và 1 lớp đầu ra, bằng 5. A bỏ sót lớp đầu ra, C tính thừa lớp đầu vào, D không theo quy tắc đếm nào.

### Câu 2

Một mạng có số nơ-ron lần lượt là 5 (đầu vào), 4, 3, 1. Ma trận trọng số của lớp 2 có kích thước nào?

A. (4, 3)  
B. (3, 5)  
C. (3, 4)  
D. (4, 5)  

**Đáp án:** C. **Giải thích:** Trọng số lớp 2 có số hàng bằng số nơ-ron lớp 2 là 3 và số cột bằng số nơ-ron lớp 1 là 4. A đảo hàng với cột, B lấy số cột từ lớp đầu vào, D là kích thước của trọng số lớp 1.

### Câu 3

Đầu vào có 6 đặc trưng, lớp 1 có 4 nơ-ron, tập huấn luyện có 100 mẫu xếp theo cột. Kích thước của ma trận Z và vector bias b ở lớp 1 là gì?

A. Z là (4, 100), b là (4, 1)  
B. Z là (100, 4), b là (4, 100)  
C. Z là (4, 100), b là (6, 1)  
D. Z là (6, 100), b là (4, 1)  

**Đáp án:** A. **Giải thích:** Z có mỗi hàng ứng với một nơ-ron và mỗi cột ứng với một mẫu, còn b có một phần tử cho mỗi nơ-ron. B đảo chiều Z và gắn b với số mẫu, C lấy kích thước b theo số đặc trưng, D lấy số hàng của Z theo đầu vào.

### Câu 4

Những phát biểu nào đúng về mạng nơ-ron L lớp? (chọn nhiều)

A. Giá trị kích hoạt của lớp 0 chính là tổng có trọng số của lớp 1  
B. Khi vector hóa, kích hoạt của lớp 0 là ma trận đầu vào X  
C. Đạo hàm của trọng số mỗi lớp cùng kích thước với trọng số lớp đó  
D. Broadcasting cho phép tính mọi lớp cùng lúc mà không cần tính lần lượt  

**Đáp án:** B, C. **Giải thích:** Lớp 0 là đầu vào nên kích hoạt của nó là X, và mỗi đạo hàm có cùng hình với đại lượng tương ứng để cập nhật được. A sai vì tổng có trọng số của lớp 1 được tính từ đầu vào qua trọng số và bias. D sai vì lớp sau phụ thuộc kết quả lớp trước, còn broadcasting chỉ tự mở rộng kích thước mảng.

### Câu 5

Đúng hay sai: Khi huấn luyện với m mẫu, ma trận trọng số của mỗi lớp phải có m cột để chứa trọng số cho từng mẫu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mọi mẫu dùng chung một bộ trọng số. Số cột của ma trận trọng số bằng số nơ-ron của lớp liền trước, không liên quan đến m.

### Câu 6

Giả sử bạn bắt đầu một bài toán phân loại mới và chưa biết mạng cần sâu bao nhiêu. Cách làm nào hợp lý nhất?

A. Chọn ngay mạng sâu nhất mà máy chạy được, rồi bớt lớp nếu huấn luyện quá chậm  
B. Cố định đúng 2 lớp ẩn cho mọi bài toán, vì đó là ranh giới để gọi là mạng sâu  
C. Thử nhiều độ sâu và chọn mô hình có chi phí thấp nhất trên chính tập huấn luyện  
D. Thử mô hình đơn giản trước, tăng dần lớp ẩn và so sánh trên tập phát triển  

**Đáp án:** D. **Giải thích:** Độ sâu là siêu tham số, nên cần một mốc đơn giản rồi thử dần và đánh giá trên dữ liệu không dùng để huấn luyện. A tốn công và không có mốc so sánh, B nhầm quy ước gọi tên thành quy tắc thiết kế, C dễ chọn phải mô hình quá khớp.

### Câu 7

Giả sử bạn An viết mã cho mạng có lớp 1 gồm 4 nơ-ron, lớp 2 gồm 3 nơ-ron, và khởi tạo trọng số lớp 2 với kích thước (4, 3). Phép np.dot giữa trọng số này và kích hoạt lớp 1 kích thước (4, 50) báo lỗi. Cách sửa đúng là gì?

A. Khởi tạo trọng số lớp 2 với kích thước (3, 4)  
B. Chuyển vị kích hoạt lớp 1 thành kích thước (50, 4)  
C. Thay np.dot bằng phép nhân từng phần tử giữa hai mảng  
D. Khởi tạo trọng số lớp 2 với kích thước (3, 50)  

**Đáp án:** A. **Giải thích:** Trọng số lớp 2 phải có 3 hàng và 4 cột, khi đó kết quả có kích thước (3, 50). B làm số cột 3 vẫn không khớp với 50 hàng, C không phải công thức của lan truyền tiến, D gắn kích thước trọng số với số mẫu.

### Câu 8

Câu tự luận ngắn: Vì sao khi lan truyền tiến ta bỏ được vòng lặp qua các mẫu nhưng vẫn cần vòng lặp qua các lớp?

**Đáp án:** Các mẫu được tính độc lập với nhau bằng cùng một bộ tham số, nên có thể ghép thành cột của một ma trận và tính trong một phép nhân. Các lớp thì phụ thuộc tuần tự, vì đầu vào của lớp sau là kích hoạt của lớp trước, nên phải tính xong lớp trước mới tính được lớp sau.

## 12. Tóm tắt kiến thức

- Hồi quy logistic là mô hình nông; mạng từ 2 lớp ẩn trở lên thường được gọi là sâu, dù ranh giới chỉ tương đối.
- Số lớp $L$ gồm các lớp ẩn và lớp đầu ra, không gồm lớp đầu vào.
- Mọi lớp dùng chung cặp công thức $Z^{[l]} = W^{[l]}A^{[l-1]} + b^{[l]}$ và $A^{[l]} = g^{[l]}(Z^{[l]})$, với $A^{[0]} = X$ và $A^{[L]} = \hat{Y}$.
- $W^{[l]}$ có hình $(n^{[l]}, n^{[l-1]})$, $b^{[l]}$ có hình $(n^{[l]}, 1)$, còn $Z^{[l]}$ và $A^{[l]}$ có hình $(n^{[l]}, m)$; đạo hàm cùng hình với đại lượng tương ứng.
- Vòng lặp qua các lớp là cần thiết; vòng lặp qua các mẫu thì được thay bằng phép toán ma trận.
- Độ sâu là siêu tham số, chọn bằng thử nghiệm trên tập phát triển.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu, phần mạng nơ-ron sâu.
- Nên tự đọc thêm: khái niệm forward propagation, broadcasting trong tài liệu NumPy, định lý xấp xỉ phổ quát (universal approximation theorem), sách Deep Learning của Ian Goodfellow, Yoshua Bengio và Aaron Courville.

## 14. Bài học tiếp theo

Tiếp tục với [Vì sao cần mạng sâu và các khối xây dựng](./02-vi-sao-can-mang-sau-va-cac-khoi-xay-dung.md) để hiểu rõ hơn lợi ích của độ sâu và cách ghép lan truyền tiến với lan truyền ngược thành từng khối cho mỗi lớp.
