---
id: "dl1--07"
title: "Ôn tập: Hồi quy logistic như một mạng nơ-ron"
description: "Sau bài này, bạn hệ thống lại được hồi quy logistic từ dữ liệu đầu vào đến một bước gradient descent và tự kiểm tra bằng 15 câu hỏi."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "hoi-quy-logistic", "gradient-descent", "on-tap"]
objectives:
  - "Giải thích được đường đi của một mẫu từ ảnh đầu vào đến xác suất dự đoán và hàm mất mát"
  - "So sánh được các cặp khái niệm dễ nhầm như hàm mất mát và hàm chi phí, lan truyền ngược và gradient descent"
  - "Tính tay được một bước lan truyền tiến, lan truyền ngược và cập nhật tham số"
  - "Vận dụng được kích thước của X, Y và w để viết phép tính gradient dạng ma trận"
prerequisites:
  - "Bài trước: Đồ thị tính toán và gradient descent cho hồi quy logistic"
assessment: true
---

# Ôn tập: Hồi quy logistic như một mạng nơ-ron

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại toàn bộ chuỗi tính toán của hồi quy logistic: dữ liệu, dự đoán, mất mát, đạo hàm và cập nhật tham số. Đây cũng là khung mà mọi mạng nơ-ron ở các module sau dùng lại.

## 1. Tổng quan

Module này dùng một bài toán cụ thể: nhìn một bức ảnh và trả lời "có phải mèo không". Nhãn là 1 nếu là mèo, 0 nếu không. Đây là **binary classification** (phân loại nhị phân). Cách giải là **logistic regression** (hồi quy logistic), một thuật toán học có giám sát.

Bạn đã đi qua bốn việc:

1. Biến ảnh thành vector số và xếp nhiều mẫu thành ma trận.
2. Tính xác suất dự đoán bằng một tổ hợp tuyến tính rồi qua hàm sigmoid.
3. Đo sai số bằng hàm mất mát và hàm chi phí.
4. Tính đạo hàm trên đồ thị tính toán và cập nhật tham số bằng gradient descent.

Bài ôn giúp bạn nối bốn việc đó thành một mạch, tách các khái niệm hay bị lẫn và tự kiểm tra bằng câu hỏi có giải thích.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của từng thành phần trong hồi quy logistic khi xem nó như một mạng nơ-ron.
- [ ] So sánh được các cặp khái niệm dễ nhầm trong module.
- [ ] Tính tay được một bước gradient descent trên một mẫu.
- [ ] Kiểm tra được kích thước ma trận trong công thức gradient cho nhiều mẫu.

## 3. Kiến thức cần chuẩn bị

Nếu một mục dưới đây còn mơ hồ, hãy đọc lại trước khi làm đề:

- [Phân loại nhị phân và hồi quy logistic](./01-phan-loai-nhi-phan-va-hoi-quy-logistic.md): biểu diễn ảnh, ký hiệu dữ liệu, sigmoid, hàm mất mát.
- [Gradient descent và đạo hàm](./02-gradient-descent-va-dao-ham.md): ý nghĩa của đạo hàm, các quy tắc tính và công thức cập nhật.
- Bài trước, [Đồ thị tính toán và gradient descent cho hồi quy logistic](./03-do-thi-tinh-toan-va-gradient-descent-cho-hoi-quy.md): lan truyền tiến, lan truyền ngược, thuật toán cho nhiều mẫu.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Ảnh gồm ba kênh RGB"] --> B["Trải phẳng thành vector x"]
    B --> C["Tổ hợp tuyến tính z"]
    P["Tham số w và b"] --> C
    C --> D["Sigmoid cho xác suất a"]
    D --> E["Mất mát L của một mẫu"]
    E --> F["Chi phí J trên m mẫu"]
    F --> G["Lan truyền ngược tính gradient"]
    G --> H["Gradient descent cập nhật"]
    H --> P
```

Đi từ trên xuống là **lan truyền tiến**: ảnh trở thành vector, vector đi qua $z$ rồi sigmoid để ra xác suất. So xác suất với nhãn được mất mát, lấy trung bình được chi phí. **Lan truyền ngược** đi theo chiều ngược lại để biết mỗi tham số ảnh hưởng đến chi phí ra sao. Gradient descent dùng thông tin đó để sửa $w$, $b$, rồi vòng lặp bắt đầu lại.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

**Dữ liệu và ký hiệu**

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Supervised learning** (học có giám sát) | Học từ các cặp đầu vào và nhãn đúng | Ảnh kèm nhãn mèo hoặc không |
| **Binary classification** (phân loại nhị phân) | Bài toán mà đầu ra chỉ nhận 0 hoặc 1 | Email spam hay không; có bị tiểu đường hay không |
| **RGB channels** (kênh màu) | Ảnh màu được lưu thành ba ma trận đỏ, xanh lá, xanh dương | Ảnh 64 × 64 có ba ma trận 64 × 64 |
| **Flattening** (trải phẳng) | Xếp mọi giá trị của ảnh thành một vector cột | $64 \times 64 \times 3 = 12288$ phần tử |
| $n_x$ | Số đặc trưng đầu vào của một mẫu | $n_x = 12288$ |
| **Training example** (mẫu huấn luyện) | Một cặp $(x, y)$ | $x$ là vector ảnh, $y = 1$ |
| $m$, $m_{train}$, $m_{test}$ | Số mẫu; số mẫu trong tập huấn luyện và tập kiểm tra | $(x^{(1)}, y^{(1)}), \dots, (x^{(m)}, y^{(m)})$ |
| Ma trận $X$ | Mỗi cột là một mẫu, kích thước $(n_x, m)$ | $X = [x^{(1)}, x^{(2)}, \dots, x^{(m)}]$ |
| Ma trận $Y$ | Các nhãn xếp ngang, kích thước $(1, m)$ | $Y = [1, 0, 1]$ |

**Mô hình**

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Logistic regression** (hồi quy logistic) | Mô hình phân loại nhị phân trả về xác suất $\hat{y} = P(y=1 \mid x)$ | $\hat{y} = 0.8$ nghĩa là 80% khả năng là mèo |
| **Linear regression** (hồi quy tuyến tính) | Mô hình $\hat{y} = w^T x + b$, đầu ra không bị chặn | Có thể ra $-2$ hoặc $3$ |
| **Weights** (trọng số) $w$ | Vector cỡ $(n_x, 1)$, mỗi số gắn với một đặc trưng | $w_1$ nhân với $x_1$ |
| **Bias** (hệ số điều chỉnh) $b$ | Một số thực cộng thêm vào tổng có trọng số | $z = w^T x + b$ |
| **Sigmoid** | $\sigma(z) = \frac{1}{1 + e^{-z}}$, đưa mọi số thực về khoảng $(0, 1)$ | $\sigma(0) = 0.5$ |
| **Activation function** (hàm kích hoạt) | Hàm $g$ áp lên $z$ để tạo đầu ra của lớp | Sigmoid, ReLU |
| **Decision threshold** (ngưỡng quyết định) | Mốc đổi xác suất thành nhãn | $\hat{y} > 0.5$ là lớp 1, còn lại lớp 0 |
| **Hidden layer** (lớp ẩn) | Lớp nằm giữa đầu vào và đầu ra | Hồi quy logistic không có lớp ẩn |
| **Deep neural network** (mạng nơ-ron sâu) | Mạng có nhiều lớp ẩn | Thêm nhiều lớp giữa $x$ và $\hat{y}$ |

**Huấn luyện**

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Loss function** (hàm mất mát) | Độ sai của dự đoán trên một mẫu | $L = -\log \hat{y}$ khi $y = 1$ |
| **Binary cross-entropy** (entropy chéo nhị phân) | $L = -[y \log \hat{y} + (1-y)\log(1-\hat{y})]$ | Đoán càng sai, $L$ càng lớn |
| **Cost function** (hàm chi phí) | Trung bình mất mát trên tập huấn luyện, $J = \frac{1}{m}\sum_{i=1}^{m} L^{(i)}$ | Một số duy nhất để tối thiểu hóa |
| **MSE**, **MAE** | Trung bình bình phương sai số và trung bình trị tuyệt đối sai số | Hay dùng cho hồi quy; MAE ít bị giá trị ngoại lai kéo hơn |
| **Convex** (lồi) | Hàm có dạng cái bát, mọi cực tiểu cục bộ đều là cực tiểu toàn cục | $J$ của hồi quy logistic với cross-entropy |
| **Derivative** (đạo hàm) | Độ dốc, tức tốc độ thay đổi của hàm tại một điểm | Đạo hàm vị trí theo thời gian là vận tốc |
| **Chain rule** (quy tắc dây chuyền) | Đạo hàm hàm hợp bằng tích các đạo hàm từng khâu | $\frac{dL}{dz} = \frac{dL}{da}\cdot\frac{da}{dz}$ |
| **Computation graph** (đồ thị tính toán) | Sơ đồ chia phép tính thành các bước nhỏ nối nhau | $u = bc$, $v = a + u$, $J = 3v$ |
| **Forward propagation** (lan truyền tiến) | Tính từ đầu vào đến đầu ra và chi phí, từ trái sang phải | $x \to z \to a \to L$ |
| **Backward propagation** (lan truyền ngược) | Tính đạo hàm từ đầu ra về đầu vào, từ phải sang trái | $dL/da$ rồi $dL/dz$ rồi $dL/dw$ |
| **Gradient descent** (hạ gradient) | Cập nhật tham số ngược hướng gradient | $w := w - \alpha \frac{\partial J}{\partial w}$ |
| **Learning rate** (tốc độ học) $\alpha$ | Hệ số quyết định bước đi dài hay ngắn | $\alpha = 0.1$ trong một ví dụ tính tay |
| **Stochastic gradient descent** (SGD) | Cập nhật tham số sau từng mẫu | Có $m$ lần cập nhật mỗi lượt qua dữ liệu |
| **Adam** | Bộ tối ưu tự điều chỉnh bước đi cho từng tham số | Thường dùng khi huấn luyện mạng sâu |
| **Vectorization** (vector hóa) | Thay vòng lặp bằng phép toán trên cả mảng | $Z = w^T X + b$ |

**Đánh giá**

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Accuracy** (độ chính xác tổng thể) | Tỷ lệ dự đoán đúng trên tất cả mẫu | Đúng 9 trên 10 mẫu là 0.9 |
| **Precision** (độ chuẩn xác) | Trong các mẫu bị đoán là 1, tỷ lệ thật sự là 1 | Báo spam 4 thư, đúng 3 thư là 0.75 |
| **Recall** (độ phủ) | Trong các mẫu thật sự là 1, tỷ lệ được tìm ra | Có 6 thư spam, bắt được 3 là 0.5 |
| **F1-score** | Trung bình điều hòa của precision và recall | Thấp nếu một trong hai chỉ số thấp |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Adam không phải là phép ghép gradient descent với SGD. Adam kết hợp ý tưởng **momentum** (quán tính) và **RMSProp** (chia bước theo độ lớn gradient gần đây).

## 6. Ví dụ minh họa

Ba câu dưới đây được giải từng bước. Nếu muốn tự làm trước, hãy sang mục câu hỏi ôn tập rồi quay lại.

### Câu 5: dự đoán nào bị phạt nặng nhất

Nhãn quyết định số hạng nào còn lại trong công thức. Khi $y = 1$, mất mát là $-\ln \hat{y}$. Khi $y = 0$, mất mát là $-\ln(1 - \hat{y})$. Hãy tìm xác suất mà mô hình gán cho **đáp án đúng**:

| Phương án | Xác suất gán cho đáp án đúng | Mất mát, tính tay |
|---|---|---|
| A | 0.9 | khoảng 0.105 |
| B | 0.8 | khoảng 0.223 |
| C | 0.05 | khoảng 3.0 |
| D | 0.6 | khoảng 0.511 |

C nặng nhất vì mô hình gần như chắc chắn vào đáp án sai. Đừng chỉ nhìn $\hat{y}$ lớn hay nhỏ, phải đối chiếu với nhãn.

### Câu 9: một bước gradient descent

1. Tiến: $z = 0.5 \cdot 1 + (-0.25) \cdot 2 + 0 = 0$, nên $a = \sigma(0) = 0.5$.
2. Ngược: $dz = a - y = -0.5$.
3. Gradient: $dw_1 = x_1 \cdot dz = -0.5$, $dw_2 = x_2 \cdot dz = -1$, $db = dz = -0.5$.
4. Cập nhật: $w_1 = 0.5 - 0.1 \cdot (-0.5) = 0.55$, $w_2 = -0.25 - 0.1 \cdot (-1) = -0.15$, $b = 0.05$.

Phép thử nhanh: nhãn là 1 mà mô hình mới đoán 0.5, nên sau cập nhật $z$ phải tăng. $z$ mới bằng $0.55 - 0.30 + 0.05 = 0.30$, đúng là tăng. Phương án nào làm $z$ giảm thì đã sai dấu.

### Câu 12: chọn đúng phép nhân ma trận

Cần $dw$ cùng kích thước với $w$, tức $(n_x, 1)$. $X$ có cỡ $(n_x, m)$, $dZ$ có cỡ $(1, m)$. Muốn còn lại $(n_x, 1)$, phải nhân $(n_x, m)$ với $(m, 1)$, tức $X$ nhân $dZ^T$. Đoạn mã sau kiểm tra bằng dữ liệu ngẫu nhiên:

```python
import numpy as np

n_x, m = 4, 3
rng = np.random.default_rng(0)
X = rng.standard_normal((n_x, m))
Y = np.array([[1, 0, 1]])
w = np.zeros((n_x, 1))
b = 0.0

Z = np.dot(w.T, X) + b          # (1, m)
A = 1 / (1 + np.exp(-Z))        # (1, m)
dZ = A - Y                      # (1, m)
dw = np.dot(X, dZ.T) / m        # (n_x, 1)
db = np.sum(dZ) / m             # một số

assert dw.shape == w.shape
```

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Mất mát $L$ và chi phí $J$ | $L$ tính cho một mẫu; $J$ là trung bình của $L$ trên $m$ mẫu |
| Lan truyền ngược và gradient descent | Lan truyền ngược tính gradient; gradient descent dùng gradient để sửa tham số |
| $\hat{y}$ và $y$ | $\hat{y}$ (còn viết là $a$) là xác suất do mô hình tính; $y$ là nhãn thật |
| $dz$ và $dw$ | $dz = a - y$; $dw_j$ còn phải nhân thêm $x_j$ |
| $X$ cỡ $(n_x, m)$ và $(m, n_x)$ | Khóa học xếp mỗi mẫu thành một cột |
| SGD và gradient descent trên cả tập | SGD cập nhật sau mỗi mẫu; cách còn lại cộng dồn đủ $m$ mẫu rồi mới cập nhật |
| MSE và cross-entropy | Với đầu ra sigmoid, MSE làm bài toán không lồi và gradient dễ rất nhỏ; cross-entropy tránh được điều này |

Hai điểm dễ viết sai khi đọc công thức:

- Trong code, `dw1`, `db` là cách viết tắt của $\partial J / \partial w_1$, $\partial J / \partial b$. Chữ `d` không phải một biến nhân vào.
- Khi viết hồi quy logistic theo ký hiệu lớp, $W^{[1]} = w^T$ có cỡ $(1, n_x)$, $b^{[1]} = b$, $Z^{[1]} = W^{[1]} X + b^{[1]}$ và $A^{[1]} = \sigma(Z^{[1]})$.

> [!WARNING] Quên đặt lại bộ cộng dồn
> Ở đầu mỗi vòng gradient descent phải đặt $J$, $dw$, $db$ về 0. Nếu không, gradient của các vòng trước bị cộng lẫn vào vòng hiện tại.

## 8. Câu hỏi ôn tập

### Câu 1

Một tập dữ liệu có 200 ảnh màu, mỗi ảnh cỡ 32 × 32 pixel với ba kênh RGB. Mỗi ảnh được trải phẳng thành một cột. Ma trận $X$ và $Y$ có kích thước nào?

A. $X$ cỡ $(200, 3072)$ và $Y$ cỡ $(200, 1)$  
B. $X$ cỡ $(1024, 200)$ và $Y$ cỡ $(1, 200)$  
C. $X$ cỡ $(3072, 200)$ và $Y$ cỡ $(1, 200)$  
D. $X$ cỡ $(3072, 200)$ và $Y$ cỡ $(3072, 1)$  

**Đáp án:** C. **Giải thích:** $n_x = 32 \times 32 \times 3 = 3072$ và $m = 200$, mỗi mẫu là một cột. A đảo chiều xếp mẫu. B bỏ quên ba kênh màu. D sai vì mỗi ảnh chỉ có một nhãn, nên $Y$ có một hàng.

### Câu 2

Lý do chính khiến công thức $\hat{y} = w^T x + b$ không phù hợp để dự đoán xác suất là gì?

A. Đầu ra có thể nhỏ hơn 0 hoặc lớn hơn 1  
B. Công thức này không tính được đạo hàm theo trọng số $w$  
C. Công thức này chỉ dùng được khi mỗi mẫu có đúng một đặc trưng  
D. Công thức này không có hệ số tự do để dịch ranh giới quyết định  

**Đáp án:** A. **Giải thích:** xác suất phải nằm trong khoảng từ 0 đến 1, còn tổng tuyến tính không bị chặn. B sai vì hàm tuyến tính đạo hàm rất dễ. C sai vì $w^T x$ nhận nhiều đặc trưng. D sai vì $b$ chính là hệ số tự do.

### Câu 3

Đúng hay sai: Khi $z$ tiến về âm vô cùng, giá trị $\sigma(z)$ tiến về $-1$.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** $\sigma(z)$ luôn nằm trong khoảng $(0, 1)$. Khi $z$ rất âm, $\sigma(z)$ tiến về 0; khi $z$ rất lớn, nó tiến về 1.

### Câu 4

Phát biểu nào mô tả đúng quan hệ giữa hàm mất mát $L$ và hàm chi phí $J$?

A. $L$ đo trên tập kiểm tra, còn $J$ đo trên tập huấn luyện của mô hình  
B. $L$ là đạo hàm của $J$ theo dự đoán của mô hình trên từng mẫu  
C. $L$ dùng cho bài toán phân loại, còn $J$ chỉ dùng cho bài toán hồi quy  
D. $J$ là trung bình các giá trị $L$ trên $m$ mẫu huấn luyện  

**Đáp án:** D. **Giải thích:** $L$ tính cho từng mẫu, $J$ gộp lại bằng trung bình. A sai vì hai khái niệm không phân biệt theo tập dữ liệu. B sai vì $L$ không phải đạo hàm. C sai vì hồi quy logistic dùng cả $L$ và $J$.

### Câu 5

Với hàm mất mát entropy chéo nhị phân, trường hợp nào có giá trị mất mát lớn nhất?

A. Nhãn $y = 1$, dự đoán $\hat{y} = 0.9$  
B. Nhãn $y = 0$, dự đoán $\hat{y} = 0.2$  
C. Nhãn $y = 0$, dự đoán $\hat{y} = 0.95$  
D. Nhãn $y = 1$, dự đoán $\hat{y} = 0.6$  

**Đáp án:** C. **Giải thích:** mô hình gán cho đáp án đúng xác suất chỉ 0.05, nên mất mát là $-\ln 0.05$, khoảng 3.0. Các trường hợp A, B, D gán cho đáp án đúng lần lượt 0.9, 0.8 và 0.6, nên mất mát đều dưới 0.6.

### Câu 6

Vì sao hồi quy logistic dùng entropy chéo thay cho sai số bình phương? (chọn nhiều)

A. Sai số bình phương kết hợp với sigmoid tạo ra bài toán tối ưu không lồi  
B. Sai số bình phương không tính được khi nhãn chỉ nhận hai giá trị 0 và 1  
C. Sai số bình phương có thể cho gradient rất nhỏ khi sigmoid bão hòa gần 0 hoặc 1  
D. Entropy chéo giúp tìm được $w$ và $b$ tối ưu ngay sau một bước cập nhật  

**Đáp án:** A, C. **Giải thích:** hàm không lồi có thể khiến gradient descent mắc ở cực trị cục bộ, và gradient nhỏ làm việc học chậm. B sai vì sai số bình phương vẫn tính được với nhãn 0 và 1. D sai vì vẫn cần lặp nhiều bước.

### Câu 7

Cho đồ thị tính toán $u = bc$, $v = a + u$, $J = 3v$. Tại $a = 2$, $b = 4$, $c = 5$, đạo hàm $\partial J / \partial b$ bằng bao nhiêu?

A. 12  
B. 15  
C. 3  
D. 66  

**Đáp án:** B. **Giải thích:** $\partial J / \partial b = 3 \cdot 1 \cdot c = 15$. Giá trị 12 là $\partial J / \partial c = 3b$. Giá trị 3 là $\partial J / \partial a$. Giá trị 66 là $J$, không phải đạo hàm.

### Câu 8

Đúng hay sai: Lan truyền ngược là bước tính gradient, còn việc thay đổi giá trị $w$ và $b$ do quy tắc cập nhật của gradient descent thực hiện.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** lan truyền ngược áp dụng quy tắc dây chuyền từ đầu ra về đầu vào để lấy đạo hàm. Gradient descent sau đó trừ đi $\alpha$ nhân với đạo hàm.

### Câu 9

Một mẫu có $x_1 = 1$, $x_2 = 2$, $y = 1$. Tham số hiện tại là $w_1 = 0.5$, $w_2 = -0.25$, $b = 0$, tốc độ học $\alpha = 0.1$. Mô hình là $z = w_1 x_1 + w_2 x_2 + b$, $a = \sigma(z)$, dùng mất mát entropy chéo. Sau một bước gradient descent, bộ $(w_1, w_2, b)$ là gì?

A. $(0.45,\ -0.35,\ -0.05)$  
B. $(0.55,\ -0.20,\ 0.05)$  
C. $(1.00,\ 0.75,\ 0.50)$  
D. $(0.55,\ -0.15,\ 0.05)$  

**Đáp án:** D. **Giải thích:** $z = 0$ nên $a = 0.5$ và $dz = -0.5$. Gradient là $(-0.5, -1, -0.5)$, nhân với $-0.1$ rồi cộng vào tham số được D. A cộng gradient thay vì trừ. B quên nhân $x_2$ khi tính $dw_2$. C bỏ quên tốc độ học.

### Câu 10

Giả sử bạn huấn luyện bộ lọc spam cho một công ty và thấy chi phí $J$ lúc tăng lúc giảm mạnh, xu hướng chung đi lên qua các vòng lặp. Mã tính gradient đã được kiểm tra là đúng. Nên thử điều gì trước?

A. Giảm tốc độ học $\alpha$ rồi theo dõi lại đường chi phí  
B. Tăng tốc độ học $\alpha$ để vượt nhanh qua vùng dao động  
C. Đổi dấu trong công thức cập nhật thành cộng gradient  
D. Bỏ bước chia gradient cho số mẫu huấn luyện $m$  

**Đáp án:** A. **Giải thích:** $\alpha$ quá lớn làm mỗi bước nhảy quá điểm thấp nhất. B làm tình trạng nặng hơn. C đi theo hướng tăng chi phí. D tương đương nhân bước đi lên $m$ lần.

### Câu 11

Xét thuật toán gradient descent dùng vòng lặp trên cả tập $m$ mẫu rồi mới cập nhật tham số. Những thao tác nào đúng? (chọn nhiều)

A. Cập nhật $w_1$, $w_2$, $b$ ngay sau khi xử lý xong mỗi mẫu trong vòng lặp  
B. Đặt $J$, $dw_1$, $dw_2$, $db$ về 0 trước khi duyệt qua các mẫu  
C. Tính đạo hàm theo $z$ của mỗi mẫu bằng công thức $dz = y - a$  
D. Chia các tổng gradient cho $m$ sau khi duyệt hết mẫu  

**Đáp án:** B, D. **Giải thích:** cần cộng dồn từ 0 rồi lấy trung bình. A là cách làm của SGD, không phải thuật toán đang xét. C sai dấu, đúng phải là $dz = a - y$.

### Câu 12

Cho `X` cỡ `(n_x, m)` và `dZ` cỡ `(1, m)`. Dòng NumPy nào tính đúng gradient của chi phí theo $w$, có cỡ `(n_x, 1)`?

A. `dw = np.dot(X.T, dZ) / m`  
B. `dw = np.sum(dZ, axis=1) / m`  
C. `dw = np.dot(X, dZ.T) / m`  
D. `dw = np.multiply(X, dZ) / m`  

**Đáp án:** C. **Giải thích:** $(n_x, m)$ nhân $(m, 1)$ cho $(n_x, 1)$. A không khớp kích thước khi $n_x$ khác 1 hoặc $m$ khác 1. B tính gradient theo $b$. D nhân từng phần tử, cho mảng cỡ $(n_x, m)$ và chưa cộng theo mẫu.

### Câu 13

Giả sử một phòng khám sàng lọc một bệnh hiếm, phần lớn người đến khám không mắc. Một mô hình luôn đoán "không bệnh". Nhận xét nào đúng?

A. Accuracy thấp, nhưng recall cao vì mô hình không báo nhầm ai  
B. Accuracy có thể cao, nhưng recall bằng 0 vì bỏ sót mọi ca bệnh  
C. Accuracy và recall đều cao vì đa số dự đoán của mô hình là đúng  
D. Recall bằng accuracy vì mô hình chỉ đưa ra một loại dự đoán  

**Đáp án:** B. **Giải thích:** đa số không bệnh nên đoán "không bệnh" vẫn đúng nhiều. Recall chỉ xét những người thật sự mắc bệnh, và mô hình không tìm ra ai. A, C, D đều hiểu sai định nghĩa recall.

### Câu 14

Vì sao có thể xem hồi quy logistic là một mạng nơ-ron rất nhỏ?

**Đáp án:** Nó có lớp đầu vào $x$ và một đơn vị đầu ra, không có lớp ẩn. Đơn vị này tính $z = w^T x + b$ rồi qua hàm kích hoạt sigmoid, và được huấn luyện bằng lan truyền tiến, lan truyền ngược và gradient descent như mạng lớn hơn.

### Câu 15

Với $a = \sigma(z)$ và $L = -[y \log a + (1-y)\log(1-a)]$, hãy chứng minh ngắn gọn rằng $dL/dz = a - y$.

**Đáp án:** Ta có $\frac{dL}{da} = -\frac{y}{a} + \frac{1-y}{1-a}$ và $\frac{da}{dz} = a(1-a)$. Nhân hai đạo hàm theo quy tắc dây chuyền được $-y(1-a) + (1-y)a = a - y$.

## 9. Tóm tắt kiến thức

- Ảnh màu được trải phẳng thành vector $x$; $m$ mẫu xếp thành $X$ cỡ $(n_x, m)$, nhãn thành $Y$ cỡ $(1, m)$.
- Mô hình tính $z = w^T x + b$ rồi $\hat{y} = a = \sigma(z)$, là xác suất nhãn bằng 1.
- Entropy chéo đo sai số từng mẫu; chi phí $J$ là trung bình trên tập huấn luyện.
- Trên đồ thị tính toán, lan truyền tiến tính giá trị, lan truyền ngược tính đạo hàm bằng quy tắc dây chuyền.
- Với một mẫu: $dz = a - y$, $dw_j = x_j \, dz$, $db = dz$. Với nhiều mẫu thì lấy trung bình.
- Gradient descent lặp lại $w := w - \alpha \, dw$ và $b := b - \alpha \, db$.
- Vector hóa cho $dw = \frac{1}{m} X \, dZ^T$ và $db = \frac{1}{m}\sum dZ$, thay cho vòng lặp qua từng mẫu.

## 10. Bài học tiếp theo

Thuật toán dùng vòng lặp chạy đúng nhưng chậm khi dữ liệu lớn. Phần tiếp theo cho thấy cách viết lại các phép tính bằng phép toán trên mảng: [Vector hóa: bỏ vòng lặp for](../03-vector-hoa/01-vector-hoa-bo-vong-lap-for.md).
