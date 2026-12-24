---
id: "dl4--09"
title: "MobileNet và EfficientNet"
description: "Sau bài này bạn tính được chi phí của tích chập tách biệt theo chiều sâu, mô tả được khối của MobileNet v1, v2 và giải thích được compound scaling."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "mobilenet", "efficientnet", "depthwise-separable-convolution"]
objectives:
  - "Tính số phép nhân của tích chập thường và tích chập tách biệt theo chiều sâu"
  - "So sánh khối của MobileNet v1 với bottleneck block của MobileNet v2"
  - "Giải thích cách compound scaling điều chỉnh độ phân giải, độ sâu và độ rộng"
  - "Vận dụng để chọn kích thước mạng phù hợp với tài nguyên của thiết bị"
prerequisites:
  - "Bài trước: Mạng Inception"
assessment: true
---

# MobileNet và EfficientNet

> [!SUMMARY] Tóm tắt nhanh
> MobileNet thay tích chập thường bằng hai bước rẻ hơn nhiều để mạng chạy được trên thiết bị yếu. EfficientNet chỉ ra cách phóng to hoặc thu nhỏ mạng cho vừa với tài nguyên bạn có.

## 1. Tổng quan

Nhiều mạng nơ-ron tích chập đạt độ chính xác tốt nhưng cần rất nhiều phép tính. Trên điện thoại hay hệ thống nhúng, nơi CPU yếu và GPU hạn chế, chúng chạy chậm hoặc không chạy nổi. Bài này giới thiệu **MobileNet**, một họ kiến trúc nhẹ, và **EfficientNet**, một cách điều chỉnh kích thước mạng theo tài nguyên. Đây là phần tiếp nối của các kiến trúc LeNet, AlexNet, VGG, ResNet và Inception trong module Kiến trúc CNN.

## 2. Mục tiêu học tập

- [ ] Tính được số phép nhân của tích chập thường và tích chập tách biệt theo chiều sâu.
- [ ] So sánh được khối của MobileNet v1 với bottleneck block của MobileNet v2.
- [ ] Giải thích được cách compound scaling điều chỉnh độ phân giải, độ sâu và độ rộng.
- [ ] Chọn được hướng phóng to hoặc thu nhỏ mạng theo tài nguyên của thiết bị.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc trước bài [Mạng Inception](./03-mang-inception.md). Hai ý cần nhớ:

- **Tích chập $1 \times 1$** trộn thông tin giữa các kênh tại từng vị trí, và có thể tăng hoặc giảm số kênh.
- **Kết nối dư** (residual connection) của ResNet cộng đầu vào của một khối vào đầu ra của khối đó.

## 4. Thử đoán trước

1. Một bộ lọc $3 \times 3 \times 3$ đặt tại một vị trí của ảnh cần bao nhiêu phép nhân?
2. Nếu mỗi bộ lọc chỉ nhìn một kênh, làm sao thông tin giữa các kênh được kết hợp lại?
3. Muốn mạng chính xác hơn, bạn sẽ tăng độ phân giải ảnh, số lớp hay số kênh?

## 5. Kiến thức cốt lõi

### 5.1. Chi phí của tích chập thường

Đầu vào có kích thước $n \times n \times n_c$, ví dụ $6 \times 6 \times 3$ (ảnh RGB có 3 kênh). Mỗi bộ lọc có kích thước $f \times f \times n_c$, ví dụ $3 \times 3 \times 3$.

Bộ lọc trượt qua từng vị trí. Tại mỗi vị trí, nó thực hiện $3 \times 3 \times 3 = 27$ phép nhân rồi cộng lại thành một số. Nếu có $n_c'$ bộ lọc, đầu ra có kích thước $n_{out} \times n_{out} \times n_c'$.

Tổng số phép nhân bằng tích của ba đại lượng: số tham số trong một bộ lọc, số vị trí đặt bộ lọc và số bộ lọc.

$$\text{Chi phí} = (f \times f \times n_c) \times (n_{out} \times n_{out}) \times n_c'$$

Với đầu vào $6 \times 6 \times 3$, bộ lọc $3 \times 3$, không padding, stride 1 và 5 bộ lọc, ta có $n_{out} = 4$:

$$(3 \times 3 \times 3) \times (4 \times 4) \times 5 = 2160 \text{ phép nhân}$$

### 5.2. Tích chập tách biệt theo chiều sâu

**Depthwise separable convolution** (tích chập tách biệt theo chiều sâu) chia công việc trên thành hai bước.

**Bước 1: depthwise convolution** (tích chập theo chiều sâu). Mỗi kênh đầu vào có một bộ lọc $f \times f$ riêng. Bộ lọc của kênh nào chỉ trượt trên kênh đó. Đầu ra vẫn có $n_c$ kênh.

$$\text{Chi phí} = (f \times f) \times (n_{out} \times n_{out}) \times n_c = 9 \times 16 \times 3 = 432$$

**Bước 2: pointwise convolution** (tích chập theo điểm). Dùng $n_c'$ bộ lọc $1 \times 1 \times n_c$ để kết hợp thông tin giữa các kênh. Đầu ra có kích thước $n_{out} \times n_{out} \times n_c'$.

$$\text{Chi phí} = (1 \times 1 \times n_c) \times (n_{out} \times n_{out}) \times n_c' = 3 \times 16 \times 5 = 240$$

```mermaid
flowchart LR
    A["Đầu vào 6 x 6 x 3"] --> B["Depthwise: 3 bộ lọc 3 x 3"]
    B --> C["Kết quả 4 x 4 x 3"]
    C --> D["Pointwise: 5 bộ lọc 1 x 1 x 3"]
    D --> E["Đầu ra 4 x 4 x 5"]
```

### 5.3. So sánh hai cách tính

| Phương pháp | Số phép nhân |
|---|---|
| Tích chập thường | 2160 |
| Tách biệt theo chiều sâu | 432 (depthwise) + 240 (pointwise) = 672 |

Đầu vào và kích thước đầu ra giống nhau, nhưng cách tách chỉ tốn $672 / 2160 \approx 31\%$ chi phí. Công thức tổng quát cho tỉ lệ này là:

$$\frac{\text{Chi phí tách biệt}}{\text{Chi phí thường}} = \frac{1}{n_c'} + \frac{1}{f^2}$$

Kiểm tra với ví dụ: $1/5 + 1/9 \approx 0{,}31$. Trong mạng thật, $n_c'$ thường lớn (hàng trăm kênh), nên $1/n_c'$ rất nhỏ. Khi đó với $f = 3$, tỉ lệ tiến gần $1/9$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học mô tả mức giảm 1/9 là "gần 10 lần nhanh hơn". Chính xác hơn, với bộ lọc $3 \times 3$, số phép nhân giảm tối đa gần 9 lần và thực tế thường khoảng 8–9 lần. Đây là tỉ lệ số phép nhân, không phải cam kết về thời gian chạy trên mọi phần cứng.

### 5.4. MobileNet v1

**MobileNet** là kiến trúc CNN nhẹ, thiết kế cho thiết bị di động và hệ thống nhúng. Mục tiêu là giảm chi phí tính toán mà vẫn giữ hiệu năng cao. Ý tưởng chính của bản v1 là thay tích chập thường bằng tích chập tách biệt theo chiều sâu, nhờ đó giảm cả số tham số lẫn số phép tính.

Cấu trúc của v1 gồm:

- Một lớp tích chập thường ở đầu mạng.
- Khối depthwise rồi pointwise, lặp lại 13 lần.
- Lớp pooling, lớp fully connected và softmax để phân loại.

Ưu điểm là nhẹ và dễ triển khai trên thiết bị ít tài nguyên. Nhược điểm là độ chính xác có thể chưa bằng các mô hình lớn. Bản v1 cũng chưa dùng kết nối dư và chưa mở rộng không gian biểu diễn bên trong khối.

### 5.5. MobileNet v2 và bottleneck block

Bản v2 có hai thay đổi quan trọng:

- **Residual connection** (kết nối dư): giống ResNet, truyền thẳng thông tin từ đầu khối đến cuối khối. Gradient lan truyền tốt hơn khi mạng sâu.
- **Expansion layer** (lớp mở rộng): dùng tích chập $1 \times 1$ để nhân số kênh lên, thường là 6 lần, trước khi làm depthwise.

Khối mới gọi là **bottleneck block** (khối cổ chai). Bước pointwise cuối đưa số kênh trở về mức nhỏ, nên được gọi là **projection** (phép chiếu).

```mermaid
flowchart LR
    A["Đầu vào ít kênh"] --> B["Mở rộng 1 x 1, số kênh x 6"]
    B --> C["Depthwise 3 x 3"]
    C --> D["Projection 1 x 1, giảm kênh"]
    D --> E["Cộng với đầu vào"]
    A -->|"kết nối dư"| E
    E --> F["Đầu ra ít kênh"]
```

MobileNet v2 lặp bottleneck block 17 lần, sau đó vẫn kết thúc bằng pooling, fully connected và softmax.

| Tiêu chí | MobileNet v1 | MobileNet v2 |
|---|---|---|
| Khối cơ bản | Depthwise + pointwise | Mở rộng + depthwise + projection |
| Số lần lặp | 13 | 17 |
| Kết nối dư | Không | Có |
| Học đặc trưng phức tạp | Hạn chế hơn | Tốt hơn nhờ mở rộng kênh |
| Dữ liệu truyền giữa các khối | Không có bước nén riêng | Được giữ nhỏ nhờ projection |

### 5.6. EfficientNet và compound scaling

MobileNet cho bạn những lớp tính toán tiết kiệm. Câu hỏi tiếp theo là mạng nên to đến đâu. Điện thoại của các hãng khác nhau, hay các **edge device** (thiết bị biên) khác nhau, có sức tính toán rất khác nhau. Nhiều tài nguyên thì dùng mạng lớn để tăng độ chính xác. Ít tài nguyên thì dùng mạng nhỏ để chạy nhanh, chấp nhận giảm một ít độ chính xác.

Từ một mạng cơ sở, có ba núm điều chỉnh:

| Yếu tố | Ký hiệu | Tăng lên nghĩa là |
|---|---|---|
| Độ phân giải ảnh đầu vào | $r$ | Ảnh vào lớn hơn, thấy được chi tiết nhỏ hơn |
| Độ sâu | $d$ | Nhiều lớp hơn |
| Độ rộng | $w$ | Mỗi lớp nhiều kênh hơn |

Mingxing Tan và Quoc Le, tác giả EfficientNet, đề xuất **compound scaling** (mở rộng phối hợp): thay đổi cả $r$, $d$, $w$ cùng lúc theo một tỉ lệ cân đối, thay vì chỉ vặn một núm.

## 6. Giải thích chi tiết

### Vì sao tách làm hai bước lại rẻ hơn

Tích chập thường làm hai việc cùng lúc: tìm mẫu theo không gian (cạnh, góc) và trộn thông tin giữa các kênh. Mỗi bộ lọc đầu ra phải làm lại cả hai việc trên toàn bộ $n_c$ kênh.

Cách tách làm việc tìm mẫu không gian đúng một lần cho mỗi kênh. Sau đó việc tạo ra $n_c'$ kênh đầu ra chỉ cần bộ lọc $1 \times 1$ rất rẻ. Số tham số cũng giảm: từ $f \times f \times n_c \times n_c'$ xuống $f \times f \times n_c + n_c \times n_c'$ (chưa kể bias).

Cái giá phải trả là phép tách không biểu diễn được mọi bộ lọc mà tích chập thường học được. Vì vậy nó là một đánh đổi giữa chi phí và khả năng biểu diễn.

> [!WARNING] Depthwise không trộn kênh
> Chỉ dùng depthwise thì kênh đỏ không bao giờ "gặp" kênh xanh, và số kênh đầu ra bị giữ nguyên. Luôn cần bước pointwise để kết hợp kênh và chọn số kênh đầu ra.

### Vì sao bottleneck block vừa mở rộng vừa thu hẹp

Bên trong khối, số kênh được nhân lên để mạng có không gian học các đặc trưng phức tạp. Depthwise đủ rẻ nên làm việc trên nhiều kênh vẫn chấp nhận được. Cuối khối, projection nén kênh lại. Phần dữ liệu phải giữ để chuyển sang khối sau vì thế nhỏ, giúp tiết kiệm bộ nhớ khi suy luận.

> [!NOTE] Khi nào có kết nối dư
> Phép cộng đòi hỏi hai tensor cùng kích thước. Trong MobileNet v2, kết nối dư chỉ dùng khi khối có stride 1 và số kênh vào bằng số kênh ra. Lớp projection cũng không đi kèm ReLU, để tránh làm mất thông tin khi số kênh đã ít. Hệ số mở rộng 6 là giá trị phổ biến, riêng khối đầu tiên không mở rộng.

### Vì sao phải phối hợp ba núm

Ba yếu tố bổ trợ nhau. Ảnh lớn hơn chứa nhiều chi tiết hơn, nhưng mạng cần đủ sâu để vùng nhìn bao được vật thể và đủ rộng để ghi nhận các chi tiết đó. Chỉ tăng một yếu tố thì lợi ích thường giảm dần.

Chi phí của chúng cũng khác nhau. Số phép tính của mạng tích chập tỉ lệ xấp xỉ với $d \cdot w^2 \cdot r^2$. Vì thế:

- Gấp đôi độ sâu: chi phí tăng khoảng 2 lần.
- Gấp đôi độ rộng: chi phí tăng khoảng 4 lần, vì cả số kênh vào và số kênh ra đều gấp đôi.
- Gấp đôi độ phân giải: chi phí tăng khoảng 4 lần, vì số vị trí đặt bộ lọc gấp 4.

Câu hỏi khó là: nên gấp đôi độ phân giải và giữ nguyên hai yếu tố kia, gấp đôi độ sâu, hay tăng độ phân giải 10%, độ sâu 50%, độ rộng 20%? Phương án cuối có chi phí khoảng $1{,}5 \times 1{,}2^2 \times 1{,}1^2 \approx 2{,}6$ lần (tính tay). Chi phí thì tính được, còn tỉ lệ nào cho độ chính xác tốt nhất phải xác định bằng thực nghiệm.

EfficientNet dùng một hệ số chung $\phi$:

$$d = \alpha^{\phi}, \quad w = \beta^{\phi}, \quad r = \gamma^{\phi}, \quad \alpha \cdot \beta^2 \cdot \gamma^2 \approx 2$$

Các hằng số $\alpha, \beta, \gamma$ được tìm trên mạng cơ sở. Sau đó, mỗi khi $\phi$ tăng 1 thì chi phí tính toán tăng khoảng gấp đôi. $\phi$ âm ứng với mạng nhỏ hơn.

> [!TIP] Bắt đầu từ mã có sẵn
> Khi cần một mạng cho thiết bị cụ thể, hãy tham khảo các bản triển khai mã nguồn mở của EfficientNet. Chúng giúp bạn chọn được sự cân bằng tốt giữa $r$, $d$, $w$ mà không phải tự dò từ đầu. Sau đó hãy đo trên chính thiết bị đích.

## 7. Ví dụ minh họa

Giả sử một lớp trong mạng nhận đầu vào $56 \times 56 \times 64$ và cần đầu ra $56 \times 56 \times 128$, dùng bộ lọc $3 \times 3$, stride 1, padding giữ nguyên kích thước. Ta nên tiết kiệm được bao nhiêu nếu dùng cách tách?

**Bước 1: chi phí tích chập thường.** Lý do tính trước: đây là mốc so sánh.

$$(3 \times 3 \times 64) \times (56 \times 56) \times 128 = 231\,211\,008$$

**Bước 2: chi phí depthwise.** Mỗi trong 64 kênh có một bộ lọc $3 \times 3$ riêng, nên không nhân với 128.

$$9 \times 3136 \times 64 = 1\,806\,336$$

**Bước 3: chi phí pointwise.** Cần 128 bộ lọc $1 \times 1 \times 64$.

$$64 \times 3136 \times 128 = 25\,690\,112$$

**Bước 4: cộng và so sánh.** Tổng là $27\,496\,448$, bằng khoảng $11{,}9\%$ chi phí cũ, tức ít hơn khoảng 8,4 lần.

**Bước 5: kiểm tra bằng công thức.** $1/128 + 1/9 \approx 0{,}119$, khớp với bước 4.

Nhận xét: phần lớn chi phí còn lại nằm ở pointwise. Muốn giảm tiếp, người ta thường phải giảm số kênh.

Đoạn mã sau giúp bạn thử với các kích thước khác:

```python
def conv_cost(f, n_in, n_out_channels, n_out):
    positions = n_out * n_out
    standard = f * f * n_in * positions * n_out_channels
    depthwise = f * f * positions * n_in
    pointwise = n_in * positions * n_out_channels
    return standard, depthwise + pointwise

standard, separable = conv_cost(f=3, n_in=64, n_out_channels=128, n_out=56)
print(standard, separable, separable / standard)
```

## 8. Thực hành

**Đề bài.** Một lớp nhận đầu vào $28 \times 28 \times 32$, cần đầu ra $28 \times 28 \times 64$, stride 1, padding giữ nguyên kích thước.

- [ ] Tính số phép nhân của tích chập thường với bộ lọc $3 \times 3$.
- [ ] Tính số phép nhân của tích chập tách biệt theo chiều sâu.
- [ ] Tính số tham số của hai cách, bỏ qua bias.
- [ ] Đổi sang bộ lọc $5 \times 5$ và cho biết tỉ lệ tiết kiệm thay đổi thế nào.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

**Tích chập thường:** $9 \times 32 \times 784 \times 64 = 14\,450\,688$.

**Tách biệt:** depthwise $9 \times 784 \times 32 = 225\,792$; pointwise $32 \times 784 \times 64 = 1\,605\,632$; tổng $1\,831\,424$. Ít hơn khoảng 7,9 lần.

**Tham số:** tích chập thường có $9 \times 32 \times 64 = 18\,432$. Cách tách có $9 \times 32 + 32 \times 64 = 288 + 2048 = 2336$.

**Với bộ lọc $5 \times 5$:** tích chập thường tốn $40\,140\,800$, cách tách tốn $627\,200 + 1\,605\,632 = 2\,232\,832$. Tỉ lệ là $1/64 + 1/25 \approx 0{,}056$, so với khoảng $0{,}127$ khi $f = 3$. Bộ lọc càng lớn thì cách tách càng tiết kiệm về tỉ lệ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm depthwise với tích chập thường** — bộ lọc thường có độ sâu $n_c$ và cộng qua mọi kênh; bộ lọc depthwise chỉ xử lý đúng một kênh.
- **Nhầm depthwise separable convolution với depthwise convolution** — depthwise separable gồm cả depthwise và pointwise, còn depthwise chỉ là bước đầu.
- **Nhầm giảm phép nhân với giảm thời gian chạy cùng tỉ lệ** — thời gian thật còn phụ thuộc bộ nhớ, thư viện và phần cứng, nên phải đo trên thiết bị đích.
- **Nhầm MobileNet với EfficientNet** — MobileNet là kiến trúc dùng khối tính toán tiết kiệm; điểm nhấn của EfficientNet là cách mở rộng hoặc thu nhỏ mạng theo ba yếu tố.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao tích chập tách biệt theo chiều sâu rẻ hơn tích chập thường?
2. Trong bottleneck block, mỗi bước thay đổi số kênh ra sao và để làm gì?
3. Kết nối dư giúp gì cho MobileNet v2, và khi nào không dùng được?
4. Nếu phải đưa một mô hình lên thiết bị yếu hơn, bạn sẽ điều chỉnh $r$, $d$, $w$ và kiểm tra kết quả thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Trong depthwise convolution với đầu vào có 3 kênh, các bộ lọc hoạt động thế nào?

A. Mỗi bộ lọc trượt trên cả 3 kênh rồi cộng kết quả thành một số  
B. Mỗi kênh có một bộ lọc riêng và chỉ được lọc bởi bộ lọc đó  
C. Một bộ lọc duy nhất được dùng chung và cộng dồn qua 3 kênh  
D. Các bộ lọc $1 \times 1$ trộn giá trị của 3 kênh tại mỗi vị trí  

**Đáp án:** B. **Giải thích:** Depthwise lọc riêng từng kênh. A và C có cộng qua các kênh nên không phải depthwise. D mô tả bước pointwise.

### Câu 2

Vai trò chính của pointwise convolution trong tích chập tách biệt theo chiều sâu là gì?

A. Giảm chiều cao và chiều rộng của đầu ra bằng cách lấy giá trị lớn nhất  
B. Tìm mẫu trong vùng không gian rộng bằng bộ lọc lớn trên từng kênh  
C. Kết hợp thông tin giữa các kênh và quyết định số kênh đầu ra  
D. Cộng đầu vào của khối vào đầu ra để gradient lan truyền tốt hơn  

**Đáp án:** C. **Giải thích:** Bộ lọc $1 \times 1 \times n_c$ trộn các kênh, và số bộ lọc bằng số kênh đầu ra. A là pooling, B gần với depthwise, D là kết nối dư.

### Câu 3

(chọn nhiều) Những phát biểu nào đúng về bottleneck block của MobileNet v2?

A. Lớp mở rộng dùng tích chập $1 \times 1$ để tăng số kênh  
B. Lớp projection tiếp tục tăng số kênh để khối sau nhận nhiều dữ liệu hơn  
C. Bước depthwise được thực hiện trên dữ liệu đã mở rộng kênh  
D. Kết nối dư truyền thông tin từ đầu khối đến cuối khối  

**Đáp án:** A, C, D. **Giải thích:** Khối đi theo thứ tự mở rộng, depthwise, projection, và có kết nối dư khi kích thước cho phép. B sai vì projection giảm số kênh về mức nhỏ để tiết kiệm bộ nhớ.

### Câu 4

Đúng hay sai: Gấp đôi độ rộng của mọi lớp trong một mạng tích chập chỉ làm số phép tính tăng khoảng 2 lần.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Số phép tính của một lớp tích chập tỉ lệ với tích số kênh vào và số kênh ra. Cả hai cùng gấp đôi nên chi phí tăng khoảng 4 lần.

### Câu 5

Đầu vào $10 \times 10 \times 8$, bộ lọc $3 \times 3$, không padding, stride 1, đầu ra 16 kênh. Tích chập tách biệt theo chiều sâu cần bao nhiêu phép nhân?

A. 12 800  
B. 73 728  
C. 8 192  
D. 4 608  

**Đáp án:** A. **Giải thích:** Đầu ra không gian là $8 \times 8$. Depthwise tốn $9 \times 64 \times 8 = 4608$, pointwise tốn $8 \times 64 \times 16 = 8192$, tổng 12 800. B là chi phí tích chập thường, C chỉ tính pointwise, D chỉ tính depthwise.

### Câu 6

Điểm khác nhau nào giữa MobileNet v1 và v2 được mô tả đúng?

A. v1 dùng tích chập thường trong các khối lặp, v2 mới dùng depthwise  
B. v1 có kết nối dư, v2 bỏ kết nối này để giảm số phép tính  
C. v1 lặp khối 17 lần, v2 rút xuống 13 lần nhờ mỗi khối mạnh hơn  
D. v2 thêm lớp mở rộng và kết nối dư vào khối dùng depthwise  

**Đáp án:** D. **Giải thích:** Đó là hai cải tiến chính của v2. A sai vì v1 đã dùng depthwise separable. B đảo ngược hai phiên bản. C đảo số lần lặp: v1 là 13, v2 là 17.

### Câu 7

Giả sử một công ty cần đưa mô hình nhận diện ảnh lên một thiết bị biên yếu hơn thiết bị đang dùng. Cách làm nào phù hợp với ý tưởng compound scaling?

A. Chỉ giảm độ phân giải ảnh thật mạnh và giữ nguyên độ sâu cùng độ rộng  
B. Chỉ bỏ bớt lớp cho đến khi chạy đủ nhanh và giữ nguyên hai yếu tố kia  
C. Giảm phối hợp cả độ phân giải, độ sâu, độ rộng rồi đo trên thiết bị  
D. Tăng độ rộng để bù cho việc giảm độ sâu, bất kể tổng số phép tính  

**Đáp án:** C. **Giải thích:** Compound scaling điều chỉnh cả ba yếu tố cân đối trong giới hạn tài nguyên. A và B chỉ vặn một núm nên thường đánh đổi kém hơn. D bỏ qua giới hạn tính toán, là điều cốt lõi của bài toán.

### Câu 8

(tự luận ngắn) Vì sao không thể trả lời "nên tăng độ phân giải, độ sâu hay độ rộng" chỉ bằng cách chọn một trong ba, và compound scaling giải quyết thế nào?

**Đáp án:** Ba yếu tố bổ trợ nhau nên chỉ tăng một yếu tố thường cho lợi ích giảm dần. Compound scaling thay đổi cả ba cùng lúc theo một tỉ lệ được xác định bằng thực nghiệm, sao cho chi phí nằm trong tài nguyên cho phép.

## 12. Tóm tắt kiến thức

- Chi phí tích chập thường là $(f \times f \times n_c) \times (n_{out} \times n_{out}) \times n_c'$.
- Tích chập tách biệt theo chiều sâu gồm depthwise (lọc từng kênh) và pointwise (trộn kênh), với tỉ lệ chi phí $1/n_c' + 1/f^2$.
- MobileNet v1 lặp khối depthwise separable 13 lần rồi đến pooling, fully connected và softmax.
- MobileNet v2 lặp bottleneck block 17 lần, gồm mở rộng, depthwise, projection và kết nối dư.
- EfficientNet dùng compound scaling để điều chỉnh đồng thời $r$, $d$, $w$ theo tài nguyên của thiết bị.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Nên tự đọc thêm: bài báo MobileNets; bài báo MobileNetV2 về inverted residuals và linear bottlenecks; bài báo EfficientNet về compound scaling; khái niệm neural architecture search.

## 14. Bài học tiếp theo

Tiếp theo là [Dùng CNN trong thực tế: chuyển giao và tăng cường dữ liệu](./05-dung-cnn-trong-thuc-te-chuyen-giao-va-tang-cuong-du.md). Sau khi biết chọn kiến trúc, bạn sẽ học cách tận dụng mô hình đã huấn luyện sẵn và làm giàu dữ liệu khi dữ liệu của mình còn ít.
