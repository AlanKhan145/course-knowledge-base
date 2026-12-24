---
id: "dl1--06"
title: "Đồ thị tính toán và gradient descent cho hồi quy logistic"
description: "Sau bài này, bạn tính được đạo hàm bằng đồ thị tính toán và tự viết được một bước gradient descent cho hồi quy logistic trên nhiều mẫu."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "do-thi-tinh-toan", "lan-truyen-nguoc", "gradient-descent", "hoi-quy-logistic"]
objectives:
  - "Vận dụng đồ thị tính toán để thực hiện lan truyền tiến và lan truyền ngược cho một biểu thức nhỏ"
  - "Giải thích cách quy tắc dây chuyền dẫn tới đạo hàm của hàm mất mát theo z, trọng số và bias"
  - "Tính bằng tay một bước gradient descent cho hồi quy logistic"
  - "So sánh cách tính gradient bằng vòng lặp với cách tính vector hóa trên m mẫu"
prerequisites:
  - "Bài trước: Gradient descent và đạo hàm"
assessment: true
---

# Đồ thị tính toán và gradient descent cho hồi quy logistic

> [!SUMMARY] Tóm tắt nhanh
> Đồ thị tính toán chia một công thức phức tạp thành các phép tính nhỏ, đi xuôi để lấy giá trị và đi ngược để lấy đạo hàm. Đây là cách hồi quy logistic, và sau này là mạng nơ-ron, biết phải chỉnh từng tham số theo hướng nào.

## 1. Tổng quan

Gradient descent cần đạo hàm của hàm chi phí theo từng tham số. Với một công thức gồm nhiều phép tính lồng nhau, tính đạo hàm trong một lần rất dễ nhầm. **Computation graph** (đồ thị tính toán) giải quyết việc này bằng cách tách công thức thành từng bước nhỏ rồi áp dụng quy tắc dây chuyền cho từng bước. Bài này bắt đầu với một biểu thức ba biến, sau đó dùng đúng cách làm ấy cho hồi quy logistic, từ một mẫu đến $m$ mẫu.

## 2. Mục tiêu học tập

- [ ] Vận dụng đồ thị tính toán để thực hiện lan truyền tiến và lan truyền ngược cho một biểu thức nhỏ.
- [ ] Giải thích cách quy tắc dây chuyền dẫn tới đạo hàm của hàm mất mát theo $z$, trọng số và bias.
- [ ] Tính bằng tay một bước gradient descent cho hồi quy logistic.
- [ ] So sánh cách tính gradient bằng vòng lặp với cách tính vector hóa trên $m$ mẫu.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước bài [Gradient descent và đạo hàm](./02-gradient-descent-va-dao-ham.md).

Hai điều cần nhớ:

- Đạo hàm $\frac{dJ}{dv}$ cho biết khi $v$ tăng một lượng rất nhỏ thì $J$ thay đổi gấp bao nhiêu lần lượng đó.
- Gradient descent cập nhật tham số theo hướng ngược với đạo hàm: $w := w - \alpha \frac{dJ}{dw}$, trong đó $\alpha$ là **learning rate** (tốc độ học).

## 4. Thử đoán trước

1. Với $J = 3(a + bc)$, nếu $a$ tăng thêm 0,001 thì $J$ tăng thêm khoảng bao nhiêu?
2. Muốn biết $b$ ảnh hưởng thế nào đến $J$, bạn phải đi qua những phép tính trung gian nào?
3. Nếu mô hình đoán xác suất 0,9 trong khi nhãn đúng là 0, trọng số của một đặc trưng dương nên tăng hay giảm?

## 5. Kiến thức cốt lõi

### 5.1. Hai lượt tính trong mạng nơ-ron

Mỗi lần học, mạng nơ-ron làm hai việc theo hai chiều ngược nhau.

| Tiêu chí | **Forward pass** (lan truyền tiến) | **Backward pass** (lan truyền ngược, **backpropagation**) |
|---|---|---|
| Mục đích | Tính đầu ra và giá trị $J$ | Tính đạo hàm (gradient) để tối ưu |
| Chiều đi trên đồ thị | Từ trái sang phải | Từ phải sang trái |
| Điểm bắt đầu | Các biến đầu vào | Kết quả cuối cùng |
| Điểm kết thúc | Kết quả cuối cùng | Các biến đầu vào và tham số |

### 5.2. Đồ thị tính toán và lan truyền tiến

Xét hàm $J$ phụ thuộc ba biến $a, b, c$:

$$J = 3(a + bc)$$

Máy tính không tính cả biểu thức trong một phép. Nó làm ba bước:

1. $u = b \times c$ (nhận đầu vào từ $b$ và $c$).
2. $v = a + u$ (nhận đầu vào từ $a$ và $u$).
3. $J = 3 \times v$ (nhận đầu vào từ $v$).

Mỗi biến là một nút, mũi tên chỉ ra giá trị nào được dùng để tính giá trị nào.

```mermaid
flowchart LR
    B["b = 3"] --> U["u = b × c = 6"]
    C["c = 2"] --> U
    A["a = 5"] --> V["v = a + u = 11"]
    U --> V
    V --> J["J = 3 × v = 33"]
```

Với $a = 5$, $b = 3$, $c = 2$, đi từ trái sang phải ta được $u = 3 \times 2 = 6$, rồi $v = 5 + 6 = 11$, rồi $J = 3 \times 11 = 33$. Kiểm tra lại bằng công thức gốc: $J = 3 \times (5 + 3 \times 2) = 33$.

### 5.3. Lan truyền ngược trên đồ thị

Bây giờ đi từ phải sang trái. Công cụ duy nhất cần dùng là **chain rule** (quy tắc dây chuyền): nếu $b$ làm đổi $u$, $u$ làm đổi $v$ và $v$ làm đổi $J$, thì ta nhân các tốc độ thay đổi dọc theo đường đi đó.

| Thứ tự | Đạo hàm cần tính | Cách tính | Giá trị khi $b = 3$, $c = 2$ |
|---|---|---|---|
| 1 | $\frac{dJ}{dv}$ | đạo hàm của $3v$ | 3 |
| 2 | $\frac{dJ}{da}$ | $\frac{dJ}{dv} \times \frac{dv}{da} = 3 \times 1$ | 3 |
| 3 | $\frac{dJ}{du}$ | $\frac{dJ}{dv} \times \frac{dv}{du} = 3 \times 1$ | 3 |
| 4 | $\frac{dJ}{db}$ | $\frac{dJ}{du} \times \frac{du}{db} = 3 \times c$ | 6 |
| 5 | $\frac{dJ}{dc}$ | $\frac{dJ}{du} \times \frac{du}{dc} = 3 \times b$ | 9 |

Kết quả tổng quát là $\frac{dJ}{db} = 3c$ và $\frac{dJ}{dc} = 3b$. Lưu ý rằng $\frac{dJ}{dv}$ được tính một lần rồi dùng lại cho $a$ và $u$. Tương tự, $\frac{dJ}{du}$ được dùng lại cho $b$ và $c$.

Đồ thị tính toán có hai lợi ích: tổ chức các phép tính theo trình tự rõ ràng, và giúp theo dõi mỗi biến ảnh hưởng đến kết quả cuối cùng ra sao. Trong học máy, $J$ thường là **cost function** (hàm chi phí) cần tối ưu, và mô hình dùng đồ thị để tính cả giá trị hàm lẫn đạo hàm.

### 5.4. Đồ thị tính toán của hồi quy logistic

Xét một mẫu có hai đặc trưng $x_1, x_2$. Mô hình có hai **weights** (trọng số) $w_1, w_2$ và một **bias** (hệ số tự do) $b$. Lan truyền tiến gồm ba bước:

$$z = w_1 x_1 + w_2 x_2 + b$$

$$a = \hat{y} = \sigma(z) = \frac{1}{1 + e^{-z}}$$

$$L(a, y) = -\left[\, y \log a + (1 - y) \log(1 - a) \,\right]$$

Ở đây $y$ là nhãn thực tế (0 hoặc 1), $a$ là đầu ra dự đoán của mô hình, $\log$ là logarit tự nhiên. $L$ là **loss function** (hàm mất mát) dạng **cross-entropy** (entropy chéo), đo độ sai trên một mẫu.

```mermaid
flowchart LR
    X["Đặc trưng x1, x2"] --> Z["Tổng có trọng số z"]
    P["Tham số w1, w2, b"] --> Z
    Z --> A["Dự đoán a = sigmoid z"]
    A --> L["Mất mát L"]
    Y["Nhãn y"] --> L
```

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học có chỗ dùng chữ Y cho cả đầu ra dự đoán lẫn nhãn thực tế. Bài này tách rõ: $a$ (hay $\hat{y}$) là dự đoán của mô hình, còn $y$ là nhãn thực tế.

### 5.5. Lan truyền ngược cho một mẫu

Đi ngược đồ thị, ta lần lượt tính:

**Bước 1, đạo hàm theo $a$:**

$$\frac{dL}{da} = -\frac{y}{a} + \frac{1 - y}{1 - a}$$

**Bước 2, đạo hàm theo $z$:** hàm sigmoid có $\frac{da}{dz} = a(1 - a)$, nên

$$\frac{dL}{dz} = \frac{dL}{da} \times \frac{da}{dz} = \left(-\frac{y}{a} + \frac{1 - y}{1 - a}\right) a(1 - a) = -y(1 - a) + (1 - y)a = a - y$$

**Bước 3, đạo hàm theo tham số:**

$$\frac{dL}{dw_1} = x_1 (a - y), \quad \frac{dL}{dw_2} = x_2 (a - y), \quad \frac{dL}{db} = a - y$$

Trong mã, người ta thường đặt tên ngắn: `da`, `dz`, `dw1`, `dw2`, `db`. Mỗi tên là đạo hàm của hàm mất mát (hoặc chi phí) theo biến đó, ví dụ `dz` nghĩa là $\frac{dL}{dz}$.

Có gradient rồi thì cập nhật tham số:

$$w_1 := w_1 - \alpha \, dw_1, \quad w_2 := w_2 - \alpha \, dw_2, \quad b := b - \alpha \, db$$

### 5.6. Gradient trên nhiều mẫu

Với $m$ mẫu huấn luyện, hàm chi phí là trung bình các mất mát: $J = \frac{1}{m}\sum_{i=1}^{m} L(a^{(i)}, y^{(i)})$. Đạo hàm của trung bình bằng trung bình của đạo hàm, nên:

$$dw_1 = \frac{1}{m}\sum_{i=1}^{m} dw_1^{(i)}, \quad dw_2 = \frac{1}{m}\sum_{i=1}^{m} dw_2^{(i)}, \quad db = \frac{1}{m}\sum_{i=1}^{m} db^{(i)}$$

Thuật toán gồm năm bước:

1. **Khởi tạo** các biến cộng dồn: $J = 0$, $dw_1 = 0$, $dw_2 = 0$, $db = 0$.
2. **Lặp qua từng mẫu** $i$: tính $z^{(i)} = w^T x^{(i)} + b$ và $a^{(i)} = \sigma(z^{(i)})$. Cộng vào $J$ giá trị $-[y^{(i)} \log a^{(i)} + (1 - y^{(i)}) \log(1 - a^{(i)})]$. Tính $dz^{(i)} = a^{(i)} - y^{(i)}$, rồi cộng $x_1^{(i)} dz^{(i)}$ vào $dw_1$, cộng $x_2^{(i)} dz^{(i)}$ vào $dw_2$, cộng $dz^{(i)}$ vào $db$.
3. **Chia trung bình:** chia $J$, $dw_1$, $dw_2$, $db$ cho $m$.
4. **Cập nhật** $w_1$, $w_2$, $b$ bằng gradient descent.
5. **Lặp lại** từ bước 1 nhiều lần.

```mermaid
flowchart TD
    S["Đặt J và các gradient về 0"] --> F["Với từng mẫu tính z, a, mất mát"]
    F --> G["Cộng dồn gradient của mẫu"]
    G --> D["Chia trung bình cho m"]
    D --> U["Cập nhật w1, w2, b"]
    U --> S
```

## 6. Giải thích chi tiết

### Vì sao phải đi ngược

Đạo hàm của $J$ theo một biến ở gần đầu vào phụ thuộc vào đạo hàm ở các bước phía sau nó. Muốn có $\frac{dJ}{db}$ thì cần $\frac{dJ}{du}$, muốn có $\frac{dJ}{du}$ thì cần $\frac{dJ}{dv}$. Đi từ phải sang trái, mỗi đại lượng cần dùng đều đã có sẵn và chỉ phải tính một lần. Với mạng có rất nhiều tham số, việc dùng lại kết quả trung gian này tiết kiệm rất nhiều phép tính.

Lan truyền ngược cũng cần các giá trị của lượt đi xuôi. Ví dụ $\frac{dJ}{db} = 3c$ cần biết $c$, còn $dz = a - y$ cần biết $a$. Vì vậy mỗi vòng huấn luyện luôn chạy lan truyền tiến trước.

### Đọc ý nghĩa của gradient

$dz = a - y$ chính là sai số dự đoán. Nếu $y = 1$ mà $a$ nhỏ thì $dz$ âm. Với đặc trưng $x_1$ dương, $dw_1$ cũng âm, nên phép trừ $w_1 - \alpha \, dw_1$ làm $w_1$ tăng, kéo dự đoán lên. Nếu $y = 0$ mà $a$ lớn thì mọi chiều đảo lại.

Gradient của trọng số còn tỉ lệ với $x_j$. Đặc trưng bằng 0 trong một mẫu thì mẫu đó không làm thay đổi trọng số tương ứng.

> [!TIP] Kiểm tra bằng số
> Muốn kiểm tra một đạo hàm, hãy tăng biến đó thêm 0,001 rồi tính lại đầu ra. Với $a = 5$, $b = 3$, $c = 2$, tăng $b$ thành 3,001 thì $J$ đổi từ 33 thành 33,006. Mức tăng gấp 6 lần 0,001, khớp với $\frac{dJ}{db} = 6$.

> [!WARNING] Cộng dồn và đặt lại
> Các biến `dw1`, `dw2`, `db` được cộng dồn qua mọi mẫu trong một vòng, nên phải đặt về 0 ở đầu mỗi vòng gradient descent. Nếu quên, gradient của vòng cũ lẫn vào vòng mới và hướng cập nhật bị sai.

### Vòng lặp for và vector hóa

Cách viết bằng vòng lặp dễ hiểu nhưng chậm khi dữ liệu lớn. Nếu có $n_x$ đặc trưng, bạn còn cần thêm một vòng lặp qua các đặc trưng để thay cho hai dòng `dw1`, `dw2`. **Vectorization** (vector hóa) thay các vòng lặp đó bằng phép toán trên ma trận. Gọi $X$ có hình $(n_x, m)$ với mỗi cột là một mẫu, $w$ có hình $(n_x, 1)$, còn $Z$, $A$, $Y$, $dZ$ có hình $(1, m)$:

$$Z = w^T X + b, \quad A = \sigma(Z), \quad dZ = A - Y$$

$$dw = \frac{1}{m} X \, dZ^T, \quad db = \frac{1}{m} \sum_{i=1}^{m} dZ^{(i)}$$

Cách này tăng tốc huấn luyện đáng kể, đặc biệt với dữ liệu lớn, vì thư viện số xử lý cả mảng cùng lúc.

> [!NOTE] Vòng lặp còn lại
> Vector hóa bỏ được vòng lặp qua các mẫu và qua các đặc trưng. Vòng lặp qua các lần cập nhật gradient descent vẫn còn, vì lần sau phải dùng tham số do lần trước tạo ra.

## 7. Ví dụ minh họa

Ví dụ minh họa: một mẫu có $x_1 = 1$, $x_2 = 2$, nhãn $y = 1$. Tham số hiện tại là $w_1 = 0{,}5$, $w_2 = -0{,}5$, $b = 0{,}5$, tốc độ học $\alpha = 0{,}1$. Các số dưới đây được tính tay.

**Bước 1, lan truyền tiến.** Phải có dự đoán trước thì mới biết sai bao nhiêu.

$$z = 0{,}5 \times 1 + (-0{,}5) \times 2 + 0{,}5 = 0, \quad a = \sigma(0) = 0{,}5, \quad L = -\log 0{,}5 \approx 0{,}693$$

**Bước 2, tính $dz$.** Đây là đại lượng chung cho mọi tham số.

$$dz = a - y = 0{,}5 - 1 = -0{,}5$$

Có thể kiểm tra bằng đường dài: $\frac{dL}{da} = -\frac{1}{0{,}5} = -2$ và $\frac{da}{dz} = 0{,}5 \times 0{,}5 = 0{,}25$, tích bằng $-0{,}5$.

**Bước 3, gradient của tham số.** Nhân $dz$ với đầu vào tương ứng.

$$dw_1 = 1 \times (-0{,}5) = -0{,}5, \quad dw_2 = 2 \times (-0{,}5) = -1, \quad db = -0{,}5$$

**Bước 4, cập nhật.** Trừ đi $\alpha$ nhân gradient.

$$w_1 = 0{,}55, \quad w_2 = -0{,}4, \quad b = 0{,}55$$

**Bước 5, kiểm tra.** Chạy lại lan truyền tiến: $z = 0{,}55 - 0{,}8 + 0{,}55 = 0{,}3$, $a = \sigma(0{,}3) \approx 0{,}574$, $L \approx 0{,}554$. Dự đoán đã gần nhãn 1 hơn và mất mát giảm từ 0,693 xuống 0,554.

## 8. Thực hành

**Đề bài.** Có hai mẫu huấn luyện, mỗi mẫu hai đặc trưng:

| Mẫu | $x_1$ | $x_2$ | $y$ |
|---|---|---|---|
| 1 | 1 | 2 | 1 |
| 2 | 2 | -1 | 0 |

Khởi tạo $w_1 = w_2 = b = 0$ và lấy $\alpha = 0{,}1$. Hãy thực hiện một bước gradient descent.

- [ ] Tính $a$ cho từng mẫu và chi phí $J$.
- [ ] Tính $dz$ cho từng mẫu.
- [ ] Tính $dw_1$, $dw_2$, $db$ trung bình.
- [ ] Cập nhật tham số và tính lại $J$.
- [ ] Viết lại phép tính gradient bằng NumPy theo cách vector hóa.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Vì mọi tham số bằng 0 nên $z = 0$ và $a = 0{,}5$ ở cả hai mẫu, $J = \log 2 \approx 0{,}693$.

Sai số: $dz^{(1)} = -0{,}5$ và $dz^{(2)} = 0{,}5$.

$$dw_1 = \frac{1 \times (-0{,}5) + 2 \times 0{,}5}{2} = 0{,}25$$

$$dw_2 = \frac{2 \times (-0{,}5) + (-1) \times 0{,}5}{2} = -0{,}75$$

$$db = \frac{-0{,}5 + 0{,}5}{2} = 0$$

Cập nhật: $w_1 = -0{,}025$, $w_2 = 0{,}075$, $b = 0$. Khi đó $z^{(1)} = 0{,}125$, $z^{(2)} = -0{,}125$ và $J \approx 0{,}633$ (tính tay). Chi phí đã giảm.

Đoạn mã sau thực hiện đúng một bước đó:

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

X = np.array([[1.0, 2.0],
              [2.0, -1.0]])   # hình (n_x, m), mỗi cột một mẫu
Y = np.array([[1.0, 0.0]])    # hình (1, m)
w = np.zeros((2, 1))
b = 0.0
alpha = 0.1
m = X.shape[1]

A = sigmoid(np.dot(w.T, X) + b)
J = -np.sum(Y * np.log(A) + (1 - Y) * np.log(1 - A)) / m

dZ = A - Y
dw = np.dot(X, dZ.T) / m
db = np.sum(dZ) / m

w = w - alpha * dw
b = b - alpha * db
print(J, dw.ravel(), db, w.ravel(), b)
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm mất mát $L$ với chi phí $J$** — $L$ đo độ sai trên một mẫu, $J$ là trung bình của $L$ trên cả $m$ mẫu. Gradient dùng để cập nhật là gradient của $J$.
- **Nhầm dự đoán $a$ với nhãn $y$** — $a$ là số nằm giữa 0 và 1 do mô hình tính ra, $y$ là đáp án có sẵn trong dữ liệu. Đảo thứ tự thành $y - a$ rồi vẫn dùng phép trừ khi cập nhật sẽ đẩy tham số ngược hướng.
- **Nhầm $dz$ với $dw$** — $dz = a - y$ là đạo hàm theo tổng có trọng số. Muốn có $dw_j$ phải nhân thêm $x_j$. Riêng $db$ bằng $dz$ vì hệ số của $b$ là 1.
- **Nhầm cập nhật theo từng mẫu với cập nhật sau cả tập** — trong thuật toán của bài này, vòng lặp qua mẫu chỉ cộng dồn gradient. Tham số được cập nhật một lần sau khi đã chia trung bình.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Đồ thị tính toán là gì, và nó giúp gì khi công thức có nhiều lớp phép tính?
2. Vì sao lan truyền ngược đi từ phải sang trái mà không đi từ trái sang phải?
3. $dz = a - y$ nói gì về dự đoán, và nó ảnh hưởng đến $w_1$ ra sao?
4. Vector hóa thay đổi điều gì so với vòng lặp, và điều gì giữ nguyên?

## 11. Câu hỏi ôn tập

### Câu 1

Cho $J = 3(a + bc)$ với $a = 1$, $b = 4$, $c = 5$. Đạo hàm $\frac{dJ}{dc}$ bằng bao nhiêu?

A. 15  
B. 12  
C. 63  
D. 3  

**Đáp án:** B. **Giải thích:** $\frac{dJ}{dc} = 3b = 3 \times 4 = 12$. Số 15 là $3c$, tức đạo hàm theo $b$. Số 63 là giá trị của $J$. Số 3 là đạo hàm theo $a$.

### Câu 2

Phát biểu nào mô tả đúng lượt lan truyền ngược trên đồ thị tính toán?

A. Đi từ trái sang phải để tính giá trị đầu ra từ các biến đầu vào  
B. Đi từ phải sang trái để tính lại giá trị các biến đầu vào từ đầu ra  
C. Đi từ phải sang trái để tính đạo hàm của đầu ra theo các biến trước nó  
D. Đi từ trái sang phải để cập nhật tham số ngay tại mỗi phép tính  

**Đáp án:** C. **Giải thích:** lan truyền ngược dùng quy tắc dây chuyền từ kết quả cuối về các biến đầu vào để lấy đạo hàm. A mô tả lan truyền tiến. B sai vì lượt ngược không khôi phục giá trị đầu vào. D sai cả về chiều đi lẫn mục đích.

### Câu 3

Một mẫu có $x_1 = 3$, nhãn $y = 1$ và mô hình hồi quy logistic dự đoán $a = 0{,}8$. Trọng số hiện tại $w_1 = 1$, tốc độ học $\alpha = 0{,}5$. Sau một bước gradient descent chỉ trên mẫu này, $w_1$ bằng bao nhiêu?

A. 0,7  
B. 1,1  
C. 1,6  
D. 1,3  

**Đáp án:** D. **Giải thích:** $dz = 0{,}8 - 1 = -0{,}2$, $dw_1 = 3 \times (-0{,}2) = -0{,}6$, nên $w_1 = 1 - 0{,}5 \times (-0{,}6) = 1{,}3$. A là kết quả khi cộng nhầm dấu. B là kết quả khi quên nhân $x_1$. C là kết quả khi quên nhân $\alpha$.

### Câu 4

Với một mẫu trong hồi quy logistic dùng hàm sigmoid và mất mát cross-entropy, những công thức nào đúng? (chọn nhiều)

A. $\frac{dL}{da} = -\frac{y}{a} + \frac{1 - y}{1 - a}$  
B. $\frac{da}{dz} = a(1 - a)$  
C. $\frac{dL}{db} = x_1 (a - y)$  
D. $\frac{dL}{dw_2} = x_2 (a - y)$  

**Đáp án:** A, B, D. **Giải thích:** A là đạo hàm của cross-entropy theo $a$, B là đạo hàm của sigmoid, D là kết quả của quy tắc dây chuyền cho $w_2$. C sai vì $b$ không nhân với đặc trưng nào, nên $\frac{dL}{db} = a - y$.

### Câu 5

Đúng hay sai: trong thuật toán gradient descent trên toàn bộ $m$ mẫu, các tham số được cập nhật sau khi đã cộng dồn gradient của tất cả các mẫu và chia cho $m$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** vòng lặp qua mẫu chỉ tích lũy gradient với cùng một bộ tham số. Sau đó gradient được lấy trung bình và tham số được cập nhật một lần.

### Câu 6

Cho $X$ có hình $(n_x, m)$, còn $A$ và $Y$ có hình $(1, m)$. Biểu thức nào tính đúng gradient trung bình $dw$ có hình $(n_x, 1)$?

A. $\frac{1}{m} X (A - Y)^T$  
B. $\frac{1}{m} X^T (A - Y)^T$  
C. $\frac{1}{m} \sum_{i=1}^{m} \left(a^{(i)} - y^{(i)}\right)$  
D. $X (A - Y)^T$, không cần chia cho số mẫu  

**Đáp án:** A. **Giải thích:** $X$ hình $(n_x, m)$ nhân $(A - Y)^T$ hình $(m, 1)$ cho kết quả hình $(n_x, 1)$, chia $m$ để lấy trung bình. B không khớp kích thước trong trường hợp tổng quát. C là công thức của $db$. D cho tổng gradient chứ không phải trung bình.

### Câu 7

Giả sử bạn An viết vòng lặp huấn luyện hồi quy logistic và khai báo `dw1 = 0` một lần duy nhất, trước vòng lặp qua các lần gradient descent. Hậu quả là gì?

A. Chương trình chỉ xử lý được mẫu đầu tiên trong mỗi lần lặp  
B. Gradient của mỗi lần lặp tự động được chia đúng cho số mẫu  
C. Gradient của các lần lặp trước bị cộng lẫn vào lần lặp hiện tại  
D. Trọng số giữ nguyên giá trị khởi tạo trong suốt quá trình huấn luyện  

**Đáp án:** C. **Giải thích:** `dw1` là biến cộng dồn nên phải đặt về 0 ở đầu mỗi lần lặp. Nếu không, nó mang theo giá trị cũ. Lỗi này không làm mất các mẫu, không tự chuẩn hóa gradient và không khiến trọng số đứng yên.

### Câu 8

Câu tự luận ngắn: vì sao khi tính gradient trên đồ thị tính toán, người ta đi từ đầu ra ngược về đầu vào?

**Đáp án:** Đạo hàm theo một biến ở phía trước được tính từ đạo hàm đã có ở phía sau nhờ quy tắc dây chuyền. Đi từ đầu ra ngược về giúp mỗi đạo hàm trung gian chỉ tính một lần rồi dùng lại cho nhiều biến.

## 12. Tóm tắt kiến thức

- Đồ thị tính toán tách một hàm thành các phép tính nhỏ. Lan truyền tiến đi từ trái sang phải để tính giá trị, lan truyền ngược đi từ phải sang trái để tính đạo hàm.
- Quy tắc dây chuyền nhân các đạo hàm dọc theo đường đi, ví dụ $\frac{dJ}{db} = \frac{dJ}{du} \times \frac{du}{db}$.
- Hồi quy logistic đi xuôi theo chuỗi $z$, $a = \sigma(z)$, $L(a, y)$.
- Đi ngược ta được $dz = a - y$, $dw_j = x_j \, dz$, $db = dz$.
- Với $m$ mẫu, cộng dồn gradient, chia cho $m$, rồi cập nhật tham số và lặp lại nhiều lần.
- Vector hóa dùng $dw = \frac{1}{m} X \, dZ^T$ để bỏ vòng lặp qua mẫu và đặc trưng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu.
- Nên tự đọc thêm: quy tắc dây chuyền trong giải tích, thuật toán backpropagation, automatic differentiation, binary cross-entropy, tài liệu NumPy về phép nhân ma trận và broadcasting.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Hồi quy logistic như một mạng nơ-ron](./04-on-tap-hoi-quy-logistic-nhu-mot-mang-no-ron.md). Bài ôn tập giúp bạn ghép mô hình, hàm chi phí, đạo hàm và gradient descent thành một quy trình hoàn chỉnh trước khi sang phần vector hóa.
