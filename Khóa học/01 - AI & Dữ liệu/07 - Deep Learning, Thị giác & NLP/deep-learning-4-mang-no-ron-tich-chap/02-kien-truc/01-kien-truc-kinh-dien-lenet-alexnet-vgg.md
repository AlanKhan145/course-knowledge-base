---
id: "dl4--06"
title: "Kiến trúc kinh điển: LeNet, AlexNet, VGG"
description: "Sau bài này bạn lần được kích thước dữ liệu qua LeNet-5, AlexNet, VGG-16, tính số tham số và so sánh ba kiến trúc."
order: 1
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "lenet", "alexnet", "vgg"]
objectives:
  - "Giải thích vì sao nên học thiết kế CNN qua các kiến trúc đã thành công"
  - "Tính kích thước đầu ra qua từng lớp của LeNet-5, AlexNet và VGG-16"
  - "So sánh ba mạng về độ sâu, hàm kích hoạt, pooling và số tham số"
  - "Vận dụng cách xếp chồng bộ lọc 3×3 để thiết kế và đếm tham số cho một mạng nhỏ"
prerequisites:
  - "Bài trước: Ôn tập: Nền tảng CNN"
assessment: true
---

# Kiến trúc kinh điển: LeNet, AlexNet, VGG

> [!SUMMARY] Tóm tắt nhanh
> Bạn đã biết từng khối của CNN, bài này cho thấy người ta ghép chúng lại thế nào. LeNet-5, AlexNet và VGG-16 đặt ra những quy luật thiết kế vẫn còn được dùng đến nay.

## 1. Tổng quan

Lớp tích chập, lớp pooling và lớp **fully connected** (FC, kết nối đầy đủ) giống như các viên gạch. Cái khó là chọn bao nhiêu lớp, bộ lọc to hay nhỏ, xếp theo thứ tự nào. Các nhà nghiên cứu đã thử nhiều cách ghép, và việc đọc lại những thiết kế thành công giúp bạn có trực giác nhanh hơn là tự mò. Bài này mở đầu phần kiến trúc CNN với ba mạng kinh điển, trước khi sang các mạng sâu hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao nên học thiết kế CNN qua các kiến trúc đã thành công.
- [ ] Tính kích thước đầu ra qua từng lớp của LeNet-5, AlexNet và VGG-16.
- [ ] So sánh ba mạng về độ sâu, hàm kích hoạt, pooling và số tham số.
- [ ] Vận dụng cách xếp chồng bộ lọc 3×3 để thiết kế và đếm tham số cho một mạng nhỏ.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: Nền tảng CNN](../01-nen-tang-cnn/05-on-tap-nen-tang-cnn.md). Hai điều cần nhớ:

- Với đầu vào cạnh $n$, bộ lọc cạnh $f$, padding $p$, stride $s$, cạnh đầu ra là:

$$n_{out} = \left\lfloor \frac{n + 2p - f}{s} \right\rfloor + 1$$

- Một lớp tích chập có $n_C$ bộ lọc, đầu vào có $n_{C,prev}$ kênh, có $(f \times f \times n_{C,prev} + 1) \times n_C$ tham số (cộng 1 là bias). Đầu ra có đúng $n_C$ kênh. Lớp pooling không có trọng số cần học.

## 4. Thử đoán trước

1. Một mạng nhận diện chó mèo tốt có giúp ích gì cho bài toán nhận diện vật thể trên đường của xe tự hành không?
2. Khi đi sâu vào mạng, chiều cao, chiều rộng và số kênh thường tăng hay giảm?
3. Trong một CNN có cả lớp tích chập và lớp FC, loại nào thường chiếm nhiều tham số hơn?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao học qua các kiến trúc điển hình

Học viết mã thường bắt đầu bằng việc đọc mã tốt của người khác. Thiết kế mạng cũng vậy. Một kiến trúc chạy tốt trên một nhiệm vụ thường cũng chạy tốt trên nhiệm vụ khác. Ví dụ, mạng nhận diện tốt mèo, chó và người có thể được điều chỉnh để nhận diện vật thể trên đường cho xe tự hành. Nhờ đó bạn tận dụng mô hình có sẵn rồi tùy chỉnh, thay vì thiết kế từ đầu.

Cách học này còn giúp bạn đủ sức đọc các bài báo về thị giác máy tính, tiếp cận ý tưởng mới và đem kỹ thuật mới vào công việc. Ý tưởng từ CNN cũng đi ra ngoài thị giác: **natural language processing** (NLP, xử lý ngôn ngữ tự nhiên), phát hiện gian lận tài chính, dự đoán trong y tế và sinh học.

Lộ trình kiến trúc gồm hai nhóm:

- Mạng kinh điển: LeNet-5, AlexNet, VGG (học trong bài này).
- Kiến trúc nâng cao: **ResNet** (Residual Network) rất sâu, có phiên bản 152 lớp, dùng **skip connection** (kết nối tắt) để vẫn huấn luyện được. **Inception** dùng nhiều cỡ bộ lọc trong cùng một tầng để học nhiều loại đặc trưng, và là nền của mạng GoogLeNet do Google phát triển. Nhiều kỹ thuật của hai mạng này đã được áp dụng ngoài thị giác máy tính.

### 5.2. LeNet-5: khuôn mẫu đầu tiên

**LeNet-5** là một trong những CNN đầu tiên. Dòng nghiên cứu này bắt đầu từ cuối những năm 1980, còn phiên bản LeNet-5 được công bố năm 1998. Mạng nhận diện chữ số viết tay trên ảnh xám 32×32×1.

```mermaid
flowchart LR
  A["Ảnh 32×32×1"] --> B["Conv 6 lọc 5×5<br/>28×28×6"]
  B --> C["Avg pool 2×2<br/>14×14×6"]
  C --> D["Conv 16 lọc 5×5<br/>10×10×16"]
  D --> E["Avg pool 2×2<br/>5×5×16"]
  E --> F["FC 120"]
  F --> G["FC 84"]
  G --> H["Đầu ra 10 lớp"]
```

Cả hai lớp tích chập dùng stride 1, không padding, nên cạnh ảnh giảm đi 4 sau mỗi lớp. Hai lớp **average pooling** (pooling trung bình) 2×2, stride 2, chia đôi cạnh ảnh. Khối 5×5×16 được duỗi thành 400 số, đi qua 120 rồi 84 neuron, cuối cùng ra 10 lớp ứng với các chữ số 0 đến 9.

Đoạn mã PyTorch dưới đây viết lại cấu trúc đó, với đầu ra là 10 điểm số để đưa vào softmax:

```python
from torch import nn

lenet = nn.Sequential(
    nn.Conv2d(1, 6, kernel_size=5), nn.Tanh(),
    nn.AvgPool2d(kernel_size=2, stride=2),
    nn.Conv2d(6, 16, kernel_size=5), nn.Tanh(),
    nn.AvgPool2d(kernel_size=2, stride=2),
    nn.Flatten(),
    nn.Linear(400, 120), nn.Tanh(),
    nn.Linear(120, 84), nn.Tanh(),
    nn.Linear(84, 10),
)

n_params = sum(p.numel() for p in lenet.parameters())
print(n_params)
```

Tổng số tham số khoảng 60.000, rất nhỏ so với mạng hiện đại.

### 5.3. AlexNet: lớn hơn và dùng ReLU

**AlexNet** do Alex Krizhevsky, Ilya Sutskever và Geoffrey Hinton phát triển. Mạng được huấn luyện trên bộ dữ liệu **ImageNet** và thắng cuộc thi ImageNet Challenge 2012. Hình dạng của nó gần giống LeNet nhưng lớn hơn nhiều.

| Lớp | Cấu hình | Đầu ra |
|---|---|---|
| Đầu vào | Ảnh màu | 227×227×3 |
| Conv 1 | 96 lọc 11×11, stride 4 | 55×55×96 |
| Max pool | 3×3, stride 2 | 27×27×96 |
| Conv 2 | 256 lọc 5×5, stride 1, same | 27×27×256 |
| Max pool | 3×3, stride 2 | 13×13×256 |
| Conv 3 | 384 lọc 3×3, same | 13×13×384 |
| Conv 4 | 384 lọc 3×3, same | 13×13×384 |
| Conv 5 | 256 lọc 3×3, same | 13×13×256 |
| Max pool | 3×3, stride 2 | 6×6×256 |
| Duỗi phẳng | 6 × 6 × 256 | 9216 |
| FC | Hai lớp ẩn | 4096, rồi 4096 |
| Đầu ra | Softmax | 1000 lớp |

**Same padding** nghĩa là đệm vừa đủ để, với stride 1, đầu ra giữ nguyên chiều cao và chiều rộng.

### 5.4. VGG-16: một kiểu khối, lặp lại

**VGG-16** do Karen Simonyan và Andrew Zisserman đề xuất năm 2014. Mục tiêu là đơn giản hóa thiết kế. Thay vì mỗi lớp một cỡ bộ lọc, VGG chỉ dùng:

- Tích chập 3×3, stride 1, same padding.
- **Max pooling** 2×2, stride 2.

Con số 16 là số lớp có trọng số: 13 lớp tích chập và 3 lớp FC. Các lớp pooling không được tính.

| Khối | Số lớp conv và số lọc | Đầu ra sau pooling |
|---|---|---|
| Đầu vào | Không có | 224×224×3 |
| 1 | 2 lớp, 64 lọc | 112×112×64 |
| 2 | 2 lớp, 128 lọc | 56×56×128 |
| 3 | 3 lớp, 256 lọc | 28×28×256 |
| 4 | 3 lớp, 512 lọc | 14×14×512 |
| 5 | 3 lớp, 512 lọc | 7×7×512 |
| FC | 4096, 4096, softmax 1000 | 1000 |

Quy luật rất dễ nhớ: mỗi lần pooling, cạnh ảnh giảm một nửa. Số kênh thì gấp đôi qua các khối, 64 → 128 → 256 → 512, rồi giữ ở 512 trong khối cuối.

### 5.5. So sánh ba mạng

| Đặc điểm | LeNet-5 | AlexNet | VGG-16 |
|---|---|---|---|
| Năm ra đời | 1998 | 2012 | 2014 |
| Đầu vào | 32×32×1 | 227×227×3 | 224×224×3 |
| Số lớp tích chập | 2 | 5 | 13 |
| Số tham số | khoảng 60 nghìn | khoảng 60 triệu | khoảng 138 triệu |
| Hàm kích hoạt | tanh, sigmoid | ReLU | ReLU |
| Pooling | Trung bình | Max | Max |
| Độ phức tạp | Thấp | Trung bình | Cao |

## 6. Giải thích chi tiết

### 6.1. Quy luật chung của cả ba mạng

Cả ba đều đi theo một hướng: chiều cao và chiều rộng giảm dần, số kênh tăng dần. Có thể hiểu trực giác như sau. Các lớp đầu cần biết chi tiết nằm ở đâu, nên giữ ảnh lớn với ít loại đặc trưng như cạnh, góc. Các lớp sau quan tâm có những gì trong ảnh hơn là vị trí chính xác, nên ảnh nhỏ lại còn số loại đặc trưng nhiều lên. Cuối mạng, các lớp FC gom đặc trưng để phân loại.

### 6.2. LeNet-5 khác cách làm ngày nay ở đâu

LeNet-5 không dùng padding nên ảnh co lại sau mỗi lớp tích chập. Mạng dùng **tanh** và **sigmoid** thay cho **ReLU**, và dùng average pooling thay cho max pooling. Nó đủ cho chữ số nhỏ, đơn sắc, nhưng quá đơn giản cho ảnh phức tạp.

> [!NOTE] Khi đọc bài báo gốc
> LeNet-5 bản gốc có vài chi tiết nay ít dùng, chẳng hạn lớp đầu ra không phải softmax và lớp tích chập thứ hai không nối với mọi kênh đầu vào. Khi cài đặt lại, người ta thường dùng softmax và tích chập đầy đủ như đoạn mã trong bài.

### 6.3. Vì sao AlexNet tạo bước ngoặt

- **ReLU** giúp học nhanh hơn. Tanh và sigmoid bị phẳng khi đầu vào lớn, làm gradient gần bằng 0. ReLU giữ đạo hàm bằng 1 ở phía dương.
- Mạng được chia ra huấn luyện trên **hai GPU** vì phần cứng khi đó còn yếu. Tận dụng GPU giúp huấn luyện một mạng cỡ này trở nên khả thi.
- AlexNet dùng **Local Response Normalization** (LRN, chuẩn hóa đáp ứng cục bộ): tại mỗi vị trí, giá trị của một kênh được chia bớt theo độ lớn của các kênh lân cận. Kỹ thuật này nay không còn phổ biến.
- Với khoảng 60 triệu tham số, mạng lớn hơn LeNet cỡ một nghìn lần. Thành công của nó đưa deep learning vào trung tâm của thị giác máy tính.

### 6.4. Vì sao VGG chọn bộ lọc 3×3

Hai lớp 3×3 xếp chồng cho mỗi điểm đầu ra "nhìn thấy" một vùng 5×5 của đầu vào ban đầu. Ba lớp cho vùng 7×7. Giả sử đầu vào và đầu ra mỗi lớp đều có $C$ kênh và bỏ qua bias:

- Ba lớp 3×3 có $3 \times 9C^2 = 27C^2$ trọng số.
- Một lớp 7×7 có $49C^2$ trọng số.

Vậy xếp chồng bộ lọc nhỏ vừa ít trọng số hơn, vừa có ba lần kích hoạt phi tuyến thay vì một. Thiết kế đồng nhất cũng giảm số quyết định bạn phải đưa ra so với AlexNet.

> [!TIP] Cách nhớ VGG
> Chỉ cần nhớ số lớp conv mỗi khối là 2, 2, 3, 3, 3 và số lọc là 64, 128, 256, 512, 512. Mọi kích thước khác suy ra được từ quy tắc same padding và pooling chia đôi.

### 6.5. Giới hạn của VGG-16

VGG-16 đơn giản nhưng rất nặng. Khoảng 138 triệu tham số đòi hỏi nhiều bộ nhớ và tính toán, và mạng chậm hơn các thiết kế hiện đại như ResNet. Tính tay cho thấy riêng ba lớp FC đã chiếm khoảng 124 triệu tham số, gần 90% tổng số. Trong đó lớp FC đầu tiên, nối 25.088 số với 4096 neuron, chiếm khoảng 103 triệu.

> [!WARNING] Nhiều tham số khác nhiều tính toán
> Phần lớn tham số của VGG-16 nằm ở lớp FC, nhưng phần lớn phép tính lại nằm ở lớp tích chập, vì mỗi bộ lọc phải trượt qua rất nhiều vị trí. Khi đánh giá độ nặng của mạng, hãy xem cả hai.

## 7. Ví dụ minh họa

Ví dụ minh họa: bạn đọc mô tả AlexNet và muốn tự kiểm tra các con số trước khi viết mã.

**Bước 1. Lớp tích chập đầu.** Đầu vào 227, bộ lọc 11, stride 4, không padding:

$$\left\lfloor \frac{227 - 11}{4} \right\rfloor + 1 = 55$$

Có 96 bộ lọc nên đầu ra là 55×55×96. Stride lớn được dùng để thu nhỏ ảnh nhanh ngay từ đầu, giảm khối lượng tính cho các lớp sau.

**Bước 2. Max pooling.** Cửa sổ 3, stride 2: $\lfloor (55-3)/2 \rfloor + 1 = 27$. Pooling không đổi số kênh, được 27×27×96.

**Bước 3. Đi tiếp đến cuối phần tích chập.** Lớp 5×5 dùng same padding ($p = 2$) giữ cạnh 27. Pooling đưa về 13. Ba lớp 3×3 same giữ cạnh 13. Pooling cuối đưa về 6. Số kênh lúc này là 256, do lớp tích chập cuối quyết định.

**Bước 4. Đếm tham số hai lớp tiêu biểu (tính tay).**

- Conv 1: $(11 \times 11 \times 3 + 1) \times 96 = 34.944$.
- FC đầu tiên: $9216 \times 4096 + 4096 = 37.752.832$.

Lớp FC này lớn hơn lớp tích chập đầu hơn một nghìn lần. Lý do là mỗi neuron FC có riêng một trọng số cho từng số đầu vào, còn bộ lọc tích chập được dùng chung ở mọi vị trí. Vì vậy, muốn giảm kích thước mô hình, hãy nhìn vào các lớp FC trước.

## 8. Thực hành

Giả sử bạn thiết kế một mạng nhỏ theo phong cách VGG cho ảnh màu 64×64×3, phân loại 10 lớp:

- Khối 1: hai lớp conv 3×3, 32 lọc, same padding, rồi max pool 2×2 stride 2.
- Khối 2: hai lớp conv 3×3, 64 lọc, same padding, rồi max pool 2×2 stride 2.
- Một lớp FC 128 neuron, rồi lớp đầu ra 10 neuron.

Mọi lớp conv và FC đều có bias. Hãy làm:

- [ ] Ghi kích thước đầu ra sau mỗi khối và độ dài vector sau khi duỗi phẳng.
- [ ] Tính số tham số của từng lớp và tổng.
- [ ] Chỉ ra lớp nặng nhất và giải thích vì sao.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Kích thước: sau khối 1 là 32×32×32, sau khối 2 là 16×16×64. Duỗi phẳng được 16 × 16 × 64 = 16.384 số.

| Lớp | Phép tính | Số tham số |
|---|---|---|
| Conv 1 | (3×3×3 + 1) × 32 | 896 |
| Conv 2 | (3×3×32 + 1) × 32 | 9.248 |
| Conv 3 | (3×3×32 + 1) × 64 | 18.496 |
| Conv 4 | (3×3×64 + 1) × 64 | 36.928 |
| FC 128 | 16.384 × 128 + 128 | 2.097.280 |
| Đầu ra | 128 × 10 + 10 | 1.290 |
| Tổng | Cộng các lớp | 2.164.138 |

Lớp FC 128 chiếm gần như toàn bộ tham số, vì nó nối trực tiếp với vector 16.384 số. Muốn mạng nhẹ hơn, có thể thêm một khối conv và pooling nữa để vector duỗi phẳng ngắn lại, hoặc giảm số neuron FC.

</details>

## 9. Những lỗi thường gặp

- **Nhầm VGG-16 có 16 lớp tích chập với 16 lớp có trọng số** — thực tế là 13 lớp conv cộng 3 lớp FC, không tính pooling.
- **Nhầm số kênh đầu ra với số kênh đầu vào** — số kênh đầu ra bằng số bộ lọc. Số kênh đầu vào chỉ quyết định độ sâu của mỗi bộ lọc.
- **Nhầm pooling có tham số cần học với lớp tích chập** — pooling chỉ lấy giá trị lớn nhất hoặc trung bình, không có trọng số.
- **Nhầm mạng nhiều tham số hơn với mạng luôn tốt hơn** — VGG-16 nặng hơn AlexNet, còn ResNet rất sâu nhưng ít tham số hơn VGG-16. Thiết kế quan trọng không kém kích thước.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Vì sao một kiến trúc tốt cho bài toán này có thể dùng lại cho bài toán khác?
2. Kích thước ảnh và số kênh thay đổi thế nào khi đi từ đầu đến cuối mạng, và vì sao?
3. AlexNet đã thay đổi những gì so với LeNet-5?
4. Xếp chồng nhiều lớp 3×3 lợi gì so với một bộ lọc lớn, và VGG-16 phải trả giá gì về kích thước?

## 11. Câu hỏi ôn tập

### Câu 1

Ảnh 32×32×1 đi qua conv 6 lọc 5×5, average pool 2×2, conv 16 lọc 5×5, rồi average pool 2×2. Các conv có stride 1 và không padding, pooling có stride 2. Duỗi phẳng kết quả được bao nhiêu số?

A. 576  
B. 400  
C. 1600  
D. 256  

**Đáp án:** B. **Giải thích:** Kích thước lần lượt là 28×28×6, 14×14×6, 10×10×16 và 5×5×16, nên có 400 số. Phương án 576 ứng với khối 6×6×16, phương án 1600 là khối trước lần pooling cuối, phương án 256 ứng với khối 4×4×16.

### Câu 2

Lớp tích chập đầu của AlexNet nhận ảnh 227×227×3, dùng 96 bộ lọc 11×11, stride 4, không padding. Đầu ra có kích thước nào?

A. 57×57×96  
B. 55×55×3  
C. 55×55×96  
D. 217×217×96  

**Đáp án:** C. **Giải thích:** Cạnh đầu ra là (227 − 11) / 4 + 1 = 55, số kênh bằng số bộ lọc là 96. A sai cạnh, B giữ nhầm số kênh đầu vào, D quên chia cho stride.

### Câu 3

Lý do chính nào khiến ba lớp conv 3×3 liên tiếp thường được ưa hơn một lớp conv 7×7 có cùng số kênh?

A. Cùng vùng nhìn, ít trọng số, thêm phi tuyến  
B. Vùng nhìn rộng hơn hẳn nên không cần dùng thêm pooling nữa  
C. Không cần hàm kích hoạt giữa các lớp nên chạy nhanh hơn nhiều  
D. Số kênh tự tăng gấp ba lần mà không phải thêm bộ lọc nào cả  

**Đáp án:** A. **Giải thích:** Ba lớp 3×3 có vùng nhìn 7×7, dùng 27C² trọng số so với 49C², và có ba lần kích hoạt. B sai vì vùng nhìn bằng nhau. C sai vì chính các hàm kích hoạt ở giữa tạo thêm phi tuyến. D sai vì số kênh do số bộ lọc quyết định.

### Câu 4

Trong VGG-16, phần lớn tham số cần học nằm ở đâu?

A. Ở hai lớp conv 64 lọc đầu tiên, nơi ảnh còn kích thước lớn nhất  
B. Ở các lớp max pooling, vì mạng phải pooling lặp lại nhiều lần  
C. Ở mười ba lớp conv, do chúng chiếm đa số trong các lớp của mạng  
D. Ở các lớp fully connected, nhất là lớp đầu tiên  

**Đáp án:** D. **Giải thích:** Ba lớp FC chiếm khoảng 124 trên 138 triệu tham số. A sai vì số tham số conv không phụ thuộc kích thước ảnh và hai lớp này rất nhỏ. B sai vì pooling không có trọng số. C sai vì các lớp conv chỉ chiếm khoảng 15 triệu.

### Câu 5

Những đặc điểm nào đúng với AlexNet khi so với LeNet-5? (chọn nhiều)

A. Dùng ReLU làm hàm kích hoạt thay cho tanh và sigmoid  
B. Dùng average pooling thay cho max pooling ở mọi tầng  
C. Có số tham số lớn hơn khoảng một nghìn lần  
D. Chỉ dùng bộ lọc 3×3 ở tất cả các lớp tích chập của mạng  

**Đáp án:** A, C. **Giải thích:** AlexNet dùng ReLU và có khoảng 60 triệu tham số so với khoảng 60 nghìn. B sai vì AlexNet dùng max pooling. D mô tả VGG, còn AlexNet có cả bộ lọc 11×11 và 5×5.

### Câu 6

Đúng hay sai: VGG-16 được đặt tên như vậy vì mạng có đúng 16 lớp tích chập.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Số 16 là tổng số lớp có trọng số, gồm 13 lớp tích chập và 3 lớp fully connected.

### Câu 7

Giả sử một đồng nghiệp muốn dùng LeNet-5 nguyên bản để phân loại ảnh màu độ phân giải cao gồm hàng nghìn loại vật thể. Bạn sẽ giải thích thế nào về việc mạng này không phù hợp? (tự luận ngắn)

**Đáp án:** LeNet-5 được thiết kế cho ảnh xám 32×32 với 10 lớp chữ số, chỉ có 2 lớp tích chập và khoảng 60 nghìn tham số, nên khó đủ năng lực để học các đặc trưng phong phú của ảnh màu phức tạp. Nên bắt đầu từ một kiến trúc lớn hơn đã được kiểm chứng trên loại dữ liệu đó rồi điều chỉnh cho bài toán.

### Câu 8

Một lớp tích chập nhận đầu vào có 64 kênh, dùng 128 bộ lọc 3×3 và mỗi bộ lọc có một bias. Lớp này có bao nhiêu tham số?

A. 73.728  
B. 1.280  
C. 73.856  
D. 8.320  

**Đáp án:** C. **Giải thích:** Số tham số là (3 × 3 × 64 + 1) × 128 = 73.856. A quên bias, B bỏ qua 64 kênh đầu vào, D là (64 + 1) × 128 nên bỏ mất kích thước 3×3 của bộ lọc.

## 12. Tóm tắt kiến thức

- Học các kiến trúc đã thành công giúp có trực giác thiết kế và tái sử dụng mô hình cho bài toán khác.
- LeNet-5 đặt khuôn mẫu conv, pooling, FC cho nhận diện chữ số, với khoảng 60 nghìn tham số.
- AlexNet lớn hơn nhiều, dùng ReLU, max pooling và hai GPU, khoảng 60 triệu tham số.
- VGG-16 chỉ dùng conv 3×3 và max pool 2×2, rất đồng nhất nhưng nặng, khoảng 138 triệu tham số.
- Xu hướng chung: cạnh ảnh giảm, số kênh tăng khi đi sâu vào mạng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Nên đọc thêm: "Gradient-Based Learning Applied to Document Recognition" (LeNet-5); "ImageNet Classification with Deep Convolutional Neural Networks" (AlexNet); "Very Deep Convolutional Networks for Large-Scale Image Recognition" (VGG); khái niệm receptive field.

## 14. Bài học tiếp theo

Tiếp theo là [ResNet và tích chập 1x1](./02-resnet-va-tich-chap-1x1.md). VGG cho thấy tăng độ sâu là hướng đi có ích, và bài tiếp theo giải thích cách huấn luyện được những mạng sâu hơn rất nhiều.
