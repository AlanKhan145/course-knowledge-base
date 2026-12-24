---
id: "dl4--07"
title: "ResNet và tích chập 1x1"
description: "Giải thích được vì sao kết nối tắt giúp huấn luyện mạng rất sâu và dùng tích chập 1x1 để điều chỉnh số kênh."
order: 2
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "resnet", "skip-connection", "tich-chap-1x1"]
objectives:
  - "Giải thích vì sao mạng thường rất sâu khó huấn luyện và kết nối tắt giúp được gì"
  - "Viết công thức của một residual block và xử lý trường hợp lệch kích thước"
  - "Tính kích thước đầu ra và số tham số của một lớp tích chập 1x1"
  - "So sánh tác dụng của tích chập 1x1, pooling và tích chập 3x3, 5x5"
prerequisites:
  - "Bài trước: Kiến trúc kinh điển: LeNet, AlexNet, VGG"
assessment: true
---

# ResNet và tích chập 1x1

> [!SUMMARY] Tóm tắt nhanh
> ResNet thêm đường tắt cộng đầu vào của một khối vào đầu ra của nó, nhờ đó huấn luyện được mạng rất sâu. Tích chập 1x1 trộn thông tin giữa các kênh và thay đổi số kênh với chi phí thấp.

## 1. Tổng quan

VGG cho thấy xếp chồng nhiều lớp 3x3 là cách xây mạng sâu rất gọn gàng. Vậy cứ thêm lớp mãi thì mạng có tốt lên mãi không? Với mạng xếp chồng thông thường, câu trả lời là không: đến một độ sâu nào đó, việc huấn luyện trở nên khó khăn. Bài này trình bày hai công cụ xuất hiện trong rất nhiều kiến trúc hiện đại: **residual block** (khối dư) của ResNet và **tích chập 1x1**, cũng là nền cho bài về mạng Inception ngay sau.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao mạng thường rất sâu khó huấn luyện và kết nối tắt giúp được gì
- [ ] Viết công thức của một residual block và xử lý trường hợp lệch kích thước
- [ ] Tính kích thước đầu ra và số tham số của một lớp tích chập 1x1
- [ ] So sánh tác dụng của tích chập 1x1, pooling và tích chập 3x3, 5x5

## 3. Kiến thức cần chuẩn bị

Nên học trước bài [Kiến trúc kinh điển: LeNet, AlexNet, VGG](./01-kien-truc-kinh-dien-lenet-alexnet-vgg.md). Hai điều cần nhớ:

- Một bộ lọc tích chập luôn có chiều sâu bằng số kênh của đầu vào. Mỗi bộ lọc tạo ra đúng một kênh đầu ra.
- **ReLU** là hàm $g(z) = \max(0, z)$. Đầu ra của nó không bao giờ âm.

## 4. Thử đoán trước

1. Mạng 56 lớp xếp chồng thông thường có chắc chắn đạt lỗi huấn luyện thấp hơn mạng 20 lớp không?
2. Nếu toàn bộ trọng số của hai lớp trong mạng bằng 0, tín hiệu đi qua hai lớp đó còn lại gì?
3. Một bộ lọc kích thước 1x1 không nhìn được điểm ảnh lân cận. Vậy nó còn làm được việc gì có ích?

## 5. Kiến thức cốt lõi

### 5.1. Vấn đề của mạng rất sâu

Khi lan truyền ngược, gradient đi từ lớp cuối về lớp đầu qua một chuỗi phép nhân. Chuỗi càng dài, hai sự cố càng dễ xảy ra:

- **Vanishing gradient** (gradient biến mất): gradient trở nên quá nhỏ, các lớp đầu hầu như không được cập nhật.
- **Exploding gradient** (gradient bùng nổ): gradient trở nên quá lớn, việc cập nhật trọng số mất ổn định.

Ví dụ minh họa: nếu qua mỗi lớp gradient bị nhân với khoảng 0,5 thì sau 20 lớp chỉ còn $0{,}5^{20} \approx 0{,}000001$ (tính tay). Nếu nhân với 1,5 thì sau 20 lớp đã lớn hơn 3000 lần.

Hệ quả là mạng **plain network** (mạng thường, chỉ xếp lớp nối tiếp) khi quá sâu rất khó huấn luyện. Lỗi trên chính tập huấn luyện có thể tăng khi thêm lớp. Đây không phải overfitting, vì overfitting làm lỗi huấn luyện giảm còn lỗi kiểm tra tăng.

### 5.2. Skip connection và residual block

**Skip connection** (kết nối bỏ qua, còn gọi là **shortcut** hay kết nối tắt) đưa đầu ra của một lớp thẳng đến một lớp sâu hơn. Thông tin "nhảy cóc" qua vài lớp thay vì buộc phải đi qua tất cả.

**ResNet** (**Residual Network**, mạng dư) là kiến trúc mạng sâu được ghép từ nhiều **residual block**. Một khối cơ bản gồm hai lớp và một đường tắt:

```mermaid
flowchart LR
    A["Đầu vào a l"] --> B["Lớp tuyến tính 1"]
    B --> C["ReLU"]
    C --> D["Lớp tuyến tính 2"]
    D --> E["Cộng"]
    A --> E
    E --> F["ReLU"]
    F --> G["Đầu ra a l+2"]
```

Điểm quan trọng là vị trí của phép cộng: $a^{[l]}$ được cộng vào **sau** phép tuyến tính thứ hai nhưng **trước** ReLU thứ hai.

### 5.3. Công thức

Cả hai loại mạng tính lớp đầu tiên của khối giống nhau:

$$a^{[l+1]} = g\left(W^{[l+1]} a^{[l]} + b^{[l+1]}\right)$$

$$z^{[l+2]} = W^{[l+2]} a^{[l+1]} + b^{[l+2]}$$

Khác biệt nằm ở bước cuối. Mạng thường tính:

$$a^{[l+2]} = g\left(z^{[l+2]}\right)$$

ResNet tính:

$$a^{[l+2]} = g\left(z^{[l+2]} + a^{[l]}\right)$$

Ở đây $g$ là ReLU. Với lớp tích chập, phép nhân $W a$ được hiểu là phép tích chập.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Công thức chuẩn đặt $a^{[l]}$ bên trong ReLU, tức $g(z^{[l+2]} + a^{[l]})$, không phải cộng sau ReLU. Chỉ số của $W$ và $b$ cũng được viết trùng với lớp mà chúng tính ra.

### 5.4. Mạng thường và ResNet

| Tiêu chí | Mạng thường (plain network) | ResNet |
|---|---|---|
| Cấu trúc | Các lớp nối tiếp nhau, không có đường tắt | Nhiều residual block có đường tắt |
| Khi tăng độ sâu | Lỗi huấn luyện có thể tăng | Mạng sâu vẫn huấn luyện hiệu quả |
| Lan truyền ngược | Gradient dễ biến mất hoặc bùng nổ | Gradient được duy trì ổn định hơn |

Theo tài liệu khóa học, ResNet hơn 100 lớp vẫn tiếp tục giảm được lỗi huấn luyện. Đã có thử nghiệm mở rộng lên hơn 1000 lớp, nhưng cỡ này chưa được dùng phổ biến. ResNet đặc biệt hiệu quả trong nhận diện ảnh, phân loại ảnh và nhận diện đối tượng.

### 5.5. Tích chập 1x1

**Tích chập 1x1** dùng bộ lọc cao 1, rộng 1, nhưng sâu bằng số kênh đầu vào. Nó còn được gọi là **Network in Network** (mạng trong mạng).

Với ảnh một kênh, ví dụ $6 \times 6 \times 1$, bộ lọc 1x1 mang giá trị 2 chỉ nhân mọi điểm ảnh với 2: các giá trị (1, 2, 3) thành (2, 4, 6). Đây là phép nhân vô hướng, không có nhiều ý nghĩa.

Với đầu vào $6 \times 6 \times 32$, mọi chuyện khác hẳn. Tại mỗi vị trí có 32 giá trị. Bộ lọc $1 \times 1 \times 32$ làm bốn việc:

1. Nhận 32 giá trị tại một vị trí.
2. Nhân từng giá trị với trọng số tương ứng rồi cộng lại, thêm bias.
3. Áp dụng ReLU.
4. Xuất ra một số duy nhất.

Đó chính là một nơ-ron kết nối đầy đủ, được áp dụng lặp lại tại mọi vị trí với cùng bộ trọng số. Nếu có nhiều bộ lọc thì có nhiều nơ-ron chạy song song, và đầu ra là $6 \times 6 \times n_C$ với $n_C$ là số bộ lọc.

### 5.6. Thay đổi số kênh

- **Giảm kênh** (channel reduction): đầu vào $28 \times 28 \times 192$, dùng 32 bộ lọc $1 \times 1 \times 192$, đầu ra là $28 \times 28 \times 32$. Các lớp sau phải xử lý ít dữ liệu hơn nhiều.
- **Tăng kênh** (channel expansion): dùng số bộ lọc lớn hơn số kênh đầu vào để mạng tạo thêm đặc trưng.
- **Giữ nguyên số kênh**: kích thước không đổi, nhưng mạng có thêm một tầng phi tuyến.

| Kỹ thuật | Mục đích | Tác dụng |
|---|---|---|
| Tích chập 1x1 | Giảm hoặc tăng số kênh, thêm phi tuyến | Giảm chi phí tính toán, tạo đặc trưng tốt hơn |
| Pooling | Giảm chiều cao và chiều rộng | Giữ nguyên số kênh, bớt dữ liệu không cần thiết |
| Tích chập 3x3, 5x5 | Trích xuất đặc trưng không gian | Tăng khả năng học mẫu trải trên nhiều điểm ảnh |

Tích chập 1x1 xuất hiện trong nhiều kiến trúc hiện đại như Inception, ResNet và DenseNet.

## 6. Giải thích chi tiết

### 6.1. Vì sao khối dư dễ học hàm đồng nhất

**Identity function** (hàm đồng nhất) là hàm trả lại đúng đầu vào. Về lý thuyết, mạng sâu không nên tệ hơn mạng nông: các lớp thêm vào chỉ cần sao chép đầu vào là đủ. Thực tế, mạng thường lại khó học được việc sao chép này qua nhiều lớp phi tuyến.

Trong residual block, giả sử $W^{[l+2]}$ và $b^{[l+2]}$ bị đẩy về 0, chẳng hạn do **L2 regularization** (điều chuẩn L2) kéo trọng số nhỏ lại. Khi đó:

$$a^{[l+2]} = g\left(a^{[l]}\right) = a^{[l]}$$

Đẳng thức cuối đúng vì $a^{[l]}$ là đầu ra của ReLU nên không âm. Như vậy khối dư có sẵn một phương án "không làm gì". Thêm khối mới khó làm mạng kém đi, và nếu các lớp trong khối học được điều có ích thì kết quả còn tốt hơn. Nhờ đó ta tăng được độ sâu để học đặc trưng phức tạp hơn mà vẫn giữ hiệu suất trên tập huấn luyện.

Nói cách khác, các lớp trong khối chỉ cần học **phần dư**, tức phần cần chỉnh thêm so với đầu vào. Tên gọi "residual" đến từ đó.

### 6.2. Đường tắt giúp gradient ra sao

Phép cộng tạo thêm một đường đi cho gradient. Đạo hàm của $z^{[l+2]} + a^{[l]}$ theo $a^{[l]}$ gồm hai phần: phần đi qua các lớp trọng số và phần đi thẳng, có đạo hàm bằng 1. Kể cả khi phần thứ nhất rất nhỏ, gradient vẫn có lối đi về các lớp trước qua phần thứ hai.

> [!WARNING] Đừng hiểu quá mức
> Kết nối tắt giảm nhẹ vấn đề chứ không bảo đảm gradient luôn ổn định, nhất là với gradient bùng nổ. ResNet thực tế vẫn cần khởi tạo trọng số hợp lý và **batch normalization** (chuẩn hóa theo lô). Hiện tượng mạng thường sâu hơn lại có lỗi huấn luyện cao hơn được gọi là **degradation** (suy thoái), và không thể quy hết cho gradient biến mất.

### 6.3. Khi kích thước không khớp

Phép cộng yêu cầu $a^{[l]}$ và $z^{[l+2]}$ cùng kích thước. Nếu khác nhau, chương trình báo lỗi hoặc tệ hơn là tự broadcast sai ý. Cách giải quyết là thêm ma trận $W_s$:

$$a^{[l+2]} = g\left(z^{[l+2]} + W_s a^{[l]}\right)$$

Giả sử $a^{[l]}$ có 128 chiều còn $z^{[l+2]}$ có 256 chiều, thì $W_s$ có kích thước $256 \times 128$. Có hai lựa chọn:

- $W_s$ là tham số học được. Trong mạng tích chập, đó thường là một lớp tích chập 1x1, dùng thêm stride nếu cần giảm chiều cao và chiều rộng.
- $W_s$ là ma trận cố định chỉ làm **zero-padding**: giữ 128 giá trị cũ và điền 0 vào 128 vị trí còn lại.

### 6.4. ResNet trên ảnh

Phần lớn lớp trong ResNet cơ bản là tích chập 3x3 kiểu "same". Kiểu này giữ nguyên chiều cao và chiều rộng, nên hai đầu đường tắt cộng được với nhau. Sơ đồ khái quát thường là vài lớp Conv rồi một lần giảm kích thước, lặp lại nhiều lần, cuối cùng là lớp fully connected và softmax.

> [!NOTE] Giảm kích thước thế nào
> Sơ đồ Conv, Conv, Conv, Pooling là bản đơn giản hóa. ResNet nguyên bản giảm kích thước ở giữa mạng chủ yếu bằng tích chập stride 2, và dùng average pooling toàn cục trước lớp phân loại.

### 6.5. Bottleneck: hai ý tưởng gặp nhau

Các ResNet sâu dùng **bottleneck block** (khối cổ chai): một lớp 1x1 giảm kênh, một lớp 3x3 làm việc trên số kênh đã giảm, rồi một lớp 1x1 khôi phục số kênh để cộng với đường tắt.

Ví dụ minh họa với đầu vào 256 kênh, không tính bias (số tính tay):

- Hai lớp 3x3 giữ 256 kênh: $2 \times 3 \times 3 \times 256 \times 256 = 1\,179\,648$ tham số.
- Bottleneck 256 → 64 → 64 → 256: $256 \times 64 + 3 \times 3 \times 64 \times 64 + 64 \times 256 = 69\,632$ tham số.

> [!TIP] Cách nhẩm tham số
> Một lớp tích chập có kích thước lọc $f$, số kênh vào $n_{in}$ và số bộ lọc $n_{out}$ có $(f \times f \times n_{in} + 1) \times n_{out}$ tham số, tính cả bias. Chiều cao và chiều rộng của ảnh không ảnh hưởng đến con số này.

Giới hạn cần nhớ: tích chập 1x1 không nhìn sang điểm ảnh bên cạnh, nên không thể thay thế 3x3. Giảm kênh quá mạnh cũng có thể làm mất thông tin.

## 7. Ví dụ minh họa

**Tình huống:** tính tay một residual block nhỏ gồm hai lớp fully connected, mỗi lớp 2 nơ-ron, mọi bias bằng 0.

$$a^{[l]} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \quad W^{[l+1]} = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}, \quad W^{[l+2]} = \begin{bmatrix} 0{,}5 & 1 \\ -3 & 0 \end{bmatrix}$$

**Bước 1. Lớp thứ nhất.** $z^{[l+1]} = (1, -2)$, qua ReLU được $a^{[l+1]} = (1, 0)$. Bước này giống hệt mạng thường.

**Bước 2. Phép tuyến tính thứ hai.** $z^{[l+2]} = (0{,}5 \times 1 + 1 \times 0,\; -3 \times 1 + 0 \times 0) = (0{,}5,\; -3)$. Chưa áp dụng ReLU, vì phải cộng đường tắt trước.

**Bước 3. Cộng đường tắt.** $z^{[l+2]} + a^{[l]} = (1{,}5,\; -1)$.

**Bước 4. ReLU.** $a^{[l+2]} = (1{,}5,\; 0)$. Mạng thường với cùng trọng số cho $(0{,}5,\; 0)$.

**Bước 5. Thử đặt trọng số lớp hai bằng 0.** ResNet cho $a^{[l+2]} = g(a^{[l]}) = (1, 2)$, đúng bằng đầu vào. Mạng thường cho $(0, 0)$, tức mất toàn bộ tín hiệu. Đây là lý do khối dư dễ giữ được thông tin.

Khi cài đặt cho ảnh, một residual block bằng PyTorch trông như sau:

```python
import torch
from torch import nn

class ResidualBlock(nn.Module):
    def __init__(self, c_in, c_out, stride=1):
        super().__init__()
        self.main = nn.Sequential(
            nn.Conv2d(c_in, c_out, 3, stride=stride, padding=1, bias=False),
            nn.BatchNorm2d(c_out),
            nn.ReLU(),
            nn.Conv2d(c_out, c_out, 3, padding=1, bias=False),
            nn.BatchNorm2d(c_out),
        )
        if stride == 1 and c_in == c_out:
            self.shortcut = nn.Identity()
        else:  # W_s: tích chập 1x1 để khớp kích thước
            self.shortcut = nn.Conv2d(c_in, c_out, 1, stride=stride, bias=False)

    def forward(self, x):
        return torch.relu(self.main(x) + self.shortcut(x))

x = torch.randn(4, 64, 32, 32)  # (số mẫu, kênh, cao, rộng)
block = ResidualBlock(64, 128, stride=2)
print(block(x).shape)
```

Chú ý dòng `forward`: cộng trước, ReLU sau. PyTorch xếp kênh đứng trước chiều cao và chiều rộng.

## 8. Thực hành

**Đề bài:**

1. Đầu vào $14 \times 14 \times 64$ đi qua 16 bộ lọc 1x1 có bias. Tìm kích thước đầu ra và số tham số.
2. Một vị trí có 3 kênh $x = (2, -1, 3)$. Bộ lọc thứ nhất có $w = (1, 2, -1)$, $b = 1$. Bộ lọc thứ hai có $w = (0{,}5;\ 0;\ 1)$, $b = -1$. Tính hai giá trị đầu ra sau ReLU.
3. Trong một residual block, $a^{[l]}$ có kích thước $14 \times 14 \times 64$ còn $z^{[l+2]}$ có kích thước $7 \times 7 \times 128$. Đề xuất đường tắt dùng tích chập và tính số tham số của nó, có bias.

- [ ] Đã ghi đủ ba chiều của đầu ra ở câu 1
- [ ] Đã cộng bias trước khi áp dụng ReLU ở câu 2
- [ ] Đã kiểm tra đường tắt ở câu 3 khớp cả chiều cao, chiều rộng và số kênh

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Đầu ra là $14 \times 14 \times 16$. Số tham số là $(1 \times 1 \times 64 + 1) \times 16 = 1040$.
2. Bộ lọc thứ nhất: $2 - 2 - 3 + 1 = -2$, qua ReLU được 0. Bộ lọc thứ hai: $1 + 0 + 3 - 1 = 3$, qua ReLU được 3. Vậy vị trí này có đầu ra $(0, 3)$.
3. Dùng 128 bộ lọc 1x1 với stride 2. Stride 2 đưa $14 \times 14$ về $7 \times 7$, còn 128 bộ lọc đưa 64 kênh thành 128 kênh. Số tham số là $(64 + 1) \times 128 = 8320$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm degradation với overfitting** — degradation làm lỗi huấn luyện của mạng sâu hơn bị cao hơn; overfitting là lỗi huấn luyện thấp nhưng lỗi kiểm tra cao.
- **Nhầm phép cộng của ResNet với phép ghép kênh** — ResNet cộng từng phần tử nên số kênh giữ nguyên; ghép kênh (concatenation, dùng trong Inception và DenseNet) làm số kênh tăng lên.
- **Nhầm vị trí cộng đường tắt** — trong khối cơ bản, cộng $a^{[l]}$ vào $z^{[l+2]}$ rồi mới ReLU, không cộng sau ReLU.
- **Nhầm tích chập 1x1 với pooling** — tích chập 1x1 thay đổi được số kênh và có tham số học; pooling giảm chiều cao, chiều rộng và giữ nguyên số kênh.

## 10. Giải thích bằng lời của bạn

Hãy viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao thêm lớp vào mạng thường có thể làm lỗi huấn luyện tăng?
2. Đường tắt giúp một residual block biểu diễn hàm đồng nhất như thế nào?
3. Khi nào cần $W_s$, và hai cách chọn $W_s$ khác nhau ở đâu?
4. Vì sao nói tích chập 1x1 là một mạng fully connected nhỏ chạy tại từng vị trí?

## 11. Câu hỏi ôn tập

### Câu 1

Trong một residual block hai lớp dùng ReLU, đầu vào của khối được cộng vào đâu?

A. Vào đầu vào của lớp tuyến tính thứ nhất, trước khi nhân trọng số  
B. Vào kết quả phép tuyến tính thứ hai, trước ReLU thứ hai  
C. Vào đầu ra của ReLU thứ hai, sau khi khối đã tính xong  
D. Vào ma trận trọng số của lớp thứ hai, trước khi lan truyền xuôi  

**Đáp án:** B. **Giải thích:** khối tính $g(z^{[l+2]} + a^{[l]})$. A không tạo ra đường tắt qua hai lớp. C đặt phép cộng sau ReLU, khác với khối chuẩn. D sai vì đường tắt cộng vào giá trị kích hoạt, không cộng vào trọng số.

### Câu 2

Một mạng thường 50 lớp có lỗi huấn luyện cao hơn mạng thường 20 lớp trên cùng dữ liệu. Nhận định nào hợp lý nhất?

A. Mạng 50 lớp bị overfitting nên cần thêm điều chuẩn mạnh hơn  
B. Mạng 20 lớp có nhiều tham số hơn nên khớp dữ liệu huấn luyện tốt hơn  
C. Mạng 50 lớp khó tối ưu hơn, và kết nối tắt là một hướng khắc phục  
D. Tập kiểm tra quá nhỏ nên lỗi đo trên tập huấn luyện bị sai lệch  

**Đáp án:** C. **Giải thích:** lỗi huấn luyện tăng khi thêm lớp cho thấy khó khăn về tối ưu hóa. A sai vì overfitting đi kèm lỗi huấn luyện thấp. B sai vì mạng 20 lớp cùng kiểu thường không nhiều tham số hơn. D sai vì tập kiểm tra không ảnh hưởng đến lỗi huấn luyện.

### Câu 3

Đúng hay sai: Trong khối $a^{[l+2]} = g(z^{[l+2]} + a^{[l]})$ với $g$ là ReLU và $a^{[l]}$ không âm, nếu $W^{[l+2]}$ và $b^{[l+2]}$ bằng 0 thì $a^{[l+2]} = a^{[l]}$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** khi đó $z^{[l+2]} = 0$ nên $a^{[l+2]} = g(a^{[l]})$. ReLU giữ nguyên các giá trị không âm, vì vậy khối trở thành hàm đồng nhất.

### Câu 4

Đầu vào có kích thước $28 \times 28 \times 192$. Những phát biểu nào đúng về một lớp gồm 32 bộ lọc 1x1? (chọn nhiều)

A. Mỗi bộ lọc có 192 trọng số, chưa kể bias  
B. Đầu ra có kích thước $14 \times 14 \times 32$ khi dùng stride 1  
C. Đầu ra có kích thước $28 \times 28 \times 32$ khi dùng stride 1  
D. Mỗi giá trị đầu ra được tính từ một vùng 3x3 điểm ảnh lân cận  

**Đáp án:** A, C. **Giải thích:** bộ lọc sâu bằng số kênh đầu vào và mỗi bộ lọc tạo một kênh đầu ra. B sai vì bộ lọc 1x1 với stride 1 không làm giảm chiều cao, chiều rộng. D sai vì bộ lọc 1x1 chỉ dùng các kênh tại đúng một vị trí.

### Câu 5

Một lớp nhận đầu vào $20 \times 20 \times 128$ và dùng 16 bộ lọc 1x1, mỗi bộ lọc có một bias. Lớp này có bao nhiêu tham số?

A. 2048  
B. 6400  
C. 825600  
D. 2064  

**Đáp án:** D. **Giải thích:** số tham số là $(128 + 1) \times 16 = 2064$. A bỏ quên 16 bias. B là số giá trị của đầu ra $20 \times 20 \times 16$. C nhân số tham số với số vị trí $20 \times 20$, trong khi trọng số được dùng chung.

### Câu 6

Giả sử An xây một residual block có $a^{[l]}$ gồm 128 chiều và $z^{[l+2]}$ gồm 256 chiều. An nên làm gì để cộng được hai vectơ này?

A. Nhân $a^{[l]}$ với ma trận $W_s$ kích thước $256 \times 128$  
B. Nhân $a^{[l]}$ với ma trận $W_s$ kích thước $128 \times 256$ trước khi cộng  
C. Áp dụng thêm một lần ReLU lên $a^{[l]}$ để số chiều tự tăng lên 256  
D. Tăng hệ số điều chuẩn L2 cho tới khi hai vectơ có cùng số chiều  

**Đáp án:** A. **Giải thích:** ma trận $256 \times 128$ biến vectơ 128 chiều thành 256 chiều. B có kích thước ngược nên không nhân được với vectơ 128 chiều. C và D không làm thay đổi số chiều.

### Câu 7

Vì sao tích chập 1x1 trên đầu vào nhiều kênh có ích, trong khi trên đầu vào một kênh với một bộ lọc thì gần như không?

**Đáp án:** Với nhiều kênh, mỗi bộ lọc lấy tổng có trọng số của tất cả các kênh tại một vị trí rồi qua ReLU, nên tạo ra đặc trưng mới và cho phép thay đổi số kênh. Với một kênh và một bộ lọc, phép tính chỉ là nhân mỗi điểm ảnh với một số, cộng bias nếu có.

### Câu 8

Cần giảm số kênh của một khối đặc trưng nhưng giữ nguyên chiều cao và chiều rộng. Lựa chọn nào phù hợp nhất?

A. Max pooling 2x2 với stride 2 áp dụng trên toàn bộ khối  
B. Average pooling 2x2 với stride 2 áp dụng trên toàn bộ khối  
C. Tích chập 1x1 với số bộ lọc ít hơn số kênh đầu vào  
D. Tích chập 1x1 với số bộ lọc bằng số kênh đầu vào và stride 2  

**Đáp án:** C. **Giải thích:** số bộ lọc quyết định số kênh đầu ra, còn bộ lọc 1x1 với stride 1 giữ nguyên chiều cao và chiều rộng. A và B giảm chiều cao, chiều rộng và giữ số kênh. D giữ số kênh và lại giảm kích thước không gian.

## 12. Tóm tắt kiến thức

- Mạng thường quá sâu khó huấn luyện: gradient có thể biến mất hoặc bùng nổ, và lỗi huấn luyện có thể tăng khi thêm lớp.
- Residual block tính $a^{[l+2]} = g(z^{[l+2]} + a^{[l]})$, giúp học hàm đồng nhất dễ dàng và mở thêm đường cho gradient.
- Khi hai đầu đường tắt lệch kích thước, dùng $W_s$: học được (thường là tích chập 1x1) hoặc cố định bằng zero-padding.
- Tích chập 1x1 là một nơ-ron fully connected áp dụng trên các kênh tại từng vị trí, còn gọi là Network in Network.
- Tích chập 1x1 giảm, tăng hoặc giữ số kênh; pooling thì giảm chiều cao và chiều rộng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Nên đọc thêm: bài báo "Deep Residual Learning for Image Recognition", bài báo "Network in Network", khái niệm bottleneck block và batch normalization.

## 14. Bài học tiếp theo

Học tiếp bài [Mạng Inception](./03-mang-inception.md). Kiến trúc này dùng tích chập 1x1 để giảm chi phí tính toán khi chạy nhiều kích thước bộ lọc song song.
