---
id: "dl1--09"
title: "Broadcasting và cách dùng NumPy an toàn"
description: "Sau bài này bạn dùng được broadcasting để tính trên mảng khác kích thước và tránh được các lỗi shape khó phát hiện trong NumPy."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "numpy", "broadcasting", "vector-hoa"]
objectives:
  - "Giải thích quy tắc broadcasting và dự đoán shape kết quả của một phép toán giữa hai mảng"
  - "Vận dụng sum theo trục và broadcasting để tính tỉ lệ phần trăm mà không dùng vòng lặp for"
  - "So sánh mảng hạng 1 với vector cột và vector hàng"
  - "Vận dụng reshape và assert để kiểm soát shape trong mã NumPy"
prerequisites:
  - "Bài trước: Vector hóa: bỏ vòng lặp for"
assessment: true
---

# Broadcasting và cách dùng NumPy an toàn

> [!SUMMARY] Tóm tắt nhanh
> Broadcasting cho phép NumPy tính trên các mảng khác kích thước mà không cần vòng lặp for. Nó giúp mã ngắn và nhanh, nhưng nếu không kiểm soát shape thì có thể cho kết quả sai mà không báo lỗi.

## 1. Tổng quan

Vector hóa thay vòng lặp bằng phép toán trên cả mảng. Trong thực tế, các mảng tham gia phép toán thường không cùng kích thước, chẳng hạn một ma trận cộng với một số, hoặc chia cho một cột tổng. NumPy xử lý những trường hợp này bằng **broadcasting** (cơ chế tự mở rộng kích thước). Bài này trình bày quy tắc của broadcasting, rồi chỉ ra các bẫy về shape và thói quen giúp tránh chúng. Đây là công cụ bạn sẽ dùng liên tục khi viết mã cho hồi quy logistic và mạng nơ-ron.

## 2. Mục tiêu học tập

- [ ] Giải thích quy tắc broadcasting và dự đoán shape kết quả của một phép toán giữa hai mảng.
- [ ] Vận dụng `sum` theo trục và broadcasting để tính tỉ lệ phần trăm mà không dùng vòng lặp for.
- [ ] So sánh mảng hạng 1 với vector cột và vector hàng.
- [ ] Vận dụng `reshape` và `assert` để kiểm soát shape trong mã NumPy.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước bài [Vector hóa: bỏ vòng lặp for](./01-vector-hoa-bo-vong-lap-for.md).

Hai khái niệm cần nhớ:

- **Shape** (hình dạng) là bộ số cho biết kích thước từng chiều của mảng. Ma trận 4 hàng, 3 cột có shape `(4, 3)`.
- **Vector hóa** là viết phép tính trên cả mảng, để thư viện chạy vòng lặp bên trong bằng mã đã tối ưu.

## 4. Thử đoán trước

1. Nếu cộng số 100 vào một vector cột gồm 4 phần tử, bạn nghĩ kết quả là gì?
2. Một ma trận `(4, 3)` chia cho một cột `(4, 1)` thì NumPy ghép các phần tử với nhau thế nào?
3. Mảng tạo bởi `np.random.randn(5)` là vector hàng, vector cột, hay không phải cả hai?

## 5. Kiến thức cốt lõi

### 5.1. Broadcasting là gì

**Broadcasting** là kỹ thuật cho phép NumPy thực hiện phép toán giữa các mảng có kích thước khác nhau mà bạn không phải viết vòng lặp for. Mảng nhỏ hơn được "kéo giãn" cho khớp với mảng lớn, rồi phép toán chạy trên từng cặp phần tử.

Ví dụ nhỏ nhất là cộng một số vô hướng vào một vector cột:

$$\begin{bmatrix}1\\2\\3\\4\end{bmatrix} + 100 = \begin{bmatrix}1\\2\\3\\4\end{bmatrix} + \begin{bmatrix}100\\100\\100\\100\end{bmatrix} = \begin{bmatrix}101\\102\\103\\104\end{bmatrix}$$

Cách làm này có ba lợi ích: mã ngắn hơn, dễ đọc hơn và chạy hiệu quả hơn vòng lặp viết bằng Python. Vì vậy nó được dùng rộng rãi trong khoa học dữ liệu, học máy và xử lý ảnh.

### 5.2. Ba trường hợp hay gặp

Giả sử phép toán là cộng, trừ, nhân hoặc chia theo từng phần tử.

| Mảng thứ nhất | Mảng thứ hai | Cách mở rộng mảng thứ hai | Shape kết quả |
|---|---|---|---|
| `(m, n)` | `(1, n)` | Lặp lại hàng $m$ lần | `(m, n)` |
| `(m, n)` | `(m, 1)` | Lặp lại cột $n$ lần | `(m, n)` |
| `(m, 1)` | số vô hướng | Lặp lại giá trị $m$ lần | `(m, 1)` |

Việc "lặp lại" ở đây là cách hình dung. NumPy không thật sự tạo ra các bản sao đó trong bộ nhớ.

### 5.3. Quy tắc tổng quát

NumPy so sánh hai shape từng chiều một, **bắt đầu từ chiều cuối cùng** (bên phải). Nếu một mảng có ít chiều hơn, shape của nó được coi như có thêm các số 1 ở bên trái. Ở mỗi chiều, hai kích thước phải bằng nhau, hoặc một trong hai bằng 1.

```mermaid
flowchart TD
    A["Lấy shape của hai mảng"] --> B["Canh thẳng từ bên phải"]
    B --> C["Thêm số 1 vào bên trái shape ngắn hơn"]
    C --> D{"Mỗi chiều bằng nhau hoặc có số 1"}
    D -->|"Đúng"| E["Mở rộng chiều có kích thước 1"]
    E --> F["Tính theo từng phần tử"]
    D -->|"Sai"| G["NumPy báo lỗi ValueError"]
```

Ví dụ: `(4, 3)` và `(3,)` hợp lệ, vì `(3,)` được hiểu là `(1, 3)`. Còn `(4, 3)` và `(4,)` thì lỗi, vì chiều cuối là 3 và 4.

### 5.4. Tính tổng theo trục

Broadcasting thường đi cùng phép tổng theo **axis** (trục). Với ma trận hai chiều:

- `A.sum(axis=0)` cộng dọc theo các hàng, cho ra một tổng cho mỗi **cột**.
- `A.sum(axis=1)` cộng ngang theo các cột, cho ra một tổng cho mỗi **hàng**.

Nếu `A` có shape `(4, 3)` thì `A.sum(axis=1)` có shape `(4,)`. Muốn dùng nó làm vector cột, bạn gọi `.reshape(4, 1)`.

### 5.5. Mảng hạng 1

**Rank 1 array** (mảng hạng 1) là mảng chỉ có một chiều, shape dạng `(n,)`. Nó không phải vector hàng `(1, n)`, cũng không phải vector cột `(n, 1)`. Vì vậy nó có những hành vi trái với trực giác đại số tuyến tính:

```python
import numpy as np

a = np.random.randn(5)
print(a.shape)         # (5,)
print(a.T.shape)       # (5,), chuyển vị không đổi gì
print(np.dot(a, a.T))  # một số, không phải ma trận
```

Cách tránh là khai báo rõ hai chiều ngay từ đầu:

```python
import numpy as np

a = np.random.randn(5, 1)  # vector cột (5, 1)
b = np.random.randn(1, 5)  # vector hàng (1, 5)
print(np.dot(a, a.T).shape)  # (5, 5), tích ngoài
print(np.dot(a.T, a).shape)  # (1, 1), tích trong
```

| Cách tạo | Shape | `.T` cho ra | `np.dot(x, x.T)` |
|---|---|---|---|
| `np.random.randn(5)` | `(5,)` | `(5,)` | Một số vô hướng |
| `np.random.randn(5, 1)` | `(5, 1)` | `(1, 5)` | Ma trận `(5, 5)` |
| `np.random.randn(1, 5)` | `(1, 5)` | `(5, 1)` | Ma trận `(1, 1)` |

## 6. Giải thích chi tiết

### Vì sao broadcasting nhanh hơn

Số phép cộng hay phép chia cần làm vẫn như khi viết vòng lặp. Cái được lợi là vòng lặp chạy bên trong NumPy bằng mã đã biên dịch, thay vì để Python thông dịch từng bước. Ngoài ra, mảng được mở rộng không cần sao chép dữ liệu thật.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học viết rằng broadcasting làm giảm số thao tác tính toán và Python sao chép hàng hoặc cột. Chính xác hơn, đây là cơ chế của NumPy. Số phép tính trên phần tử không giảm, và việc sao chép chỉ là cách hình dung.

Cũng cần lưu ý rằng kết quả của phép toán vẫn là một mảng đầy đủ. Ví dụ, cộng `(10000, 1)` với `(1, 10000)` sẽ tạo ra mảng 100 triệu phần tử, dù hai đầu vào đều nhỏ.

### Linh hoạt là con dao hai lưỡi

Ưu điểm của broadcasting là viết được thao tác phức tạp trong một dòng. Nhược điểm là khi bạn hiểu sai shape, NumPy có thể không báo lỗi mà vẫn trả về một kết quả. Lỗi kiểu này rất khó tìm.

```python
import numpy as np

y_hat = np.array([[0.9], [0.2], [0.7]])  # shape (3, 1)
y = np.array([1, 0, 1])                  # shape (3,)
print((y_hat - y).shape)                 # (3, 3)
```

Bạn muốn ba sai số, nhưng nhận được chín số. Nguyên nhân là `(3,)` được hiểu là `(1, 3)`, rồi cả hai mảng cùng được mở rộng thành `(3, 3)`. Sửa bằng `y = y.reshape(3, 1)`.

> [!WARNING] Cảnh báo
> Mã chạy không lỗi chưa có nghĩa là đúng. Khi trộn mảng `(n,)` với mảng `(n, 1)`, kết quả thành ma trận `(n, n)`. Nếu sau đó bạn lấy trung bình, bạn vẫn được một con số trông hợp lý.

### Kiểm tra và sửa shape

Câu lệnh **assert** (khẳng định) dừng chương trình ngay khi một điều kiện sai. Đặt nó sau những bước dễ nhầm để lỗi lộ ra sớm.

```python
import numpy as np

a = np.random.randn(5)    # shape (5,)
a = a.reshape((5, 1))     # thành vector cột
assert a.shape == (5, 1), "Lỗi: a phải là vector cột"
b = a.reshape((1, 5))     # thành vector hàng
assert b.shape == (1, 5), "Lỗi: b phải là vector hàng"
```

> [!TIP] Mẹo
> Dùng `A.sum(axis=1, keepdims=True)` để tổng giữ nguyên hai chiều, ở đây là `(m, 1)`. Bạn không phải gọi `reshape` và không vô tình tạo ra mảng hạng 1.

### Broadcasting trong hồi quy logistic

Khi tính $Z = w^T X + b$ cho $m$ mẫu, với $X$ có shape $(n_x, m)$, tích $w^T X$ có shape $(1, m)$. Số $b$ là vô hướng và được broadcasting cộng vào cả $m$ phần tử. Bạn không cần tạo một vector chứa $m$ bản sao của $b$.

## 7. Ví dụ minh họa

**Đề bài.** Bảng sau cho số calo đến từ carbohydrate, protein và chất béo trong 100 g của 4 loại thực phẩm, theo tài liệu khóa học.

| Thực phẩm | Carbs (cal) | Protein (cal) | Fat (cal) |
|---|---|---|---|
| Táo | 56 | 1.2 | 1.8 |
| Thịt bò | 0 | 104 | 135 |
| Trứng | 1 | 70 | 100 |
| Khoai tây | 15 | 20 | 0 |

Cần tính phần trăm calo đến từ mỗi thành phần cho từng loại thực phẩm. Có làm được mà không dùng vòng lặp for không?

**Bước 1. Tính tay một hàng để biết mình cần gì.** Táo có tổng $56 + 1.2 + 1.8 = 59$ calo. Phần từ carbohydrate là $(56 / 59) \times 100 \approx 94.9\%$. Mỗi ô cần được chia cho tổng của **hàng chứa nó**.

**Bước 2. Đưa dữ liệu vào ma trận `(4, 3)`.** Mỗi hàng là một thực phẩm, mỗi cột là một thành phần.

```python
import numpy as np

A = np.array([
    [56, 1.2, 1.8],
    [0, 104, 135],
    [1, 70, 100],
    [15, 20, 0],
])
```

**Bước 3. Tính tổng từng hàng.** Vì cần một tổng cho mỗi thực phẩm, ta dùng `axis=1`.

```python
cal = A.sum(axis=1)
print(cal)  # tổng lần lượt là 59, 239, 171, 35
```

Vậy 100 g táo có 59 calo, thịt bò 239, trứng 171 và khoai tây 35.

**Bước 4. Chia bằng broadcasting.** `cal` đang có shape `(4,)`. Ta đổi thành cột `(4, 1)` để NumPy lặp cột này 3 lần cho khớp với `(4, 3)`.

```python
percentage = (A / cal.reshape(4, 1)) * 100
print(percentage.round(1))
```

Một dòng này có hai lần broadcasting: chia `(4, 3)` cho `(4, 1)`, rồi nhân với số 100.

**Bước 5. Đọc kết quả.** Các số dưới đây được làm tròn một chữ số thập phân (tính tay).

| Thực phẩm | Carbs (%) | Protein (%) | Fat (%) |
|---|---|---|---|
| Táo | 94.9 | 2.0 | 3.1 |
| Thịt bò | 0.0 | 43.5 | 56.5 |
| Trứng | 0.6 | 40.9 | 58.5 |
| Khoai tây | 42.9 | 57.1 | 0.0 |

**Bước 6. Kiểm tra.** Mỗi hàng phải có tổng bằng 100. Bạn có thể kiểm bằng `assert np.allclose(percentage.sum(axis=1), 100)`. Hàm `np.allclose` so sánh có dung sai, phù hợp với số thực.

Nếu quên `reshape`, phép chia `(4, 3)` cho `(4,)` sẽ báo lỗi. Nhưng nếu ma trận là hình vuông, chẳng hạn `(3, 3)` chia cho `(3,)`, NumPy không báo lỗi mà chia theo cột. Đó là lý do nên viết rõ shape.

## 8. Thực hành

Giả sử một quán nước ghi số ly bán ra trong 3 ngày cho 2 món. Mỗi hàng là một ngày, mỗi cột là một món:

```python
import numpy as np

S = np.array([
    [2, 10],
    [3, 30],
    [5, 60],
])
```

Hãy tính, với mỗi món, mỗi ngày đóng góp bao nhiêu phần trăm tổng số ly của món đó. Không dùng vòng lặp for.

- [ ] Chọn đúng trục để tính tổng cho từng món.
- [ ] Giữ tổng ở dạng hai chiều và ghi ra shape của nó.
- [ ] Tính ma trận phần trăm bằng một dòng.
- [ ] Dùng `assert` kiểm tra shape và kiểm tra mỗi cột có tổng bằng 100.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Cần một tổng cho mỗi cột nên dùng `axis=0`. Với `keepdims=True`, tổng có shape `(1, 2)`. NumPy lặp hàng này 3 lần khi chia.

```python
import numpy as np

S = np.array([
    [2, 10],
    [3, 30],
    [5, 60],
])
total = S.sum(axis=0, keepdims=True)
assert total.shape == (1, 2)

P = S / total * 100
assert P.shape == (3, 2)
assert np.allclose(P.sum(axis=0), 100)
print(P)
```

Tính tay: tổng hai cột là 10 và 100. Ma trận phần trăm có ba hàng lần lượt là 20 và 10, 30 và 30, 50 và 60.

</details>

## 9. Những lỗi thường gặp

- **Nhầm `axis=0` với `axis=1`** — `axis=0` cho mỗi cột một tổng, `axis=1` cho mỗi hàng một tổng. In shape của kết quả để kiểm tra, nhất là khi ma trận vuông.
- **Nhầm mảng `(n,)` với vector cột `(n, 1)`** — in `.shape`: mảng hạng 1 chỉ có một số trong ngoặc, và `.T` không làm nó thay đổi.
- **Nhầm phép nhân từng phần tử với nhân ma trận** — `*` nhân từng phần tử và có broadcasting, còn `np.dot` hoặc `@` là nhân ma trận.
- **Nhầm chạy không lỗi với tính đúng** — so shape kết quả với shape bạn dự đoán, và tính tay một hàng để đối chiếu.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Broadcasting giải quyết vấn đề gì so với việc viết vòng lặp for?
2. Với hai shape bất kỳ, bạn kiểm tra chúng có tương thích không bằng các bước nào?
3. Vì sao mảng `(5,)` dễ gây lỗi hơn mảng `(5, 1)`?
4. Bạn sẽ đặt `assert` ở đâu trong một đoạn mã tính toán của mình?

## 11. Câu hỏi ôn tập

### Câu 1

Mảng `A` có shape `(4, 3)`. Kết quả của `A.sum(axis=1)` có shape nào?

A. `(3,)`  
B. `(4,)`  
C. `(4, 1)`  
D. `(1, 3)`  

**Đáp án:** B. **Giải thích:** `axis=1` cộng ngang, cho một tổng mỗi hàng nên có 4 phần tử trong mảng một chiều. A là kết quả khi cộng theo `axis=0`. C chỉ có khi thêm `keepdims=True` hoặc gọi `reshape`. D là kết quả của `axis=0` kèm `keepdims=True`.

### Câu 2

Cộng ma trận `M` shape `(3, 4)` với mảng `v` shape `(3, 1)` trong NumPy thì điều gì xảy ra?

A. Cột của `v` được lặp 3 lần, kết quả `(3, 3)`  
B. Hàng của `M` được cắt bớt, kết quả `(3, 1)`  
C. Cột của `v` được lặp 4 lần, kết quả `(3, 4)`  
D. NumPy báo lỗi vì số cột của hai mảng khác nhau  

**Đáp án:** C. **Giải thích:** chiều cuối là 4 và 1, mảng có kích thước 1 được mở rộng thành 4. A sai vì số lần lặp phải khớp số cột của `M`. B sai vì broadcasting không cắt bớt dữ liệu. D sai vì khác số cột vẫn hợp lệ khi một bên bằng 1.

### Câu 3

Cặp shape nào sau đây **không** broadcasting được với nhau?

A. `(4, 3)` và `(1, 3)`  
B. `(4, 3)` và `(4, 1)`  
C. `(4, 3)` và `(3,)`  
D. `(4, 3)` và `(4,)`  

**Đáp án:** D. **Giải thích:** `(4,)` được hiểu là `(1, 4)`, chiều cuối 3 và 4 khác nhau và không bên nào bằng 1. A và B có chiều khác nhau đều bằng 1. C được hiểu là `(1, 3)` nên hợp lệ.

### Câu 4

Cho `a = np.random.randn(5)`. Lệnh `np.dot(a, a.T)` trả về gì?

A. Một số vô hướng  
B. Một ma trận shape `(5, 5)`  
C. Một mảng một chiều shape `(5,)`  
D. Một ma trận cột shape `(5, 1)`  

**Đáp án:** A. **Giải thích:** `a` có shape `(5,)` nên `a.T` vẫn là `(5,)`, và `np.dot` của hai mảng một chiều là tích trong, ra một số. B chỉ có khi `a` có shape `(5, 1)`. C là kết quả của phép nhân từng phần tử `a * a`. D không xảy ra với hai mảng hạng 1.

### Câu 5

Những cách làm nào giúp tránh lỗi do shape trong NumPy? (chọn nhiều)

A. Khai báo vector với đủ hai chiều, như `(n, 1)` hoặc `(1, n)`  
B. Gọi `.T` lên mảng `(n,)` để biến nó thành vector cột  
C. Dùng `assert` để kiểm tra shape sau các bước quan trọng  
D. Chỉ cần thấy chương trình không báo lỗi là coi shape đã đúng  

**Đáp án:** A, C. **Giải thích:** A loại bỏ sự mơ hồ của mảng hạng 1, C phát hiện sai shape ngay tại chỗ. B sai vì `.T` không thay đổi mảng một chiều. D sai vì broadcasting có thể cho kết quả sai mà không báo lỗi.

### Câu 6

Đúng hay sai: Với mảng `a` có shape `(5,)`, biểu thức `a.T` tạo ra một mảng có shape `(5, 1)`.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** chuyển vị mảng một chiều không thay đổi gì, `a.T` vẫn có shape `(5,)`. Muốn có vector cột phải dùng `a.reshape(5, 1)`.

### Câu 7

Giả sử một hàng của ma trận calo là `[10, 30, 10]`, ứng với carbs, protein và chất béo. Sau khi chia cho tổng hàng rồi nhân 100, giá trị của cột protein là bao nhiêu?

A. 30  
B. 75  
C. 60  
D. 50  

**Đáp án:** C. **Giải thích:** tổng hàng là 50 và $30 / 50 \times 100 = 60$. A là số calo chưa đổi ra phần trăm. B là kết quả chia 30 cho 40, tức bỏ sót một cột. D là tổng hàng.

### Câu 8

Giả sử `y_hat` có shape `(3, 1)` còn `y` có shape `(3,)`. Vì sao `y_hat - y` không cho ra ba sai số như mong muốn, và nên sửa thế nào?

**Đáp án:** `y` được hiểu là shape `(1, 3)` nên broadcasting mở rộng cả hai mảng và cho ra ma trận `(3, 3)`; cần gọi `y = y.reshape(3, 1)` trước khi trừ để kết quả có shape `(3, 1)`.

## 12. Tóm tắt kiến thức

- Broadcasting cho phép tính trên các mảng khác kích thước mà không cần vòng lặp for.
- NumPy so shape từ phải sang trái. Mỗi chiều phải bằng nhau hoặc có một bên bằng 1.
- `axis=0` cho tổng theo cột, `axis=1` cho tổng theo hàng, `keepdims=True` giữ hai chiều.
- Mảng hạng 1 `(n,)` không phải vector hàng hay vector cột. Nên dùng `(n, 1)` hoặc `(1, n)`.
- Dùng `reshape` để đưa mảng về đúng dạng và `assert` để phát hiện sai shape sớm.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu.
- Đọc thêm: phần Broadcasting trong tài liệu chính thức của NumPy; các khái niệm axis, keepdims, reshape, tích trong và tích ngoài.

## 14. Bài học tiếp theo

Tiếp tục với [Hàm chi phí hồi quy logistic và lời khuyên từ Pieter Abbeel](./03-ham-chi-phi-hoi-quy-logistic-va-loi-khuyen-tu.md). Bài đó giải thích hàm chi phí mà các phép tính vector hóa của bạn đang tối thiểu hóa đến từ đâu.
