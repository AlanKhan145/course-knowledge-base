---
id: "pyai--25"
title: "NumPy trong tính toán AI"
description: "Vận dụng NumPy để biểu diễn batch dữ liệu, tính vector hóa, tích vô hướng, chuẩn hóa và sinh số ngẫu nhiên có kiểm soát."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "numpy", "tính-toán-mảng"]
objectives:
  - "Giải thích cách biểu diễn vector, ma trận và batch bằng ndarray."
  - "So sánh vòng lặp Python với phép toán vector hóa trên mảng nhỏ."
  - "Vận dụng tích vô hướng và chuẩn hóa trong một phép tính AI đơn giản."
  - "Sinh dữ liệu ngẫu nhiên có thể tái lập bằng bộ sinh số của NumPy."
prerequisites:
  - "Ôn tập: Toán học và phân tích dữ liệu cho AI"
assessment: true
---

# NumPy trong tính toán AI

> [!SUMMARY] Tóm tắt nhanh
> Bài này chuyển các phép toán quen thuộc trên từng số sang phép tính trên cả mảng, giúp xử lý batch dữ liệu gọn và rõ hơn. Đây là nền tảng để tạo dữ liệu mô phỏng và xây dựng dự án dự đoán ở các bài tiếp theo.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong AI, một mẫu dữ liệu thường được biểu diễn bằng nhiều đặc trưng, còn nhiều mẫu được gom thành một batch để tính cùng lúc. Nếu xử lý từng phần tử bằng vòng lặp, mã có thể dài và khó nhìn ra cấu trúc toán học. NumPy cung cấp mảng nhiều chiều cùng các phép toán áp dụng đồng loạt lên mảng. Bài học tập trung vào cách đọc hình dạng dữ liệu và dùng những phép toán cơ bản làm nền cho dự án giá nhà kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích cách biểu diễn vector, ma trận và batch bằng ndarray.
- [ ] So sánh vòng lặp Python với phép toán vector hóa trên mảng nhỏ.
- [ ] Vận dụng tích vô hướng và chuẩn hóa trong một phép tính AI đơn giản.
- [ ] Sinh dữ liệu ngẫu nhiên có thể tái lập bằng bộ sinh số của NumPy.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Ôn tập: Toán học và phân tích dữ liệu cho AI](../04-toan-va-du-lieu/06-on-tap-toan-hoc-va-phan-tich-du-lieu-cho-ai.md). Hai ý cần nhớ là vector chứa một dãy giá trị có thứ tự, còn ma trận có hàng và cột; phép nhân vô hướng giữa hai vector cùng số phần tử tạo ra một số. Cài NumPy trong môi trường Python trước khi chạy các ví dụ.

## 4. Thử đoán trước

1. Nếu mỗi dòng là một căn nhà và mỗi cột là một đặc trưng, dữ liệu có dạng vector hay ma trận?
2. Khi cộng một số vào mảng, NumPy có cần một vòng lặp Python viết tường minh không?
3. Vì sao một lần chạy lại đôi khi sinh ra dữ liệu ngẫu nhiên khác lần trước?

## 5. Kiến thức cốt lõi

### 5.1. Vector, ma trận và batch

**ndarray** (mảng nhiều chiều của NumPy) lưu các phần tử cùng kiểu dữ liệu theo các trục. Vector thường có một trục, ví dụ ba đặc trưng của một căn nhà. Ma trận có hai trục: hàng và cột. Khi hàng là mẫu và cột là đặc trưng, một nhóm nhiều mẫu là batch. Một batch gồm bốn nhà, mỗi nhà có ba đặc trưng có thể có dạng `(4, 3)`. Thuộc tính `shape` cho biết kích thước từng trục.

```python
import numpy as np

one_house = np.array([75.0, 2.0, 8.0])
houses = np.array([
    [75.0, 2.0, 8.0],
    [90.0, 3.0, 5.0],
])
print(one_house.shape)  # (3,)
print(houses.shape)     # (2, 3)
```

### 5.2. Vòng lặp và vector hóa

**Vectorization** (vector hóa) là viết phép toán trên cả mảng thay vì tự lặp từng phần tử bằng Python. NumPy vẫn thực hiện công việc trên các phần tử, nhưng biểu thức ở mã Python ngắn và gần với công thức hơn. Hai cách dưới đây đều cộng hai vào từng phần tử:

```python
values = np.array([1, 2, 3])
loop_result = []
for value in values:
    loop_result.append(value + 2)
array_result = values + 2
```

Với mảng nhỏ, khác biệt dễ thấy nhất là cách diễn đạt. Với dữ liệu lớn, phép toán mảng thường tận dụng triển khai tối ưu bên dưới và tránh chi phí vòng lặp Python cho từng phần tử; mức cải thiện phụ thuộc dữ liệu, thư viện và phần cứng, không có một con số cố định áp dụng cho mọi trường hợp.

### 5.3. Tích vô hướng

**Dot product** (tích vô hướng) ghép từng cặp phần tử của hai vector, nhân rồi cộng. Nếu vector đặc trưng là $x$ và trọng số là $w$, điểm tuyến tính là $x \cdot w = \sum_i x_i w_i$. Hai vector phải có cùng số phần tử.

```python
features = np.array([2.0, 3.0, 4.0])
weights = np.array([0.5, 1.0, -0.25])
score = np.dot(features, weights)
```

Tính tay, điểm là $2(0.5)+3(1)+4(-0.25)=3$. Trong mô hình tuyến tính, đây là phần tổng có trọng số trước khi có thể cộng thêm hệ số chệch.

### 5.4. Chuẩn hóa và sinh số ngẫu nhiên

**Normalization** (chuẩn hóa) biến đổi thang đo để các đặc trưng có thể so sánh hoặc phù hợp với thuật toán. Một cách phổ biến là chuẩn hóa min-max: $x'=(x-x_{min})/(x_{max}-x_{min})$. Nếu mọi giá trị bằng nhau thì mẫu số bằng không, cần xử lý riêng thay vì chia trực tiếp.

**Random number generator** (bộ sinh số ngẫu nhiên) tạo các giá trị giả ngẫu nhiên hữu ích khi mô phỏng dữ liệu hoặc khởi tạo thử nghiệm. Dùng `default_rng` với seed cố định giúp lần chạy tái lập cùng chuỗi số trong môi trường tương thích.

```python
rng = np.random.default_rng(7)
samples = rng.normal(loc=0.0, scale=1.0, size=(3, 2))
```

Các giá trị sinh ra có thể khác khi đổi seed, cách gọi hoặc phiên bản thư viện. Không nên coi chúng là dữ liệu thực tế hay kết quả thí nghiệm.

### 5.5. Nhìn dữ liệu theo hình dạng

| Biểu diễn | Số trục thường gặp | Ví dụ shape | Cách hiểu trong AI |
|---|---:|---|---|
| Vector | 1 | `(3,)` | Ba đặc trưng của một mẫu |
| Ma trận | 2 | `(4, 3)` | Bốn mẫu, mỗi mẫu ba đặc trưng |
| Batch | Thường là ma trận | `(batch, features)` | Nhiều mẫu được đưa vào phép tính cùng lúc |

```mermaid
flowchart LR
A["Mẫu 1: đặc trưng"] --> C["Ma trận batch"]
B["Mẫu 2: đặc trưng"] --> C
C --> D["Phép tính vector hóa"]
D --> E["Kết quả theo mẫu"]
```

## 6. Giải thích chi tiết

Chọn quy ước hàng là mẫu, cột là đặc trưng để tránh nhầm lẫn khi lấy dữ liệu. Với ma trận `X` có shape `(n_mau, n_dac_trung)` và vector trọng số `w` có shape `(n_dac_trung,)`, biểu thức `X @ w` tạo một điểm cho mỗi mẫu. Cần kiểm tra trục trước khi tính: nếu số cột của `X` không bằng số phần tử của `w`, phép nhân không tương thích.

Chuẩn hóa cũng cần được áp dụng nhất quán. Nếu tính min và max trên tập huấn luyện, hãy dùng chính các giá trị đó để biến đổi dữ liệu mới; nếu tự tính lại trên từng batch, thang đo giữa các batch có thể không còn nhất quán. Với vector có độ dài bằng không, chuẩn hóa theo chuẩn Euclid sẽ chia cho không, nên phải có quy tắc xử lý.

> [!TIP] Kiểm tra shape
> Trước phép nhân ma trận, in `X.shape` và `w.shape`. Hãy xác nhận trục đặc trưng của `X` khớp với số trọng số.

> [!WARNING] Rò rỉ dữ liệu
> Khi chia dữ liệu huấn luyện và kiểm tra, chỉ ước lượng min và max từ tập huấn luyện. Tính thống kê chuẩn hóa bằng cả tập kiểm tra có thể làm lộ thông tin của tập này vào quy trình huấn luyện.

> [!NOTE] Seed tái lập
> Seed cố định giúp kiểm soát tạo dữ liệu trong ví dụ. Nó không làm cho mọi quy trình AI tự động tái lập nếu các nguồn ngẫu nhiên khác hoặc môi trường tính toán không được kiểm soát.

## 7. Ví dụ minh họa

Giả sử một nhóm có hai căn nhà, mỗi căn được mô tả bằng diện tích, số phòng ngủ và tuổi căn nhà. Ta muốn tạo điểm tuyến tính bằng trọng số `[0.02, 1.5, -0.1]`.

Bước 1: ghi hai mẫu thành ma trận, mỗi hàng là một căn nhà. Bước 2: ghi ba trọng số thành vector, mỗi phần tử ứng với một cột. Bước 3: nhân ma trận với vector. Bước 4: kiểm tra shape kết quả: hai mẫu đầu vào tạo hai điểm.

```python
X = np.array([
    [70.0, 2.0, 10.0],
    [95.0, 3.0, 4.0],
])
w = np.array([0.02, 1.5, -0.1])
points = X @ w
print(points.shape)  # (2,)
```

Tính tay, điểm căn thứ nhất là $70(0.02)+2(1.5)+10(-0.1)=2.4$. Dấu âm của trọng số tuổi làm điểm giảm khi tuổi tăng, còn trọng số diện tích dương làm điểm tăng khi diện tích tăng. Đây chỉ là minh họa phép tính, không phải mô hình giá nhà đã được huấn luyện.

## 8. Thực hành

Tạo vector `a` gồm `[2, 4, 6]`, vector trọng số `w` gồm `[1, 0.5, -1]`; dùng vòng lặp để tính tích từng cặp và tổng, rồi tính lại bằng `np.dot`. Chuẩn hóa `a` theo min-max. Tạo ma trận hai hàng bằng `a` và một vector khác do bạn chọn, sau đó kiểm tra shape.

- [ ] Tạo các mảng bằng `np.array`.
- [ ] Tính tích vô hướng bằng vòng lặp và `np.dot`.
- [ ] Chuẩn hóa min-max và giải thích min, max lấy từ đâu.
- [ ] In shape của vector và ma trận.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
a = np.array([2.0, 4.0, 6.0])
w = np.array([1.0, 0.5, -1.0])
manual = sum(a[i] * w[i] for i in range(len(a)))
vectorized = np.dot(a, w)
scaled = (a - a.min()) / (a.max() - a.min())
other = np.array([1.0, 3.0, 5.0])
batch = np.vstack([a, other])
print(manual, vectorized, scaled, batch.shape)
```

Hai cách tính tích vô hướng phải cho kết quả giống nhau, vì chúng thực hiện cùng phép nhân từng cặp rồi cộng. Dữ liệu chuẩn hóa dùng min và max của `a`; `batch` có hai hàng và ba cột.

</details>

## 9. Những lỗi thường gặp

- **Nhầm vector với ma trận** — vector có một trục, ma trận có hai; xem `shape` thay vì chỉ nhìn cách in.
- **Nhầm tích vô hướng với nhân từng phần tử** — `np.dot(a, w)` cộng các tích, còn `a * w` trả về một vector tích.
- **Nhầm chuẩn hóa với chia tùy ý** — công thức phải xác định thang đo và xử lý trường hợp min bằng max.
- **Nhầm seed với dữ liệu thật** — seed giúp tái lập chuỗi giả ngẫu nhiên, không chứng minh dữ liệu phản ánh thế giới thực.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả một vector đặc trưng của một mẫu bạn tự nghĩ ra.
2. Hãy giải thích vì sao một batch thường được lưu thành ma trận.
3. Hãy nói khi nào bạn chọn phép toán vector hóa thay cho vòng lặp tường minh.
4. Hãy giải thích vai trò của seed trong một ví dụ sinh dữ liệu.

## 11. Câu hỏi ôn tập

### Câu 1

Mỗi hàng trong ma trận `X` là một mẫu, mỗi cột là một đặc trưng. Shape `(5, 3)` biểu thị điều gì?

A. Năm mẫu, mỗi mẫu ba đặc trưng  
B. Ba mẫu, mỗi mẫu năm đặc trưng  
C. Một mẫu có năm giá trị và ba nhãn  
D. Mười lăm mẫu chỉ có một đặc trưng  

**Đáp án:** A. **Giải thích:** Trục đầu có năm hàng mẫu và trục thứ hai có ba cột đặc trưng.

### Câu 2

Với hai vector cùng độ dài, phép toán nào trả về một số bằng tổng các tích từng cặp phần tử?

A. `a + b`  
B. `np.dot(a, b)`  
C. `a * b`  
D. `a.reshape(-1)`  

**Đáp án:** B. **Giải thích:** Tích vô hướng nhân từng cặp rồi cộng; `a * b` chỉ cho vector tích từng phần tử.

### Câu 3

Cách nào tạo bộ sinh số ngẫu nhiên hiện đại của NumPy với seed được đặt rõ?

A. `np.array(seed=7)`  
B. `np.random.seed(None)`  
C. `np.random.default_rng(7)`  
D. `np.dot(7, 7)`  

**Đáp án:** C. **Giải thích:** `default_rng` tạo bộ sinh số và nhận seed làm đầu vào.

### Câu 4

Để chuẩn hóa min-max vector `x`, công thức phù hợp là công thức nào?

A. $x'=x+x_{max}$  
B. $x'=x/x_{min}$  
C. $x'=x_{max}-x_{min}$  
D. $x'=(x-x_{min})/(x_{max}-x_{min})$  

**Đáp án:** D. **Giải thích:** Công thức trừ min rồi chia cho khoảng min-max, với điều kiện khoảng khác không.

### Câu 5

Đúng hay sai: nếu hai vector có cùng phần tử, `a * b` luôn là tích vô hướng và trả về một số.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phép `*` trên hai mảng NumPy nhân từng phần tử và trả về mảng; tích vô hướng có thể dùng `np.dot`.

### Câu 6

Phát biểu nào đúng về vector hóa (chọn nhiều)?

A. Có thể diễn đạt một phép tính áp dụng cho cả mảng trong một biểu thức.  
B. Luôn bảo đảm thời gian chạy cố định trên mọi máy tính.  
C. Có thể giảm nhu cầu viết vòng lặp Python cho từng phần tử.  
D. Tự động sửa dữ liệu thiếu trước khi tính.  

**Đáp án:** A, C. **Giải thích:** Vector hóa giúp biểu thức gọn và thường tránh vòng lặp Python tường minh; nó không bảo đảm thời gian cố định và không tự làm sạch dữ liệu.

### Câu 7

Vì sao nên đặt seed khi tạo dữ liệu giả ngẫu nhiên cho một ví dụ cần tái lập? **Đáp án:** Seed cố định giúp bộ sinh số tạo lại chuỗi giả ngẫu nhiên tương ứng trong cùng điều kiện. Nhờ đó có thể so sánh hoặc gỡ lỗi ví dụ mà không bị thay đổi đầu vào ngẫu nhiên ở mỗi lần chạy.

## 12. Tóm tắt kiến thức

- Vector biểu diễn một dãy đặc trưng; ma trận thường gom nhiều mẫu theo hàng và đặc trưng theo cột.
- Vector hóa áp dụng phép toán trên mảng và giúp mã gần với biểu thức toán hơn.
- Tích vô hướng nhân các cặp phần tử rồi cộng thành một số.
- Chuẩn hóa thay đổi thang đo; cần xử lý mẫu số bằng không và tránh rò rỉ thống kê từ tập kiểm tra.
- Bộ sinh số ngẫu nhiên có seed hỗ trợ tái lập ví dụ, nhưng dữ liệu tạo ra vẫn là giả ngẫu nhiên.

## 13. Tài liệu tham khảo

- Lập trình Python cho trí tuệ nhân tạo
- NumPy User Guide
- NumPy Reference: ndarray
- Đại số tuyến tính: vector và tích vô hướng

## 14. Bài học tiếp theo

Học [Dự án dữ liệu tự sinh 2: dự đoán giá nhà](./02-du-an-du-lieu-tu-sinh-2-du-doan-gia-nha.md) để dùng các phép toán trên dữ liệu mô phỏng trong một quy trình dự đoán cụ thể.
