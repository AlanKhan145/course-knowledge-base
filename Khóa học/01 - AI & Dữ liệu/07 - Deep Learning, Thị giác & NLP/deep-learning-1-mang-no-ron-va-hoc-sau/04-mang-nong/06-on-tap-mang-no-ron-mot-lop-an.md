---
id: "dl1--17"
title: "Ôn tập: Mạng nơ-ron một lớp ẩn"
description: "Sau bài này bạn tự kiểm tra được cách tính xuôi, lan truyền ngược, chọn hàm kích hoạt và khởi tạo trọng số cho mạng nơ-ron một lớp ẩn."
order: 6
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "ham-kich-hoat", "lan-truyen-nguoc", "khoi-tao-trong-so"]
objectives:
  - "Xác định được kích thước của tham số và ma trận kích hoạt trong mạng một lớp ẩn"
  - "Tính được đầu ra của một mạng nhỏ bằng lan truyền tiến và viết được các công thức lan truyền ngược"
  - "So sánh được các hàm kích hoạt sigmoid, tanh, ReLU, Leaky ReLU, tuyến tính và chọn đúng theo tình huống"
  - "Giải thích được vì sao phải khởi tạo trọng số ngẫu nhiên với giá trị nhỏ"
prerequisites:
  - "Bài trước: Khởi tạo trọng số và lời khuyên từ Ian Goodfellow"
assessment: true
---

# Ôn tập: Mạng nơ-ron một lớp ẩn

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại toàn bộ module về mạng một lớp ẩn: ký hiệu, tính xuôi, vector hóa, hàm kích hoạt, lan truyền ngược và khởi tạo. Đây là nền để bạn hiểu mạng nhiều lớp ở module sau.

## 1. Tổng quan

Hồi quy logistic tính $z = w^T x + b$, đưa qua sigmoid để được $a = \sigma(z)$, rồi đo sai số bằng hàm mất mát. Nó chỉ tạo được ranh giới phân loại tuyến tính, nên gặp khó với dữ liệu phi tuyến.

Mạng nơ-ron xếp nhiều đơn vị kiểu này thành các lớp. Mỗi nút ở lớp ẩn tự tính một đặc trưng trung gian, và lớp đầu ra kết hợp các đặc trưng đó để dự đoán. Module này đã đi qua sáu việc:

- Đặt tên và ký hiệu cho các lớp, tham số, giá trị kích hoạt.
- Tính đầu ra cho một mẫu, rồi cho cả $m$ mẫu cùng lúc.
- Chọn hàm kích hoạt và tính đạo hàm của nó.
- Huấn luyện bằng gradient descent với lan truyền ngược.
- Khởi tạo trọng số để mạng học được.
- Nghe lại kinh nghiệm của Ian Goodfellow về nghiên cứu và nghề.

Bài ôn giúp bạn kiểm tra xem mình đã nắm chắc đến đâu, nhất là kích thước ma trận, nơi lỗi hay xảy ra nhất khi viết mã.

## 2. Mục tiêu học tập

- [ ] Xác định được kích thước của tham số và ma trận kích hoạt trong mạng một lớp ẩn.
- [ ] Tính được đầu ra của một mạng nhỏ và viết được các công thức lan truyền ngược.
- [ ] So sánh và chọn được hàm kích hoạt cho lớp ẩn và lớp đầu ra.
- [ ] Giải thích được vì sao phải khởi tạo trọng số ngẫu nhiên với giá trị nhỏ.

## 3. Kiến thức cần chuẩn bị

Nếu còn chỗ nào mơ hồ, hãy đọc lại các bài sau trước khi làm đề:

- [Biểu diễn mạng nơ-ron và tính đầu ra](./01-bieu-dien-mang-no-ron-va-tinh-dau-ra.md)
- [Vector hóa trên nhiều mẫu](./02-vector-hoa-tren-nhieu-mau.md)
- [Hàm kích hoạt](./03-ham-kich-hoat.md)
- [Gradient descent cho mạng một lớp ẩn](./04-gradient-descent-cho-mang-mot-lop-an.md)
- Bài ngay trước: [Khởi tạo trọng số và lời khuyên từ Ian Goodfellow](./05-khoi-tao-trong-so-va-loi-khuyen-tu-ian-goodfellow.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Đầu vào X"] --> B["Lớp ẩn: Z1 và A1"]
    B --> C["Lớp đầu ra: Z2 và A2"]
    C --> D["Hàm mất mát"]
    D --> E["Lan truyền ngược"]
    E --> F["Cập nhật W và b"]
    F --> B
    G["Khởi tạo ngẫu nhiên"] --> B
    H["Hàm kích hoạt"] --> B
    H --> C
```

Dữ liệu đi từ đầu vào qua lớp ẩn đến lớp đầu ra, rồi được chấm điểm bằng hàm mất mát. Lan truyền ngược đi theo chiều ngược lại để tìm gradient. Gradient descent dùng gradient để sửa tham số, sau đó một vòng mới bắt đầu. Khởi tạo chỉ diễn ra một lần trước vòng đầu tiên, còn hàm kích hoạt được dùng ở mọi vòng.

Bốn công thức lan truyền tiến cho cả tập dữ liệu:

$$Z^{[1]} = W^{[1]}X + b^{[1]}, \quad A^{[1]} = g^{[1]}(Z^{[1]})$$

$$Z^{[2]} = W^{[2]}A^{[1]} + b^{[2]}, \quad A^{[2]} = g^{[2]}(Z^{[2]})$$

Công thức lan truyền ngược khi đầu ra là sigmoid và dùng binary cross-entropy, với $\odot$ là phép nhân từng phần tử:

$$dZ^{[2]} = A^{[2]} - Y, \quad dW^{[2]} = \frac{1}{m}dZ^{[2]}A^{[1]T}, \quad db^{[2]} = \frac{1}{m}\sum_{i=1}^{m} dZ^{[2](i)}$$

$$dZ^{[1]} = W^{[2]T}dZ^{[2]} \odot g^{[1]\prime}(Z^{[1]}), \quad dW^{[1]} = \frac{1}{m}dZ^{[1]}X^T, \quad db^{[1]} = \frac{1}{m}\sum_{i=1}^{m} dZ^{[1](i)}$$

Sau đó mỗi tham số được cập nhật theo cùng một mẫu, ví dụ $W^{[1]} := W^{[1]} - \alpha \, dW^{[1]}$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Khi đã gom trọng số thành ma trận $W^{[l]}$, ta viết $W^{[l]}A^{[l-1]}$, không chuyển vị. Ký hiệu $w_i^T x$ chỉ dành cho một nút. Trong lan truyền ngược, tích ma trận và tích từng phần tử $\odot$ là hai phép khác nhau. Ngoài ra, không phải hàm kích hoạt nào cũng giới hạn đầu ra trong một khoảng: ReLU không bị chặn trên. Vai trò cốt lõi của hàm kích hoạt ở lớp ẩn là tạo tính phi tuyến.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Neural network** (mạng nơ-ron) | Mô hình gồm nhiều lớp nút nối tiếp nhau | Một lớp ẩn và một lớp đầu ra |
| **Input layer** (lớp đầu vào) | Lớp chứa đặc trưng, ký hiệu $A^{[0]} = X$, không tính khi đếm số lớp | Ba đặc trưng $x_1, x_2, x_3$ |
| **Hidden layer** (lớp ẩn) | Lớp trung gian, giá trị của nó không có sẵn trong tập huấn luyện | $A^{[1]}$ gồm bốn giá trị |
| **Output layer** (lớp đầu ra) | Lớp tạo dự đoán $\hat{y} = A^{[2]}$ | Một nút sigmoid |
| **Node / unit** (nút, đơn vị) | Phần tử tính $z = w^T a + b$ rồi $g(z)$ | $a^{[1]}_2$ là nút thứ hai của lớp ẩn |
| **Activation** (giá trị kích hoạt) | Đầu ra của một nút hay một lớp | $a = 0{,}5$ |
| **Weights** (trọng số) | Ma trận $W^{[l]}$ có kích thước $(n^{[l]}, n^{[l-1]})$ | $W^{[1]}$ cỡ $(4, 3)$ |
| **Bias** (hệ số bù) | Vector cột $b^{[l]}$ cỡ $(n^{[l]}, 1)$ | $b^{[2]}$ cỡ $(1, 1)$ |
| **Forward propagation** (lan truyền tiến) | Tính từ đầu vào ra dự đoán | $X \to A^{[1]} \to A^{[2]}$ |
| **Backpropagation** (lan truyền ngược) | Dùng quy tắc chuỗi tính gradient từ đầu ra về đầu vào | $dZ^{[2]} \to dZ^{[1]}$ |
| **Binary cross-entropy** (entropy chéo nhị phân) | $L = -[y\log a + (1-y)\log(1-a)]$ | Phạt nặng khi tự tin mà sai |
| **Gradient descent** (hạ gradient) | Lặp lại việc chỉnh tham số ngược hướng gradient | $W := W - \alpha \, dW$ |
| **Learning rate** (tốc độ học) | Số $\alpha$ quy định độ dài mỗi bước cập nhật | $\alpha = 0{,}01$ |
| **Vectorization** (vector hóa) | Thay vòng lặp bằng phép toán ma trận, tận dụng tính toán song song | $X$ cỡ $(n_x, m)$ |
| **Broadcasting** (tự mở rộng kích thước) | NumPy tự lặp $b$ theo cột khi cộng vào ma trận | Cỡ $(4,1)$ cộng vào cỡ $(4,m)$ |
| **Activation function** (hàm kích hoạt) | Hàm $g$ áp lên $z$ của mỗi nút | $g(z) = \max(0, z)$ |
| **Sigmoid** | $g(z) = \frac{1}{1+e^{-z}}$, nằm trong $(0,1)$, $g' = a(1-a)$ | $g(0)=0{,}5$, $g'(0)=0{,}25$ |
| **Tanh** (tang hyperbolic) | $g(z) = \frac{e^z-e^{-z}}{e^z+e^{-z}}$, nằm trong $(-1,1)$, $g' = 1-a^2$ | $g(0)=0$, $g'(0)=1$ |
| **ReLU** (đơn vị tuyến tính chỉnh lưu) | $g(z)=\max(0,z)$, đạo hàm 0 khi $z<0$, 1 khi $z>0$ | $g(-3)=0$ |
| **Leaky ReLU** (ReLU rò) | $g(z)=\max(0{,}01z, z)$, đạo hàm 0,01 khi $z<0$ | $g(-3)=-0{,}03$ |
| **Linear activation** (kích hoạt tuyến tính) | $g(z)=z$, còn gọi là hàm đồng nhất | Đầu ra bài toán hồi quy |
| **Vanishing gradient** (gradient tiêu biến) | Đạo hàm gần 0 làm việc học rất chậm | Sigmoid tại $z = 10$ |
| **Dead neuron** (nơ-ron chết) | Nút ReLU có $z<0$ với mọi mẫu nên không còn được cập nhật | Đầu ra luôn bằng 0 |
| **Symmetry breaking** (phá vỡ đối xứng) | Làm cho các nút cùng lớp khác nhau ngay từ đầu | Trọng số ngẫu nhiên |
| **Xavier / He initialization** (khởi tạo Xavier, He) | Cách chọn độ lớn trọng số theo kích thước lớp, dùng cho mạng sâu | Xavier với tanh, He với ReLU |
| **GAN** (mạng đối sinh) | Mô hình sinh do Ian Goodfellow đề xuất, có hai mạng cạnh tranh nhau | Tạo dữ liệu giả lập |
| **Adversarial example** (mẫu đối kháng) | Dữ liệu được tạo ra để đánh lừa mô hình | Ảnh bị chỉnh nhẹ khiến mô hình đoán sai |

## 6. Ví dụ minh họa

### Làm mẫu Câu 3: đếm tham số

Đề cho $n_x = 5$, lớp ẩn 3 nút, đầu ra 1 nút. Đếm từng khối:

1. $W^{[1]}$ cỡ $(3, 5)$ có 15 số.
2. $b^{[1]}$ cỡ $(3, 1)$ có 3 số.
3. $W^{[2]}$ cỡ $(1, 3)$ có 3 số.
4. $b^{[2]}$ cỡ $(1, 1)$ có 1 số.

Tổng là 22. Phương án 18 chỉ đếm trọng số, thiếu 4 hệ số bù. Phương án 19 thiếu $W^{[2]}$. Phương án 23 thường do cộng nhầm một hệ số bù cho lớp đầu vào, trong khi lớp này không có tham số.

### Làm mẫu Câu 6: lan truyền tiến

Tính lần lượt từng lớp, không nhảy bước:

1. Nút ẩn thứ nhất: $z = 1\cdot1 + (-1)\cdot2 + 0 = -1$. Qua ReLU được 0.
2. Nút ẩn thứ hai: $z = 0\cdot1 + 1\cdot2 - 1 = 1$. Qua ReLU được 1.
3. Đầu ra: $z = 2\cdot0 + 1\cdot1 - 1 = 0$.
4. $\sigma(0) = 0{,}5$.

Nếu quên ReLU, bạn lấy $-1$ thay cho 0, được $z = -2$ và ra khoảng 0,12. Đoạn mã sau kiểm tra lại phép tính:

```python
import numpy as np

x = np.array([[1.0], [2.0]])
W1 = np.array([[1.0, -1.0], [0.0, 1.0]])
b1 = np.array([[0.0], [-1.0]])
W2 = np.array([[2.0, 1.0]])
b2 = np.array([[-1.0]])

A1 = np.maximum(0, np.dot(W1, x) + b1)
A2 = 1 / (1 + np.exp(-(np.dot(W2, A1) + b2)))
print(A2)
```

### Làm mẫu Câu 14: chọn công thức bằng kích thước

Cần $dZ^{[1]}$ cùng cỡ với $Z^{[1]}$, tức $(n^{[1]}, m)$. $W^{[2]}$ cỡ $(n^{[2]}, n^{[1]})$ nên phải chuyển vị thành $(n^{[1]}, n^{[2]})$. Nhân với $dZ^{[2]}$ cỡ $(n^{[2]}, m)$ được đúng $(n^{[1]}, m)$. Cuối cùng nhân từng phần tử với $g^{[1]\prime}(Z^{[1]})$ cùng cỡ.

Phương án không chuyển vị bị lệch kích thước. Phương án dùng $g^{[2]\prime}$ lấy đạo hàm của sai lớp. Phương án nhân ma trận với $g'$ không khớp kích thước trong trường hợp tổng quát và cũng sai quy tắc chuỗi.

## 7. Những lỗi thường gặp

| Dễ nhầm | Cách phân biệt |
|---|---|
| Số lớp và số cột vòng tròn trên sơ đồ | Lớp đầu vào không được đếm |
| $a^{[1]}_2$ và $x^{(2)}$ | Ngoặc vuông chỉ lớp, chỉ số dưới chỉ nút, ngoặc tròn chỉ mẫu |
| Hàng và cột của $A^{[1]}$ | Hàng là đơn vị ẩn, cột là mẫu |
| `np.dot` và `*` | `np.dot` là tích ma trận, `*` là nhân từng phần tử |
| Đạo hàm sigmoid và tanh | Sigmoid là $a(1-a)$, tanh là $1-a^2$ |
| Vanishing gradient và dead neuron | Cái đầu là gradient rất nhỏ do bão hòa, cái sau là nút ReLU luôn cho gradient 0 |
| Khởi tạo $b = 0$ và $W = 0$ | $b = 0$ được, $W = 0$ làm các nút ẩn giống hệt nhau |

> [!WARNING] Cảnh báo
> Khi tính $db$, hãy dùng `np.sum(dZ, axis=1, keepdims=True) / m`. Thiếu `keepdims=True`, kết quả thành mảng một chiều. Khi trừ vào $b$ dạng cột, broadcasting có thể biến $b$ thành ma trận mà không báo lỗi.

## 8. Câu hỏi ôn tập

### Câu 1

Một mạng nơ-ron có lớp đầu vào 5 đặc trưng, hai lớp ẩn và một lớp đầu ra. Theo quy ước đếm lớp thông dụng, đây là mạng mấy lớp?

A. 2 lớp  
B. 4 lớp  
C. 3 lớp  
D. 5 lớp  

**Đáp án:** C. **Giải thích:** Chỉ đếm các lớp ẩn và lớp đầu ra, nên có 2 + 1 = 3 lớp. A bỏ sót một lớp ẩn, B đếm cả lớp đầu vào, D nhầm số đặc trưng thành số lớp.

### Câu 2

Mạng có 3 đặc trưng đầu vào, 4 đơn vị ẩn và 1 đầu ra. Ma trận $W^{[1]}$ có kích thước nào?

A. $(4, 3)$  
B. $(3, 4)$  
C. $(4, 1)$  
D. $(3, 1)$  

**Đáp án:** A. **Giải thích:** $W^{[1]}$ có cỡ (số đơn vị ẩn, số đặc trưng). B là dạng chuyển vị, C là cỡ của $b^{[1]}$, D là cỡ của một mẫu đầu vào.

### Câu 3

Một mạng có 5 đặc trưng đầu vào, một lớp ẩn 3 đơn vị và 1 đơn vị đầu ra, mỗi đơn vị đều có bias. Tổng số tham số là bao nhiêu?

A. 18  
B. 22  
C. 19  
D. 23  

**Đáp án:** B. **Giải thích:** $15 + 3 + 3 + 1 = 22$. A thiếu toàn bộ bias, C thiếu trọng số lớp đầu ra, D thêm một tham số không tồn tại.

### Câu 4

Mạng có 3 đặc trưng, 4 đơn vị ẩn, 1 đầu ra. Đưa 200 mẫu vào cùng lúc, mỗi cột của $X$ là một mẫu. Kích thước của $Z^{[1]}$ và $A^{[2]}$ lần lượt là gì?

A. $(200, 4)$ và $(200, 1)$  
B. $(4, 3)$ và $(1, 4)$  
C. $(3, 200)$ và $(1, 200)$  
D. $(4, 200)$ và $(1, 200)$  

**Đáp án:** D. **Giải thích:** Mỗi hàng ứng với một đơn vị, mỗi cột ứng với một mẫu. A đảo hàng và cột, B là cỡ của các ma trận trọng số, C lấy cỡ của $X$ cho $Z^{[1]}$.

### Câu 5

Đúng hay sai: Trong ma trận $A^{[1]}$ tính trên nhiều mẫu, mỗi cột ứng với một đơn vị ẩn và mỗi hàng ứng với một mẫu huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ngược lại mới đúng. Đi ngang là duyệt qua các mẫu, đi dọc là duyệt qua các đơn vị ẩn.

### Câu 6

Cho một mẫu $x_1 = 1$, $x_2 = 2$. Lớp ẩn dùng ReLU với hai nút: $z_1 = x_1 - x_2$ và $z_2 = x_2 - 1$. Lớp đầu ra dùng sigmoid với $z = 2a_1 + a_2 - 1$, trong đó $a_1, a_2$ là kích hoạt của lớp ẩn. Dự đoán $\hat{y}$ xấp xỉ bao nhiêu?

A. 0,12  
B. 0,73  
C. 0,50  
D. 0,27  

**Đáp án:** C. **Giải thích:** $a_1 = \max(0, -1) = 0$, $a_2 = \max(0, 1) = 1$, nên $z = 0$ và $\sigma(0) = 0{,}5$. A là kết quả khi quên áp ReLU. B và D ứng với $z = 1$ và $z = -1$, do cộng sai bias.

### Câu 7

Một đơn vị ẩn dùng tanh đang cho giá trị kích hoạt $a = 0{,}8$. Đạo hàm của hàm kích hoạt tại điểm đó bằng bao nhiêu?

A. 0,36  
B. 0,16  
C. 0,20  
D. 0,64  

**Đáp án:** A. **Giải thích:** Với tanh, $g'(z) = 1 - a^2 = 1 - 0{,}64 = 0{,}36$. B là công thức $a(1-a)$ của sigmoid, C là $1 - a$, D mới chỉ là $a^2$.

### Câu 8

Những nhận định nào về hàm kích hoạt là đúng? (chọn nhiều)

A. Tanh cho đầu ra trong khoảng từ -1 đến 1, trung bình thường gần 0  
B. ReLU có đạo hàm bằng 0 khi $z$ âm  
C. Sigmoid tránh được gradient tiêu biến khi $z$ rất lớn  
D. Leaky ReLU có đạo hàm 0,01 khi $z$ âm, theo hệ số thường dùng  

**Đáp án:** A, B, D. **Giải thích:** A, B, D đúng theo định nghĩa các hàm. C sai vì khi $z$ rất lớn, sigmoid gần 1 nên $a(1-a)$ gần 0.

### Câu 9

Giả sử một trạm khí tượng cần dự đoán nhiệt độ ngày mai, giá trị có thể âm hoặc dương và không bị chặn trong khoảng nhỏ. Lớp đầu ra nên dùng hàm kích hoạt nào?

A. Sigmoid, để đầu ra luôn ổn định  
B. ReLU, để gradient không bị tiêu biến  
C. Tanh, để đầu ra có trung bình gần 0  
D. Tuyến tính, để nhận mọi số thực  

**Đáp án:** D. **Giải thích:** Đây là bài toán hồi quy với đầu ra là số thực bất kỳ. A ép đầu ra vào $(0,1)$, B loại mất giá trị âm, C ép vào $(-1,1)$.

### Câu 10

Một mạng có lớp ẩn dùng hàm tuyến tính $g(z) = z$ và lớp đầu ra dùng sigmoid. Khả năng biểu diễn của mạng này tương đương với mô hình nào?

A. Một mạng phân loại có ranh giới quyết định phi tuyến  
B. Hồi quy logistic thông thường  
C. Hồi quy tuyến tính có đầu ra không bị chặn  
D. Một mạng dùng ReLU với cùng số đơn vị ẩn  

**Đáp án:** B. **Giải thích:** Hai phép tuyến tính liên tiếp gộp thành một: $W'x + b'$, rồi qua sigmoid. A và D cần phi tuyến ở lớp ẩn. C sai vì sigmoid vẫn chặn đầu ra trong $(0,1)$.

### Câu 11

Giả sử bạn Lan khởi tạo mọi trọng số và bias của mạng một lớp ẩn bằng 0, rồi chạy gradient descent nhiều vòng. Điều gì xảy ra với các đơn vị ẩn?

A. Chúng tự tách nhau ra sau vòng cập nhật đầu tiên  
B. Chúng khác nhau nếu tập huấn luyện đủ lớn và đa dạng  
C. Chúng vẫn tính cùng một hàm, như thể chỉ có một đơn vị  
D. Chúng khác nhau nếu tăng tốc độ học lên đủ cao  

**Đáp án:** C. **Giải thích:** Các nút cùng lớp bắt đầu giống nhau và nhận gradient giống nhau, nên mãi đối xứng. Dữ liệu nhiều hơn hay $\alpha$ lớn hơn đều không phá được đối xứng.

### Câu 12

Đúng hay sai: Trong mạng một lớp ẩn, có thể khởi tạo bias bằng 0 miễn là trọng số được khởi tạo ngẫu nhiên.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trọng số ngẫu nhiên đã làm các nút ẩn khác nhau, nên bias bằng 0 không gây đối xứng.

### Câu 13

Với lớp ẩn dùng tanh, vì sao người ta thường nhân trọng số ngẫu nhiên với một số nhỏ như 0,01?

A. Để mọi trọng số trở thành số dương trước khi huấn luyện  
B. Để các đơn vị ẩn trong cùng một lớp nhận giá trị ban đầu giống nhau  
C. Để thay cho việc chọn tốc độ học trong suốt quá trình gradient descent  
D. Để $z$ không quá lớn, tránh bão hòa  

**Đáp án:** D. **Giải thích:** $z$ lớn về trị tuyệt đối đẩy tanh vào vùng phẳng, gradient gần 0. A sai vì nhân số dương không đổi dấu. B trái với mục tiêu phá đối xứng. C sai vì tốc độ học vẫn phải chọn riêng.

### Câu 14

Công thức nào tính đúng $dZ^{[1]}$ trong lan truyền ngược của mạng một lớp ẩn? Ký hiệu $\odot$ là nhân từng phần tử.

A. $W^{[2]T} dZ^{[2]} \odot g^{[1]\prime}(Z^{[1]})$  
B. $W^{[2]} dZ^{[2]} \odot g^{[1]\prime}(Z^{[1]})$  
C. $W^{[2]T} dZ^{[2]} \odot g^{[2]\prime}(Z^{[2]})$  
D. $W^{[2]T} dZ^{[2]} \, g^{[1]\prime}(Z^{[1]})$ (tích ma trận)  

**Đáp án:** A. **Giải thích:** Lỗi được truyền ngược qua $W^{[2]T}$, rồi nhân từng phần tử với đạo hàm của lớp ẩn. B thiếu chuyển vị, C dùng đạo hàm của lớp đầu ra, D dùng sai loại phép nhân.

### Câu 15

Những ý nào đúng với lời khuyên và quan điểm của Ian Goodfellow dành cho người học AI? (chọn nhiều)

A. Không nhất thiết phải có bằng tiến sĩ mới làm được AI  
B. Nên học xong toàn bộ lý thuyết rồi mới bắt đầu làm dự án  
C. Làm dự án mã nguồn mở hoặc viết bài trên arXiv giúp được chú ý  
D. Bảo mật nên được bổ sung sau khi hệ thống AI đã triển khai xong  

**Đáp án:** A, C. **Giải thích:** A và C đúng. B sai vì lý thuyết cần đi song song với thực hành. D sai vì bảo mật cần được tính đến ngay từ đầu.

### Câu 16

Tự luận ngắn: Vì sao mạng nhiều lớp nhưng không có hàm kích hoạt phi tuyến lại không mạnh hơn một mô hình một lớp?

**Đáp án:** Vì hợp của các phép biến đổi tuyến tính vẫn là tuyến tính: $W^{[2]}(W^{[1]}x + b^{[1]}) + b^{[2]} = W'x + b'$, với $W' = W^{[2]}W^{[1]}$ và $b' = W^{[2]}b^{[1]} + b^{[2]}$.

### Câu 17

Tự luận ngắn: Giả sử nhiều đơn vị ReLU trong mạng của một nhóm kỹ sư luôn cho đầu ra 0 với mọi mẫu. Hiện tượng này là gì và có thể thử cách nào?

**Đáp án:** Đó là nơ-ron chết: $z$ luôn âm nên gradient bằng 0 và trọng số của nút không được cập nhật. Có thể thử Leaky ReLU để vẫn còn gradient nhỏ khi $z$ âm.

## 9. Tóm tắt kiến thức

- Mạng một lớp ẩn được gọi là mạng 2 lớp. Mỗi nút làm hai việc: tính $z$ rồi áp hàm kích hoạt.
- $W^{[l]}$ cỡ $(n^{[l]}, n^{[l-1]})$, $b^{[l]}$ cỡ $(n^{[l]}, 1)$, $Z^{[l]}$ và $A^{[l]}$ cỡ $(n^{[l]}, m)$.
- Vector hóa xử lý cả $m$ mẫu bằng phép toán ma trận, nhanh hơn vòng lặp for nhờ tính toán song song.
- ReLU là lựa chọn mặc định cho lớp ẩn, sigmoid cho đầu ra nhị phân, tuyến tính cho đầu ra hồi quy. Có thể dùng ReLU ở đầu ra khi giá trị phải không âm.
- Mỗi vòng huấn luyện gồm lan truyền tiến, tính gradient bằng lan truyền ngược và cập nhật tham số.
- Trọng số phải ngẫu nhiên để phá đối xứng và nên nhỏ để tránh bão hòa. Mạng sâu dùng Xavier hoặc He.
- Ian Goodfellow nhấn mạnh học lý thuyết song song thực hành. Với GAN, ổn định huấn luyện là thách thức lớn.

## 10. Bài học tiếp theo

Bạn đã có đủ công cụ cho mạng một lớp ẩn. Bước tiếp theo là tổng quát hóa các công thức cho mạng nhiều lớp trong bài [Mạng nơ-ron sâu và lan truyền tiến](../05-mang-sau/01-mang-no-ron-sau-va-lan-truyen-tien.md).
