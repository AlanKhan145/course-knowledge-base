---
id: "dl1--11"
title: "Ôn tập: Vector hóa với Python"
description: "Sau bài này bạn viết được gradient descent cho hồi quy logistic ở dạng vector hóa, kiểm tra được hình dạng mảng NumPy và giải thích được hàm chi phí."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "vector-hoa", "numpy", "broadcasting", "hoi-quy-logistic"]
objectives:
  - "Giải thích vì sao vector hóa giúp mã chạy nhanh hơn vòng lặp for trên cả CPU và GPU"
  - "Vận dụng công thức vector hóa để tính dự đoán, gradient và cập nhật tham số của hồi quy logistic"
  - "Xác định hình dạng kết quả của phép broadcasting và phát hiện lỗi do mảng hạng 1"
  - "Giải thích cách suy ra hàm mất mát và hàm chi phí từ xác suất hợp lý cực đại"
prerequisites:
  - "Bài trước: Hàm chi phí hồi quy logistic và lời khuyên từ Pieter Abbeel"
assessment: true
---

# Ôn tập: Vector hóa với Python

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại ba kỹ năng của module: thay vòng lặp bằng phép toán trên mảng, dùng broadcasting an toàn và hiểu hàm chi phí của hồi quy logistic. Đây là nền để viết mạng nơ-ron nhiều lớp mà không bị chậm hay sai hình dạng.

## 1. Tổng quan

Module này bắt đầu từ một vấn đề thực tế. Công thức hồi quy logistic thì ngắn, nhưng nếu viết bằng vòng lặp `for` qua từng mẫu và từng đặc trưng, mã sẽ rất chậm khi dữ liệu lớn.

Lời giải gồm bốn phần:

- **Vector hóa**: tính trên cả vector, ma trận trong một lệnh.
- **Broadcasting**: cho phép tính giữa các mảng khác kích thước theo quy tắc rõ ràng.
- **Thói quen an toàn với NumPy**: tránh mảng hạng 1, kiểm tra `shape`.
- **Hàm chi phí**: vì sao nó có dạng logarit.

Ngoài ra có cuộc phỏng vấn Pieter Abbeel về **deep reinforcement learning** (DRL, học tăng cường sâu). Bài ôn này có bảng thuật ngữ, ba câu giải mẫu và bộ câu hỏi tự kiểm tra. Bạn nên tự trả lời trước khi đọc đáp án.

## 2. Mục tiêu học tập

- [ ] Giải thích được vì sao vector hóa nhanh hơn vòng lặp `for`
- [ ] Viết được một bước gradient descent vector hóa cho hồi quy logistic
- [ ] Dự đoán được hình dạng kết quả của phép broadcasting và sửa được lỗi mảng hạng 1
- [ ] Suy ra được hàm mất mát và hàm chi phí từ xác suất

## 3. Kiến thức cần chuẩn bị

Xem lại các bài của module nếu còn chỗ chưa chắc:

- [Vector hóa: bỏ vòng lặp for](./01-vector-hoa-bo-vong-lap-for.md)
- [Broadcasting và cách dùng NumPy an toàn](./02-broadcasting-va-cach-dung-numpy-an-toan.md)
- [Hàm chi phí hồi quy logistic và lời khuyên từ Pieter Abbeel](./03-ham-chi-phi-hoi-quy-logistic-va-loi-khuyen-tu.md) (bài ngay trước)

Ký hiệu dùng trong bài: $m$ là số mẫu, $n_x$ là số đặc trưng. $X$ có hình $(n_x, m)$, mỗi cột là một mẫu. $w$ có hình $(n_x, 1)$, $Y$ và $A$ có hình $(1, m)$, còn $b$ là một số.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    V["Vector hóa"] --> H["Phần cứng song song CPU và GPU"]
    V --> B["Broadcasting"]
    B --> S["Kiểm tra shape, tránh mảng hạng 1"]
    V --> F["Lan truyền xuôi Z và A"]
    F --> G["Gradient dw và db"]
    G --> U["Cập nhật w và b"]
    U --> F
    L["Xác suất hợp lý cực đại"] --> J["Hàm chi phí J"]
    J --> G
```

Vector hóa là ý trung tâm: nó nhanh vì tận dụng được phần cứng song song. Broadcasting giúp viết phép tính gọn, nhưng đi kèm yêu cầu kiểm soát hình dạng mảng. Hàm chi phí $J$ đến từ nguyên lý xác suất hợp lý cực đại và là đích mà gradient descent cần giảm. Ba bước lan truyền xuôi, tính gradient, cập nhật tham số được lặp nhiều lần.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Vectorization** (vector hóa) | Kỹ thuật tối ưu mã: thay vòng lặp tường minh bằng phép toán trên vector và ma trận | `np.dot(w.T, X) + b` |
| **CPU** (bộ xử lý trung tâm) | Bộ xử lý đa dụng, vẫn hưởng lợi từ vector hóa | NumPy khai thác CPU |
| **GPU** (bộ xử lý đồ họa) | Bộ xử lý có khả năng tính toán song song rất mạnh, dùng rộng rãi trong học sâu | Huấn luyện mạng nơ-ron |
| **SIMD** (một lệnh, nhiều dữ liệu) | Tập lệnh cho phép một lệnh xử lý nhiều phần tử cùng lúc | Nhân nhiều cặp số trong một lệnh |
| **Broadcasting** (lan truyền kích thước) | Quy tắc để NumPy tính giữa các mảng khác kích thước bằng cách mở rộng chiều có độ dài 1 | $(4,3)$ chia cho $(4,1)$ |
| **Rank 1 array** (mảng hạng 1) | Mảng một chiều hình `(n,)`, không phải vector hàng hay vector cột | `np.random.randn(5)` |
| **Reshape** (đổi hình dạng) | Sắp lại các phần tử theo hình mới, giữ nguyên số phần tử | `a.reshape((5, 1))` |
| **Assertion** (câu lệnh khẳng định) | Kiểm tra một điều kiện và báo lỗi nếu điều kiện sai | `assert a.shape == (5, 1)` |
| **Sigmoid** | Hàm $\sigma(z) = \frac{1}{1+e^{-z}}$, đưa số thực về khoảng từ 0 đến 1 | $\sigma(0) = 0.5$ |
| **Forward propagation** (lan truyền xuôi) | Tính từ đầu vào ra dự đoán | $Z = w^TX + b$, $A = \sigma(Z)$ |
| **Gradient descent** (hạ gradient) | Lặp việc cập nhật tham số ngược hướng gradient để giảm chi phí | $w := w - \alpha\, dw$ |
| **Learning rate** (tốc độ học) | Hệ số $\alpha$ quyết định độ lớn mỗi bước cập nhật | `learning_rate * dw` |
| **Loss function** (hàm mất mát) | Đo sai số của dự đoán trên một mẫu | $-[y\log\hat y + (1-y)\log(1-\hat y)]$ |
| **Cost function** (hàm chi phí) | Trung bình mất mát trên toàn bộ tập huấn luyện | $J(w,b) = \frac{1}{m}\sum_{i=1}^{m} L^{(i)}$ |
| **Maximum likelihood estimation** (ước lượng hợp lý cực đại) | Chọn tham số làm xác suất của dữ liệu quan sát được là lớn nhất | Tối thiểu $J$ |
| **Deep reinforcement learning** (học tăng cường sâu) | Học hành động từ phần thưởng, dùng mạng nơ-ron sâu | Chơi Atari từ điểm ảnh |
| **Credit assignment** (gán công trạng) | Bài toán xác định hành động nào trong quá khứ dẫn đến phần thưởng hiện tại | Thắng ván cờ nhờ nước đi nào |

### Công thức của một vòng huấn luyện

$$Z = w^TX + b, \quad A = \sigma(Z), \quad dZ = A - Y$$

$$dw = \frac{1}{m}X\,dZ^T, \quad db = \frac{1}{m}\sum_{i=1}^{m} dZ^{(i)}$$

$$w := w - \alpha\, dw, \quad b := b - \alpha\, db$$

Đoạn mã dưới đây chạy đầy đủ trên một tập dữ liệu nhỏ giả định:

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

X = np.array([[1.0, 2.0, -1.0], [0.5, -1.0, 2.0]])  # (2, 3)
Y = np.array([[1, 1, 0]])                           # (1, 3)
n_x, m = X.shape
w = np.zeros((n_x, 1))
b = 0.0
learning_rate = 0.1

for iteration in range(100):
    A = sigmoid(np.dot(w.T, X) + b)  # (1, m)
    dZ = A - Y
    dw = np.dot(X, dZ.T) / m         # (n_x, 1)
    db = np.sum(dZ) / m
    w = w - learning_rate * dw
    b = b - learning_rate * db
```

Vòng `for` theo số lần lặp vẫn còn, vì lần cập nhật sau cần kết quả của lần trước. Thứ đã biến mất là vòng lặp qua mẫu và qua đặc trưng.

## 6. Ví dụ minh họa

### Mẫu 1: tính gradient bằng tay (Câu 3)

Cho $X$ có hai hàng $[1, 2]$ và $[3, 4]$, $A = [0.5, 0.8]$, $Y = [1, 0]$, $m = 2$.

1. Tính sai lệch: $dZ = A - Y = [-0.5, 0.8]$.
2. Mỗi phần tử của $dw$ ứng với một hàng của $X$ (một đặc trưng). Hàng 1: $1 \times (-0.5) + 2 \times 0.8 = 1.1$. Hàng 2: $3 \times (-0.5) + 4 \times 0.8 = 1.7$.
3. Chia cho $m$: $dw = [0.55, 0.85]^T$.
4. $db = (-0.5 + 0.8)/2 = 0.15$.

Phương án có $1.1$ và $1.7$ là do quên chia cho $m$. Phương án đổi dấu là do lấy $Y - A$.

### Mẫu 2: phép broadcasting nào hợp lệ (Câu 4)

NumPy so hai hình dạng **từ chiều cuối về trước**. Mỗi cặp chiều phải bằng nhau, hoặc một trong hai bằng 1. Mảng thiếu chiều được coi như có thêm chiều 1 ở bên trái.

- $(4,3)$ và $(4,1)$: chiều cuối là 3 và 1, chiều đầu là 4 và 4. Hợp lệ.
- $(4,3)$ và $(1,3)$: 3 và 3, 4 và 1. Hợp lệ.
- $(4,3)$ và $(4,)$: mảng sau được coi là $(1,4)$. Chiều cuối 3 và 4 không khớp. Báo lỗi.
- $(4,3)$ và số vô hướng: luôn hợp lệ.

### Mẫu 3: lỗi chạy được nhưng sai (Câu 7)

Khi ma trận là $(3,3)$, tổng theo hàng có hình `(3,)`. Phép chia vẫn hợp lệ vì chiều cuối khớp nhau (3 và 3). Nhưng mảng `(3,)` được coi là một **hàng**, nên cột $j$ bị chia cho tổng của hàng $j$. Cách đúng là giữ tổng ở dạng cột bằng `keepdims=True`.

Vì NumPy không báo gì, bạn nên thử một phép kiểm tra: các phần trăm trên mỗi hàng phải cộng lại bằng 100.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Khác nhau ở đâu |
|---|---|
| Hàm mất mát và hàm chi phí | Mất mát tính cho một mẫu, chi phí là trung bình trên $m$ mẫu |
| `np.dot(a, b)` và `a * b` | Với mảng hai chiều, `np.dot` là nhân ma trận, `*` là nhân từng phần tử |
| `axis=0` và `axis=1` | `axis=0` cộng dọc, ra tổng từng cột. `axis=1` cộng ngang, ra tổng từng hàng |
| `(5,)` và `(5,1)` | `.T` không đổi mảng `(5,)`, còn `(5,1)` chuyển vị thành `(1,5)` |
| Vector hóa và broadcasting | Vector hóa là bỏ vòng lặp. Broadcasting là quy tắc ghép các mảng khác kích thước |
| Vòng lặp qua mẫu và qua số lần lặp | Vòng qua mẫu bỏ được, vòng gradient descent thì vẫn cần |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Với vector cột hình $(n_x,1)$, phải viết `np.dot(w.T, x)`. Cách viết `np.dot(w, x)` chỉ đúng khi cả hai là mảng một chiều.
> Khi cộng dồn gradient theo từng mẫu với `X` hình $(n_x, m)$ và `dZ` hình $(1, m)$, hãy dùng `X[:, i:i+1] * dZ[0, i]`. Dạng `X[:, i] * dZ[i]` làm lệch hình dạng.
> Nói "dự đoán đúng thì $\hat y$ lớn" chỉ đúng khi $y = 1$. Tổng quát: mất mát nhỏ khi mô hình gán xác suất cao cho nhãn đúng.
> Broadcasting không thật sự sao chép dữ liệu trong bộ nhớ. "Sao chép hàng hay cột" chỉ là cách hình dung.

> [!WARNING] Cảnh báo
> Lỗi broadcasting nguy hiểm nhất là lỗi không báo gì. Ví dụ, `A - Y` với `A` hình `(1, m)` và `Y` hình `(m,)` cho ra ma trận `(m, m)`. Hãy đổi `Y` về `(1, m)` và kiểm tra bằng `assert`.

## 8. Câu hỏi ôn tập

### Câu 1

Vector hóa trong lập trình học sâu nghĩa là gì?

A. Chuyển toàn bộ dữ liệu đầu vào thành các số nguyên trước khi tính  
B. Thay vòng lặp tường minh bằng phép toán trên vector và ma trận  
C. Chia tập huấn luyện thành nhiều phần rồi xử lý lần lượt từng phần  
D. Rút bớt số đặc trưng của dữ liệu để mỗi lần tính ít phép nhân hơn  

**Đáp án:** B. **Giải thích:** Vector hóa đổi cách viết phép tính để thư viện xử lý cả mảng trong một lệnh. A là đổi kiểu dữ liệu. C là chia lô, vẫn có thể dùng vòng lặp. D là giảm chiều dữ liệu, làm thay đổi bài toán.

### Câu 2

Cho $X$ có hình $(n_x, m)$ và $dZ$ có hình $(1, m)$. Biểu thức nào tính đúng gradient $dw$ hình $(n_x, 1)$?

A. `(1/m) * np.dot(X.T, dZ)`  
B. `(1/m) * np.sum(X * dZ)`  
C. `(1/m) * np.dot(X, dZ.T)`  
D. `(1/m) * np.dot(dZ, X.T)`  

**Đáp án:** C. **Giải thích:** $(n_x, m)$ nhân $(m, 1)$ cho $(n_x, 1)$. A không khớp chiều khi nhân. B cộng tất cả thành một số. D cho ra hình $(1, n_x)$, tức là chuyển vị của kết quả cần tìm.

### Câu 3

Cho $X$ có hàng thứ nhất là $[1, 2]$, hàng thứ hai là $[3, 4]$ (mỗi cột là một mẫu), dự đoán $A = [0.5, 0.8]$ và nhãn $Y = [1, 0]$. Gradient $dw$ và $db$ bằng bao nhiêu?

A. $dw = [0.55, 0.85]^T$, $db = 0.15$  
B. $dw = [1.1, 1.7]^T$, $db = 0.30$  
C. $dw = [-0.55, -0.85]^T$, $db = -0.15$  
D. $dw = [0.35, 0.75]^T$, $db = 0.15$  

**Đáp án:** A. **Giải thích:** $dZ = [-0.5, 0.8]$, $X\,dZ^T = [1.1, 1.7]^T$, chia cho 2 được $[0.55, 0.85]^T$ và $db = 0.3/2 = 0.15$. B quên chia cho $m$. C lấy $Y - A$. D tính sai vì ghép nhầm hàng và cột của $X$.

### Câu 4

Ma trận `A` có hình `(4, 3)`. Phép cộng `A` với những đối tượng nào sau đây chạy được nhờ broadcasting? (chọn nhiều)

A. Mảng có hình `(4, 1)`  
B. Mảng có hình `(1, 3)`  
C. Mảng có hình `(4,)`  
D. Một số vô hướng  

**Đáp án:** A, B, D. **Giải thích:** Ở A và B, mỗi cặp chiều hoặc bằng nhau hoặc có một chiều bằng 1. Số vô hướng được áp cho mọi phần tử. C báo lỗi vì mảng `(4,)` được so với chiều cuối của `A`, mà 4 khác 3.

### Câu 5

Đúng hay sai: Với `a = np.random.randn(5)`, biểu thức `a.T` cho một vector cột có hình `(5, 1)`.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `a` là mảng hạng 1 hình `(5,)`, chuyển vị không thay đổi gì. Muốn có vector cột, dùng `a.reshape((5, 1))`.

### Câu 6

Bảng calo của 4 loại thực phẩm được lưu trong mảng `A` hình `(4, 3)`: mỗi hàng là một thực phẩm, ba cột là calo từ carb, protein và chất béo. Lệnh nào cho tổng calo của từng thực phẩm?

A. `A.sum(axis=0)`  
B. `A.sum()`  
C. `A.cumsum(axis=0)`  
D. `A.sum(axis=1)`  

**Đáp án:** D. **Giải thích:** `axis=1` cộng ngang qua các cột, cho 4 giá trị ứng với 4 thực phẩm. A cho tổng theo từng chất dinh dưỡng. B cộng cả bảng thành một số. C cho tổng cộng dồn và giữ nguyên hình `(4, 3)`.

### Câu 7

Giả sử bạn An có ma trận `A` hình `(3, 3)` và muốn đổi mỗi hàng thành phần trăm. An viết `P = 100 * A / A.sum(axis=1)`. Chuyện gì xảy ra?

A. Mã chạy được nhưng mỗi cột bị chia cho một tổng hàng, nên kết quả sai  
B. Mã báo lỗi vì mảng tổng có hình `(3,)` không ghép được với ma trận `(3, 3)`  
C. Mã chạy đúng vì NumPy tự nhận ra tổng được tính theo hàng và chia theo hàng  
D. Mã chạy được nhưng kết quả chỉ là một vector gồm ba phần trăm của hàng đầu  

**Đáp án:** A. **Giải thích:** Mảng `(3,)` được xem như một hàng, nên cột thứ $j$ bị chia cho tổng hàng thứ $j$. Không có lỗi vì chiều cuối khớp nhau. NumPy không nhớ mảng tổng được tính theo trục nào. Kết quả vẫn là ma trận `(3, 3)`. Cách sửa: `A.sum(axis=1, keepdims=True)`.

### Câu 8

Một mẫu có nhãn $y = 0$, mô hình dự đoán $\hat y = 0.8$. Mất mát của mẫu này (logarit tự nhiên, làm tròn ba chữ số thập phân) là bao nhiêu?

A. $0.223$  
B. $1.609$  
C. $0.800$  
D. $0.200$  

**Đáp án:** B. **Giải thích:** Khi $y = 0$, $L = -\log(1 - \hat y) = -\log 0.2 \approx 1.609$. A là $-\log 0.8$, ứng với trường hợp $y = 1$. C và D lấy thẳng xác suất mà không lấy logarit.

### Câu 9

Trong mã huấn luyện hồi quy logistic bằng gradient descent, những vòng lặp nào có thể thay bằng phép toán vector hóa? (chọn nhiều)

A. Vòng lặp qua từng đặc trưng khi cộng $w_j x_j$  
B. Vòng lặp qua từng mẫu huấn luyện khi cộng dồn gradient  
C. Vòng lặp qua các lần cập nhật tham số của gradient descent  
D. Vòng lặp qua từng phần tử khi tính sigmoid cho mảng $Z$  

**Đáp án:** A, B, D. **Giải thích:** A và B thay bằng `np.dot`, D thay bằng `np.exp` áp lên cả mảng. C vẫn cần vì mỗi lần cập nhật dùng tham số do lần trước tạo ra.

### Câu 10

Đúng hay sai: Tối thiểu hóa hàm chi phí $J(w,b)$ của hồi quy logistic tương đương với tối đa hóa log xác suất hợp lý của nhãn trong tập huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** $J$ bằng tổng log xác suất hợp lý nhân với $-\frac{1}{m}$. Vì $\frac{1}{m}$ là hằng số dương và có dấu trừ, giảm $J$ chính là tăng log xác suất hợp lý.

### Câu 11

Vì sao khi xây dựng hàm chi phí, ta lấy logarit của xác suất cả tập huấn luyện?

A. Để mọi dự đoán của mô hình được làm tròn về đúng 0 hoặc 1  
B. Để giá trị xác suất của cả tập huấn luyện luôn lớn hơn một  
C. Để biến tích xác suất các mẫu thành tổng mà không đổi điểm tối ưu  
D. Để bỏ được hàm sigmoid ra khỏi bước lan truyền xuôi của mô hình  

**Đáp án:** C. **Giải thích:** Khi coi các mẫu độc lập, xác suất cả tập là một tích. Logarit biến tích thành tổng, và vì logarit đồng biến nên điểm cực đại không đổi. A, B, D đều không phải tác dụng của logarit: log của xác suất không lớn hơn 0, và sigmoid vẫn được dùng.

### Câu 12

Cho `a = np.random.randn(5, 1)`. Kết quả của `np.dot(a, a.T)` có hình dạng nào?

A. `(1, 1)`  
B. `(5,)`  
C. `(5, 1)`  
D. `(5, 5)`  

**Đáp án:** D. **Giải thích:** Đây là phép nhân $(5,1)$ với $(1,5)$, cho ma trận $(5,5)$. A là kết quả của `np.dot(a.T, a)`. B và C không phải hình dạng của tích này.

### Câu 13

Giả sử một nhóm chỉ có máy tính dùng CPU. Một thành viên cho rằng vector hóa vô ích nếu không có GPU. Nhận xét nào đúng?

A. Đúng như vậy, vì chỉ GPU mới có khả năng xử lý song song các phần tử của mảng  
B. CPU cũng được lợi nhờ lệnh SIMD và các thư viện tối ưu như NumPy  
C. CPU được lợi, nhưng chỉ khi số mẫu huấn luyện nhỏ hơn số đặc trưng của dữ liệu  
D. Vector hóa trên CPU chỉ làm mã ngắn hơn, còn thời gian chạy thì giữ nguyên  

**Đáp án:** B. **Giải thích:** CPU có các lệnh SIMD và NumPy gọi mã biên dịch đã tối ưu, nên thường nhanh hơn nhiều so với vòng lặp Python. A sai vì CPU cũng song song hóa được. C đặt ra điều kiện không tồn tại. D bỏ qua lợi ích tốc độ.

### Câu 14

Câu tự luận ngắn: Công thức $P(y \mid x) = \hat y^{\,y}(1-\hat y)^{1-y}$ cho kết quả gì khi $y = 1$ và khi $y = 0$?

**Đáp án:** Khi $y = 1$, biểu thức thành $\hat y^1(1-\hat y)^0 = \hat y$. Khi $y = 0$, nó thành $\hat y^0(1-\hat y)^1 = 1-\hat y$. Một công thức gộp được cả hai trường hợp.

### Câu 15

Trong học tăng cường, bài toán gán công trạng (credit assignment) hỏi điều gì?

A. Làm sao thu thập dữ liệu mà không gây nguy hiểm trong môi trường thật  
B. Làm sao để tác tử khám phá môi trường và thu được dữ liệu hữu ích  
C. Hành động nào trong quá khứ đã dẫn đến phần thưởng đang nhận được  
D. Làm sao dùng cùng một thuật toán cho nhiều nhiệm vụ khác nhau  

**Đáp án:** C. **Giải thích:** Phần thưởng có thể đến muộn, nên phải xác định hành động nào góp phần tạo ra nó. A là vấn đề an toàn, B là vấn đề khám phá, D là khả năng dùng chung của thuật toán.

### Câu 16

Giả sử một công ty muốn làm trợ lý chat và cân nhắc dùng học tăng cường. Theo hướng đi mà Pieter Abbeel gợi ý, nên làm thế nào?

A. Dùng học tăng cường thuần túy ngay từ đầu để trợ lý tự thử trên người dùng thật  
B. Chỉ dùng học có giám sát và tránh học tăng cường ở mọi giai đoạn về sau  
C. Dùng học tăng cường trước, rồi dạy trợ lý bắt chước con người ở bước cuối  
D. Cho trợ lý học bắt chước con người trước, rồi dùng học tăng cường cải thiện  

**Đáp án:** D. **Giải thích:** Khởi động bằng học có giám sát giúp hệ thống có hành vi chấp nhận được, sau đó học tăng cường tối ưu dần. A tốn thời gian và kém an toàn. B bỏ mất khả năng cải thiện lâu dài. C đảo ngược thứ tự.

### Câu 17

Câu tự luận ngắn: Vì sao thay vòng lặp `for` của Python bằng `np.dot` thường làm mã nhanh hơn rõ rệt?

**Đáp án:** Vòng lặp Python xử lý từng phần tử một và tốn chi phí thông dịch ở mỗi bước. `np.dot` chạy mã biên dịch đã tối ưu, tận dụng được SIMD và có thể chạy song song. Mức tăng tốc cụ thể phụ thuộc thư viện, dữ liệu và phần cứng.

## 9. Tóm tắt kiến thức

- Vector hóa thay vòng lặp bằng phép toán trên mảng, nhờ đó tận dụng phần cứng song song của CPU và GPU.
- Một bước huấn luyện gồm $Z = w^TX + b$, $A = \sigma(Z)$, $dZ = A - Y$, tính $dw$, $db$ rồi cập nhật.
- Vòng lặp qua mẫu và đặc trưng bỏ được, vòng lặp gradient descent thì vẫn cần.
- Broadcasting so hình dạng từ chiều cuối, mỗi cặp chiều phải bằng nhau hoặc có một chiều bằng 1.
- Tránh mảng hạng 1. Dùng `(n,1)` hoặc `(1,n)`, `reshape` và `assert`.
- Hàm mất mát tính cho một mẫu, hàm chi phí là trung bình trên $m$ mẫu và đến từ ước lượng hợp lý cực đại.
- DRL đã làm được việc chơi Atari, dạy robot đi và lắp ráp, nhưng còn khó ở khám phá, gán công trạng, an toàn và tác vụ dài hạn. Việc để một thuật toán học cách tối ưu thuật toán RL là một hướng cần nhiều tính toán hơn.

## 10. Bài học tiếp theo

Module sau dùng chính các kỹ năng này để tính một mạng có lớp ẩn: [Biểu diễn mạng nơ-ron và tính đầu ra](../04-mang-nong/01-bieu-dien-mang-no-ron-va-tinh-dau-ra.md).
