---
id: "dl4--04"
title: "Một CNN đơn giản, pooling và lý do dùng tích chập"
description: "Sau bài này, bạn tính được kích thước và số tham số của một CNN hoàn chỉnh, thực hiện được pooling và giải thích được vì sao tích chập tiết kiệm tham số."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "pooling", "parameter-sharing", "kien-truc-mang"]
objectives:
  - "Tính được kích thước đầu ra và số tham số qua từng lớp của một CNN"
  - "Thực hiện được max pooling, average pooling và so sánh hai phép này"
  - "Giải thích được chia sẻ tham số, kết nối thưa và tính ổn định khi đối tượng dịch chuyển"
  - "Liệt kê được các bước huấn luyện một CNN"
prerequisites:
  - "Bài trước: Tích chập trên khối 3D và một lớp CNN"
assessment: true
---

# Một CNN đơn giản, pooling và lý do dùng tích chập

> [!SUMMARY] Tóm tắt nhanh
> Bài này ghép các lớp tích chập, pooling và kết nối đầy đủ thành một mạng phân loại ảnh hoàn chỉnh. Bạn cũng sẽ thấy vì sao mạng tích chập cần ít tham số hơn rất nhiều so với mạng kết nối đầy đủ.

## 1. Tổng quan

Bạn đã biết một lớp tích chập nhận vào một khối số và trả ra một khối số khác. Một mạng thật cần nhiều lớp như vậy, cộng thêm một phần cuối để đưa ra dự đoán. Bài này dựng mạng đó từng bước, giới thiệu lớp **pooling** (gộp) và trả lời câu hỏi vì sao nên dùng tích chập cho ảnh. Đây là bài nội dung cuối cùng của phần Nền tảng CNN, ngay trước bài ôn tập.

## 2. Mục tiêu học tập

- [ ] Tính được kích thước đầu ra và số tham số qua từng lớp của một CNN.
- [ ] Thực hiện được max pooling, average pooling và so sánh hai phép này.
- [ ] Giải thích được chia sẻ tham số, kết nối thưa và tính ổn định khi đối tượng dịch chuyển.
- [ ] Liệt kê được các bước huấn luyện một CNN.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Tích chập trên khối 3D và một lớp CNN](./03-tich-chap-tren-khoi-3d-va-mot-lop-cnn.md).

Hai điều cần nhớ:

- Với đầu vào cạnh $n$, bộ lọc cạnh $f$, padding $p$ và stride $s$, cạnh đầu ra là:

$$n_{out} = \left\lfloor \frac{n + 2p - f}{s} \right\rfloor + 1$$

- Mỗi bộ lọc có độ sâu bằng số kênh đầu vào và có một bias. Số kênh đầu ra bằng số bộ lọc.

## 4. Thử đoán trước

1. Muốn thu ảnh đặc trưng $28 \times 28$ còn $14 \times 14$ mà không học thêm trọng số nào, bạn sẽ làm thế nào?
2. Một bộ lọc phát hiện cạnh dọc có ích ở góc trái ảnh. Nó có cần học lại cho góc phải không?
3. Trong một CNN phân loại ảnh, lớp nào thường chứa nhiều tham số nhất?

## 5. Kiến thức cốt lõi

### 5.1. Một CNN đơn giản từ đầu đến cuối

Bài toán: phân loại ảnh có mèo (nhãn 1) hay không (nhãn 0). Đầu vào là ảnh màu $39 \times 39 \times 3$. Mạng gồm ba lớp tích chập, đều không padding (**valid convolution**).

| Lớp | $f$ | $s$ | Số bộ lọc | Phép tính cạnh | Đầu ra |
|---|---|---|---|---|---|
| Đầu vào | | | | | $39 \times 39 \times 3$ |
| Conv 1 | 3 | 1 | 10 | $(39-3)/1+1 = 37$ | $37 \times 37 \times 10$ |
| Conv 2 | 5 | 2 | 20 | $(37-5)/2+1 = 17$ | $17 \times 17 \times 20$ |
| Conv 3 | 5 | 2 | 40 | $(17-5)/2+1 = 7$ | $7 \times 7 \times 40$ |

Theo ký hiệu lớp, ta có $n_H^{[1]} = n_W^{[1]} = 37$ và $n_C^{[1]} = 10$. Tương tự, lớp 2 là $17, 17, 20$ và lớp 3 là $7, 7, 40$.

Khối cuối cùng có $7 \times 7 \times 40 = 1960$ số. Bước **flatten** (làm phẳng) xếp chúng thành một vector 1960 phần tử. Vector này đi vào đơn vị đầu ra:

- Một đơn vị **logistic regression** (hồi quy logistic, dùng hàm sigmoid) nếu chỉ phân biệt mèo và không mèo.
- Một lớp **softmax** nếu phải chọn một trong nhiều loại đối tượng.

Hãy để ý xu hướng: càng vào sâu, chiều cao và chiều rộng càng nhỏ ($39 \to 37 \to 17 \to 7$), còn số kênh càng lớn ($3 \to 10 \to 20 \to 40$).

### 5.2. Ba loại lớp chính

| Loại lớp | Viết tắt | Việc chính | Tham số học được |
|---|---|---|---|
| **Convolutional layer** (lớp tích chập) | CONV | Phát hiện đặc trưng từ đầu vào | Bộ lọc và bias |
| **Pooling layer** (lớp gộp) | POOL | Thu nhỏ biểu diễn, giữ thông tin quan trọng | Không có |
| **Fully connected layer** (lớp kết nối đầy đủ) | FC | Tổng hợp đặc trưng và đưa ra dự đoán | Ma trận trọng số và bias |

### 5.3. Max pooling và average pooling

Pooling trượt một cửa sổ cạnh $f$ với bước nhảy $s$ trên đầu ra của lớp tích chập. Mỗi cửa sổ được tóm lại thành một số. Mục đích là giảm kích thước biểu diễn, tăng tốc tính toán và làm đặc trưng phát hiện được bền vững hơn (**robust**).

- **Max pooling**: lấy giá trị lớn nhất trong cửa sổ.
- **Average pooling**: lấy giá trị trung bình trong cửa sổ.

Ví dụ max pooling với $f = 2$, $s = 2$ trên ma trận $4 \times 4$:

$$\begin{bmatrix} 1 & 3 & 2 & 1 \\ 9 & 1 & 2 & 0 \\ 6 & 5 & 1 & 2 \\ 4 & 6 & 3 & 1 \end{bmatrix} \rightarrow \begin{bmatrix} 9 & 2 \\ 6 & 3 \end{bmatrix}$$

Ma trận được chia thành bốn vùng $2 \times 2$ không chồng lên nhau. Vùng trên trái gồm $1, 3, 9, 1$ nên cho ra 9. Ba vùng còn lại cho ra 2, 6 và 3. Nếu dùng average pooling, vùng trên trái cho $(1+3+9+1)/4 = 3{,}5$ (tính tay).

Khi $s < f$, các cửa sổ chồng lên nhau. Ví dụ minh họa với đầu vào $5 \times 5$, $f = 3$, $s = 1$:

$$\begin{bmatrix} 1 & 3 & 2 & 1 & 3 \\ 2 & 9 & 1 & 1 & 5 \\ 1 & 3 & 2 & 3 & 2 \\ 8 & 3 & 5 & 1 & 0 \\ 5 & 6 & 1 & 2 & 9 \end{bmatrix} \rightarrow \begin{bmatrix} 9 & 9 & 5 \\ 9 & 9 & 5 \\ 8 & 6 & 9 \end{bmatrix}$$

Cạnh đầu ra là $(5 + 0 - 3)/1 + 1 = 3$. Pooling dùng cùng công thức kích thước với tích chập.

### 5.4. Pooling trên nhiều kênh và siêu tham số

Với đầu vào nhiều kênh, pooling chạy **độc lập trên từng kênh**. Đầu vào $5 \times 5 \times 2$ với $f = 3$, $s = 1$ cho đầu ra $3 \times 3 \times 2$. Nói chung, đầu vào có $n_C$ kênh thì đầu ra cũng có $n_C$ kênh.

Đoạn mã sau cho thấy rõ điều đó:

```python
import numpy as np

def pool2d(x, f=2, s=2, mode="max"):
    n_h, n_w, n_c = x.shape
    out_h = (n_h - f) // s + 1
    out_w = (n_w - f) // s + 1
    out = np.zeros((out_h, out_w, n_c))
    reduce = np.max if mode == "max" else np.mean
    for i in range(out_h):
        for j in range(out_w):
            window = x[i * s:i * s + f, j * s:j * s + f, :]
            out[i, j, :] = reduce(window, axis=(0, 1))
    return out

x = np.arange(50).reshape(5, 5, 2)
print(pool2d(x, f=3, s=1).shape)  # (3, 3, 2)
```

Pooling có các **hyperparameter** (siêu tham số) do bạn chọn trước:

- Kích thước cửa sổ $f$: thường là 2 hoặc 3.
- Bước nhảy $s$: thường là 2. Cặp $f = 2$, $s = 2$ làm chiều cao và chiều rộng giảm một nửa.
- Loại pooling: max (phổ biến nhất) hoặc average (ít dùng hơn, chủ yếu ở cuối mạng).
- Padding $p$: thường bằng 0, chỉ dùng khác 0 trong vài trường hợp đặc biệt.

Pooling không có trọng số nào để gradient descent cập nhật.

| Đặc điểm | Max pooling | Average pooling |
|---|---|---|
| Cách tính | Giá trị lớn nhất trong cửa sổ | Trung bình các giá trị trong cửa sổ |
| Trực giác | Đặc trưng có xuất hiện mạnh ở đâu đó trong vùng không | Mức độ xuất hiện trung bình của đặc trưng trong vùng |
| Tác động | Giữ tín hiệu mạnh nhất, bỏ các giá trị còn lại | Làm mượt, mọi giá trị đều góp phần |
| Mức phổ biến | Phổ biến hơn | Ít dùng hơn, hay gặp ở cuối mạng |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi max pooling tính nhanh và giảm nhiễu tốt hơn average pooling. Thực ra chi phí hai phép tương đương, và lấy trung bình mới là phép làm mượt nhiễu. Max pooling được ưa dùng vì thường cho kết quả tốt khi cần giữ đặc trưng nổi bật.

### 5.5. Một mạng hoàn chỉnh kiểu LeNet-5

Mạng sau nhận ảnh $32 \times 32 \times 3$ và phân loại chữ số từ 0 đến 9. Cấu trúc của nó lấy cảm hứng từ **LeNet-5**.

```mermaid
flowchart TD
    A["Ảnh 32x32x3"] --> B["CONV1 - 28x28x6"]
    B --> C["POOL1 - 14x14x6"]
    C --> D["CONV2 - 10x10x16"]
    D --> E["POOL2 - 5x5x16"]
    E --> F["Flatten - 400"]
    F --> G["FC3 - 120"]
    G --> H["FC4 - 84"]
    H --> I["Softmax - 10"]
```

- CONV1: 6 bộ lọc $5 \times 5$, stride 1, không padding.
- POOL1: max pooling $2 \times 2$, stride 2.
- CONV2: 16 bộ lọc $5 \times 5$, stride 1, không padding.
- POOL2: max pooling $2 \times 2$, stride 2.
- Flatten: $5 \times 5 \times 16 = 400$, thành vector $400 \times 1$.
- FC3: 120 đơn vị, $W^{[3]}$ có hình $(120, 400)$.
- FC4: 84 đơn vị, $W^{[4]}$ có hình $(84, 120)$.
- Đầu ra: softmax 10 đơn vị, mỗi đơn vị là xác suất của một chữ số.

Vì pooling không có trọng số, người ta thường tính CONV1 cùng POOL1 là **Layer 1**, CONV2 cùng POOL2 là **Layer 2**. Một số tài liệu đếm riêng, nên khi đọc hãy kiểm tra cách đếm.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi CONV2 có 10 bộ lọc, rồi thêm CONV3 với 16 bộ lọc cho đầu ra $10 \times 10 \times 16$. Điều này không thể xảy ra vì bộ lọc $5 \times 5$ áp lên khối $5 \times 5$ không padding chỉ cho $1 \times 1$. Mạng đúng có hai cặp CONV và POOL, trong đó CONV2 có 16 bộ lọc.

### 5.6. Vì sao dùng tích chập

Giả sử bạn nối đầu vào $32 \times 32 \times 3$ (3072 số) với một lớp ra cỡ $28 \times 28 \times 6$ (4704 số). Kết nối đầy đủ cần $3072 \times 4704 \approx 14$ triệu trọng số, chưa kể bias. Một lớp tích chập 6 bộ lọc $5 \times 5$ cho đúng kích thước ra đó chỉ cần $(5 \times 5 \times 3 + 1) \times 6 = 456$ tham số.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học tính 156 tham số, tức $(5 \times 5 + 1) \times 6$. Cách tính đó chỉ đúng khi ảnh có 1 kênh. Với ảnh 3 kênh, mỗi bộ lọc có $5 \times 5 \times 3 = 75$ trọng số và 1 bias, tổng cộng 456.

Sự tiết kiệm đến từ hai ý:

- **Parameter sharing** (chia sẻ tham số): một bộ phát hiện đặc trưng có ích ở vùng này thì thường cũng có ích ở vùng khác. Một bộ lọc $3 \times 3$ đã học cách tìm cạnh dọc được dùng lại ở mọi vị trí.
- **Sparsity of connections** (kết nối thưa): mỗi giá trị đầu ra chỉ phụ thuộc một vùng nhỏ của đầu vào. Với bộ lọc $3 \times 3$ trên một kênh, đó là 9 pixel. Các pixel còn lại không ảnh hưởng đến giá trị này.

Lợi ích thứ ba liên quan đến **translation invariance** (bất biến theo phép tịnh tiến). Con mèo dịch sang phải vài pixel thì vẫn là con mèo. Vì cùng một bộ lọc quét toàn ảnh, mạng nhận ra đặc trưng ở vị trí mới dễ dàng hơn. Nhờ vậy, mạng học được đặc trưng tổng quát và ít overfit vào vị trí cụ thể của đối tượng.

### 5.7. Huấn luyện một CNN

Đầu vào là ảnh $X$. Mạng gồm các lớp CONV, POOL, FC và lớp softmax ở cuối. Thứ cần tối ưu là trọng số $W$ và bias $b$. Quy trình:

1. Khởi tạo tham số ngẫu nhiên.
2. Lan truyền xuôi để có dự đoán $\hat{y}$, rồi tính **loss function** (hàm mất mát) trung bình trên $m$ mẫu:

$$J = \frac{1}{m}\sum_{i=1}^{m} \mathcal{L}\left(\hat{y}^{(i)}, y^{(i)}\right)$$

3. Lan truyền ngược để tính gradient của $J$.
4. Cập nhật tham số bằng thuật toán tối ưu như gradient descent (kể cả SGD), Momentum, RMSProp hoặc Adam.
5. Lặp lại từ bước 2 cho đến khi kết quả đạt yêu cầu.

Nếu làm đúng, cùng quy trình này tạo ra được bộ phát hiện mèo hay nhiều hệ thống nhận diện ảnh khác.

## 6. Giải thích chi tiết

### Pooling giúp được gì và mất gì

Giả sử một bộ lọc phản ứng mạnh khi thấy tai mèo. Max pooling chỉ hỏi trong cửa sổ có phản ứng mạnh hay không, ít quan tâm nó nằm ở ô nào. Do đó, khi tai mèo xê dịch một chút trong cửa sổ, đầu ra có thể không đổi.

Cái giá là mất thông tin vị trí chi tiết. Với bài toán cần biết chính xác từng pixel thuộc vật gì, việc thu nhỏ này phải được bù lại.

Pooling cũng làm giảm số tham số, nhưng theo đường gián tiếp. Bản thân nó không có tham số. Nó làm khối đi vào lớp FC nhỏ hơn, nên ma trận trọng số của FC nhỏ theo.

> [!WARNING] Bất biến chỉ là gần đúng
> Bản thân phép tích chập có tính **equivariance** (đồng biến): đối tượng dịch đi thì bản đồ đặc trưng cũng dịch theo, nếu bỏ qua hiệu ứng ở biên và stride lớn hơn 1. Pooling thêm một phần bất biến với dịch chuyển nhỏ. CNN không tự động nhận ra đối tượng ở mọi vị trí, mọi góc xoay hay mọi kích cỡ.

### Xu hướng kích thước qua các lớp

Trong mạng kiểu LeNet-5, cạnh không gian đi theo chuỗi $32 \to 28 \to 14 \to 10 \to 5$, sau đó là các vector $400 \to 120 \to 84 \to 10$. Số kênh tăng $3 \to 6 \to 16$. Cấu trúc quen thuộc là lặp lại vài nhóm CONV và POOL, rồi kết thúc bằng FC và softmax.

Trực giác: các lớp đầu nhìn vùng nhỏ và tìm mẫu đơn giản như cạnh. Các lớp sâu nhìn gián tiếp được vùng rộng hơn và kết hợp mẫu đơn giản thành mẫu phức tạp. Mạng cần nhiều kênh hơn để mô tả nhiều loại mẫu, trong khi độ chi tiết về vị trí bớt quan trọng.

### Tham số nằm ở đâu

Lớp CONV có ít tham số vì chỉ gồm bộ lọc và bias, không phụ thuộc chiều cao, chiều rộng của ảnh. Lớp POOL không có tham số. Lớp FC thường chiếm phần lớn tham số vì mỗi đầu vào nối với mọi đầu ra.

### Chọn siêu tham số thế nào

Một CNN có nhiều lựa chọn: số lớp, số bộ lọc, $f$, $s$, $p$, số đơn vị FC. Đừng chọn ngẫu nhiên theo cảm giác. Hãy tìm một kiến trúc đã thành công trên bài toán tương tự, đọc cách nghiên cứu trước đó thiết lập, rồi điều chỉnh dựa trên tập dev của bạn.

> [!TIP] Lập bảng kích thước
> Trước khi viết mã, hãy lập bảng gồm kích thước đầu ra và số tham số của từng lớp. Lỗi lệch kích thước sẽ lộ ra ngay trên bảng. Bạn cũng thấy lớp nào đang chiếm nhiều tham số nhất.

## 7. Ví dụ minh họa

Tình huống: bạn muốn biết mạng kiểu LeNet-5 ở trên có bao nhiêu tham số.

**Bước 1. Lớp CONV.** Mỗi bộ lọc có $f \times f \times n_C^{[l-1]}$ trọng số và 1 bias.

- CONV1: $(5 \times 5 \times 3 + 1) \times 6 = 456$.
- CONV2: $(5 \times 5 \times 6 + 1) \times 16 = 2416$. Độ sâu bộ lọc là 6 vì đầu vào của lớp này có 6 kênh.

**Bước 2. Lớp POOL.** Cả hai đều có 0 tham số, vì max pooling chỉ chọn giá trị.

**Bước 3. Lớp FC và đầu ra.** Số tham số bằng số đầu vào nhân số đầu ra, cộng số bias.

- FC3: $400 \times 120 + 120 = 48120$.
- FC4: $120 \times 84 + 84 = 10164$.
- Softmax: $84 \times 10 + 10 = 850$.

**Bước 4. Tổng hợp (tính tay).**

| Lớp | Kích thước đầu ra | Số giá trị | Số tham số |
|---|---|---|---|
| Đầu vào | $32 \times 32 \times 3$ | 3072 | 0 |
| CONV1 | $28 \times 28 \times 6$ | 4704 | 456 |
| POOL1 | $14 \times 14 \times 6$ | 1176 | 0 |
| CONV2 | $10 \times 10 \times 16$ | 1600 | 2416 |
| POOL2 | $5 \times 5 \times 16$ | 400 | 0 |
| FC3 | 120 | 120 | 48120 |
| FC4 | 84 | 84 | 10164 |
| Softmax | 10 | 10 | 850 |

Tổng là 62006 tham số. Hai lớp CONV chỉ chiếm 2872, còn riêng FC3 đã có 48120. Vì thế, nếu muốn giảm tham số, nên xem lại chỗ nối từ khối đặc trưng sang lớp FC đầu tiên trước.

## 8. Thực hành

Đề bài: một mạng phát hiện mèo nhận ảnh $64 \times 64 \times 3$ và gồm:

1. CONV1: 8 bộ lọc $5 \times 5$, $s = 1$, $p = 0$.
2. POOL1: max pooling $f = 2$, $s = 2$.
3. CONV2: 16 bộ lọc $5 \times 5$, $s = 1$, $p = 0$.
4. POOL2: max pooling $f = 2$, $s = 2$.
5. Flatten, rồi một lớp FC 64 đơn vị.
6. Một đơn vị đầu ra sigmoid.

Hãy tự làm:

- [ ] Ghi kích thước đầu ra của từng lớp.
- [ ] Tính độ dài vector sau khi flatten.
- [ ] Tính số tham số của từng lớp và tổng số.
- [ ] Chỉ ra lớp chiếm nhiều tham số nhất.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

| Lớp | Đầu ra | Số tham số |
|---|---|---|
| CONV1 | $60 \times 60 \times 8$ | $(5 \times 5 \times 3 + 1) \times 8 = 608$ |
| POOL1 | $30 \times 30 \times 8$ | 0 |
| CONV2 | $26 \times 26 \times 16$ | $(5 \times 5 \times 8 + 1) \times 16 = 3216$ |
| POOL2 | $13 \times 13 \times 16$ | 0 |
| FC | 64 | $2704 \times 64 + 64 = 173120$ |
| Đầu ra | 1 | $64 + 1 = 65$ |

Vector sau flatten dài $13 \times 13 \times 16 = 2704$. Tổng số tham số là 177009. Lớp FC đầu tiên chiếm gần như toàn bộ, vì nó nối 2704 đầu vào với từng đơn vị trong 64 đơn vị.

</details>

## 9. Những lỗi thường gặp

- **Nhầm số bộ lọc với số trọng số của một bộ lọc** — số bộ lọc quyết định số kênh đầu ra, còn số kênh đầu vào quyết định độ sâu của mỗi bộ lọc.
- **Nhầm pooling với tích chập** — cả hai đều trượt cửa sổ, nhưng pooling không có trọng số và xử lý riêng từng kênh, còn bộ lọc tích chập cộng gộp qua mọi kênh.
- **Nhầm số giá trị đầu ra với số tham số** — CONV1 kiểu LeNet-5 tạo ra 4704 giá trị nhưng chỉ có 456 tham số.
- **Nhầm đồng biến với bất biến** — đồng biến là đầu ra dịch theo đầu vào, bất biến là đầu ra giữ nguyên khi đầu vào dịch.

## 10. Giải thích bằng lời của bạn

Tự viết câu trả lời vào ghi chú cá nhân, không nhìn lại bài:

1. Một ảnh đi qua CNN thì chiều cao, chiều rộng và số kênh thay đổi ra sao, vì sao?
2. Max pooling làm gì, và vì sao nó không có gì để học?
3. Chia sẻ tham số khác kết nối thưa ở điểm nào?
4. Huấn luyện một CNN gồm những bước nào?

## 11. Câu hỏi ôn tập

### Câu 1

Một khối đặc trưng $28 \times 28 \times 6$ đi qua max pooling với $f = 2$, $s = 2$, không padding. Đầu ra có kích thước nào?

A. $14 \times 14 \times 3$  
B. $14 \times 14 \times 6$  
C. $27 \times 27 \times 6$  
D. $26 \times 26 \times 6$  

**Đáp án:** B. **Giải thích:** cạnh đầu ra là $(28-2)/2+1 = 14$, còn số kênh giữ nguyên là 6. A sai vì pooling không giảm số kênh. C ứng với stride 1. D không khớp công thức với $f = 2$.

### Câu 2

Một lớp tích chập nhận ảnh $32 \times 32 \times 3$ và có 8 bộ lọc $3 \times 3$, mỗi bộ lọc kèm một bias. Lớp này có bao nhiêu tham số?

A. 80 tham số  
B. 216 tham số  
C. 224 tham số  
D. 7200 tham số  

**Đáp án:** C. **Giải thích:** mỗi bộ lọc có $3 \times 3 \times 3 + 1 = 28$ tham số, nên 8 bộ lọc có 224. A bỏ qua 3 kênh đầu vào. B quên bias. D là số giá trị của khối đầu ra $30 \times 30 \times 8$, không phải số tham số.

### Câu 3

Một cửa sổ $2 \times 2$ chứa các giá trị 1, 3, 9 và 1. Average pooling trả về giá trị nào?

A. 3,5  
B. 9,0  
C. 14,0  
D. 2,0  

**Đáp án:** A. **Giải thích:** trung bình là $(1+3+9+1)/4 = 3{,}5$. B là kết quả max pooling. C là tổng chưa chia cho 4. D là trung vị của bốn số, không phải trung bình.

### Câu 4

Những phát biểu nào đúng về lớp pooling thông thường (max hoặc average)? (chọn nhiều)

A. Không có trọng số nào được cập nhật khi huấn luyện.  
B. Trộn thông tin của các kênh thành một kênh duy nhất.  
C. Được áp dụng độc lập lên từng kênh của đầu vào.  
D. Kích thước cửa sổ và bước nhảy được chọn trước khi huấn luyện.  

**Đáp án:** A, C, D. **Giải thích:** pooling là phép tính cố định với các siêu tham số $f$, $s$ và loại pooling, chạy riêng trên từng kênh. B sai vì số kênh đầu ra bằng số kênh đầu vào.

### Câu 5

Đúng hay sai: Một lớp max pooling $2 \times 2$ có 4 trọng số cần học cho mỗi kênh đầu vào.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** max pooling chỉ chọn giá trị lớn nhất trong cửa sổ, không nhân với trọng số nào. Con số 4 là số ô trong cửa sổ, không phải số tham số.

### Câu 6

Giả sử An dùng một bộ lọc $3 \times 3$ quét ảnh xám để tìm cạnh dọc. Tình huống nào thể hiện đúng tính kết nối thưa?

A. Cùng 9 trọng số của bộ lọc được dùng lại ở góc trái và góc phải của ảnh.  
B. Mỗi giá trị đầu ra được nối với toàn bộ pixel, nhưng phần lớn trọng số được làm tròn về 0.  
C. Một nửa số bộ lọc bị tắt ngẫu nhiên ở mỗi bước cập nhật trong lúc huấn luyện mạng.  
D. Mỗi giá trị đầu ra chỉ được tính từ 9 pixel trong vùng tương ứng.  

**Đáp án:** D. **Giải thích:** kết nối thưa nghĩa là mỗi đầu ra chỉ phụ thuộc một vùng nhỏ của đầu vào. A mô tả chia sẻ tham số. B vẫn là kết nối đầy đủ về cấu trúc. C mô tả một dạng dropout.

### Câu 7

Trong một mạng có hai lớp tích chập nhỏ, hai lớp max pooling, rồi một lớp kết nối đầy đủ nối 400 đầu vào với 120 đơn vị, và một lớp softmax nối 120 đơn vị đó với 10 đầu ra, thành phần nào nhiều khả năng chứa nhiều tham số nhất, biết mỗi lớp tích chập có dưới 3000 tham số?

A. Lớp tích chập đầu tiên, vì nó xử lý trực tiếp ảnh đầu vào  
B. Lớp kết nối đầy đủ 400 vào 120 ra  
C. Lớp max pooling đầu tiên, vì đầu vào của nó lớn nhất trong hai lớp pooling  
D. Lớp softmax, vì nó đưa ra xác suất cuối cùng của cả mạng  

**Đáp án:** B. **Giải thích:** lớp này có $400 \times 120 + 120 = 48120$ tham số. Lớp tích chập đầu có dưới 3000, pooling có 0, còn softmax có $120 \times 10 + 10 = 1210$.

### Câu 8

Vì sao mạng tích chập cần ít tham số hơn nhiều so với mạng kết nối đầy đủ khi xử lý ảnh? (tự luận ngắn)

**Đáp án:** Mạng tích chập chia sẻ tham số, tức là dùng lại cùng một bộ lọc ở mọi vị trí của ảnh. Nó cũng có kết nối thưa, mỗi giá trị đầu ra chỉ phụ thuộc một vùng nhỏ của đầu vào, nên số tham số phụ thuộc kích thước và số lượng bộ lọc chứ không tăng theo số pixel.

## 12. Tóm tắt kiến thức

- Một CNN điển hình lặp lại CONV và POOL, sau đó flatten, qua FC và kết thúc bằng sigmoid hoặc softmax.
- Càng vào sâu, chiều cao và chiều rộng thường giảm, số kênh thường tăng.
- Pooling thu nhỏ từng kênh, không có tham số học được; max pooling với $f = 2$, $s = 2$ là lựa chọn phổ biến.
- Lớp CONV có ít tham số, còn lớp FC thường chiếm phần lớn.
- Tích chập hiệu quả nhờ chia sẻ tham số và kết nối thưa, đồng thời giúp mạng bền vững hơn khi đối tượng dịch chuyển.
- Huấn luyện CNN là tối ưu $W$, $b$ để giảm $J$ bằng gradient descent, Momentum, RMSProp hoặc Adam.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Nên đọc thêm: bài báo "Gradient-Based Learning Applied to Document Recognition" về LeNet; các khái niệm receptive field, translation equivariance và global average pooling.

## 14. Bài học tiếp theo

Tiếp theo: [Ôn tập: Nền tảng CNN](./05-on-tap-nen-tang-cnn.md). Bài ôn tập giúp bạn nối phát hiện biên, padding, stride, tích chập và pooling thành một mạch trước khi sang các kiến trúc lớn hơn.
