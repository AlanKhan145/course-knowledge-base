---
id: "dl4--03"
title: "Tích chập trên khối 3D và một lớp CNN"
description: "Sau bài này bạn tính được đầu ra, số tham số của một lớp tích chập trên dữ liệu nhiều kênh và mô tả được từng bước tính trong lớp đó."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "convolution", "conv-layer", "tham-so"]
objectives:
  - "Giải thích cách một bộ lọc 3D trượt trên ảnh nhiều kênh và tạo ra một ma trận hai chiều"
  - "Liệt kê và thực hiện đúng thứ tự các bước của một lớp tích chập: tích chập, cộng bias, kích hoạt, xếp chồng"
  - "Vận dụng công thức để tính kích thước đầu ra và số tham số của một lớp tích chập"
  - "So sánh lớp tích chập với lớp kết nối đầy đủ về cách tính và số lượng tham số"
prerequisites:
  - "Bài trước: Padding và stride"
assessment: true
---

# Tích chập trên khối 3D và một lớp CNN

> [!SUMMARY] Tóm tắt nhanh
> Ảnh màu có ba kênh, nên bộ lọc cũng phải là một khối ba chiều. Ghép nhiều bộ lọc, cộng bias và áp dụng hàm kích hoạt, ta được một lớp tích chập hoàn chỉnh, viên gạch cơ bản của mọi mạng CNN.

## 1. Tổng quan

Phép tích chập trên ảnh xám chỉ làm việc với một ma trận số. Ảnh thực tế thường là ảnh màu, gồm nhiều ma trận chồng lên nhau. Bài này mở rộng phép tích chập sang khối ba chiều, rồi ghép nó với bias và hàm kích hoạt thành một lớp của **CNN** (Convolutional Neural Network, mạng nơ-ron tích chập). Bạn cũng sẽ biết cách đếm tham số của lớp và đọc hệ ký hiệu dùng cho các phần sau của khóa.

## 2. Mục tiêu học tập

- [ ] Giải thích cách một bộ lọc 3D trượt trên ảnh nhiều kênh và tạo ra một ma trận hai chiều.
- [ ] Liệt kê và thực hiện đúng thứ tự các bước của một lớp tích chập.
- [ ] Tính được kích thước đầu ra và số tham số của một lớp tích chập.
- [ ] So sánh lớp tích chập với lớp kết nối đầy đủ.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước bài [Padding và stride](./02-padding-va-stride.md).

Hai điều cần nhớ:

- **Padding** (đệm viền) là thêm $p$ lớp điểm ảnh quanh mỗi phía của đầu vào. **Stride** (bước nhảy) là số ô bộ lọc dịch đi sau mỗi lần tính, ký hiệu $s$.
- Với đầu vào $n \times n$ và bộ lọc $f \times f$, mỗi cạnh đầu ra dài $\lfloor (n + 2p - f)/s \rfloor + 1$.

## 4. Thử đoán trước

1. Ảnh màu $6 \times 6$ đi qua một bộ lọc. Theo bạn, bộ lọc đó nên có hình dạng gì?
2. Nếu dùng hai bộ lọc khác nhau trên cùng một ảnh, đầu ra sẽ thay đổi ở chiều nào?
3. Ảnh đầu vào lớn gấp mười lần thì số tham số của lớp tích chập có tăng không?

## 5. Kiến thức cốt lõi

### 5.1. Từ ảnh xám đến ảnh RGB

Ảnh **grayscale** (thang độ xám) chỉ có một kênh, ví dụ một ma trận $6 \times 6$. Ảnh **RGB** có ba **channel** (kênh): đỏ, lục và lam. Nó được biểu diễn thành khối $n \times n \times 3$.

Bạn có thể hình dung ảnh RGB là một chồng ba tấm ảnh $n \times n$, mỗi tấm ghi cường độ của một màu. Có thể lưu chúng thành ba ma trận riêng, nhưng thông thường ta gộp thành một **tensor** (mảng số nhiều chiều).

Một số từ dễ lẫn:

| Thuật ngữ | Nghĩa trong CNN |
|---|---|
| Channel | Số lớp dữ liệu xếp chồng: ảnh xám có 1, ảnh RGB có 3 |
| Depth của khối dữ liệu | Đôi khi dùng thay cho số kênh |
| Depth của mạng | Số lớp được áp dụng nối tiếp nhau |
| Filter | Khối số nhỏ dùng để phát hiện đặc trưng |

Vì từ **depth** (độ sâu) có hai nghĩa, bài này dùng "số kênh" khi nói về dữ liệu.

### 5.2. Bộ lọc cũng là một khối

**Filter** (bộ lọc, còn gọi là kernel) trên ảnh 2D là một ma trận nhỏ. Tùy các số bên trong, nó có thể phát hiện cạnh, làm mờ hoặc tăng cường một đặc trưng. Với ảnh nhiều kênh, bộ lọc trở thành một khối, và có một quy tắc bắt buộc:

**Số kênh của bộ lọc bằng số kênh của đầu vào.**

Với ảnh RGB, bộ lọc $3 \times 3$ thực chất có kích thước $3 \times 3 \times 3$, gồm ba lát, mỗi lát ứng với một kênh màu. Nhờ đó nó đọc thông tin từ cả ba kênh cùng lúc. Nếu đầu vào có 16 kênh, bộ lọc cũng phải có 16 lát. Con số 3 chỉ đúng khi đầu vào có 3 kênh.

### 5.3. Trượt bộ lọc trên khối 3D

Lấy ảnh $6 \times 6 \times 3$ và bộ lọc $3 \times 3 \times 3$:

1. Đặt bộ lọc lên góc trên bên trái của ảnh.
2. Nhân từng phần tử của bộ lọc với phần tử ở vị trí tương ứng trong ảnh. Có $3 \times 3 \times 3 = 27$ tích.
3. Cộng cả 27 tích lại, được **một** số. Đây là ô đầu tiên của đầu ra.
4. Trượt bộ lọc sang phải một ô và tính tiếp.
5. Lặp lại, hết hàng thì xuống hàng, cho đến khi quét hết ảnh.

Kết quả là ma trận $4 \times 4$, hay $4 \times 4 \times 1$. Bộ lọc chỉ trượt theo chiều cao và chiều rộng. Nó không trượt theo chiều kênh, vì đã phủ kín chiều này. Stride và padding vẫn dùng được để điều chỉnh kích thước đầu ra.

### 5.4. Chọn số trong bộ lọc để phát hiện gì

Xét bộ lọc phát hiện cạnh dọc, mỗi hàng là $1, 0, -1$.

| Mục đích | Lát đỏ | Lát lục | Lát lam |
|---|---|---|---|
| Chỉ tìm cạnh dọc trong kênh đỏ | Cạnh dọc | Toàn 0 | Toàn 0 |
| Tìm cạnh dọc trên cả ba kênh | Cạnh dọc | Cạnh dọc | Cạnh dọc |

Hàng đầu bỏ qua hoàn toàn kênh lục và lam. Hàng thứ hai đặt cùng một bộ số cho ba kênh, nên một cạnh sáng tối ở bất kỳ màu nào cũng tạo ra phản hồi.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Bộ lọc giống nhau trên ba kênh thường được mô tả là phát hiện cạnh bất kể màu. Chính xác hơn, nó phản hồi với sự thay đổi của tổng ba kênh. Ranh giới giữa đỏ thuần (10, 0, 0) và lục thuần (0, 10, 0) có tổng không đổi, nên bộ lọc này cho ra 0.

### 5.5. Nhiều bộ lọc, nhiều kênh đầu ra

Một bộ lọc chỉ tìm một kiểu mẫu. Muốn tìm cạnh dọc, cạnh ngang, cạnh chéo 45 độ hay 70 độ cùng lúc, ta dùng nhiều bộ lọc. Mỗi bộ cho một ma trận, rồi các ma trận được xếp chồng lại. Hai bộ lọc cho đầu ra $4 \times 4 \times 2$, mười bộ cho $4 \times 4 \times 10$.

Khi $s = 1$ và $p = 0$, công thức tổng quát là:

$$(n \times n \times n_C) * (f \times f \times n_C) \rightarrow (n - f + 1) \times (n - f + 1) \times n_C'$$

Trong đó $n_C$ là số kênh đầu vào và $n_C'$ là số bộ lọc. Với ảnh $6 \times 6 \times 3$ và hai bộ lọc $3 \times 3 \times 3$, đầu ra là $4 \times 4 \times 2$.

### 5.6. Một lớp tích chập hoàn chỉnh

Một lớp CNN gồm các bước sau, ví dụ với đầu vào $6 \times 6 \times 3$ và hai bộ lọc:

1. **Convolution** (tích chập): mỗi bộ lọc tạo một ma trận $4 \times 4$.
2. **Bias** (độ chệch): mỗi ma trận được cộng một số thực riêng vào mọi phần tử. Trong NumPy, cơ chế **broadcasting** (tự mở rộng kích thước khi tính) làm việc này chỉ bằng một phép cộng.
3. **Activation function** (hàm kích hoạt): áp dụng cho từng phần tử, thường là **ReLU**, tức $\max(0, z)$, để tạo tính phi tuyến.
4. Xếp chồng: hai ma trận $4 \times 4$ thành khối $4 \times 4 \times 2$.

```mermaid
flowchart LR
    A["Đầu vào 6x6x3"] --> B["Bộ lọc 1"]
    A --> C["Bộ lọc 2"]
    B --> D["Cộng bias b1 rồi ReLU"]
    C --> E["Cộng bias b2 rồi ReLU"]
    D --> F["Đầu ra 4x4x2"]
    E --> F
```

## 6. Giải thích chi tiết

### 6.1. Liên hệ với mạng nơ-ron thông thường

Ở mạng nơ-ron truyền thống, mỗi lớp tính $z = Wa + b$ rồi $a = g(z)$. Lớp tích chập có cùng cấu trúc:

$$Z^{[l]} = W^{[l]} * A^{[l-1]} + b^{[l]}, \quad A^{[l]} = g(Z^{[l]})$$

Ở đây dấu $*$ là phép tích chập. Các bộ lọc đóng vai trò ma trận trọng số $W$. Tích chập cũng là phép nhân rồi cộng, tức một phép biến đổi tuyến tính. Điểm khác là mỗi ô đầu ra chỉ nhìn một vùng nhỏ, và mọi vị trí dùng chung một bộ trọng số. Các số trong bộ lọc không cần bạn tự thiết kế: mạng học chúng bằng lan truyền ngược. Những bộ lọc viết tay ở trên chỉ để bạn hiểu cơ chế.

> [!NOTE] Ghi chú
> Trong học sâu, phép "tích chập" không lật bộ lọc trước khi nhân. Về mặt toán học, đây là tương quan chéo, nhưng cộng đồng vẫn quen gọi là tích chập.

### 6.2. Đếm tham số

Mỗi bộ lọc có $f \times f \times n_C^{[l-1]}$ trọng số và 1 bias. Với $K$ bộ lọc:

$$\text{Số tham số} = (f \times f \times n_C^{[l-1]} + 1) \times K$$

Ví dụ 10 bộ lọc $3 \times 3 \times 3$: mỗi bộ có 27 trọng số, thêm 1 bias là 28. Cả lớp có $28 \times 10 = 280$ tham số.

Công thức không chứa chiều cao hay chiều rộng của ảnh. Ảnh $64 \times 64$ hay $1000 \times 1000$ thì lớp này vẫn có 280 tham số. Để so sánh (tính tay), một lớp kết nối đầy đủ 1000 nơ-ron nhận ảnh $1000 \times 1000 \times 3$ cần $3\,000\,000 \times 1000 + 1000$, tức hơn 3 tỉ tham số. Ít tham số hơn giúp giảm nguy cơ **overfitting** (quá khớp: học thuộc dữ liệu huấn luyện nhưng kém trên dữ liệu mới).

> [!WARNING] Cảnh báo
> Số tham số không đổi không có nghĩa là chi phí không đổi. Ảnh lớn hơn thì đầu ra lớn hơn, tốn thêm bộ nhớ và phép tính. Nếu sau đó bạn duỗi phẳng đầu ra để nối vào lớp kết nối đầy đủ, số tham số của lớp sau sẽ tăng theo kích thước ảnh.

### 6.3. Hệ ký hiệu cho lớp thứ $l$

| Ký hiệu | Ý nghĩa |
|---|---|
| $f^{[l]}$ | Cạnh của bộ lọc |
| $p^{[l]}$ | Số lớp điểm ảnh đệm ở mỗi phía |
| $s^{[l]}$ | Bước nhảy |
| $n_C^{[l]}$ | Số bộ lọc, cũng là số kênh đầu ra |
| $n_H^{[l-1]} \times n_W^{[l-1]} \times n_C^{[l-1]}$ | Kích thước đầu vào |
| $n_H^{[l]} \times n_W^{[l]} \times n_C^{[l]}$ | Kích thước đầu ra |

Chiều cao đầu ra được tính bằng:

$$n_H^{[l]} = \left\lfloor \frac{n_H^{[l-1]} + 2p^{[l]} - f^{[l]}}{s^{[l]}} \right\rfloor + 1$$

Chiều rộng $n_W^{[l]}$ tính tương tự. Mỗi bộ lọc có kích thước $f^{[l]} \times f^{[l]} \times n_C^{[l-1]}$. Gộp tất cả lại, $W^{[l]}$ có kích thước $f^{[l]} \times f^{[l]} \times n_C^{[l-1]} \times n_C^{[l]}$, còn $b^{[l]}$ có $n_C^{[l]}$ số. Khi xử lý $m$ ảnh cùng lúc, $A^{[l]}$ thường có kích thước $m \times n_H^{[l]} \times n_W^{[l]} \times n_C^{[l]}$.

### 6.4. Chọn padding, stride và số bộ lọc

**Valid convolution** là không đệm ($p = 0$), đầu ra nhỏ dần. **Same convolution** là đệm sao cho đầu ra cùng chiều cao và chiều rộng với đầu vào. Khi $s = 1$ và $f$ lẻ, cần $p = (f - 1)/2$. Stride lớn làm đầu ra nhỏ đi nhanh và tiết kiệm tính toán, nhưng có thể làm mất chi tiết.

Số bộ lọc quyết định lớp tìm được bao nhiêu loại đặc trưng. Một mạng có thể dùng tới hàng trăm bộ lọc để phát hiện cạnh, góc và các hình dạng phức tạp. Đổi lại, nhiều bộ lọc hơn nghĩa là mô hình phức tạp và tốn tài nguyên hơn. Khi xếp nhiều lớp tích chập nối tiếp, lớp sau nhận đầu ra của lớp trước, nên đặc trưng thường ngày càng phức tạp.

> [!TIP] Mẹo
> Trong thực tế, người ta thường chèn thêm **batch normalization** (chuẩn hóa theo mini-batch) giữa phép tích chập và hàm kích hoạt để quá trình huấn luyện ổn định hơn. Đây là thành phần bổ sung, không bắt buộc đối với một lớp tích chập.

## 7. Ví dụ minh họa

Ví dụ minh họa: ảnh $6 \times 6 \times 3$ có nửa trái màu đỏ và nửa phải màu đen. Kênh đỏ có giá trị 10 ở ba cột trái và 0 ở ba cột phải. Kênh lục và lam toàn 0.

Lớp tích chập có hai bộ lọc $3 \times 3 \times 3$, $s = 1$, $p = 0$, cả hai bias bằng $-10$, hàm kích hoạt ReLU. Lát lục và lam của hai bộ lọc đều toàn 0.

- Bộ lọc 1 tìm cạnh dọc ở kênh đỏ: mỗi hàng của lát đỏ là $1, 0, -1$.
- Bộ lọc 2 tìm cạnh ngang ở kênh đỏ: ba hàng của lát đỏ lần lượt toàn $1$, toàn $0$, toàn $-1$.

**Bước 1: xác định kích thước.** Mỗi cạnh là $6 - 3 + 1 = 4$. Có hai bộ lọc nên đầu ra là $4 \times 4 \times 2$.

**Bước 2: tích chập với bộ lọc 1.** Vì lát lục và lam bằng 0, chỉ cần tính kênh đỏ. Mỗi ô bằng tổng cột trái của cửa sổ trừ tổng cột phải.

| Vị trí cửa sổ | Phép tính | Kết quả |
|---|---|---|
| Cột 1 đến 3 | $30 - 30$ | 0 |
| Cột 2 đến 4 | $30 - 0$ | 30 |
| Cột 3 đến 5 | $30 - 0$ | 30 |
| Cột 4 đến 6 | $0 - 0$ | 0 |

Các hàng của ảnh giống nhau, nên cả bốn hàng đầu ra đều là $0, 30, 30, 0$.

**Bước 3: tích chập với bộ lọc 2.** Bộ lọc lấy hàng trên trừ hàng dưới. Hai hàng này luôn giống nhau, nên mọi ô bằng 0. Kết quả hợp lý vì ảnh không có cạnh ngang.

**Bước 4: cộng bias rồi ReLU.** Ma trận 1 có mỗi hàng thành $-10, 20, 20, -10$, sau ReLU là $0, 20, 20, 0$. Ma trận 2 toàn $-10$, sau ReLU toàn 0. Bias âm ở đây đóng vai trò ngưỡng: phản hồi yếu hơn 10 bị loại.

**Bước 5: xếp chồng và đếm tham số.** Hai ma trận tạo khối $4 \times 4 \times 2$. Kênh đầu báo vị trí cạnh dọc, kênh sau im lặng. Số tham số là $(27 + 1) \times 2 = 56$.

Đoạn mã sau thực hiện đúng các bước trên. Nó dùng vòng lặp để dễ đọc, không nhằm chạy nhanh.

```python
import numpy as np

def conv_layer(a_prev, W, b, stride=1, pad=0):
    a_pad = np.pad(a_prev, ((pad, pad), (pad, pad), (0, 0)))
    f, _, _, n_filters = W.shape
    n_h = (a_pad.shape[0] - f) // stride + 1
    n_w = (a_pad.shape[1] - f) // stride + 1
    Z = np.zeros((n_h, n_w, n_filters))
    for k in range(n_filters):
        for i in range(n_h):
            for j in range(n_w):
                top, left = i * stride, j * stride
                patch = a_pad[top:top + f, left:left + f, :]
                Z[i, j, k] = np.sum(patch * W[:, :, :, k])
    return np.maximum(0, Z + b)  # b được broadcasting theo từng kênh

image = np.zeros((6, 6, 3))
image[:, :3, 0] = 10

W = np.zeros((3, 3, 3, 2))
W[:, 0, 0, 0], W[:, 2, 0, 0] = 1, -1  # cạnh dọc
W[0, :, 0, 1], W[2, :, 0, 1] = 1, -1  # cạnh ngang
b = np.array([-10.0, -10.0])

A = conv_layer(image, W, b)
print(A.shape)
print(A[:, :, 0])
```

## 8. Thực hành

Một mạng nhận ảnh $39 \times 39 \times 3$ và có hai lớp tích chập:

- Lớp 1: $f = 3$, $s = 1$, $p = 0$, 10 bộ lọc.
- Lớp 2: $f = 5$, $s = 2$, $p = 0$, 20 bộ lọc.

Hãy làm trên giấy:

- [ ] Tính kích thước đầu ra của từng lớp.
- [ ] Viết kích thước của một bộ lọc ở mỗi lớp.
- [ ] Tính số tham số của từng lớp và tổng cả hai.
- [ ] Cho biết điều gì thay đổi và điều gì giữ nguyên nếu ảnh đầu vào là $128 \times 128 \times 3$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Lớp 1.** Cạnh đầu ra là $39 - 3 + 1 = 37$, nên đầu ra là $37 \times 37 \times 10$. Mỗi bộ lọc là $3 \times 3 \times 3$. Số tham số là $(27 + 1) \times 10 = 280$.

**Lớp 2.** Cạnh đầu ra là $\lfloor (37 - 5)/2 \rfloor + 1 = 17$, nên đầu ra là $17 \times 17 \times 20$. Mỗi bộ lọc là $5 \times 5 \times 10$, vì đầu vào của lớp này có 10 kênh. Số tham số là $(250 + 1) \times 20 = 5020$.

**Tổng:** $280 + 5020 = 5300$ tham số.

**Ảnh $128 \times 128 \times 3$.** Đầu ra lớp 1 là $126 \times 126 \times 10$, đầu ra lớp 2 là $61 \times 61 \times 20$. Kích thước bộ lọc và số tham số giữ nguyên. Số phép tính và bộ nhớ cho đầu ra tăng lên.

</details>

## 9. Những lỗi thường gặp

- **Nhầm số kênh của bộ lọc với số bộ lọc** — số kênh của một bộ lọc do đầu vào quyết định. Số bộ lọc do bạn chọn và trở thành số kênh đầu ra.
- **Nhầm đầu ra của một bộ lọc là khối nhiều kênh** — 27 tích của cả ba kênh được cộng chung thành một số, nên một bộ lọc chỉ cho một ma trận.
- **Nhầm cách đếm bias** — mỗi bộ lọc có đúng một bias, không phải một bias cho mỗi ô đầu ra hay mỗi kênh đầu vào.
- **Nhầm độ sâu của dữ liệu với độ sâu của mạng** — khối $4 \times 4 \times 10$ có 10 kênh, điều này không nói gì về việc mạng có bao nhiêu lớp.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Vì sao một bộ lọc trên ảnh RGB phải có ba lát, và vì sao đầu ra của nó chỉ có một kênh?
2. Một lớp tích chập giống và khác một lớp kết nối đầy đủ ở điểm nào?
3. Vì sao số tham số của lớp tích chập không phụ thuộc kích thước ảnh?
4. Bạn sẽ đặt các số trong bộ lọc thế nào để chỉ tìm cạnh ngang ở kênh lam?

## 11. Câu hỏi ôn tập

### Câu 1

Đầu vào của một lớp tích chập có kích thước 28 × 28 × 16. Lớp dùng bộ lọc có cạnh 5. Một bộ lọc có kích thước nào?

A. 5 × 5 × 3, vì bộ lọc luôn có ba kênh màu  
B. 5 × 5 × 1, vì mỗi bộ lọc cho ra một kênh  
C. 5 × 5 × 16, vì khớp số kênh đầu vào  
D. 16 × 16 × 5, vì cạnh lấy theo số kênh  

**Đáp án:** C. **Giải thích:** số kênh của bộ lọc phải bằng số kênh đầu vào, ở đây là 16. A chỉ đúng khi đầu vào có 3 kênh. B nhầm số kênh của bộ lọc với số kênh mà nó tạo ra. D đảo vai trò của cạnh và số kênh.

### Câu 2

Ảnh 32 × 32 × 3 đi qua lớp tích chập gồm 8 bộ lọc cạnh 5, stride 1, không padding. Đầu ra có kích thước nào?

A. 28 × 28 × 8  
B. 28 × 28 × 3  
C. 32 × 32 × 8  
D. 27 × 27 × 8  

**Đáp án:** A. **Giải thích:** mỗi cạnh là 32 − 5 + 1 = 28 và số kênh bằng số bộ lọc là 8. B giữ số kênh của đầu vào. C chỉ đúng nếu dùng same padding. D quên cộng 1.

### Câu 3

Một lớp tích chập nhận đầu vào 64 × 64 × 3 và có 16 bộ lọc cạnh 5, mỗi bộ lọc kèm một bias. Lớp có bao nhiêu tham số?

A. 1200  
B. 416  
C. 1201  
D. 1216  

**Đáp án:** D. **Giải thích:** mỗi bộ lọc có 5 × 5 × 3 + 1 = 76 tham số, nhân 16 được 1216. A bỏ quên bias. B bỏ quên 3 kênh đầu vào. C chỉ tính một bias cho cả lớp.

### Câu 4

Thay đổi nào sau đây làm tăng số tham số của một lớp tích chập? (chọn nhiều)

A. Tăng số bộ lọc của lớp  
B. Tăng chiều cao và chiều rộng ảnh đầu vào  
C. Tăng số kênh của đầu vào  
D. Tăng stride từ 1 lên 2  

**Đáp án:** A, C. **Giải thích:** số tham số bằng (f × f × số kênh đầu vào + 1) × số bộ lọc, nên A và C làm nó tăng. Kích thước ảnh ở B và stride ở D chỉ ảnh hưởng đến kích thước đầu ra và số phép tính.

### Câu 5

Đúng hay sai: Một bộ lọc 3 × 3 × 3 trượt trên ảnh 6 × 6 × 3 với stride 1, không padding, cho đầu ra 4 × 4 × 3.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** các tích trên cả ba kênh được cộng chung thành một số tại mỗi vị trí, nên đầu ra là 4 × 4 × 1. Đầu ra chỉ có 3 kênh khi dùng 3 bộ lọc.

### Câu 6

Giả sử bạn cần một bộ lọc 3 × 3 × 3 chỉ phản hồi với cạnh dọc trong kênh đỏ của ảnh RGB. Cách thiết lập nào phù hợp?

A. Đặt cùng mẫu cạnh dọc vào cả ba lát đỏ, lục và lam  
B. Đặt mẫu cạnh dọc vào lát đỏ, hai lát còn lại toàn 0  
C. Đặt lát đỏ toàn 0, hai lát còn lại chứa mẫu cạnh dọc  
D. Đặt mẫu cạnh ngang vào lát đỏ, hai lát còn lại toàn 1  

**Đáp án:** B. **Giải thích:** lát toàn 0 khiến kênh tương ứng không đóng góp gì, nên chỉ kênh đỏ được xét. A phản hồi với cả ba kênh. C bỏ đúng kênh cần xét. D tìm sai hướng cạnh và còn cộng thêm giá trị của hai kênh kia.

### Câu 7

Giả sử một lớp tích chập nhận đầu vào 31 × 31 × 8, dùng 12 bộ lọc cạnh 3, padding 1 và stride 2. Đầu ra có kích thước nào?

A. 15 × 15 × 12  
B. 31 × 31 × 12  
C. 16 × 16 × 12  
D. 16 × 16 × 8  

**Đáp án:** C. **Giải thích:** mỗi cạnh là phần nguyên của (31 + 2 − 3) / 2, cộng 1, bằng 16; số kênh là 12. A là kết quả khi quên padding. B bỏ qua stride 2. D lấy số kênh của đầu vào thay vì số bộ lọc.

### Câu 8

Vì sao số tham số của một lớp tích chập không tăng khi ảnh đầu vào lớn hơn?

**Đáp án:** Vì tham số chỉ gồm các số trong bộ lọc và bias, và cùng một bộ lọc được dùng lại ở mọi vị trí của ảnh. Ảnh lớn hơn chỉ làm bộ lọc trượt qua nhiều vị trí hơn, khiến đầu ra và số phép tính tăng, còn kích thước và số lượng bộ lọc giữ nguyên.

## 12. Tóm tắt kiến thức

- Bộ lọc trên ảnh nhiều kênh là một khối có số kênh bằng số kênh đầu vào; mỗi vị trí cho ra một số.
- Số kênh đầu ra bằng số bộ lọc; mỗi bộ lọc có thể học một đặc trưng khác nhau.
- Một lớp tích chập gồm tích chập, cộng bias, hàm kích hoạt và xếp chồng kết quả.
- Mỗi cạnh đầu ra phụ thuộc đầu vào, cạnh bộ lọc, padding và stride theo công thức lấy phần nguyên.
- Số tham số là $(f \times f \times n_C^{[l-1]} + 1) \times n_C^{[l]}$, không phụ thuộc chiều cao và chiều rộng ảnh.
- So với lớp kết nối đầy đủ, lớp tích chập dùng ít tham số hơn nhiều trên ảnh lớn, giúp giảm overfitting.

## 13. Tài liệu tham khảo

1. Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
2. Nên tự đọc thêm: chương về mạng tích chập trong sách Deep Learning của Goodfellow, Bengio và Courville; các khái niệm cross-correlation, parameter sharing, local connectivity, batch normalization; tài liệu về broadcasting của NumPy.

## 14. Bài học tiếp theo

Tiếp theo: [Một CNN đơn giản, pooling và lý do dùng tích chập](./04-mot-cnn-don-gian-pooling-va-ly-do-dung-tich-chap.md). Bạn đã có một lớp tích chập, bước kế tiếp là xếp nhiều lớp thành một mạng hoàn chỉnh và hiểu rõ vì sao cách làm này hiệu quả với ảnh.
