---
id: "dl4--02"
title: "Padding và stride"
description: "Sau bài này bạn tính được kích thước đầu ra của một phép tích chập và chọn được padding, stride phù hợp."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "padding", "stride", "tich-chap"]
objectives:
  - "Giải thích hai vấn đề mà padding giải quyết"
  - "So sánh valid convolution và same convolution"
  - "Vận dụng công thức để tính kích thước đầu ra khi có padding và stride"
  - "Phân biệt tích chập trong toán học với tương quan chéo trong học sâu"
prerequisites:
  - "Bài trước: Thị giác máy tính và phát hiện biên"
assessment: true
---

# Padding và stride

> [!SUMMARY] Tóm tắt nhanh
> Padding thêm viền quanh ảnh để ảnh không bị co lại và pixel ở rìa được dùng nhiều hơn. Stride là bước nhảy của bộ lọc, dùng để chủ động giảm kích thước đầu ra và khối lượng tính toán.

## 1. Tổng quan

Phép tích chập trượt một bộ lọc nhỏ trên ảnh và tạo ra một ma trận mới. Ở dạng đơn giản nhất, ma trận này luôn nhỏ hơn ảnh đầu vào, và các pixel ở mép ảnh đóng góp rất ít vào kết quả. Khi xếp nhiều lớp tích chập thành một mạng sâu, hai điểm này trở thành vấn đề thật sự. Bài này giới thiệu hai tham số điều khiển hình dạng đầu ra là **padding** (đệm viền) và **stride** (bước nhảy). Đây là nền tảng để tính kích thước dữ liệu qua từng lớp của một mạng nơ-ron tích chập (CNN).

## 2. Mục tiêu học tập

- [ ] Giải thích hai vấn đề mà padding giải quyết.
- [ ] So sánh valid convolution và same convolution.
- [ ] Vận dụng công thức để tính kích thước đầu ra khi có padding và stride.
- [ ] Phân biệt tích chập trong toán học với tương quan chéo trong học sâu.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Thị giác máy tính và phát hiện biên](./01-thi-giac-may-tinh-va-phat-hien-bien.md).

Hai điều cần nhớ:

- **Bộ lọc** (filter, còn gọi là kernel) là một ma trận nhỏ, ví dụ $3 \times 3$, dùng để tìm một kiểu đặc trưng như biên dọc.
- Tại mỗi vị trí, ta nhân từng phần tử của bộ lọc với vùng ảnh tương ứng rồi cộng tất cả lại. Kết quả là một số trong ma trận đầu ra.

## 4. Thử đoán trước

1. Ảnh $6 \times 6$ đi qua bộ lọc $3 \times 3$. Đầu ra có còn là $6 \times 6$ không?
2. Pixel ở góc ảnh và pixel ở giữa ảnh, pixel nào được bộ lọc "nhìn thấy" nhiều lần hơn?
3. Nếu bộ lọc nhảy mỗi lần 2 ô thay vì 1 ô, đầu ra sẽ to lên hay nhỏ đi?

## 5. Kiến thức cốt lõi

### 5.1. Đầu ra khi không đệm viền

Với ảnh $n \times n$ và bộ lọc $f \times f$, trượt từng ô một, đầu ra có kích thước:

$$(n - f + 1) \times (n - f + 1)$$

Lý do: theo mỗi chiều, mép trái của bộ lọc chỉ đặt được từ vị trí đầu tiên đến vị trí mà mép phải vừa chạm mép ảnh. Với ảnh $6 \times 6$ và bộ lọc $3 \times 3$, ta có $6 - 3 + 1 = 4$, tức đầu ra $4 \times 4$.

### 5.2. Hai nhược điểm khi không đệm viền

**Ảnh co lại nhanh.** Mỗi lớp $3 \times 3$ làm mỗi chiều mất 2 pixel. Ảnh $6 \times 6$ còn $4 \times 4$, rồi $2 \times 2$, và không đặt thêm được bộ lọc $3 \times 3$ nào nữa. Ví dụ tính tay: ảnh $21 \times 21$ qua 10 lớp như vậy chỉ còn $1 \times 1$. Điều này cản trở việc xây mạng sâu.

**Pixel ở rìa ít được dùng.** Pixel ở góc chỉ nằm trong đúng một vị trí của bộ lọc. Pixel ở vùng giữa nằm trong nhiều vùng chồng lên nhau. Thông tin ở biên ảnh vì thế dễ bị bỏ phí.

### 5.3. Padding là gì

**Padding** là thêm các pixel quanh viền ảnh trước khi tích chập. Các pixel thêm vào thường có giá trị 0 (**zero padding**). Gọi $p$ là số pixel thêm vào **mỗi cạnh**. Ảnh $n \times n$ trở thành $(n + 2p) \times (n + 2p)$, và đầu ra là:

$$(n + 2p - f + 1) \times (n + 2p - f + 1)$$

| Ảnh gốc | $p$ | Ảnh sau đệm | Bộ lọc | Đầu ra |
|---|---|---|---|---|
| $6 \times 6$ | 0 | $6 \times 6$ | $3 \times 3$ | $4 \times 4$ |
| $6 \times 6$ | 1 | $8 \times 8$ | $3 \times 3$ | $6 \times 6$ |
| $6 \times 6$ | 2 | $10 \times 10$ | $3 \times 3$ | $8 \times 8$ |

Với $p = 1$, đầu ra giữ đúng kích thước ảnh gốc. Với $p = 2$ và cùng bộ lọc $3 \times 3$, đầu ra còn lớn hơn ảnh gốc. Vậy padding không tự động giữ nguyên kích thước; bạn phải chọn $p$ khớp với $f$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi rằng đệm 2 pixel cho ảnh $6 \times 6$ với bộ lọc $3 \times 3$ thu được $6 \times 6$. Theo công thức, $6 + 4 - 3 + 1 = 8$, nên đầu ra là $8 \times 8$. Muốn giữ $6 \times 6$ khi $p = 2$ thì bộ lọc phải là $5 \times 5$.

### 5.4. Valid và same convolution

| Đặc điểm | **Valid convolution** (tích chập hợp lệ) | **Same convolution** (tích chập giữ kích thước) |
|---|---|---|
| Padding | $p = 0$ | $p = \frac{f - 1}{2}$ khi stride bằng 1 |
| Đầu ra | $n - f + 1$ mỗi chiều | $n$ mỗi chiều |
| Bộ lọc $3 \times 3$ | Ảnh $6 \times 6$ thành $4 \times 4$ | $p = 1$, ảnh giữ $6 \times 6$ |
| Bộ lọc $5 \times 5$ | Ảnh $6 \times 6$ thành $2 \times 2$ | $p = 2$, ảnh giữ $6 \times 6$ |

Công thức của $p$ đến từ việc giải phương trình $n + 2p - f + 1 = n$.

### 5.5. Stride: trượt bộ lọc theo bước nhảy

**Stride** $s$ là số ô bộ lọc dịch chuyển mỗi lần, áp dụng cho cả chiều ngang lẫn chiều dọc. Thông thường $s = 1$. Khi $s = 2$, bộ lọc nhảy 2 ô sang phải, và khi hết hàng thì nhảy 2 ô xuống dưới. Phép tính này gọi là **strided convolution** (tích chập có bước nhảy).

Công thức tổng quát cho mỗi chiều, có cả padding và stride:

$$\left\lfloor \frac{n + 2p - f}{s} \right\rfloor + 1$$

Ký hiệu $\lfloor \cdot \rfloor$ là **làm tròn xuống** (floor). Phép làm tròn áp dụng cho phân số trước, sau đó mới cộng 1.

```mermaid
flowchart LR
    A["Ảnh n x n"] --> B["Đệm viền p pixel mỗi cạnh"]
    B --> C["Trượt bộ lọc f x f"]
    C --> D["Mỗi lần nhảy s ô"]
    D --> E["Đầu ra theo công thức làm tròn xuống"]
```

### 5.6. Tích chập và tương quan chéo

Trong toán học và xử lý tín hiệu, **convolution** (tích chập) yêu cầu lật bộ lọc theo cả hai chiều, ngang và dọc, rồi mới nhân và cộng. Trong học sâu, ta bỏ bước lật. Phép tính đang dùng thực chất là **cross-correlation** (tương quan chéo), nhưng theo quy ước vẫn gọi là tích chập.

## 6. Giải thích chi tiết

### Padding giúp pixel rìa như thế nào

Xét ảnh $6 \times 6$ và bộ lọc $3 \times 3$, stride 1. Đếm số vị trí bộ lọc có chứa một pixel (tính tay):

| Vị trí pixel | Không đệm | Đệm $p = 1$ |
|---|---|---|
| Góc ảnh | 1 lần | 4 lần |
| Vùng giữa | 9 lần | 9 lần |

Padding thu hẹp chênh lệch nhưng không xóa hẳn: pixel góc vẫn được dùng ít hơn pixel giữa.

> [!WARNING] Số 0 không phải dữ liệu
> Viền đệm không mang thêm thông tin nào về ảnh. Nó chỉ tạo chỗ để tâm bộ lọc tiến sát mép. Vì các số 0 lẫn vào phép tính, giá trị đầu ra ở gần biên có thể khác với vùng giữa.

### Vì sao bộ lọc thường có kích thước lẻ

- **Đệm đối xứng được.** Với $f$ lẻ, $p = (f - 1)/2$ là số nguyên. Với $f = 4$, ta cần $p = 1{,}5$, nghĩa là phải đệm lệch, ví dụ 1 pixel bên trái và 2 pixel bên phải.
- **Có pixel trung tâm.** Bộ lọc $3 \times 3$ có một ô ở chính giữa, nên dễ nói bộ lọc đang đặt tại vị trí nào của ảnh.
- **Quy ước của thị giác máy tính.** Các kích thước hay gặp là $3 \times 3$, $5 \times 5$, $7 \times 7$ và cả $1 \times 1$.

Đây là thói quen có lý do, không phải điều bắt buộc. Bộ lọc kích thước chẵn vẫn tính được.

### Stride đem lại gì và đánh đổi gì

Stride lớn làm đầu ra nhỏ đi, nên số vị trí cần tính ít hơn. Với ảnh $7 \times 7$ và bộ lọc $3 \times 3$ không đệm, $s = 1$ cần $25 \times 9 = 225$ phép nhân, còn $s = 2$ chỉ cần $9 \times 9 = 81$ (tính tay, một kênh). Các lớp phía sau cũng nhận đầu vào nhỏ hơn, nhờ đó huấn luyện và suy luận thường nhanh hơn.

Stride cũng là một cách giảm kích thước mà không cần **pooling** (lớp gộp, sẽ học trong bài về CNN đơn giản). Kỹ thuật này được dùng trong nhiều bài toán xử lý ảnh, nhận diện khuôn mặt và thị giác máy tính nói chung. Đổi lại, bộ lọc bỏ qua nhiều vị trí, nên chi tiết không gian mịn có thể mất.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học nêu rằng stride làm tăng hiệu quả trích xuất đặc trưng. Điều chắc chắn là stride lớn hơn 1 giảm kích thước và chi phí tính toán. Nó không tự làm đặc trưng tốt hơn, và chất lượng cần được kiểm tra trên từng bài toán.

### Same convolution khi stride lớn hơn 1

Công thức $p = (f - 1)/2$ chỉ giữ nguyên kích thước khi $s = 1$. Với $n = 6$, $f = 3$, $p = 1$, $s = 2$, đầu ra là $\lfloor 5/2 \rfloor + 1 = 3$. Một số thư viện dùng chữ "same" cho stride lớn với nghĩa đầu ra bằng $\lceil n/s \rceil$ (làm tròn lên), một số khác không cho phép kết hợp này. Hãy đọc tài liệu của thư viện bạn dùng.

### Khi phép chia không chẵn

Làm tròn xuống có nghĩa là bộ lọc chỉ được tính khi nằm **trọn** trong ảnh (đã đệm). Nếu bước nhảy tiếp theo khiến bộ lọc thò ra ngoài, vị trí đó bị bỏ. Hệ quả là vài hàng hoặc cột cuối có thể không được dùng.

### Vì sao bỏ bước lật bộ lọc vẫn ổn

Trong CNN, các số trong bộ lọc được học từ dữ liệu. Nếu một bộ lọc đã lật là tốt cho bài toán, mạng có thể học thẳng phiên bản đó mà không cần lật. Bỏ bước lật làm mã đơn giản hơn và không làm mạng kém khả năng đi.

> [!TIP] Kiểm tra với thư viện
> Khi so kết quả tính tay với một hàm "convolve" của thư viện toán học, hãy xem hàm đó có lật bộ lọc không. Nếu có, hai kết quả sẽ khác nhau với bộ lọc không đối xứng.

## 7. Ví dụ minh họa

### Ảnh 7 x 7 với stride 2

Ảnh $7 \times 7$, bộ lọc $3 \times 3$, $p = 0$, $s = 2$.

1. Đặt bộ lọc vào góc trên bên trái, nhân từng phần tử rồi cộng. Theo tài liệu khóa học, kết quả ở bộ số của ví dụ là 91.
2. Nhảy sang phải 2 ô (không phải 1) và tính lại, được 100.
3. Nhảy tiếp 2 ô, được 83. Bộ lọc đã chạm mép phải, nên hàng đầu của đầu ra là 91, 100, 83.
4. Quay về bên trái, nhảy xuống 2 ô và lặp lại cho đến hết ảnh.

Kích thước đầu ra: $\lfloor (7 + 0 - 3)/2 \rfloor + 1 = 2 + 1 = 3$, tức ma trận $3 \times 3$.

### Tự tính một ví dụ nhỏ từ đầu đến cuối

Ví dụ minh họa: ảnh $5 \times 5$ dưới đây, bộ lọc biên dọc có ba cột lần lượt là 1, 0, -1, với $p = 0$, $s = 2$.

$$X = \begin{bmatrix} 1 & 2 & 0 & 1 & 3 \\ 0 & 1 & 2 & 3 & 1 \\ 1 & 0 & 1 & 2 & 0 \\ 2 & 1 & 0 & 1 & 1 \\ 0 & 2 & 1 & 0 & 2 \end{bmatrix}$$

Đầu ra có $\lfloor 2/2 \rfloor + 1 = 2$ hàng và 2 cột. Vì bộ lọc này có dạng đơn giản, mỗi ô bằng tổng cột trái trừ tổng cột phải của vùng $3 \times 3$.

| Vùng ảnh | Tổng cột trái | Tổng cột phải | Kết quả |
|---|---|---|---|
| Hàng 1–3, cột 1–3 | 2 | 3 | -1 |
| Hàng 1–3, cột 3–5 | 3 | 4 | -1 |
| Hàng 3–5, cột 1–3 | 3 | 2 | 1 |
| Hàng 3–5, cột 3–5 | 2 | 3 | -1 |

Đoạn mã sau thực hiện đúng quy trình đó:

```python
import numpy as np

def conv2d(x, w, p=0, s=1):
    x_pad = np.pad(x, p)  # đệm số 0 ở cả bốn cạnh
    f = w.shape[0]
    out_size = (x.shape[0] + 2 * p - f) // s + 1
    out = np.zeros((out_size, out_size))
    for i in range(out_size):
        for j in range(out_size):
            region = x_pad[i * s:i * s + f, j * s:j * s + f]
            out[i, j] = np.sum(region * w)  # không lật bộ lọc
    return out

X = np.array([[1, 2, 0, 1, 3],
              [0, 1, 2, 3, 1],
              [1, 0, 1, 2, 0],
              [2, 1, 0, 1, 1],
              [0, 2, 1, 0, 2]])
W = np.array([[1, 0, -1]] * 3)

print(conv2d(X, W, p=0, s=2))
```

Toán tử `//` làm tròn xuống, đúng với công thức. Nếu muốn tích chập theo nghĩa toán học, bạn lật bộ lọc trước bằng `np.flip(W)`. Với bộ lọc này, lật xong các cột thành -1, 0, 1, nên mọi giá trị đầu ra đổi dấu.

## 8. Thực hành

**Đề bài.** Ảnh đầu vào $32 \times 32$ đi lần lượt qua bốn lớp tích chập (chỉ xét chiều cao và rộng):

| Lớp | $f$ | $p$ | $s$ |
|---|---|---|---|
| 1 | 5 | 2 | 1 |
| 2 | 3 | 1 | 2 |
| 3 | 3 | 0 | 1 |
| 4 | 5 | 0 | 2 |

- [ ] Tính kích thước sau mỗi lớp.
- [ ] Chỉ ra lớp nào là same convolution, lớp nào là valid convolution.
- [ ] Tìm $p$ để một bộ lọc $7 \times 7$ với stride 1 giữ nguyên kích thước.
- [ ] Kiểm tra lại lớp 4 bằng cách đếm các vị trí bắt đầu của bộ lọc theo một chiều.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Lớp 1: $\lfloor (32 + 4 - 5)/1 \rfloor + 1 = 32$.
- Lớp 2: $\lfloor (32 + 2 - 3)/2 \rfloor + 1 = 15 + 1 = 16$.
- Lớp 3: $\lfloor (16 + 0 - 3)/1 \rfloor + 1 = 14$.
- Lớp 4: $\lfloor (14 + 0 - 5)/2 \rfloor + 1 = 4 + 1 = 5$.

Lớp 1 là same convolution. Lớp 3 và lớp 4 là valid convolution vì $p = 0$. Lớp 2 có đệm nhưng stride 2 nên kích thước giảm một nửa.

Bộ lọc $7 \times 7$ cần $p = (7 - 1)/2 = 3$.

Ở lớp 4, các vị trí bắt đầu (đánh số từ 0) là 0, 2, 4, 6, 8, tổng cộng 5 vị trí. Vị trí 8 phủ các ô 8 đến 12, nên ô cuối cùng (số 13) không được dùng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm $p$ với tổng số pixel thêm vào một chiều** — $p$ là số pixel thêm vào mỗi cạnh, nên mỗi chiều tăng $2p$.
- **Nhầm "có padding" với "same convolution"** — chỉ khi $p$ khớp với $f$ và $s = 1$ thì kích thước mới giữ nguyên.
- **Nhầm thứ tự làm tròn xuống và cộng 1, hoặc làm tròn lên** — tính phân số, làm tròn xuống, rồi cộng 1.
- **Nhầm tích chập trong học sâu với tích chập trong toán học** — học sâu không lật bộ lọc, thực chất là tương quan chéo.

## 10. Giải thích bằng lời của bạn

Hãy viết vào ghi chú cá nhân, không nhìn lại bài:

1. Vì sao không đệm viền lại gây khó cho mạng sâu?
2. Công thức $p = (f - 1)/2$ từ đâu ra, và nó đúng trong điều kiện nào?
3. Khi nào bạn muốn dùng stride 2, và bạn chấp nhận mất gì?
4. Giải thích cho một người bạn vì sao thư viện học sâu gọi tương quan chéo là tích chập.

## 11. Câu hỏi ôn tập

### Câu 1

Ảnh $8 \times 8$ được tích chập với bộ lọc $3 \times 3$, không padding, stride 1. Đầu ra có kích thước nào?

A. $8 \times 8$  
B. $6 \times 6$  
C. $5 \times 5$  
D. $10 \times 10$  

**Đáp án:** B. **Giải thích:** $8 - 3 + 1 = 6$. A chỉ đúng khi đệm $p = 1$; C ứng với bộ lọc $4 \times 4$; D là kích thước ảnh sau khi đệm $p = 1$, chưa tích chập.

### Câu 2

Để thực hiện same convolution với bộ lọc $7 \times 7$ và stride 1, cần đệm bao nhiêu pixel ở mỗi cạnh?

A. 7  
B. 6  
C. 3  
D. 1  

**Đáp án:** C. **Giải thích:** $p = (7 - 1)/2 = 3$. Đệm 6 là tổng số pixel tăng thêm của một chiều, không phải mỗi cạnh; đệm 7 làm đầu ra lớn hơn ảnh gốc; đệm 1 chỉ đủ cho bộ lọc $3 \times 3$.

### Câu 3

Những vấn đề nào của tích chập không padding được padding làm giảm bớt? (chọn nhiều)

A. Kích thước ảnh co lại sau mỗi lớp tích chập.  
B. Bộ lọc phải được lật theo cả hai chiều trước khi nhân.  
C. Pixel ở góc và mép ảnh đóng góp ít hơn pixel ở giữa.  
D. Số phép nhân trong một lớp quá lớn so với khi dùng stride 2.  

**Đáp án:** A, C. **Giải thích:** đệm viền giúp giữ kích thước và cho pixel rìa xuất hiện trong nhiều vị trí của bộ lọc hơn. B không liên quan đến padding; D sai vì đệm viền còn làm số vị trí cần tính tăng lên.

### Câu 4

Đúng hay sai: Phép toán được gọi là tích chập trong các mạng CNN thường không lật bộ lọc, nên về mặt toán học nó là tương quan chéo.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** tích chập trong toán học có bước lật bộ lọc theo cả hai chiều. Học sâu bỏ bước này vì trọng số của bộ lọc được học từ dữ liệu.

### Câu 5

Ảnh $11 \times 11$, bộ lọc $3 \times 3$, padding $p = 1$, stride $s = 3$. Đầu ra có kích thước nào?

A. $3 \times 3$  
B. $5 \times 5$  
C. $11 \times 11$  
D. $4 \times 4$  

**Đáp án:** D. **Giải thích:** $\lfloor (11 + 2 - 3)/3 \rfloor + 1 = 3 + 1 = 4$. A là kết quả khi quên cộng 1; B là kết quả khi làm tròn lên rồi cộng 1; C bỏ qua tác động của stride.

### Câu 6

Lý do nào giải thích đúng việc người ta thường chọn bộ lọc có kích thước lẻ?

A. Đệm đối xứng được để giữ kích thước, và có một ô trung tâm rõ ràng.  
B. Phép tích chập không thể thực hiện được về mặt số học nếu bộ lọc có kích thước chẵn.  
C. Bộ lọc lẻ làm đầu ra của valid convolution luôn bằng đúng kích thước của ảnh đầu vào.  
D. Bộ lọc lẻ cho phép bỏ bước làm tròn xuống trong công thức với mọi giá trị stride.  

**Đáp án:** A. **Giải thích:** với $f$ lẻ, $(f - 1)/2$ là số nguyên và bộ lọc có tâm. B sai vì bộ lọc chẵn vẫn tính được; C sai vì valid convolution vẫn làm ảnh co lại khi $f > 1$; D sai vì phép chia cho stride vẫn có thể không chẵn.

### Câu 7

Giả sử một nhóm phát triển xây mạng gồm nhiều lớp tích chập $3 \times 3$, stride 1, không padding, và thấy ảnh đầu vào nhỏ bị co hết trước khi đến lớp cuối. Bạn đề xuất sửa thế nào, và vì sao?

**Đáp án:** Nên dùng same convolution với $p = 1$ cho các lớp $3 \times 3$, vì khi đó mỗi lớp giữ nguyên chiều cao và chiều rộng nên có thể xếp thêm nhiều lớp. Nếu cần giảm kích thước, nhóm có thể làm việc đó có chủ đích ở một số lớp bằng stride 2.

### Câu 8

Một lớp tích chập có $n = 7$, $f = 3$, $p = 0$. Đổi stride từ 1 sang 2 thì điều gì xảy ra?

A. Đầu ra giữ nguyên $5 \times 5$, chỉ có giá trị ở các ô thay đổi.  
B. Đầu ra giảm từ $5 \times 5$ xuống $3 \times 3$, số vị trí cần tính ít đi.  
C. Đầu ra tăng từ $3 \times 3$ lên $5 \times 5$, vì bộ lọc đi xa hơn.  
D. Bộ lọc tự giãn thành $6 \times 6$ để phủ kín phần ảnh bị nhảy qua.  

**Đáp án:** B. **Giải thích:** $s = 1$ cho $7 - 3 + 1 = 5$, còn $s = 2$ cho $\lfloor 4/2 \rfloor + 1 = 3$. A sai vì stride đổi số vị trí đặt bộ lọc; C đảo ngược quan hệ; D sai vì stride không đổi kích thước bộ lọc.

## 12. Tóm tắt kiến thức

- Không đệm viền, đầu ra là $(n - f + 1) \times (n - f + 1)$; ảnh co lại và pixel rìa ít được dùng.
- Padding thêm $p$ pixel vào mỗi cạnh. Valid convolution có $p = 0$; same convolution với stride 1 có $p = (f - 1)/2$.
- Stride $s$ là bước nhảy của bộ lọc; đầu ra mỗi chiều là $\lfloor (n + 2p - f)/s \rfloor + 1$.
- Stride lớn hơn 1 giảm kích thước và chi phí tính toán, đổi lại bỏ qua nhiều vị trí.
- Bộ lọc thường có kích thước lẻ để đệm đối xứng và có tâm.
- "Tích chập" trong học sâu thực chất là tương quan chéo vì không lật bộ lọc.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Nên đọc thêm: số học của phép tích chập (convolution arithmetic), zero padding, strided convolution, phân biệt convolution và cross-correlation, tài liệu về lớp tích chập hai chiều của thư viện bạn dùng.

## 14. Bài học tiếp theo

Tiếp theo: [Tích chập trên khối 3D và một lớp CNN](./03-tich-chap-tren-khoi-3d-va-mot-lop-cnn.md). Ảnh màu có nhiều kênh, nên bạn cần biết tích chập hoạt động trên khối 3D ra sao trước khi ghép thành một lớp CNN hoàn chỉnh.
