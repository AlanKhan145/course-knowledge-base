---
id: "dl1--08"
title: "Vector hóa: bỏ vòng lặp for"
description: "Sau bài này bạn viết được một bước gradient descent cho hồi quy logistic bằng NumPy mà không lặp qua từng đặc trưng hay từng mẫu."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "vector-hoa", "numpy", "hoi-quy-logistic", "gradient-descent"]
objectives:
  - "Giải thích vector hóa là gì và vì sao nó chạy nhanh hơn vòng lặp for trong Python"
  - "So sánh cách CPU và GPU khai thác tính toán song song"
  - "Chuyển đoạn mã tính z, dw, db dùng vòng lặp thành phép toán NumPy đúng kích thước"
  - "Vận dụng công thức vector hóa để thực hiện một bước gradient descent cho hồi quy logistic"
prerequisites:
  - "Bài trước: Ôn tập: Hồi quy logistic như một mạng nơ-ron"
assessment: true
---

# Vector hóa: bỏ vòng lặp for

> [!SUMMARY] Tóm tắt nhanh
> Vector hóa thay các vòng lặp tường minh bằng phép toán trên vector và ma trận. Nhờ đó mã ngắn hơn và chạy nhanh hơn nhiều khi dữ liệu lớn, điều gần như bắt buộc trong học sâu.

## 1. Tổng quan

Hồi quy logistic cần tính $z$, dự đoán và gradient cho rất nhiều đặc trưng và rất nhiều mẫu. Cách viết tự nhiên nhất là dùng vòng lặp for, nhưng trong Python cách này chậm thấy rõ khi dữ liệu lớn. Vector hóa giải quyết việc đó bằng cách giao cả khối dữ liệu cho thư viện tính toán như NumPy. Bài này mở đầu phần vector hóa với Python: đi từ một phép tích vô hướng đến toàn bộ một bước gradient descent. Kỹ thuật này sẽ được dùng lại khi xây mạng nơ-ron nhiều lớp.

## 2. Mục tiêu học tập

- [ ] Giải thích vector hóa là gì và vì sao nó chạy nhanh hơn vòng lặp for trong Python.
- [ ] So sánh cách CPU và GPU khai thác tính toán song song.
- [ ] Chuyển đoạn mã tính $z$, $dw$, $db$ dùng vòng lặp thành phép toán NumPy đúng kích thước.
- [ ] Vận dụng công thức vector hóa để thực hiện một bước gradient descent cho hồi quy logistic.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Ôn tập: Hồi quy logistic như một mạng nơ-ron](../02-hoi-quy-logistic/04-on-tap-hoi-quy-logistic-nhu-mot-mang-no-ron.md).

Hai điều cần nhớ:

- **Lan truyền xuôi** của một mẫu: $z = w^T x + b$, rồi $a = \sigma(z) = \dfrac{1}{1+e^{-z}}$.
- **Gradient** với hàm mất mát cross-entropy: $dz = a - y$, sau đó $dw$ là trung bình của $x \cdot dz$ và $db$ là trung bình của $dz$ trên các mẫu.

Ký hiệu trong bài: $n_x$ là số đặc trưng, $m$ là số mẫu, $X$ có hình $(n_x, m)$ với mỗi cột là một mẫu.

## 4. Thử đoán trước

1. Nhân hai vector một triệu phần tử bằng vòng lặp for và bằng một lệnh NumPy: hai cách có cho cùng kết quả không, và cách nào nhanh hơn?
2. Có 10.000 đặc trưng thì bạn có muốn khai báo 10.000 biến `dw1`, `dw2`, và cứ thế tiếp tục không?
3. Khi đã vector hóa, còn vòng lặp nào không thể bỏ khi huấn luyện mô hình?

## 5. Kiến thức cốt lõi

### 5.1. Vector hóa là gì

**Vectorization** (vector hóa) là kỹ thuật tối ưu trong lập trình: loại bỏ các **explicit for loop** (vòng lặp for tường minh, do bạn tự viết) bằng phép toán trên vector và ma trận.

Lợi ích chính:

- Ít vòng lặp for hơn, mã ngắn và dễ đối chiếu với công thức toán.
- Tận dụng được khả năng tính toán song song của phần cứng.
- Giảm thời gian thực thi, nhất là với tập dữ liệu lớn.

Trong học sâu, dữ liệu thường lớn và thuật toán phải chạy đi chạy lại nhiều lần. Mã chạy nhanh nghĩa là bạn chờ ít hơn và thử được nhiều ý tưởng hơn trong cùng khoảng thời gian.

### 5.2. Ví dụ đầu tiên: tính z

Trong hồi quy logistic, $z = w^T x + b$, với $w$ và $x$ là hai vector cột dài $n_x$. Khi số đặc trưng lớn, hai vector này rất dài.

Cách không vector hóa thực hiện lần lượt từng phép nhân:

```python
import numpy as np

w = np.array([2.0, -1.0, 0.5])
x = np.array([1.0, 3.0, 4.0])
b = 1.0

z = 0.0
for i in range(len(x)):
    z += w[i] * x[i]
z += b
```

Cách vector hóa chỉ cần một dòng:

```python
z = np.dot(w, x) + b
```

**Dot product** (tích vô hướng) nhân từng cặp phần tử rồi cộng lại. Tính tay: $2 \cdot 1 + (-1) \cdot 3 + 0{,}5 \cdot 4 + 1 = 2$. Cả hai đoạn mã đều cho $z = 2$.

Ở đây `w` và `x` là mảng một chiều hình $(n_x,)$ nên `np.dot(w, x)` chạy được. Nếu cả hai là vector cột hình $(n_x, 1)$, bạn phải viết `np.dot(w.T, x)`.

### 5.3. CPU và GPU

| Tiêu chí | **CPU** (bộ xử lý trung tâm) | **GPU** (bộ xử lý đồ họa) |
|---|---|---|
| Cơ chế song song | Tập lệnh **SIMD** (Single Instruction Multiple Data: một lệnh xử lý nhiều dữ liệu) | Rất nhiều đơn vị tính toán cùng làm việc |
| Mức độ song song | Có, nhưng ở quy mô nhỏ hơn | Rất mạnh |
| Vai trò trong học sâu | Chạy tốt mã NumPy đã vector hóa | Được dùng rộng rãi để huấn luyện mạng lớn |

Vector hóa có ích trên cả hai. Bạn không cần GPU mới thấy khác biệt: NumPy chạy trên CPU và khai thác tốt phần cứng này.

### 5.4. Bỏ vòng lặp qua đặc trưng

Giả sử dữ liệu có hai đặc trưng. Cách viết đầu tiên giữ mỗi đạo hàm trong một biến riêng. Ở đoạn này, `X` được lưu theo kiểu mỗi hàng một mẫu, hình $(m, 2)$, và `dz` là mảng một chiều dài $m$:

```python
dw1 = 0
dw2 = 0
for i in range(m):
    dw1 += X[i][0] * dz[i]
    dw2 += X[i][1] * dz[i]
dw1 /= m
dw2 /= m
```

Với hai đặc trưng thì còn chịu được. Với $n_x$ đặc trưng, bạn cần $n_x$ biến và thêm một vòng lặp bên trong duyệt qua chúng. Tức là có hai vòng lặp lồng nhau: theo mẫu và theo đặc trưng.

Cách sửa là gom các đạo hàm vào một vector `dw`. Từ đây trở đi, `X` theo quy ước của khóa, hình $(n_x, m)$, và `dZ` có hình $(1, m)$:

```python
dw = np.zeros((n_x, 1))
for i in range(m):
    dw += X[:, [i]] * dZ[0, i]
dw /= m
```

Vòng lặp theo đặc trưng đã biến mất. Chỉ còn vòng lặp theo mẫu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu viết `X[i].T * dz[i]` hoặc `X[:, i] * dZ[i]` rồi cộng vào `dw` hình $(n_x, 1)$. Với NumPy, lát cắt một chiều có hình $(n_x,)$ và `.T` không đổi gì, nên phép cộng tại chỗ sẽ báo lỗi khi $n_x > 1$. Cách đúng là `X[:, [i]]` để giữ dạng cột, và `dZ[0, i]` vì `dZ` có hình $(1, m)$.

### 5.5. Bỏ luôn vòng lặp qua mẫu

Thay vì xử lý từng mẫu, ta xếp mọi giá trị thành ma trận hàng: $A = [a^{(1)}, \dots, a^{(m)}]$ chứa các dự đoán, $Y = [y^{(1)}, \dots, y^{(m)}]$ chứa các nhãn thật. Khi đó:

$$Z = w^T X + b, \quad A = \sigma(Z), \quad dZ = A - Y$$

$$dw = \frac{1}{m} X \, dZ^T, \quad db = \frac{1}{m} \sum_{i=1}^{m} dz^{(i)}$$

Trong NumPy:

```python
dZ = A - Y
dw = (1 / m) * np.dot(X, dZ.T)
db = (1 / m) * np.sum(dZ)
```

Cuối cùng cập nhật tham số với **learning rate** (tốc độ học) $\alpha$:

$$w := w - \alpha \, dw, \quad b := b - \alpha \, db$$

### 5.6. Toàn bộ một bước

```mermaid
flowchart TD
    A["Dữ liệu X và nhãn Y"] --> B["Tính Z từ w, X và b"]
    B --> C["Tính A bằng hàm sigmoid"]
    C --> D["Tính dZ bằng A trừ Y"]
    D --> E["Tính dw và db"]
    E --> F["Cập nhật w và b"]
    F -->|"Lặp nhiều lần"| B
```

## 6. Giải thích chi tiết

### Vì sao vòng lặp Python chậm

Mỗi vòng lặp Python phải làm nhiều việc phụ: lấy phần tử ra khỏi mảng, tạo đối tượng số, kiểm tra kiểu, rồi mới nhân và cộng. Một triệu vòng thì chi phí phụ này lặp lại một triệu lần.

Khi gọi `np.dot`, vòng lặp vẫn tồn tại nhưng nằm trong mã đã biên dịch của thư viện. Kiểu dữ liệu đã biết trước, dữ liệu nằm liền nhau trong bộ nhớ, và phần cứng có thể xử lý nhiều phần tử cùng lúc. Vector hóa không làm phép toán biến mất. Nó làm cho các phép toán được thực hiện hiệu quả hơn.

### Vì sao $X \, dZ^T$ cho ra dw

$X$ có hình $(n_x, m)$, mỗi cột là một mẫu $x^{(i)}$. $dZ^T$ là vector cột hình $(m, 1)$ chứa các $dz^{(i)}$. Theo quy tắc nhân ma trận với vector:

$$X \, dZ^T = x^{(1)} dz^{(1)} + x^{(2)} dz^{(2)} + \dots + x^{(m)} dz^{(m)}$$

Đó chính là tổng mà vòng lặp theo mẫu đã cộng dồn: mỗi mẫu đóng góp vào gradient với trọng số bằng sai lệch $dz^{(i)}$ của nó. Chia cho $m$ ta được $dw$ hình $(n_x, 1)$, cùng hình với $w$.

> [!TIP] Kiểm tra kích thước
> Trước khi viết mã, ghi hình của từng ma trận ra giấy. Tích $(n_x, m) \times (m, 1)$ cho $(n_x, 1)$. Trong mã, thêm `assert dw.shape == w.shape` để bắt lỗi sớm.

> [!WARNING] Dấu sao không phải tích ma trận
> Công thức toán $w^T X$ là tích ma trận, nên trong NumPy phải viết `np.dot(w.T, X)` hoặc `w.T @ X`. Toán tử `*` nhân theo từng phần tử. Viết `w.T * X` có thể báo lỗi, hoặc tệ hơn là chạy được nhưng cho kết quả sai hình.

### Vòng lặp nào còn lại

Đoạn mã huấn luyện hoàn chỉnh:

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

def train(X, Y, learning_rate=0.1, num_iterations=1000):
    n_x, m = X.shape
    w = np.zeros((n_x, 1))
    b = 0.0
    for _ in range(num_iterations):
        Z = np.dot(w.T, X) + b
        A = sigmoid(Z)
        dZ = A - Y
        dw = (1 / m) * np.dot(X, dZ.T)
        db = (1 / m) * np.sum(dZ)
        w = w - learning_rate * dw
        b = b - learning_rate * db
    return w, b
```

Vòng for theo số bước gradient descent vẫn còn. Bước sau dùng $w$ và $b$ do bước trước tạo ra, nên các bước phải chạy tuần tự. Điều đã bỏ được là vòng lặp qua từng mẫu và từng đặc trưng bên trong mỗi bước.

> [!NOTE] Giới hạn cần biết
> Vector hóa thường phải giữ cả ma trận trong bộ nhớ. Với dữ liệu quá lớn so với bộ nhớ của máy, người ta chia dữ liệu thành từng lô nhỏ rồi vector hóa trong mỗi lô. Với vector rất ngắn, chênh lệch tốc độ cũng không đáng kể.

## 7. Ví dụ minh họa

### 7.1. Đo tốc độ hai cách

Đoạn mã sau nhân hai vector một triệu phần tử theo cả hai cách:

```python
import time
import numpy as np

A = np.random.rand(1_000_000)
B = np.random.rand(1_000_000)

tic = time.perf_counter()
C = np.dot(A, B)
toc = time.perf_counter()
print("Vectorized:", (toc - tic) * 1000, "ms")

C_manual = 0
tic = time.perf_counter()
for i in range(1_000_000):
    C_manual += A[i] * B[i]
toc = time.perf_counter()
print("For loop:", (toc - tic) * 1000, "ms")

print("Same result:", np.isclose(C, C_manual))
```

Hãy tự chạy và so sánh hai con số. Bạn sẽ thấy bản vector hóa nhanh hơn rõ rệt. Thời gian cụ thể phụ thuộc phiên bản thư viện và phần cứng. Dùng `np.isclose` thay cho `==` vì hai cách cộng số thực theo thứ tự khác nhau có thể lệch nhau ở những chữ số rất nhỏ.

### 7.2. Một bước gradient descent tính tay

Ví dụ minh họa: có 2 đặc trưng và 3 mẫu.

$$X = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 2 \end{bmatrix}, \quad Y = \begin{bmatrix} 1 & 0 & 1 \end{bmatrix}, \quad w = \begin{bmatrix} 0 \\ 0 \end{bmatrix}, \quad b = 0, \quad \alpha = 0{,}3$$

**Bước 1: lan truyền xuôi.** Vì $w$ và $b$ bằng 0 nên $Z = [0, 0, 0]$. Do $\sigma(0) = 0{,}5$, ta có $A = [0{,}5;\ 0{,}5;\ 0{,}5]$.

**Bước 2: sai lệch.** $dZ = A - Y = [-0{,}5;\ 0{,}5;\ -0{,}5]$. Dấu âm cho biết dự đoán đang thấp hơn nhãn.

**Bước 3: gradient.** Lấy từng hàng của $X$ nhân với $dZ$, vì mỗi hàng ứng với một đặc trưng và do đó một trọng số.

- $dw_1 = \dfrac{1 \cdot (-0{,}5) + 2 \cdot 0{,}5 + 0 \cdot (-0{,}5)}{3} = \dfrac{0{,}5}{3} \approx 0{,}167$
- $dw_2 = \dfrac{0 \cdot (-0{,}5) + 1 \cdot 0{,}5 + 2 \cdot (-0{,}5)}{3} = \dfrac{-0{,}5}{3} \approx -0{,}167$
- $db = \dfrac{-0{,}5 + 0{,}5 - 0{,}5}{3} \approx -0{,}167$

**Bước 4: cập nhật.** Đi ngược hướng gradient:

- $w_1 = 0 - 0{,}3 \cdot 0{,}167 \approx -0{,}05$
- $w_2 = 0 - 0{,}3 \cdot (-0{,}167) \approx 0{,}05$
- $b = 0 - 0{,}3 \cdot (-0{,}167) \approx 0{,}05$

Toàn bộ bước 3 tương ứng đúng một dòng `np.dot(X, dZ.T) / m` cho $dw$ và một dòng `np.sum(dZ) / m` cho $db$.

## 8. Thực hành

Cho dữ liệu 2 đặc trưng, 4 mẫu:

$$X = \begin{bmatrix} 2 & 0 & 1 & 1 \\ 1 & 1 & 0 & 2 \end{bmatrix}, \quad Y = \begin{bmatrix} 1 & 0 & 0 & 1 \end{bmatrix}$$

Khởi tạo $w = 0$, $b = 0$, chọn $\alpha = 0{,}4$. Hãy thực hiện một bước gradient descent.

- [ ] Tính tay $Z$, $A$, $dZ$.
- [ ] Tính tay $dw$, $db$ và giá trị mới của $w$, $b$.
- [ ] Viết mã NumPy không có vòng lặp nào và đối chiếu với kết quả tính tay.
- [ ] Ghi hình của `Z`, `dZ`, `dw` và kiểm tra bằng `assert`.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Tính tay:

- $Z = [0, 0, 0, 0]$ và $A = [0{,}5;\ 0{,}5;\ 0{,}5;\ 0{,}5]$.
- $dZ = [-0{,}5;\ 0{,}5;\ 0{,}5;\ -0{,}5]$.
- $dw_1 = (2 \cdot (-0{,}5) + 0 + 1 \cdot 0{,}5 + 1 \cdot (-0{,}5)) / 4 = -0{,}25$.
- $dw_2 = (1 \cdot (-0{,}5) + 1 \cdot 0{,}5 + 0 + 2 \cdot (-0{,}5)) / 4 = -0{,}25$.
- $db = 0 / 4 = 0$.
- Sau cập nhật: $w_1 = 0{,}1$, $w_2 = 0{,}1$, $b = 0$.

Mã:

```python
import numpy as np

X = np.array([[2, 0, 1, 1],
              [1, 1, 0, 2]], dtype=float)
Y = np.array([[1, 0, 0, 1]], dtype=float)
n_x, m = X.shape
w = np.zeros((n_x, 1))
b = 0.0
alpha = 0.4

Z = np.dot(w.T, X) + b
A = 1 / (1 + np.exp(-Z))
dZ = A - Y
dw = np.dot(X, dZ.T) / m
db = np.sum(dZ) / m
assert Z.shape == (1, m) and dZ.shape == (1, m)
assert dw.shape == w.shape

w = w - alpha * dw
b = b - alpha * db
print(w, b)
```

Dòng `Z = np.dot(w.T, X) + b` cộng số vô hướng `b` vào mọi phần tử. NumPy tự làm việc này nhờ broadcasting, chủ đề của bài kế tiếp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm `*` với `np.dot`** — `*` nhân từng phần tử; `np.dot` hoặc `@` tính tích vô hướng và tích ma trận.
- **Nhầm mảng hình `(n_x,)` với vector cột `(n_x, 1)`** — in `.shape` để kiểm tra; mảng một chiều không đổi khi lấy `.T`.
- **Nhầm quy ước hàng và cột của X** — trong khóa này mỗi cột là một mẫu. Nếu dữ liệu của bạn mỗi hàng một mẫu, hãy chuyển vị trước khi áp công thức.
- **Nhầm vector hóa với việc bỏ mọi vòng lặp** — vòng lặp qua mẫu và đặc trưng bỏ được; vòng lặp qua các bước gradient descent vẫn cần.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vector hóa là gì, giải thích cho một người chỉ mới biết vòng lặp for.
2. Vì sao `np.dot` nhanh hơn vòng lặp Python dù số phép nhân vẫn vậy.
3. Vì sao tích $X \, dZ^T$ thay được cho vòng lặp qua các mẫu.
4. Trong mã huấn luyện, vòng lặp nào còn lại và tại sao.

## 11. Câu hỏi ôn tập

### Câu 1

Mô tả nào đúng nhất về vector hóa?

A. Chia chương trình thành nhiều hàm nhỏ để mỗi hàm chỉ chứa một vòng lặp  
B. Thay vòng lặp tường minh bằng phép toán trên vector và ma trận  
C. Đổi mọi số thực sang số nguyên để mỗi phép nhân trong vòng lặp nhẹ hơn  
D. Lưu sẵn kết quả của từng vòng lặp để lần chạy sau không phải tính lại  

**Đáp án:** B. **Giải thích:** Vector hóa giao cả khối dữ liệu cho phép toán vector và ma trận. A chỉ là tổ chức lại mã, vòng lặp vẫn còn. C là thay đổi kiểu dữ liệu và làm sai kết quả với số thực. D là kỹ thuật ghi nhớ kết quả, không phải vector hóa.

### Câu 2

Cho X hình (n_x, m), mỗi cột là một mẫu, và dZ hình (1, m). Lệnh NumPy nào tính đúng dw của hồi quy logistic?

A. `dw = (1 / m) * np.dot(X.T, dZ)`  
B. `dw = (1 / m) * X * dZ.T`  
C. `dw = (1 / m) * np.dot(X, dZ.T)`  
D. `dw = (1 / m) * np.dot(dZ, X)`  

**Đáp án:** C. **Giải thích:** Tích (n_x, m) với (m, 1) cho ra (n_x, 1), đúng hình của w. A và D có kích thước không khớp trong trường hợp tổng quát. B dùng phép nhân từng phần tử chứ không phải tích ma trận, nên không cộng dồn theo các mẫu.

### Câu 3

Cho w = (1, -2, 3), x = (4, 1, 2) và b = -1. Giá trị của z, bằng tích vô hướng của w và x cộng b, là bao nhiêu?

A. 7  
B. 8  
C. 11  
D. 12  

**Đáp án:** A. **Giải thích:** $1 \cdot 4 + (-2) \cdot 1 + 3 \cdot 2 - 1 = 7$. B là kết quả khi quên cộng b. C và D đến từ việc bỏ dấu âm của trọng số thứ hai, có hoặc không cộng b.

### Câu 4

Những nhận định nào đúng về vector hóa và phần cứng? (chọn nhiều)

A. CPU có thể xử lý nhiều dữ liệu bằng một lệnh nhờ tập lệnh SIMD  
B. Chỉ GPU được lợi từ vector hóa, còn CPU vẫn luôn tính từng phần tử một  
C. GPU có khả năng tính toán song song mạnh nên được dùng rộng rãi trong học sâu  
D. Vector hóa rút mọi phép tích vô hướng về đúng một phép nhân số học duy nhất  

**Đáp án:** A, C. **Giải thích:** CPU song song hóa được qua SIMD, còn GPU song song ở quy mô lớn hơn. B sai vì NumPy trên CPU vẫn hưởng lợi. D sai vì số phép nhân về toán học không đổi, chỉ cách thực hiện hiệu quả hơn.

### Câu 5

Đúng hay sai: Khi đã vector hóa các phép tính trên mẫu và đặc trưng, việc huấn luyện hồi quy logistic qua nhiều bước gradient descent không còn cần vòng lặp nào.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Vẫn cần vòng lặp qua các bước gradient descent, vì mỗi bước dùng tham số do bước trước cập nhật.

### Câu 6

Giả sử bạn An khởi tạo `dw = np.zeros((n_x, 1))` với n_x lớn hơn 1, rồi trong vòng lặp viết `dw += X[:, i] * dZ[0, i]`, trong đó X có hình (n_x, m). Điều gì xảy ra?

A. Mã chạy đúng vì NumPy tự xem lát cắt `X[:, i]` là một vector cột  
B. Mã chạy được nhưng chỉ phần tử đầu tiên của `dw` được cập nhật  
C. Mã báo lỗi vì không thể nhân một mảng với một số vô hướng  
D. Mã báo lỗi vì kết quả hình (n_x, n_x) không ghi được vào `dw`  

**Đáp án:** D. **Giải thích:** `X[:, i]` có hình (n_x,). Cộng nó với mảng (n_x, 1) sẽ broadcast thành (n_x, n_x), và phép cộng tại chỗ không thể đổi hình của `dw`. A và B hiểu sai cách broadcast. C sai vì nhân mảng với số vô hướng là hợp lệ. Cách sửa là dùng `X[:, [i]]`.

### Câu 7

Câu tự luận: Vì sao tích của X (mỗi cột là một mẫu) với dZ chuyển vị, chia cho m, lại cho đúng gradient dw?

**Đáp án:** Tích ma trận này bằng tổng các cột của X, mỗi cột $x^{(i)}$ được nhân với sai lệch $dz^{(i)}$ của chính mẫu đó, tức là tổng gradient theo $w$ của từng mẫu. Chia tổng cho $m$ được gradient trung bình, có hình $(n_x, 1)$ giống $w$.

## 12. Tóm tắt kiến thức

- Vector hóa thay vòng lặp tường minh bằng phép toán vector và ma trận, giúp mã gọn và nhanh hơn trên dữ liệu lớn.
- CPU song song nhờ SIMD; GPU song song mạnh hơn và được dùng rộng rãi trong học sâu.
- Lan truyền xuôi: $Z = w^T X + b$, $A = \sigma(Z)$.
- Gradient: $dZ = A - Y$, $dw = \frac{1}{m} X \, dZ^T$, $db = \frac{1}{m} \sum dz^{(i)}$.
- Cập nhật $w$ và $b$ theo tốc độ học; vòng lặp qua các bước gradient descent vẫn giữ lại.
- Luôn kiểm tra hình của mảng, và phân biệt `*` với `np.dot`.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu.
- Nên tự đọc thêm: tài liệu NumPy về `numpy.dot`, phép nhân ma trận và broadcasting; khái niệm SIMD; khái niệm tính toán song song trên GPU.

## 14. Bài học tiếp theo

Học tiếp [Broadcasting và cách dùng NumPy an toàn](./02-broadcasting-va-cach-dung-numpy-an-toan.md) để hiểu vì sao NumPy cộng được các mảng khác hình, và cách tránh những lỗi âm thầm mà cơ chế này có thể gây ra.
