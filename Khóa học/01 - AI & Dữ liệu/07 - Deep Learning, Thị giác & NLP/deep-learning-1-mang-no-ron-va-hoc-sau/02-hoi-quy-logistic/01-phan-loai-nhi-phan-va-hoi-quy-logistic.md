---
id: "dl1--04"
title: "Phân loại nhị phân và hồi quy logistic"
description: "Sau bài này bạn biểu diễn được dữ liệu ảnh thành ma trận đầu vào, tính được dự đoán, mất mát và chi phí của hồi quy logistic."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "hoi-quy-logistic", "phan-loai-nhi-phan", "ham-mat-mat"]
objectives:
  - "Biểu diễn một tập ảnh thành ma trận X và ma trận nhãn Y với đúng kích thước"
  - "Tính được dự đoán của hồi quy logistic bằng hàm sigmoid và chọn lớp theo ngưỡng"
  - "Phân biệt hàm mất mát với hàm chi phí và tính được cả hai trên vài mẫu"
  - "Giải thích vì sao phân loại nhị phân không dùng hồi quy tuyến tính và lỗi bình phương"
prerequisites:
  - "Bài trước: Ôn tập: Giới thiệu học sâu"
assessment: true
---

# Phân loại nhị phân và hồi quy logistic

> [!SUMMARY] Tóm tắt nhanh
> Hồi quy logistic trả lời câu hỏi có hay không bằng một xác suất từ 0 đến 1. Nó cũng là mạng nơ-ron nhỏ nhất, nên mọi ký hiệu và bước tính ở đây sẽ được dùng lại cho mạng sâu.

## 1. Tổng quan

Nhiều bài toán thực tế chỉ có hai đáp án: email là thư rác hay không, ảnh có mèo hay không, một người có bị tiểu đường hay không. Đây là **binary classification** (phân loại nhị phân), một dạng học có giám sát. Công cụ cơ bản để giải nó là **logistic regression** (hồi quy logistic). Bài này đi từ cách biến ảnh thành số, qua công thức dự đoán, đến cách đo mức sai của mô hình. Cách giảm mức sai đó bằng gradient descent được học kỹ ở phần sau của module.

## 2. Mục tiêu học tập

- [ ] Biểu diễn một tập ảnh thành ma trận $X$ và ma trận nhãn $Y$ với đúng kích thước.
- [ ] Tính được dự đoán của hồi quy logistic bằng hàm sigmoid và chọn lớp theo ngưỡng.
- [ ] Phân biệt hàm mất mát với hàm chi phí và tính được cả hai trên vài mẫu.
- [ ] Giải thích vì sao phân loại nhị phân không dùng hồi quy tuyến tính và lỗi bình phương.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Ôn tập: Giới thiệu học sâu](../01-gioi-thieu/03-on-tap-gioi-thieu-hoc-sau.md).

Hai ý cần nhớ:

- **Học có giám sát** học một ánh xạ từ đầu vào $x$ sang nhãn $y$ nhờ các ví dụ đã có sẵn đáp án.
- Tích vô hướng $w^T x = w_1x_1 + w_2x_2 + \dots + w_nx_n$ là một tổng có trọng số, cho ra một số duy nhất.

## 4. Thử đoán trước

1. Một ảnh màu 64 × 64 pixel chứa bao nhiêu con số?
2. Nếu mô hình trả về giá trị 3 cho câu hỏi "xác suất ảnh có mèo", có gì không ổn?
3. Ảnh có mèo, mô hình A đoán xác suất 0,4 còn mô hình B đoán 0,01. Mô hình B nên bị phạt nặng hơn bao nhiêu?

## 5. Kiến thức cốt lõi

### 5.1. Bức tranh chung: hai chiều tính toán

Một mạng nơ-ron học theo vòng lặp. **Forward propagation** (lan truyền xuôi) đưa dữ liệu qua từng lớp để tạo dự đoán. Với lớp thứ $l$:

$$Z^{[l]} = W^{[l]} A^{[l-1]} + b^{[l]}, \qquad A^{[l]} = g(Z^{[l]})$$

Trong đó $W^{[l]}$ là trọng số, $b^{[l]}$ là hệ số điều chỉnh (bias), $A^{[l-1]}$ là đầu ra của lớp trước ($A^{[0]} = X$), còn $g$ là **activation function** (hàm kích hoạt), ví dụ sigmoid hoặc ReLU.

**Backward propagation** (lan truyền ngược) đi theo chiều ngược lại để tính đạo hàm của hàm chi phí $J$ theo từng tham số. Sau đó **gradient descent** dùng các đạo hàm này để cập nhật:

$$W^{[l]} := W^{[l]} - \alpha \frac{\partial J}{\partial W^{[l]}}, \qquad b^{[l]} := b^{[l]} - \alpha \frac{\partial J}{\partial b^{[l]}}$$

Ở đây $\alpha$ là **learning rate** (tốc độ học), quyết định mỗi bước cập nhật dài hay ngắn.

### 5.2. Ảnh trở thành vector

Máy tính lưu ảnh màu thành ba ma trận số, ứng với ba kênh R (đỏ), G (xanh lá) và B (xanh dương). Ảnh 64 × 64 pixel vì thế có:

$$n_x = 64 \times 64 \times 3 = 12288$$

con số. $n_x$ là số **đặc trưng** đầu vào. Lưu ý nó bằng số pixel nhân với số kênh, không chỉ là số pixel.

**Flattening** (trải phẳng) là xếp toàn bộ 12288 số ấy thành một cột $x$ có kích thước $(n_x, 1)$. Thứ tự xếp nào cũng được, miễn là mọi ảnh dùng chung một thứ tự.

### 5.3. Tập huấn luyện, ma trận X và Y

Một mẫu huấn luyện là một cặp $(x, y)$: $x$ là vector đặc trưng, $y \in \{0, 1\}$ là nhãn. Tập huấn luyện gồm $m$ mẫu:

$$(x^{(1)}, y^{(1)}), (x^{(2)}, y^{(2)}), \dots, (x^{(m)}, y^{(m)})$$

Chỉ số trong ngoặc tròn là số thứ tự của mẫu. Khi cần phân biệt, ta viết $m_{train}$ cho số mẫu huấn luyện và $m_{test}$ cho số mẫu kiểm tra.

Để tính trên cả tập, ta xếp mỗi mẫu thành một **cột**:

| Ký hiệu | Cách tạo | Kích thước |
|---|---|---|
| $x^{(i)}$ | Một ảnh đã trải phẳng | $(n_x, 1)$ |
| $X$ | Ghép $x^{(1)}$ đến $x^{(m)}$ theo cột | $(n_x, m)$ |
| $Y$ | Ghép $y^{(1)}$ đến $y^{(m)}$ theo cột | $(1, m)$ |

Đoạn mã dưới đây làm việc đó trên ảnh giả lập:

```python
import numpy as np

m = 5
rng = np.random.default_rng(0)
images = rng.integers(0, 256, size=(m, 64, 64, 3))

X = images.reshape(m, -1).T / 255.0   # mỗi cột là một ảnh
Y = np.array([[1, 0, 0, 1, 1]])       # nhãn giả định

print(X.shape, Y.shape)
```

Phép chia cho 255 đưa giá trị pixel về đoạn từ 0 đến 1, giúp việc huấn luyện ổn định hơn.

### 5.4. Công thức dự đoán

Đầu ra mong muốn $\hat{y}$ là ước lượng xác suất để $y = 1$ khi đã biết $x$:

$$\hat{y} = P(y = 1 \mid x)$$

Mô hình có hai loại tham số: vector trọng số $w$ kích thước $(n_x, 1)$ (cũng hay viết $W$) và một số thực $b$. Phép tính gồm hai bước:

$$z = w^T x + b, \qquad \hat{y} = \sigma(z) = \frac{1}{1 + e^{-z}}$$

Ở đây $e \approx 2{,}718$ là hằng số Euler và $\sigma$ là **hàm sigmoid**. Nó nén mọi số thực vào khoảng $(0, 1)$:

| Giá trị $z$ | $\sigma(z)$ | Ý nghĩa |
|---|---|---|
| Dương rất lớn | Tiến tới 1 | Gần như chắc chắn thuộc lớp 1 |
| Bằng 0 | Đúng 0,5 | Lưỡng lự, mỗi lớp 50% |
| Âm rất lớn | Tiến tới 0 | Gần như chắc chắn thuộc lớp 0 |

Để ra quyết định, ta đặt ngưỡng 0,5: nếu $\hat{y} > 0{,}5$ thì dự đoán lớp 1, nếu $\hat{y} \le 0{,}5$ thì dự đoán lớp 0.

### 5.5. Hồi quy logistic là một mạng nơ-ron

```mermaid
flowchart LR
    A["Đặc trưng x1"] --> D["Tổng có trọng số z"]
    B["Đặc trưng x2"] --> D
    C["Đặc trưng xn"] --> D
    D --> E["Hàm sigmoid"]
    E --> F["Xác suất dự đoán"]
```

Mô hình có lớp đầu vào $x$, một nơ-ron đầu ra cho ra $\hat{y}$, và **không có lớp ẩn**. Nơ-ron đó làm đúng hai việc của một lớp mạng: tính tổng có trọng số, rồi áp hàm kích hoạt. Khi chèn thêm nhiều lớp ẩn vào giữa, ta được **deep neural network** (mạng nơ-ron sâu).

### 5.6. Đo sai số: mất mát và chi phí

**Loss function** (hàm mất mát) đo sai số trên **một** mẫu. Hồi quy logistic dùng **binary cross-entropy**, còn gọi là log loss:

$$L(\hat{y}, y) = -\,y \log(\hat{y}) - (1 - y)\log(1 - \hat{y})$$

Trong đó $\log$ là logarit tự nhiên. Vì $y$ chỉ bằng 0 hoặc 1, mỗi lần chỉ còn lại một số hạng:

- Nếu $y = 1$ thì $L = -\log(\hat{y})$. $\hat{y}$ càng gần 1, mất mát càng nhỏ.
- Nếu $y = 0$ thì $L = -\log(1 - \hat{y})$. $\hat{y}$ càng gần 0, mất mát càng nhỏ.

**Cost function** (hàm chi phí) là trung bình mất mát trên toàn bộ tập huấn luyện, cho biết bộ tham số hiện tại tốt đến đâu:

$$J(w, b) = -\frac{1}{m} \sum_{i=1}^{m} \left[ y^{(i)} \log \hat{y}^{(i)} + (1 - y^{(i)}) \log (1 - \hat{y}^{(i)}) \right]$$

Huấn luyện mô hình nghĩa là tìm $w$ và $b$ sao cho $J(w, b)$ nhỏ nhất.

## 6. Giải thích chi tiết

### Vì sao không dùng hồi quy tuyến tính?

**Linear regression** (hồi quy tuyến tính) dự đoán $\hat{y} = w^T x + b$. Giá trị này không bị chặn. Nó có thể bằng $-2$ hoặc $3$, và không thể đọc những số đó như xác suất. Việc chọn lớp cũng kém tự nhiên, vì một mẫu nằm rất xa về phía lớp 1 có thể kéo lệch đường khớp và làm xê dịch điểm cắt ngưỡng của các mẫu khác. Sigmoid giữ lại phần tổng tuyến tính nhưng chuyển kết quả thành một xác suất hợp lệ.

Sigmoid còn có đạo hàm rất gọn, $\sigma'(z) = \sigma(z)(1 - \sigma(z))$, thuận lợi cho gradient descent.

> [!NOTE] Ghi chú
> Sigmoid không làm ranh giới phân loại cong đi. Điều kiện $\hat{y} > 0{,}5$ tương đương $w^T x + b > 0$, nên ranh giới vẫn là một đường thẳng hoặc siêu phẳng. Dữ liệu không tách được bằng ranh giới như vậy là lý do cần thêm lớp ẩn.

### Vì sao không dùng lỗi bình phương?

Lỗi bình phương $\frac{1}{2}(\hat{y} - y)^2$ dùng tốt cho hồi quy tuyến tính, nhưng ghép với sigmoid thì gặp hai vấn đề:

1. Hàm chi phí theo $w, b$ trở nên **không lồi**. Bề mặt có thể có nhiều chỗ trũng và vùng phẳng, khiến gradient descent mắc kẹt ở cực tiểu cục bộ.
2. Đạo hàm theo $z$ là $(\hat{y} - y)\,\hat{y}(1 - \hat{y})$. Thừa số $\hat{y}(1 - \hat{y})$ gần bằng 0 khi $\hat{y}$ gần 0 hoặc 1, **kể cả khi dự đoán sai hoàn toàn**. Mô hình sai nặng mà vẫn sửa rất chậm.

Với cross-entropy, đạo hàm theo $z$ rút gọn thành $\hat{y} - y$: sai càng nhiều, tín hiệu sửa càng mạnh. Ví dụ tính tay với $y = 1$ và $z = -6$, khi đó $\hat{y} \approx 0{,}0025$: đạo hàm của lỗi bình phương chỉ khoảng $-0{,}0025$, còn của cross-entropy khoảng $-0{,}9975$.

Cross-entropy cũng làm $J(w, b)$ lồi, tức là mọi cực tiểu đều là cực tiểu toàn cục. Nó xuất phát từ việc cực đại hóa **log-likelihood**: chọn tham số sao cho các nhãn đã quan sát có xác suất cao nhất.

> [!WARNING] Cảnh báo
> Lồi không có nghĩa là chắc chắn hội tụ nhanh. Tốc độ học quá lớn vẫn làm chi phí dao động hoặc tăng, còn tốc độ học quá nhỏ làm huấn luyện kéo dài. Tính lồi này cũng không còn đúng khi mạng có lớp ẩn.

### Các cách tối ưu thường gặp

| Phương pháp | Dữ liệu cho mỗi lần cập nhật | Đặc điểm |
|---|---|---|
| Gradient descent | Toàn bộ tập huấn luyện | Đường đi ổn định, mỗi bước tốn kém khi $m$ lớn |
| Stochastic gradient descent | Từng mẫu một | Cập nhật sớm và rẻ, nhưng đường đi nhiễu |
| Adam | Thường là một nhóm nhỏ mẫu | Tự điều chỉnh độ dài bước cho từng tham số |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Adam không phải là phép kết hợp gradient descent với stochastic gradient descent. Nó kết hợp ý tưởng **momentum** (quán tính) và **RMSProp** (chia bước theo độ lớn gradient gần đây). Ngoài ra, lan truyền ngược chỉ tính đạo hàm, còn việc cập nhật tham số là của thuật toán tối ưu.

### Đánh giá mô hình

Chi phí $J$ dùng để huấn luyện. Khi báo cáo chất lượng, người ta thường dùng các chỉ số dễ hiểu hơn:

- **Accuracy** (độ chính xác tổng thể): tỉ lệ mẫu đoán đúng.
- **Precision**: trong các mẫu được đoán là lớp 1, bao nhiêu phần đúng.
- **Recall**: trong các mẫu thật sự là lớp 1, bao nhiêu phần được tìm ra.
- **F1-score**: trung bình điều hòa của precision và recall.

> [!TIP] Mẹo
> Khi hai lớp chênh lệch mạnh, đừng chỉ nhìn accuracy. Giả sử chỉ 1 trong 100 người mắc bệnh, mô hình luôn đoán "không bệnh" đạt accuracy 99% nhưng recall bằng 0.

## 7. Ví dụ minh họa

Ví dụ minh họa: một bộ lọc thư rác dùng hai đặc trưng, $x_1$ là số từ khuyến mãi và $x_2$ là số lần người gửi đã được bạn trả lời. Giả sử tham số hiện tại là $w = [1{,}2;\ -0{,}8]^T$ và $b = -0{,}4$. Mọi số dưới đây đều tính tay.

**Bước 1: xét một email** có $x = [2;\ 1]^T$.

$$z = 1{,}2 \times 2 + (-0{,}8) \times 1 - 0{,}4 = 1{,}2$$

Trọng số dương cho biết từ khuyến mãi đẩy về phía thư rác. Trọng số âm cho biết người gửi quen kéo về phía thư thường.

**Bước 2: đổi thành xác suất.** $\hat{y} = \sigma(1{,}2) \approx 0{,}769$. Vì lớn hơn 0,5, email bị xếp vào thư rác.

**Bước 3: tính mất mát.** Nếu email đúng là thư rác ($y = 1$) thì $L = -\log(0{,}769) \approx 0{,}263$. Nếu thật ra là thư thường ($y = 0$) thì $L = -\log(1 - 0{,}769) \approx 1{,}463$. Cùng một dự đoán, sai nhãn bị phạt nặng hơn nhiều.

**Bước 4: tính chi phí** trên ba email.

| $x^T$ | $y$ | $z$ | $\hat{y}$ | Lớp đoán | $L$ |
|---|---|---|---|---|---|
| $[2;\ 1]$ | 1 | $1{,}2$ | 0,769 | 1 | 0,263 |
| $[0;\ 1]$ | 0 | $-1{,}2$ | 0,231 | 0 | 0,263 |
| $[1;\ 2]$ | 1 | $-0{,}8$ | 0,310 | 0 | 1,171 |

$$J = \frac{0{,}263 + 0{,}263 + 1{,}171}{3} \approx 0{,}566$$

Email thứ ba bị đoán sai và đóng góp phần lớn chi phí. Gradient descent sẽ chỉnh $w, b$ để giảm $J$.

**Mức phạt tăng thế nào?** Khi $y = 1$:

| $\hat{y}$ | 0,99 | 0,9 | 0,5 | 0,1 | 0,01 |
|---|---|---|---|---|---|
| $L$ | 0,010 | 0,105 | 0,693 | 2,303 | 4,605 |

Đoán 0,4 cho mất mát khoảng 0,916, còn đoán 0,01 cho 4,605, tức nặng hơn khoảng năm lần. Tự tin mà sai phải trả giá rất đắt.

## 8. Thực hành

**Đề bài.** Giả sử bạn có 50 ảnh màu kích thước 20 × 20 để phân loại có mèo hay không.

- [ ] Xác định $n_x$, kích thước của $X$, $Y$, $w$ và tổng số tham số của hồi quy logistic.
- [ ] Với một mô hình thu nhỏ có $w = [0{,}5;\ -1]^T$, $b = 0{,}5$, tính $z$, $\hat{y}$ và lớp đoán cho $x^{(1)} = [3;\ 2]^T$ và $x^{(2)} = [4;\ 1]^T$.
- [ ] Cả hai mẫu đều có nhãn 1. Tính mất mát từng mẫu và chi phí $J$.
- [ ] Viết mã NumPy kiểm tra lại kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Kích thước.** $n_x = 20 \times 20 \times 3 = 1200$. $X$ là $(1200, 50)$, $Y$ là $(1, 50)$, $w$ là $(1200, 1)$. Có 1200 trọng số và 1 bias, tổng cộng 1201 tham số. Số tham số không phụ thuộc số ảnh.

**Mẫu 1.** $z = 1{,}5 - 2 + 0{,}5 = 0$, nên $\hat{y} = 0{,}5$. Theo quy tắc ngưỡng, lớp đoán là 0. Mất mát $L = -\log(0{,}5) \approx 0{,}693$.

**Mẫu 2.** $z = 2 - 1 + 0{,}5 = 1{,}5$, nên $\hat{y} \approx 0{,}818$, lớp đoán là 1. Mất mát $L \approx 0{,}201$.

**Chi phí.** $J = (0{,}693 + 0{,}201) / 2 \approx 0{,}447$.

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

w = np.array([[0.5], [-1.0]])
b = 0.5
X = np.array([[3.0, 4.0],
              [2.0, 1.0]])   # mỗi cột là một mẫu
Y = np.array([[1, 1]])

Y_hat = sigmoid(w.T @ X + b)
losses = -(Y * np.log(Y_hat) + (1 - Y) * np.log(1 - Y_hat))
J = np.mean(losses)
predictions = (Y_hat > 0.5).astype(int)

print(Y_hat, predictions, J)
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm hàm mất mát với hàm chi phí** — mất mát $L$ tính cho một mẫu, chi phí $J$ là trung bình trên $m$ mẫu.
- **Nhầm kích thước $(n_x, m)$ với $(m, n_x)$** — quy ước ở đây là mỗi cột một mẫu. Gọi `reshape(n_x, m)` trực tiếp trên mảng có chiều mẫu đứng đầu sẽ trộn pixel giữa các ảnh mà không báo lỗi.
- **Nhầm xác suất với nhãn** — $\hat{y}$ là số trong khoảng $(0, 1)$. Chỉ sau khi so với ngưỡng mới có nhãn 0 hoặc 1.
- **Nhầm hồi quy logistic với bài toán hồi quy** — tên gọi có chữ "hồi quy", nhưng mô hình này được dùng để phân loại.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Một bức ảnh đi qua những bước nào để trở thành một xác suất?
2. Trọng số dương, trọng số âm và bias ảnh hưởng đến dự đoán ra sao?
3. Vì sao đoán sai mà tự tin lại bị cross-entropy phạt nặng?
4. Hồi quy logistic giống và khác một mạng nơ-ron sâu ở điểm nào?

## 11. Câu hỏi ôn tập

### Câu 1

Một tập có 200 ảnh màu 64 × 64, mỗi ảnh được trải phẳng thành một cột. Ma trận đầu vào $X$ có kích thước nào?

A. $(200, 12288)$  
B. $(12288, 200)$  
C. $(4096, 200)$  
D. $(12288, 1)$  

**Đáp án:** B. **Giải thích:** mỗi ảnh có $64 \times 64 \times 3 = 12288$ đặc trưng và chiếm một cột. A đảo hàng với cột. C bỏ quên ba kênh màu. D chỉ là kích thước của một ảnh.

### Câu 2

Khi nhãn thực tế $y = 0$, hàm mất mát binary cross-entropy rút gọn thành biểu thức nào?

A. $-\log(\hat{y})$  
B. $\log(1 - \hat{y})$  
C. $-\log(1 - \hat{y})$  
D. $-(1 - \hat{y})\log(\hat{y})$  

**Đáp án:** C. **Giải thích:** khi $y = 0$, số hạng $y \log \hat{y}$ biến mất, còn lại $-\log(1 - \hat{y})$. A ứng với $y = 1$. B thiếu dấu trừ nên cho giá trị âm. D trộn sai hai số hạng.

### Câu 3

Vì sao hồi quy logistic đưa $z = w^T x + b$ qua hàm sigmoid?

A. Để đầu ra nằm trong khoảng 0 đến 1 và đọc được như xác suất  
B. Để ranh giới phân loại giữa hai lớp trở thành một đường cong phức tạp  
C. Để mô hình không còn cần đến tham số bias khi dự đoán nhãn của mẫu  
D. Để giảm số đặc trưng đầu vào xuống còn một trước khi nhân trọng số  

**Đáp án:** A. **Giải thích:** sigmoid ánh xạ mọi số thực vào $(0, 1)$. B sai vì ranh giới vẫn là $w^T x + b = 0$. C sai vì bias vẫn nằm trong $z$. D sai vì sigmoid được áp sau khi đã nhân trọng số.

### Câu 4

Lý do chính khiến người ta không huấn luyện hồi quy logistic bằng lỗi bình phương là gì?

A. Lỗi bình phương không tính được khi nhãn chỉ nhận hai giá trị 0 và 1  
B. Lỗi bình phương buộc đầu ra của sigmoid vượt ra ngoài khoảng 0 đến 1  
C. Lỗi bình phương chỉ tính được trên một mẫu, không lấy trung bình được  
D. Chi phí trở nên không lồi và gradient có thể rất nhỏ dù đoán sai  

**Đáp án:** D. **Giải thích:** ghép với sigmoid, lỗi bình phương tạo bề mặt chi phí không lồi và đạo hàm chứa thừa số $\hat{y}(1 - \hat{y})$. A sai vì phép trừ vẫn tính được. B sai vì hàm mất mát không đổi miền giá trị của sigmoid. C sai vì vẫn lấy trung bình được.

### Câu 5

Những phát biểu nào sau đây đúng? (chọn nhiều)

A. Hàm mất mát đo sai số của mô hình trên một mẫu huấn luyện  
B. Hàm chi phí là mất mát lớn nhất trong số các mẫu huấn luyện  
C. Huấn luyện hồi quy logistic là tìm $w, b$ làm hàm chi phí nhỏ  
D. Hồi quy logistic có một lớp ẩn nằm giữa đầu vào và đầu ra của nó  

**Đáp án:** A, C. **Giải thích:** mất mát tính trên từng mẫu và mục tiêu huấn luyện là giảm chi phí. B sai vì chi phí là trung bình, không phải giá trị lớn nhất. D sai vì hồi quy logistic không có lớp ẩn.

### Câu 6

Đúng hay sai: Lan truyền ngược là bước trực tiếp thay đổi giá trị của trọng số và bias, còn gradient descent chỉ làm nhiệm vụ tính đạo hàm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** vai trò bị đảo ngược. Lan truyền ngược tính đạo hàm của chi phí theo tham số, gradient descent dùng các đạo hàm đó để cập nhật tham số.

### Câu 7

Câu tự luận ngắn: vì sao có thể xem hồi quy logistic là một mạng nơ-ron?

**Đáp án:** Hồi quy logistic là một mạng không có lớp ẩn, gồm lớp đầu vào và một nơ-ron đầu ra. Nơ-ron này tính tổng có trọng số $w^T x + b$ rồi áp hàm kích hoạt sigmoid, đúng như một đơn vị trong mạng lớn hơn.

### Câu 8

Một mô hình hồi quy logistic có một đặc trưng, với $w = 2$, $b = -4$ và quy tắc đoán lớp 1 khi $\hat{y} > 0{,}5$. Với $x = 2$, xác suất và lớp dự đoán là gì?

A. $\hat{y} = 0$, lớp 0  
B. $\hat{y} = 0{,}5$, lớp 1  
C. $\hat{y} = 0{,}5$, lớp 0  
D. $\hat{y} = 1$, lớp 1  

**Đáp án:** C. **Giải thích:** $z = 2 \times 2 - 4 = 0$ nên $\hat{y} = 0{,}5$. Giá trị này không lớn hơn ngưỡng nên thuộc lớp 0. A nhầm $z$ với $\hat{y}$. B áp sai quy tắc ngưỡng. D không đúng vì sigmoid không đạt 1.

## 12. Tóm tắt kiến thức

- Ảnh màu được trải phẳng thành vector cột; $X$ có kích thước $(n_x, m)$ và $Y$ là $(1, m)$.
- Hồi quy logistic tính $\hat{y} = \sigma(w^T x + b)$, là xác suất để $y = 1$; ngưỡng 0,5 biến xác suất thành nhãn.
- Hồi quy tuyến tính không giới hạn đầu ra trong $[0, 1]$ nên không hợp để biểu diễn xác suất.
- Mất mát cross-entropy tính cho một mẫu, chi phí $J$ là trung bình trên cả tập; dùng nó thay lỗi bình phương để có bài toán lồi và gradient hữu ích.
- Huấn luyện là tìm $w, b$ làm $J$ nhỏ nhất, thường bằng gradient descent hoặc các biến thể của nó.
- Hồi quy logistic là mạng nơ-ron không có lớp ẩn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu.
- Nên tự đọc thêm: maximum likelihood estimation, convex optimization, confusion matrix, sách Deep Learning của Goodfellow, Bengio và Courville.

## 14. Bài học tiếp theo

[Gradient descent và đạo hàm](./02-gradient-descent-va-dao-ham.md): bạn đã biết cách đo mức sai $J(w, b)$, bước tiếp theo là học cách dùng đạo hàm để làm nó giảm dần.
