---
id: "dl4--13"
title: "Sliding window và ý tưởng YOLO"
description: "Sau bài này bạn giải thích được cách cửa sổ trượt chạy bằng tích chập và cách YOLO gán nhãn, dự đoán hộp bao trên lưới."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "object-detection", "sliding-window", "yolo"]
objectives:
  - "Mô tả các bước của thuật toán cửa sổ trượt và giải thích đánh đổi khi chọn stride"
  - "Vận dụng phép chuyển lớp kết nối đầy đủ thành lớp tích chập để tính kích thước đầu ra"
  - "Xây dựng vector nhãn của YOLO cho từng ô lưới từ vị trí đối tượng"
  - "So sánh cửa sổ trượt bằng tích chập với YOLO về tốc độ và độ chính xác của hộp bao"
prerequisites:
  - "Bài trước: Định vị đối tượng và phát hiện mốc"
assessment: true
---

# Sliding window và ý tưởng YOLO

> [!SUMMARY] Tóm tắt nhanh
> Muốn tìm mọi ô tô trong một bức ảnh, cách đơn giản nhất là trượt một cửa sổ khắp ảnh và phân loại từng vùng. Bài này cho thấy vì sao cách đó chậm, cách dùng tích chập để tăng tốc, và cách YOLO dự đoán hộp bao chính xác hơn.

## 1. Tổng quan

Định vị đối tượng trả lời câu hỏi: trong ảnh có một đối tượng chính, nó là gì và nằm ở đâu. Phát hiện đối tượng khó hơn, vì ảnh có thể chứa nhiều đối tượng, ở nhiều vị trí và nhiều kích thước. Bài này bắt đầu từ thuật toán **sliding window** (cửa sổ trượt), sau đó cải tiến nó bằng tích chập. Cuối cùng là ý tưởng của **YOLO** (You Only Look Once, chỉ nhìn một lần), nền tảng cho phần còn lại của module phát hiện đối tượng.

## 2. Mục tiêu học tập

- [ ] Mô tả các bước của thuật toán cửa sổ trượt và giải thích đánh đổi khi chọn stride
- [ ] Vận dụng phép chuyển lớp kết nối đầy đủ thành lớp tích chập để tính kích thước đầu ra
- [ ] Xây dựng vector nhãn của YOLO cho từng ô lưới từ vị trí đối tượng
- [ ] So sánh cửa sổ trượt bằng tích chập với YOLO về tốc độ và độ chính xác của hộp bao

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước bài [Định vị đối tượng và phát hiện mốc](./01-dinh-vi-doi-tuong-va-phat-hien-moc.md). Hai điều cần nhớ:

- **Bounding box** (hộp bao) được mô tả bằng tọa độ tâm $b_x, b_y$, chiều cao $b_h$ và chiều rộng $b_w$.
- Kích thước đầu ra của một lớp tích chập hoặc pooling không padding là $\lfloor (n - f)/s \rfloor + 1$, với $n$ là cạnh đầu vào, $f$ là cạnh bộ lọc, $s$ là stride.

## 4. Thử đoán trước

1. Nếu bạn chỉ có một mạng phân loại "có ô tô hay không", làm sao dùng nó để tìm vị trí ô tô trong một ảnh đường phố lớn?
2. Hai cửa sổ nằm sát nhau và chồng lên nhau gần hết. Mạng có đang tính lại cùng một thứ hai lần không?
3. Một chiếc xe nằm vắt qua bốn ô của một lưới. Ô nào nên chịu trách nhiệm báo cáo chiếc xe đó?

## 5. Kiến thức cốt lõi

### 5.1. Bước đầu: huấn luyện bộ phân loại trên ảnh cắt sát

Lấy bài toán phát hiện ô tô. Ta chuẩn bị một tập ảnh có gán nhãn gồm:

- **Positive examples** (mẫu dương): ảnh có ô tô, được cắt sát sao cho ô tô nằm ở trung tâm và chiếm gần hết khung.
- **Negative examples** (mẫu âm): ảnh không chứa ô tô.

Sau đó huấn luyện một **ConvNet** (mạng nơ-ron tích chập) nhận ảnh đã cắt và trả về $y = 1$ (có ô tô) hoặc $y = 0$ (không có). Mạng này chưa biết tìm vị trí. Nó chỉ trả lời "vùng ảnh này có phải ô tô không".

### 5.2. Thuật toán cửa sổ trượt

Để tìm ô tô trong ảnh lớn, ta làm như sau:

1. Chọn một kích thước cửa sổ.
2. Cắt vùng ảnh nằm trong cửa sổ và đưa vào ConvNet để phân loại.
3. Dịch cửa sổ sang một đoạn bằng **stride** (bước nhảy), rồi phân loại vùng mới. Lặp lại cho đến khi quét hết ảnh.
4. Chọn cửa sổ lớn hơn và quét lại. Có thể lặp với nhiều kích thước để không bỏ sót ô tô to hay nhỏ.

Vùng cắt ra được co giãn về đúng kích thước đầu vào của ConvNet. Cửa sổ nào được phân loại là 1 thì vị trí của nó chính là vị trí ô tô được phát hiện.

```mermaid
flowchart LR
    A["Ảnh đầu vào"] --> B["Cắt vùng theo cửa sổ"]
    B --> C["ConvNet phân loại"]
    C --> D["Dịch cửa sổ theo stride"]
    D -->|"Còn vùng chưa quét"| B
    D -->|"Đã quét hết"| E["Đổi cỡ cửa sổ"]
    E -->|"Còn cỡ mới"| B
    E -->|"Hết cỡ"| F["Danh sách vùng có ô tô"]
```

### 5.3. Chi phí tính toán và lựa chọn stride

Nhược điểm lớn nhất là số vùng cần xử lý quá nhiều. Stride quyết định sự đánh đổi:

| Lựa chọn | Số lần chạy ConvNet | Tốc độ | Rủi ro |
|---|---|---|---|
| Stride lớn | Ít | Nhanh hơn | Bỏ sót hoặc định vị sai đối tượng |
| Stride nhỏ | Rất nhiều | Rất chậm | Quét kỹ và chính xác hơn, nhưng tốn tài nguyên |

Trước thời mạng nơ-ron, người ta dùng **linear classifier** (bộ phân loại tuyến tính) trên đặc trưng thủ công. Mỗi lần dự đoán rất rẻ, nên quét hàng loạt cửa sổ vẫn ổn. Với ConvNet, mỗi lần dự đoán đắt hơn nhiều, và chạy riêng cho từng cửa sổ trở nên quá chậm. Lời giải là triển khai cửa sổ trượt ngay bên trong phép tích chập.

### 5.4. Chuyển lớp kết nối đầy đủ thành lớp tích chập

Giả sử mạng phân loại nhận ảnh $14 \times 14 \times 3$ và có 4 lớp đầu ra: người đi bộ, ô tô, xe máy, nền. Kiến trúc ban đầu gồm:

- Tích chập với 16 bộ lọc $5 \times 5$: $14 \times 14 \times 3 \to 10 \times 10 \times 16$.
- Max pooling $2 \times 2$: còn $5 \times 5 \times 16$.
- **Fully connected** (lớp kết nối đầy đủ) 400 đơn vị, rồi thêm một lớp 400 đơn vị.
- Đầu ra softmax 4 lớp.

Mỗi lớp kết nối đầy đủ có thể viết lại thành một lớp tích chập:

| Lớp cũ | Lớp tích chập thay thế | Kích thước đầu ra |
|---|---|---|
| Fully connected 400 đơn vị thứ nhất | 400 bộ lọc $5 \times 5 \times 16$ | $1 \times 1 \times 400$ |
| Fully connected 400 đơn vị thứ hai | 400 bộ lọc $1 \times 1 \times 400$ | $1 \times 1 \times 400$ |
| Softmax 4 lớp | 4 bộ lọc $1 \times 1 \times 400$, rồi softmax theo kênh | $1 \times 1 \times 4$ |

Vì sao hai cách viết tương đương? Một bộ lọc $5 \times 5 \times 16$ đặt lên đầu vào $5 \times 5 \times 16$ chỉ có đúng một vị trí. Nó nhân từng phần tử với một trọng số, cộng lại, thêm bias. Đó chính là phép tính của một đơn vị kết nối đầy đủ.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu viết lớp cuối là "bộ lọc 1 × 1 × 4". Viết đúng là 4 bộ lọc, mỗi bộ có kích thước $1 \times 1 \times 400$. Số 4 là số bộ lọc, nên đầu ra mới có 4 kênh.

### 5.5. Cửa sổ trượt bằng tích chập

Cách truyền thống với ảnh $16 \times 16 \times 3$ và cửa sổ $14 \times 14$, stride 2: cắt 4 vùng, chạy mạng 4 lần, nhận 4 kết quả. Bốn vùng này chồng lên nhau rất nhiều nên phần lớn phép tính bị lặp lại.

Cách mới là đưa cả ảnh vào mạng đã chuyển đổi, chạy một lần:

| Bước | Ảnh 14 × 14 | Ảnh 16 × 16 | Ảnh 28 × 28 |
|---|---|---|---|
| Tích chập 16 bộ lọc 5 × 5 | 10 × 10 × 16 | 12 × 12 × 16 | 24 × 24 × 16 |
| Max pooling 2 × 2 | 5 × 5 × 16 | 6 × 6 × 16 | 12 × 12 × 16 |
| Tích chập 400 bộ lọc 5 × 5 | 1 × 1 × 400 | 2 × 2 × 400 | 8 × 8 × 400 |
| Tích chập 400 bộ lọc 1 × 1 | 1 × 1 × 400 | 2 × 2 × 400 | 8 × 8 × 400 |
| Tích chập 4 bộ lọc 1 × 1, softmax | 1 × 1 × 4 | 2 × 2 × 4 | 8 × 8 × 4 |

Với ảnh $16 \times 16$, mỗi ô trong đầu ra $2 \times 2 \times 4$ là kết quả phân loại của một vùng $14 \times 14$. Ô trên trái ứng với vùng trên trái, ô dưới phải ứng với vùng dưới phải. Với ảnh $28 \times 28$, đầu ra $8 \times 8 \times 4$ tương đương 64 cửa sổ trượt với stride 2.

Đoạn mã PyTorch dưới đây dựng đúng mạng này. PyTorch xếp kích thước theo thứ tự (số mẫu, số kênh, cao, rộng).

```python
import torch
from torch import nn

net = nn.Sequential(
    nn.Conv2d(3, 16, kernel_size=5), nn.ReLU(),
    nn.MaxPool2d(2),
    nn.Conv2d(16, 400, kernel_size=5), nn.ReLU(),
    nn.Conv2d(400, 400, kernel_size=1), nn.ReLU(),
    nn.Conv2d(400, 4, kernel_size=1),
)

for size in (14, 16, 28):
    x = torch.randn(1, 3, size, size)
    probs = torch.softmax(net(x), dim=1)
    print(size, tuple(probs.shape))
```

Cùng một bộ trọng số xử lý được cả ba cỡ ảnh. Chỉ kích thước lưới đầu ra thay đổi.

### 5.6. Ý tưởng YOLO

Cửa sổ trượt bằng tích chập đã nhanh hơn, nhưng hộp bao vẫn bị ràng buộc: vị trí chỉ nhảy theo stride, hình dạng đúng bằng cửa sổ. Ô tô thật có thể nằm lệch giữa hai cửa sổ, hoặc dài hơn là vuông.

YOLO là thuật toán phát hiện đối tượng dựa trên CNN, dự đoán cả lớp lẫn hộp bao trong một lần xử lý. Cách làm:

1. Đặt một lưới lên ảnh, ví dụ $3 \times 3$ hoặc $19 \times 19$ trên ảnh $100 \times 100$.
2. Mỗi **grid cell** (ô lưới) dự đoán: có đối tượng hay không, hộp bao, và lớp của đối tượng.

Với 3 lớp (người đi bộ, ô tô, xe máy), mỗi ô có một vector 8 giá trị:

$$y = [p_c,\ b_x,\ b_y,\ b_h,\ b_w,\ c_1,\ c_2,\ c_3]^T$$

- $p_c$: ô này có đối tượng hay không.
- $b_x, b_y, b_h, b_w$: tọa độ tâm và kích thước hộp bao.
- $c_1, c_2, c_3$: đối tượng thuộc lớp nào.

Lưới $3 \times 3$ cho đầu ra $3 \times 3 \times 8$. Lưới $19 \times 19$ cho đầu ra $19 \times 19 \times 8$.

### 5.7. Gán đối tượng cho ô và huấn luyện mạng

Mỗi đối tượng được gán cho **đúng một ô**: ô chứa tâm của nó. Dù thân xe trải qua nhiều ô, chỉ ô chứa tâm có $p_c = 1$. Các ô còn lại có $p_c = 0$, và 7 giá trị kia không được tính vào hàm mất mát.

Mạng là một ConvNet bình thường gồm các lớp tích chập, max pooling, thiết kế sao cho ảnh đầu vào $100 \times 100 \times 3$ cho ra tensor $3 \times 3 \times 8$. Khi huấn luyện, mỗi ảnh đi kèm một tensor nhãn cùng kích thước, và backpropagation dạy mạng ánh xạ từ ảnh sang tensor đó.

## 6. Giải thích chi tiết

### Tích chập tiết kiệm được ở đâu

Xét riêng lớp tích chập đầu tiên, tính tay số phép nhân. Mỗi giá trị đầu ra cần $5 \times 5 \times 3 = 75$ phép nhân.

- Chạy riêng 4 cửa sổ $14 \times 14$: $4 \times 10 \times 10 \times 16 \times 75 = 480000$ phép nhân.
- Chạy một lần trên ảnh $16 \times 16$: $12 \times 12 \times 16 \times 75 = 172800$ phép nhân.

Phần chênh lệch là những phép tính trùng nhau ở vùng chồng lấn. Đây gọi là **shared computation** (chia sẻ tính toán). Ảnh càng lớn so với cửa sổ thì phần dùng chung càng đáng kể.

### Stride của cửa sổ đến từ đâu

Trong mạng ví dụ, stride của cửa sổ bằng 2 vì lớp pooling có stride 2, còn các lớp tích chập có stride 1. Tổng quát, stride hiệu dụng bằng tích các stride của mọi lớp. Số cửa sổ theo mỗi chiều với ảnh cạnh $n$ là:

$$\left\lfloor \frac{n - 14}{2} \right\rfloor + 1$$

> [!WARNING] Cảnh báo
> Cửa sổ trượt bằng tích chập không cho hộp bao chính xác hơn. Nó chỉ tính cùng những cửa sổ đó nhanh hơn. Vị trí vẫn nhảy theo stride cố định, và kích thước cửa sổ vẫn do đầu vào của mạng quyết định. Muốn bắt đối tượng cỡ khác, một cách là co giãn ảnh rồi chạy lại.

### Tọa độ hộp bao trong YOLO

Quy ước phổ biến là đo hộp bao theo ô lưới chứa tâm. Góc trên trái của ô là $(0, 0)$, góc dưới phải là $(1, 1)$.

- $b_x, b_y$ là vị trí tâm trong ô, nên nằm trong khoảng từ 0 đến 1.
- $b_h, b_w$ là chiều cao, chiều rộng tính theo đơn vị cạnh ô, nên có thể lớn hơn 1.

Vì mạng xuất trực tiếp các số thực này, hộp bao không bị khóa vào stride và có thể mang bất kỳ tỷ lệ khung hình nào. Đó là lý do YOLO định vị chính xác hơn cửa sổ trượt. Đồng thời, cả lưới được tính trong một lượt truyền xuôi của một ConvNet, nên YOLO đủ nhanh cho **real-time object detection** (phát hiện đối tượng thời gian thực).

> [!TIP] Mẹo
> Đừng hình dung YOLO là cắt ảnh thành 9 mảnh rồi chạy 9 lần. Mạng nhìn cả ảnh một lần. Lưới chỉ là cách tổ chức đầu ra và nhãn. Nhờ vậy một ô vẫn có thể dự đoán hộp lớn hơn chính nó.

### Giới hạn khi nhiều đối tượng chung một ô

Mỗi ô chỉ có một vector 8 giá trị. Nếu tâm của hai đối tượng rơi vào cùng một ô, mô hình cơ bản này chỉ phát hiện được một. Dùng lưới dày hơn, ví dụ $19 \times 19$ thay cho $3 \times 3$, làm mỗi ô nhỏ lại và giảm khả năng va chạm. Nó không loại bỏ hẳn vấn đề. Hướng xử lý khác là tinh chỉnh cách biểu diễn hộp bao, chẳng hạn dùng anchor box ở bài kế tiếp.

## 7. Ví dụ minh họa

Ví dụ minh họa: ảnh $300 \times 300$ được chia lưới $3 \times 3$. Trong ảnh có một ô tô với tâm tại điểm $(230, 140)$ tính bằng pixel từ góc trên trái, rộng 120 pixel, cao 60 pixel. Hãy lập nhãn cho ô tô này.

**Bước 1: tìm cạnh ô.** Mỗi ô rộng $300 / 3 = 100$ pixel.

**Bước 2: tìm ô chứa tâm.** Theo chiều ngang, $230 / 100 = 2{,}3$ nên tâm thuộc cột thứ ba. Theo chiều dọc, $140 / 100 = 1{,}4$ nên tâm thuộc hàng thứ hai. Chỉ ô này chịu trách nhiệm về chiếc xe.

**Bước 3: đổi tọa độ tâm về trong ô.** Lấy phần thập phân: $b_x = 0{,}3$ và $b_y = 0{,}4$.

**Bước 4: đổi kích thước theo cạnh ô.** $b_h = 60 / 100 = 0{,}6$ và $b_w = 120 / 100 = 1{,}2$. Giá trị $b_w > 1$ là hợp lệ vì xe rộng hơn một ô.

**Bước 5: ghi lớp.** Ô tô là lớp thứ hai nên $c_1 = 0, c_2 = 1, c_3 = 0$.

Vector của ô ở hàng hai, cột ba là:

$$y = [1;\ 0{,}3;\ 0{,}4;\ 0{,}6;\ 1{,}2;\ 0;\ 1;\ 0]^T$$

Tám ô còn lại có $p_c = 0$, kể cả những ô bị thân xe lấn sang. Toàn bộ nhãn của ảnh là tensor $3 \times 3 \times 8$, gồm 72 số.

## 8. Thực hành

**Đề bài.**

1. Đưa ảnh $20 \times 20 \times 3$ qua mạng đã chuyển đổi ở mục 5.5. Ghi kích thước sau từng lớp và cho biết đầu ra ứng với bao nhiêu cửa sổ.
2. Trên ảnh $300 \times 300$ lưới $3 \times 3$, một xe máy có tâm tại $(50, 250)$, rộng 80 pixel, cao 150 pixel. Lập vector nhãn và cho biết nó thuộc ô nào.

- [ ] Tính đủ kích thước sau tích chập, pooling và các lớp còn lại
- [ ] Kiểm tra số cửa sổ bằng công thức theo stride
- [ ] Xác định đúng hàng và cột của ô chứa tâm
- [ ] Giữ đúng thứ tự $b_h$ trước $b_w$ trong vector

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Câu 1.** Tích chập $5 \times 5$ cho $16 \times 16 \times 16$. Max pooling cho $8 \times 8 \times 16$. Tích chập 400 bộ lọc $5 \times 5$ cho $4 \times 4 \times 400$. Lớp $1 \times 1$ giữ $4 \times 4 \times 400$. Lớp cuối cho $4 \times 4 \times 4$. Đầu ra ứng với 16 cửa sổ. Kiểm tra: $(20 - 14)/2 + 1 = 4$ cửa sổ mỗi chiều.

**Câu 2.** Cạnh ô là 100 pixel. Ta có $50 / 100 = 0{,}5$ nên tâm thuộc cột thứ nhất. Ta có $250 / 100 = 2{,}5$ nên tâm thuộc hàng thứ ba. Vậy đó là ô dưới trái. Tọa độ: $b_x = 0{,}5$, $b_y = 0{,}5$, $b_h = 1{,}5$, $b_w = 0{,}8$. Xe máy là lớp thứ ba. Vector là $[1;\ 0{,}5;\ 0{,}5;\ 1{,}5;\ 0{,}8;\ 0;\ 0;\ 1]^T$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm stride nhỏ với chạy nhanh** — stride nhỏ tạo nhiều cửa sổ hơn, nên quét kỹ hơn nhưng chậm hơn.
- **Nhầm số bộ lọc với kích thước bộ lọc** — lớp cuối có 4 bộ lọc, mỗi bộ $1 \times 1 \times 400$. Độ sâu bộ lọc luôn bằng số kênh đầu vào, còn số bộ lọc quyết định số kênh đầu ra.
- **Nhầm ô bị đối tượng che với ô được gán đối tượng** — chỉ ô chứa tâm có $p_c = 1$.
- **Nhầm lưới của YOLO với cửa sổ trượt** — ô lưới không giới hạn vùng mạng được nhìn, cũng không giới hạn kích thước hộp bao dự đoán.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Cửa sổ trượt biến một bộ phân loại thành bộ phát hiện bằng cách nào?
2. Vì sao một lớp kết nối đầy đủ có thể viết thành lớp tích chập mà kết quả không đổi?
3. Vì sao chạy mạng một lần trên cả ảnh lại cho ra kết quả của nhiều cửa sổ?
4. YOLO khắc phục điểm yếu nào của cửa sổ trượt, và còn yếu ở đâu?

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao cửa sổ trượt chạy một ConvNet riêng cho từng vùng ảnh lại rất chậm?

A. Vì ConvNet phải được huấn luyện lại từ đầu mỗi khi cửa sổ chuyển sang vị trí mới  
B. Vì có rất nhiều vùng cần xử lý và các vùng chồng nhau bị tính toán lặp lại  
C. Vì mỗi vùng cắt ra có nhiều pixel hơn toàn bộ bức ảnh đầu vào ban đầu  
D. Vì bộ phân loại tuyến tính bên trong ConvNet không chạy song song được  

**Đáp án:** B. **Giải thích:** Số cửa sổ lớn, mỗi cửa sổ cần một lượt truyền xuôi và các vùng chồng lấn bị tính lại nhiều lần. A sai vì trọng số được giữ nguyên khi phát hiện. C sai vì vùng cắt nhỏ hơn ảnh gốc. D sai vì đây không phải cấu trúc của ConvNet và không phải nguyên nhân gây chậm.

### Câu 2

Một mạng phát hiện nhận cửa sổ 14 × 14, đã chuyển hoàn toàn sang tích chập và có stride hiệu dụng bằng 2, đầu ra gồm 4 lớp. Đưa ảnh 18 × 18 vào mạng thì đầu ra có kích thước nào?

A. 2 × 2 × 4  
B. 5 × 5 × 4  
C. 3 × 3 × 4  
D. 4 × 4 × 4  

**Đáp án:** C. **Giải thích:** Số cửa sổ mỗi chiều là (18 − 14)/2 + 1 = 3, nên đầu ra là 3 × 3 × 4. A ứng với ảnh 16 × 16, D ứng với ảnh 20 × 20, còn B là kết quả nếu stride bằng 1, trái với đề.

### Câu 3

Những nhận định nào đúng khi chuyển lớp kết nối đầy đủ thành lớp tích chập? (chọn nhiều)

A. Lớp 400 đơn vị nhận đầu vào 5 × 5 × 16 tương đương 400 bộ lọc 5 × 5 × 16  
B. Số trọng số tăng lên nhiều lần vì bộ lọc phải trượt qua nhiều vị trí của ảnh  
C. Mạng sau khi chuyển nhận được ảnh lớn hơn và trả về một lưới các kết quả  
D. Lớp đầu ra 4 lớp được thay bằng một bộ lọc duy nhất có kích thước 1 × 1 × 4  

**Đáp án:** A, C. **Giải thích:** A đúng vì mỗi bộ lọc phủ toàn bộ đầu vào, giống một đơn vị kết nối đầy đủ. C đúng vì các lớp tích chập không đòi hỏi kích thước ảnh cố định. B sai vì trọng số được dùng chung ở mọi vị trí nên số lượng không đổi. D sai vì cần 4 bộ lọc 1 × 1, độ sâu mỗi bộ bằng số kênh đầu vào.

### Câu 4

Đúng hay sai: Giảm stride của cửa sổ trượt làm giảm số vùng ảnh cần xử lý, nên thuật toán chạy nhanh hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Stride nhỏ nghĩa là cửa sổ dịch từng đoạn ngắn, nên số vùng tăng lên. Thuật toán quét kỹ hơn nhưng chậm hơn.

### Câu 5

Trong YOLO, thân một chiếc ô tô trải qua bốn ô lưới. Ô nào được gán chiếc ô tô này khi tạo nhãn huấn luyện?

A. Cả bốn ô, mỗi ô nhận một phần hộp bao tương ứng với vùng bị xe che  
B. Ô chứa góc trên bên trái của hộp bao, vì đó là nơi hộp bắt đầu  
C. Ô bị thân xe che phủ diện tích lớn nhất trong số bốn ô đang xét  
D. Ô chứa tâm của hộp bao, còn các ô khác không nhận xe này  

**Đáp án:** D. **Giải thích:** Mỗi đối tượng chỉ được gán cho ô chứa tâm của nó. A sai vì hộp bao không bị chia nhỏ. B và C sai vì quy tắc gán không dựa trên góc hộp hay diện tích che phủ.

### Câu 6

Một mô hình YOLO dùng lưới 19 × 19, mỗi ô dự đoán một vector 8 giá trị. Tensor đầu ra cho một ảnh có tổng cộng bao nhiêu giá trị?

A. 2888  
B. 361  
C. 152  
D. 1805  

**Đáp án:** A. **Giải thích:** Tổng số giá trị là 19 × 19 × 8 = 2888. B chỉ là số ô lưới. C là 19 × 8, thiếu một chiều của lưới. D là 19 × 19 × 5, bỏ mất 3 giá trị lớp.

### Câu 7

Câu tự luận ngắn: vì sao cửa sổ trượt bằng tích chập nhanh hơn cách chạy từng cửa sổ, nhưng hộp bao vẫn chưa chính xác?

**Đáp án:** Cả ảnh chỉ đi qua mạng một lần nên các phép tính ở vùng chồng lấn được dùng chung, nhưng vị trí cửa sổ vẫn nhảy theo stride cố định và hình dạng hộp vẫn bằng đúng cửa sổ. Vì vậy hộp có thể lệch hoặc không khớp tỷ lệ của đối tượng.

### Câu 8

Giả sử một nhóm kỹ sư dùng mô hình YOLO cơ bản với lưới 3 × 3 và thấy hai người đứng sát nhau, tâm cùng nằm trong một ô, chỉ được phát hiện một người. Thay đổi nào trực tiếp nhắm vào nguyên nhân này?

A. Tăng số lớp đối tượng để vector đầu ra của mỗi ô lưới dài hơn trước  
B. Giữ lưới 3 × 3 và huấn luyện thêm nhiều ảnh chỉ có một người  
C. Dùng lưới dày hơn như 19 × 19 để hai tâm dễ rơi vào hai ô khác nhau  
D. Đổi max pooling thành average pooling trong phần trích đặc trưng  

**Đáp án:** C. **Giải thích:** Nguyên nhân là mỗi ô chỉ biểu diễn được một đối tượng, nên chia lưới nhỏ hơn làm giảm khả năng hai tâm trùng ô. A chỉ thêm lớp, không thêm chỗ cho đối tượng thứ hai. B và D không thay đổi giới hạn một đối tượng mỗi ô.

## 12. Tóm tắt kiến thức

- Cửa sổ trượt dùng một bộ phân loại huấn luyện trên ảnh cắt sát, quét khắp ảnh với nhiều cỡ cửa sổ.
- Stride lớn thì nhanh nhưng định vị kém, stride nhỏ thì kỹ hơn nhưng rất chậm.
- Lớp kết nối đầy đủ viết được thành lớp tích chập, nhờ đó một lượt truyền xuôi cho kết quả của mọi cửa sổ.
- Tích chập giúp chia sẻ tính toán, nhưng hộp bao vẫn bị ràng buộc bởi stride và cỡ cửa sổ.
- YOLO chia ảnh thành lưới, mỗi ô dự đoán $p_c$, hộp bao và lớp; đối tượng thuộc về ô chứa tâm.
- Mô hình YOLO cơ bản chỉ phát hiện được một đối tượng mỗi ô.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập, phần phát hiện đối tượng.
- Nên tự đọc thêm: bài báo "OverFeat: Integrated Recognition, Localization and Detection using Convolutional Networks"; bài báo "You Only Look Once: Unified, Real-Time Object Detection"; khái niệm fully convolutional network.

## 14. Bài học tiếp theo

Tiếp tục với [IoU, non-max suppression và anchor box](./03-iou-non-max-suppression-va-anchor-box.md). Bài này giúp bạn đánh giá hộp bao dự đoán, loại các hộp trùng nhau và xử lý nhiều đối tượng trong cùng một ô lưới.
