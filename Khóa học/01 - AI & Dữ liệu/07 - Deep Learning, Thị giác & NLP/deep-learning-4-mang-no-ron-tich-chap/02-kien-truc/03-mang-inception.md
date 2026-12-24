---
id: "dl4--08"
title: "Mạng Inception"
description: "Sau bài này, bạn giải thích được mô-đun Inception, tính được chi phí phép nhân khi có và không có lớp nút thắt, và mô tả được cách ghép thành GoogLeNet."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "inception", "googlenet", "bottleneck-layer"]
objectives:
  - "Giải thích ý tưởng chạy song song nhiều loại bộ lọc trong một mô-đun Inception"
  - "Tính kích thước đầu ra sau khi ghép kênh của một mô-đun Inception"
  - "So sánh số phép nhân của tích chập 5x5 khi có và không có lớp nút thắt 1x1"
  - "Mô tả cấu trúc mạng Inception, vai trò của nhánh phụ và các phiên bản cải tiến"
prerequisites:
  - "Bài trước: ResNet và tích chập 1x1"
assessment: true
---

# Mạng Inception

> [!SUMMARY] Tóm tắt nhanh
> Thay vì chọn một cỡ bộ lọc cho mỗi lớp, Inception chạy nhiều lựa chọn song song rồi ghép kết quả lại. Tích chập 1x1 đóng vai trò nút thắt để chi phí tính toán không tăng quá mức.

## 1. Tổng quan

Khi thiết kế một lớp CNN, bạn phải quyết định dùng bộ lọc 1x1, 3x3, 5x5 hay một lớp pooling. Mạng Inception trả lời theo cách khác: dùng tất cả cùng lúc và để quá trình huấn luyện quyết định nhánh nào đáng tin hơn. Cách làm này tốn nhiều phép tính, nên cần thêm tích chập 1x1 để giảm số kênh. Bài này nối tiếp phần tích chập 1x1 và mở đường cho các kiến trúc tiết kiệm tính toán.

## 2. Mục tiêu học tập

- [ ] Giải thích ý tưởng chạy song song nhiều loại bộ lọc trong một mô-đun Inception.
- [ ] Tính kích thước đầu ra sau khi ghép kênh của một mô-đun Inception.
- [ ] So sánh số phép nhân của tích chập 5x5 khi có và không có lớp nút thắt 1x1.
- [ ] Mô tả cấu trúc mạng Inception, vai trò của nhánh phụ và các phiên bản cải tiến.

## 3. Kiến thức cần chuẩn bị

Nên đọc trước [ResNet và tích chập 1x1](./02-resnet-va-tich-chap-1x1.md). Hai điều cần nhớ:

- Một bộ lọc luôn sâu bằng số kênh đầu vào. Số bộ lọc quyết định số kênh đầu ra.
- Tích chập 1x1 trộn thông tin giữa các kênh tại từng vị trí. Nó giữ nguyên chiều cao, chiều rộng và đổi được số kênh.

## 4. Thử đoán trước

1. Muốn ghép đầu ra của bộ lọc 3x3 và 5x5 thành một khối, hai đầu ra phải giống nhau ở chiều nào?
2. Áp 32 bộ lọc 5x5 lên khối 28x28x192 thì cần khoảng bao nhiêu phép nhân: vài triệu hay hơn một trăm triệu?
3. Thêm một lớp vào mạng có thể làm tổng số phép tính giảm đi không?

## 5. Kiến thức cốt lõi

### 5.1. Ý tưởng: làm tất cả cùng lúc

Mỗi cỡ bộ lọc nhìn một vùng lân cận khác nhau. Bộ lọc 1x1 chỉ nhìn một vị trí. Bộ lọc 3x3 và 5x5 nhìn vùng rộng hơn. Pooling giữ lại tín hiệu mạnh nhất trong vùng.

Giả sử bạn nhận diện con mèo trong ảnh. Có ảnh mèo chiếm gần hết khung hình, có ảnh mèo chỉ là một góc nhỏ. Khó nói trước cỡ bộ lọc nào phù hợp nhất. **Inception module** (mô-đun Inception) gồm nhiều nhánh song song, mỗi nhánh biến đổi đầu vào theo một cách. Mô hình linh hoạt hơn vì nó tự học cách dùng kết quả của các nhánh.

### 5.2. Bốn phép toán và phép ghép kênh

Giả sử đầu vào là khối 28x28x192 (chiều cao, chiều rộng, số kênh).

| Phép toán | Đầu ra |
|---|---|
| Tích chập 1x1 | 28x28x64 |
| Tích chập 3x3 | 28x28x128 |
| Tích chập 5x5 | 28x28x32 |
| Pooling | 28x28x32 |

Các đầu ra được **channel concatenation** (nối theo chiều kênh), tức là xếp chồng theo chiều sâu:

$$64 + 128 + 32 + 32 = 256$$

Kết quả là khối 28x28x256. Phép ghép chỉ làm được khi mọi nhánh có cùng chiều cao và chiều rộng. Vì vậy các nhánh tích chập dùng stride 1 và padding "same". Nhánh pooling là **max-pooling** 3x3, cũng với stride 1 và padding "same", nên vẫn cho ra 28x28. Điều này khác với pooling thông thường, vốn dùng để thu nhỏ ảnh.

Pooling không đổi số kênh, nên sau max-pooling vẫn còn 192 kênh. Một tích chập 1x1 đặt phía sau sẽ giảm xuống 32 kênh, để nhánh này không lấn át đầu ra.

### 5.3. Vấn đề chi phí tính toán

Số phép nhân của một lớp tích chập tính như sau (bỏ qua phép cộng và bias):

$$\text{số phép nhân} = (n_H \times n_W \times n_C) \times (f \times f \times n_{C,\text{vào}})$$

Phần đầu là số giá trị đầu ra. Phần sau là số phép nhân để tạo ra một giá trị. Với 32 bộ lọc 5x5 trên đầu vào 28x28x192:

$$28 \times 28 \times 32 \times 5 \times 5 \times 192 = 120\,422\,400$$

Đó là khoảng 120 triệu phép nhân, chỉ cho một nhánh của một mô-đun. Chi phí tính toán và bộ nhớ như vậy quá lớn khi mạng xếp nhiều mô-đun.

### 5.4. Giải pháp: lớp nút thắt

**Bottleneck layer** (lớp nút thắt) là tích chập 1x1 dùng để giảm số kênh trước khi áp bộ lọc lớn. Ở đây ta giảm từ 192 xuống 16 kênh, rồi mới áp 32 bộ lọc 5x5.

| Cách làm | Phép tính | Số phép nhân |
|---|---|---|
| 5x5 trực tiếp | $28 \times 28 \times 32 \times 25 \times 192$ | 120 422 400 |
| Bước 1: 1x1, còn 16 kênh | $28 \times 28 \times 16 \times 192$ | 2 408 448 |
| Bước 2: 5x5, ra 32 kênh | $28 \times 28 \times 32 \times 25 \times 16$ | 10 035 200 |
| Tổng khi có nút thắt | Bước 1 cộng bước 2 | 12 443 648 |

Chi phí giảm từ khoảng 120 triệu xuống 12,4 triệu, tức gần 10 lần. Đầu ra vẫn là 28x28x32. Nếu chọn độ rộng nút thắt hợp lý, hiệu suất mô hình không bị ảnh hưởng nhiều.

### 5.5. Mô-đun Inception hoàn chỉnh

Mô-đun dùng trong thực tế đặt 1x1 trước cả 3x3 lẫn 5x5, và đặt 1x1 sau max-pooling.

```mermaid
flowchart LR
    X["Đầu vào 28x28x192"] --> A["Conv 1x1 ra 64 kênh"]
    X --> B["Conv 1x1 giảm kênh"]
    B --> C["Conv 3x3 ra 128 kênh"]
    X --> D["Conv 1x1 còn 16 kênh"]
    D --> E["Conv 5x5 ra 32 kênh"]
    X --> F["Max-pool 3x3 stride 1"]
    F --> G["Conv 1x1 ra 32 kênh"]
    A --> H["Ghép kênh 28x28x256"]
    C --> H
    E --> H
    G --> H
```

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Chuỗi "1x1 với 16 kênh rồi 5x5 ra 32 kênh" là nhánh 5x5, không phải nhánh chỉ có 1x1. Nhánh chỉ có 1x1 là nhánh cho ra 64 kênh. Tên mạng thường được viết là GoogLeNet, chữ L hoa.

### 5.6. Ghép thành mạng Inception

Mạng Inception được phát triển bởi nhóm nghiên cứu tại Google, dùng cho các bài toán thị giác máy tính. Phiên bản đầu còn gọi là **GoogLeNet**. Cấu trúc của nó gồm:

- Vài lớp tích chập và pooling thông thường ở đầu mạng.
- Nhiều mô-đun Inception xếp chồng lên nhau.
- Một số lớp max-pooling xen giữa để giảm kích thước không gian.
- Phần phân loại cuối gồm lớp fully connected rồi softmax. Trong GoogLeNet, trước lớp này là **global average pooling** (lấy trung bình mỗi kênh thành một số).

So với các kiến trúc CNN truyền thống, GoogLeNet dùng ít tham số hơn nhiều mà vẫn sâu.

## 6. Giải thích chi tiết

### 6.1. Vì sao nút thắt tiết kiệm được nhiều như vậy

Chi phí của bộ lọc 5x5 tỷ lệ với tích của $25$, số kênh vào và số kênh ra. Nút thắt hạ số kênh vào từ 192 xuống 16, tức giảm 12 lần ở phần đắt nhất. Bản thân lớp 1x1 rất rẻ vì $f \times f = 1$. Tổng mức giảm chỉ gần 10 lần, do phải cộng thêm chi phí của lớp 1x1.

Số tham số cũng giảm. Tính tay, kể cả bias: 5x5 trực tiếp có $(25 \times 192 + 1) \times 32 = 153\,632$ tham số. Bản có nút thắt có $(192 + 1) \times 16 + (25 \times 16 + 1) \times 32 = 15\,920$ tham số.

> [!WARNING] Nút thắt quá hẹp
> Giảm kênh nghĩa là nén thông tin. Nếu chỉ còn một hai kênh, lớp 5x5 phía sau có thể thiếu dữ liệu để học đặc trưng tốt. Độ rộng nút thắt là siêu tham số, nên kiểm tra bằng tập phát triển.

### 6.2. Nhánh phụ

GoogLeNet có thêm **side branch** (nhánh phụ, còn gọi là bộ phân loại phụ). Nhánh này lấy đặc trưng ở một số lớp trung gian, đưa qua vài lớp nhỏ rồi vào một softmax riêng để dự đoán nhãn. Nó có hai mục đích:

- Buộc các lớp trung gian học đặc trưng đã đủ hữu ích để phân loại.
- Có tác dụng **regularization** (điều chuẩn), giúp giảm overfitting.

Khi huấn luyện, loss của nhánh phụ được cộng vào loss chính với trọng số nhỏ hơn. Khi dự đoán, ta bỏ nhánh phụ và chỉ dùng đầu ra chính.

### 6.3. Các phiên bản cải tiến

| Phiên bản | Điểm chính |
|---|---|
| Inception v1 (GoogLeNet) | Phiên bản đầu tiên, có nút thắt 1x1 và nhánh phụ |
| Inception v2, v3 | Thêm chuẩn hóa theo batch và tách bộ lọc lớn thành các bộ lọc nhỏ hơn |
| Inception v4 | Thiết kế mô-đun đồng nhất hơn, mạng sâu hơn |
| Inception-ResNet | Kết hợp mô-đun Inception với skip connection của ResNet |

Inception-ResNet cộng đầu vào của khối vào đầu ra của các nhánh. Nhờ đường tắt này, mạng rất sâu dễ huấn luyện hơn.

### 6.4. Khi nào nên dùng, và giới hạn

Inception đáng cân nhắc khi đối tượng trong ảnh có kích thước rất khác nhau và bạn bị giới hạn về tính toán. Đổi lại, mạng có nhiều siêu tham số: số kênh của từng nhánh trong từng mô-đun. Kiến trúc cũng phức tạp hơn để tự viết và sửa. Trong dự án thực tế, người ta thường lấy một bản cài đặt có sẵn, kèm trọng số đã huấn luyện trước, thay vì tự thiết kế từ đầu.

> [!TIP] Đọc sơ đồ Inception
> Đừng cố nhớ cả mạng. Hãy hiểu kỹ một mô-đun: bốn nhánh, chỗ đặt 1x1, phép ghép kênh. Phần còn lại chủ yếu là mô-đun đó lặp lại với số kênh khác nhau.

### 6.5. Chuyện bên lề về tên gọi

Tên Inception được lấy cảm hứng từ bộ phim cùng tên. Bài báo gốc còn trích dẫn meme "We need to go deeper" như một nguồn tham khảo chính thức. Tên GoogLeNet là cách tôn vinh LeNet, một trong những mạng nơ-ron tích chập đầu tiên.

## 7. Ví dụ minh họa

Ví dụ minh họa: một mô-đun nhận đầu vào 28x28x192. Số kênh các nhánh là 64, 128, 32, 32. Nút thắt trước 5x5 là 16 kênh. Giả sử thêm rằng nút thắt trước 3x3 là 96 kênh. Hãy so sánh với bản "ngây thơ" không có lớp 1x1 nào để giảm kênh.

**Bước 1: bản ngây thơ.** Ta cần biết chi phí gốc để thấy lợi ích. Pooling không có phép nhân.

- Nhánh 1x1: $784 \times 64 \times 192 = 9\,633\,792$.
- Nhánh 3x3: $784 \times 128 \times 9 \times 192 = 173\,408\,256$.
- Nhánh 5x5: $120\,422\,400$.
- Tổng: khoảng 303 triệu phép nhân.

Đầu ra có $64 + 128 + 32 + 192 = 416$ kênh. Nhánh pooling giữ nguyên 192 kênh, nên số kênh phình dần qua mỗi mô-đun.

**Bước 2: bản có 1x1.** Mỗi nhánh đắt được giảm kênh trước.

- Nhánh 1x1: vẫn $9\,633\,792$.
- Nhánh 3x3: $784 \times 96 \times 192 + 784 \times 128 \times 9 \times 96 = 101\,154\,816$.
- Nhánh 5x5: $12\,443\,648$.
- Nhánh pooling: $784 \times 32 \times 192 = 4\,816\,896$.
- Tổng: khoảng 128 triệu phép nhân.

**Bước 3: kết luận.** Số phép nhân giảm từ khoảng 303 triệu xuống 128 triệu (tính tay). Đầu ra còn 256 kênh thay vì 416, nên mô-đun kế tiếp cũng rẻ hơn. Lớp 1x1 sau pooling tuy tốn thêm phép nhân nhưng đáng giá vì nó chặn số kênh tăng mãi.

Mô-đun này viết bằng PyTorch như sau:

```python
import torch
from torch import nn

def conv(c_in, c_out, k):
    return nn.Sequential(nn.Conv2d(c_in, c_out, k, padding=k // 2), nn.ReLU())

class Inception(nn.Module):
    def __init__(self):
        super().__init__()
        self.b1 = conv(192, 64, 1)
        self.b2 = nn.Sequential(conv(192, 96, 1), conv(96, 128, 3))
        self.b3 = nn.Sequential(conv(192, 16, 1), conv(16, 32, 5))
        pool = nn.MaxPool2d(3, stride=1, padding=1)
        self.b4 = nn.Sequential(pool, conv(192, 32, 1))

    def forward(self, x):
        outputs = [self.b1(x), self.b2(x), self.b3(x), self.b4(x)]
        return torch.cat(outputs, dim=1)

x = torch.randn(1, 192, 28, 28)
print(Inception()(x).shape)  # torch.Size([1, 256, 28, 28])
```

PyTorch xếp chiều theo thứ tự batch, kênh, cao, rộng. Vì vậy ghép kênh là `dim=1`.

## 8. Thực hành

Một mô-đun nhận đầu vào 14x14x256. Bốn nhánh cho ra lần lượt 128 kênh (1x1), 192 kênh (3x3), 64 kênh (5x5) và 64 kênh (pooling rồi 1x1). Nút thắt trước 5x5 có 32 kênh.

- [ ] Tính kích thước đầu ra của mô-đun.
- [ ] Tính số phép nhân của nhánh 5x5 khi không có nút thắt.
- [ ] Tính số phép nhân của nhánh 5x5 khi có nút thắt và cho biết giảm bao nhiêu lần.
- [ ] Tính số tham số của nhánh 5x5 trong hai trường hợp, kể cả bias.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Đầu ra.** Các nhánh giữ nguyên 14x14. Số kênh là $128 + 192 + 64 + 64 = 448$, nên đầu ra là 14x14x448.

**Không có nút thắt.** $14 \times 14 \times 64 \times 25 \times 256 = 80\,281\,600$.

**Có nút thắt.**

- Lớp 1x1: $14 \times 14 \times 32 \times 256 = 1\,605\,632$.
- Lớp 5x5: $14 \times 14 \times 64 \times 25 \times 32 = 10\,035\,200$.
- Tổng: $11\,640\,832$, giảm khoảng 6,9 lần.

**Tham số.**

- Trực tiếp: $(25 \times 256 + 1) \times 64 = 409\,664$.
- Có nút thắt: $(256 + 1) \times 32 + (25 \times 32 + 1) \times 64 = 59\,488$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm ghép kênh với cộng phần tử** — Inception nối các khối theo chiều sâu nên số kênh cộng dồn. Skip connection của ResNet cộng từng phần tử nên hai khối phải cùng kích thước.
- **Nhầm vị trí lớp 1x1 ở nhánh pooling** — Với 3x3 và 5x5, lớp 1x1 đứng trước để giảm chi phí. Với max-pooling, lớp 1x1 đứng sau để giảm số kênh đầu ra.
- **Nhầm số kênh vào khi tính chi phí** — Sau nút thắt, bộ lọc 5x5 chỉ sâu 16, không còn sâu 192.
- **Nhầm nhánh phụ với nhánh song song trong mô-đun** — Bốn nhánh song song tạo nên đầu ra của mô-đun. Nhánh phụ rẽ ra một softmax riêng, chủ yếu phục vụ huấn luyện.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao một mô-đun Inception không bắt người thiết kế chọn một cỡ bộ lọc?
2. Lớp nút thắt giảm chi phí bằng cách nào, và cái giá có thể phải trả là gì?
3. Vì sao nhánh pooling cần thêm tích chập 1x1?
4. Nhánh phụ giúp gì khi huấn luyện mạng sâu?

## 11. Câu hỏi ôn tập

### Câu 1

Ý tưởng chính của mô-đun Inception là gì?

A. Thay mọi bộ lọc lớn trong mạng bằng một bộ lọc 1x1 duy nhất để tiết kiệm  
B. Chạy song song nhiều phép toán rồi ghép đầu ra theo chiều kênh  
C. Cộng đầu vào của một khối vào đầu ra để gradient truyền qua dễ hơn  
D. Thử lần lượt từng cỡ bộ lọc rồi chỉ giữ lại cỡ cho loss thấp nhất  

**Đáp án:** B. **Giải thích:** Mô-đun dùng nhiều nhánh cùng lúc và nối kết quả. A sai vì bộ lọc 3x3 và 5x5 vẫn được dùng. C mô tả skip connection của ResNet. D sai vì không có nhánh nào bị chọn riêng rồi loại các nhánh còn lại.

### Câu 2

Đầu vào 28x28x192 đi qua bốn nhánh song song: tích chập 1x1 ra 64 kênh, tích chập 3x3 ra 128 kênh, tích chập 5x5 ra 32 kênh, và max-pooling 3x3 với stride 1, padding "same", không có lớp nào phía sau. Sau khi ghép, đầu ra có bao nhiêu kênh?

A. 256 kênh  
B. 224 kênh  
C. 416 kênh  
D. 192 kênh  

**Đáp án:** C. **Giải thích:** Max-pooling giữ nguyên 192 kênh, nên tổng là 64 + 128 + 32 + 192 = 416. A chỉ đúng khi nhánh pooling được giảm xuống 32 kênh. B bỏ quên nhánh pooling. D là số kênh đầu vào.

### Câu 3

Áp 16 bộ lọc 1x1 lên khối 28x28x192 cần khoảng bao nhiêu phép nhân, bỏ qua bias?

A. Khoảng 2,4 triệu  
B. Khoảng 10 triệu  
C. Khoảng 12,4 triệu  
D. Khoảng 120 triệu  

**Đáp án:** A. **Giải thích:** 28 × 28 × 16 × 192 = 2 408 448. B là chi phí lớp 5x5 sau nút thắt, C là tổng cả hai lớp, D là chi phí 32 bộ lọc 5x5 áp trực tiếp.

### Câu 4

Những phát biểu nào đúng về nhánh phụ trong GoogLeNet? (chọn nhiều)

A. Nó đưa đặc trưng của một lớp trung gian vào một softmax riêng  
B. Đầu ra của nó được ghép kênh với bốn nhánh của mô-đun kế tiếp  
C. Nó có tác dụng điều chuẩn, góp phần giảm overfitting  
D. Nó thay thế hoàn toàn đầu ra chính khi mạng dự đoán ảnh mới  

**Đáp án:** A, C. **Giải thích:** Nhánh phụ dự đoán nhãn từ lớp trung gian và có tác dụng điều chuẩn. B sai vì nhánh phụ không đi vào phép ghép kênh. D sai vì khi dự đoán, ta dùng đầu ra chính và bỏ nhánh phụ.

### Câu 5

Đúng hay sai: Trong mô-đun Inception, chỉ riêng lớp max-pooling 3x3 với stride 1 đã đủ giảm số kênh từ 192 xuống 32.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Pooling xử lý từng kênh độc lập nên số kênh vẫn là 192. Việc giảm xuống 32 do tích chập 1x1 đặt sau pooling thực hiện.

### Câu 6

Vì sao đặt lớp 1x1 trước lớp 5x5 làm tổng số phép nhân giảm mạnh?

A. Lớp 1x1 thu nhỏ chiều cao và chiều rộng, nên bộ lọc 5x5 trượt ít vị trí hơn  
B. Lớp 1x1 biến bộ lọc 5x5 thành bộ lọc 1x1, nên mỗi vị trí chỉ cần một phép nhân  
C. Lớp 1x1 giảm số bộ lọc 5x5, nên đầu ra cuối có ít kênh hơn so với trước  
D. Lớp 1x1 giảm số kênh đầu vào, nên mỗi bộ lọc 5x5 nông hơn nhiều  

**Đáp án:** D. **Giải thích:** Chi phí của lớp 5x5 tỷ lệ với số kênh vào, và lớp 1x1 hạ con số này xuống. A sai vì 1x1 stride 1 giữ nguyên chiều cao và chiều rộng. B sai vì bộ lọc vẫn là 5x5. C sai vì số bộ lọc 5x5 và số kênh đầu ra không đổi.

### Câu 7

Inception-ResNet kết hợp những ý tưởng nào, và việc kết hợp đó mang lại lợi ích gì?

**Đáp án:** Inception-ResNet kết hợp các nhánh song song nhiều cỡ bộ lọc của Inception với skip connection của ResNet. Đường tắt giúp gradient truyền dễ hơn, nhờ đó mạng rất sâu dễ huấn luyện hơn.

### Câu 8

Phát biểu nào mô tả đúng cách tổ chức mạng GoogLeNet?

A. Một mô-đun Inception rất lớn, theo sau là nhiều lớp fully connected nối tiếp nhau  
B. Nhiều mô-đun Inception đặt song song, mỗi mô-đun phân loại một nhóm lớp riêng  
C. Nhiều mô-đun Inception xếp chồng, xen vài lớp max-pooling, cuối là softmax  
D. Các lớp 5x5 nối tiếp nhau, chỉ dùng mô-đun Inception ở các nhánh phụ  

**Đáp án:** C. **Giải thích:** Mạng xếp chồng nhiều mô-đun, dùng max-pooling để giảm kích thước không gian và kết thúc bằng phần phân loại softmax. A sai vì có nhiều mô-đun. B sai vì các mô-đun nối tiếp nhau. D sai vì mô-đun Inception là phần thân chính của mạng.

## 12. Tóm tắt kiến thức

- Mô-đun Inception chạy 1x1, 3x3, 5x5 và pooling song song, rồi ghép theo chiều kênh.
- Các nhánh phải cùng chiều cao và chiều rộng. Ví dụ chuẩn cho ra 64 + 128 + 32 + 32 = 256 kênh.
- Áp 5x5 trực tiếp lên 28x28x192 tốn khoảng 120 triệu phép nhân. Có nút thắt 16 kênh còn khoảng 12,4 triệu.
- Lớp 1x1 đứng trước 3x3 và 5x5, và đứng sau max-pooling.
- GoogLeNet xếp chồng nhiều mô-đun và dùng nhánh phụ để hỗ trợ, điều chuẩn khi huấn luyện.
- Các hướng phát triển gồm Inception v2, v3, v4 và Inception-ResNet.

## 13. Tài liệu tham khảo

- Ghi chú học khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Nên tự đọc thêm: "Going Deeper with Convolutions", "Network in Network", "Rethinking the Inception Architecture for Computer Vision", "Inception-v4, Inception-ResNet and the Impact of Residual Connections on Learning".

## 14. Bài học tiếp theo

Học tiếp [MobileNet và EfficientNet](./04-mobilenet-va-efficientnet.md) để xem còn cách nào cắt giảm phép tính mạnh hơn, khi mô hình phải chạy trên thiết bị có tài nguyên hạn chế.
