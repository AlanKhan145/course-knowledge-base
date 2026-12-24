---
id: "dl4--11"
title: "Ôn tập: Kiến trúc CNN"
description: "Sau bài này bạn so sánh được các kiến trúc CNN tiêu biểu, tính được chi phí tích chập và chọn được cách tận dụng mô hình có sẵn cho bài toán của mình."
order: 6
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "on-tap", "kien-truc-cnn", "transfer-learning"]
objectives:
  - "So sánh LeNet-5, AlexNet, VGG-16, ResNet, Inception, MobileNet và EfficientNet theo ý tưởng thiết kế"
  - "Giải thích vai trò của kết nối tắt, tích chập 1x1 và tích chập tách biệt theo chiều sâu"
  - "Tính kích thước đầu ra và số phép nhân của một số khối tích chập"
  - "Vận dụng học chuyển giao và tăng cường dữ liệu vào tình huống cụ thể"
prerequisites:
  - "Bài trước: Dùng CNN trong thực tế: chuyển giao và tăng cường dữ liệu"
assessment: true
---

# Ôn tập: Kiến trúc CNN

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các kiến trúc CNN và kỹ thuật thực hành của module vào một chỗ. Bạn kiểm tra xem mình có chọn và giải thích được một thiết kế mạng hay chưa.

## 1. Tổng quan

Module này đi qua các nghiên cứu điển hình. Đọc các mạng đã thành công giúp bạn có trực giác thiết kế và đọc được bài báo. Một kiến trúc tốt ở bài toán này thường dùng lại được cho bài toán khác. Ví dụ, mạng nhận diện mèo, chó, người có thể được điều chỉnh để nhận diện vật thể cho xe tự hành. Nhiều ý tưởng còn được mang sang xử lý ngôn ngữ, phát hiện gian lận, y tế và sinh học.

Nội dung gồm ba nhóm:

- Kiến trúc kinh điển và nâng cao: LeNet-5, AlexNet, VGG-16, ResNet, Inception.
- Kiến trúc tiết kiệm tài nguyên: MobileNet, EfficientNet.
- Thực hành: mã nguồn mở, học chuyển giao, tăng cường dữ liệu.

Bài ôn có bảng thuật ngữ, ba câu giải mẫu và đề kiểm tra.

## 2. Mục tiêu học tập

- [ ] So sánh được các kiến trúc trong module theo ý tưởng chính và quy mô.
- [ ] Giải thích được vì sao kết nối tắt và tích chập 1x1 có ích.
- [ ] Tính được số phép nhân của tích chập thường, nút cổ chai và tích chập tách biệt.
- [ ] Chọn được chiến lược học chuyển giao và phép tăng cường dữ liệu phù hợp.

## 3. Kiến thức cần chuẩn bị

Bạn cần nắm công thức kích thước đầu ra $\lfloor (n + 2p - f)/s \rfloor + 1$, pooling và cách một bộ lọc quét trên khối nhiều kênh. Nếu chưa chắc phần nào, hãy mở lại:

- [Kiến trúc kinh điển: LeNet, AlexNet, VGG](./01-kien-truc-kinh-dien-lenet-alexnet-vgg.md)
- [ResNet và tích chập 1x1](./02-resnet-va-tich-chap-1x1.md)
- [Mạng Inception](./03-mang-inception.md)
- [MobileNet và EfficientNet](./04-mobilenet-va-efficientnet.md)
- Bài ngay trước: [Dùng CNN trong thực tế: chuyển giao và tăng cường dữ liệu](./05-dung-cnn-trong-thuc-te-chuyen-giao-va-tang-cuong-du.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["LeNet, AlexNet, VGG"] --> B["ResNet với kết nối tắt"]
    A --> C["Tích chập 1x1"]
    C --> D["Inception"]
    C --> E["MobileNet"]
    B --> E
    E --> F["EfficientNet"]
    B --> G["Mô hình mã nguồn mở"]
    F --> G
    G --> H["Học chuyển giao"]
    H --> I["Tăng cường dữ liệu"]
```

Các mạng kinh điển cho thấy mạng càng lớn, càng sâu thì càng mạnh, nhưng cũng khó huấn luyện và tốn kém hơn. ResNet giải bài toán độ sâu. Tích chập 1x1 là công cụ chỉnh số kênh, được Inception và MobileNet khai thác để giảm phép tính. MobileNet v2 còn mượn kết nối tắt của ResNet, còn EfficientNet lo việc co giãn mạng theo thiết bị. Khi làm dự án thật, bạn thường lấy mô hình có sẵn, chuyển giao rồi tăng cường dữ liệu.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **LeNet-5** (mạng nhận dạng chữ số) | CNN đời đầu, công bố năm 1998, dùng average pooling và tanh/sigmoid | Ảnh 32×32×1, khoảng 60 nghìn tham số |
| **AlexNet** | Giống LeNet nhưng lớn hơn nhiều, thắng ImageNet 2012 | Khoảng 60 triệu tham số |
| **VGG-16** | 16 lớp có trọng số, chỉ dùng tích chập 3×3 same và max pooling 2×2 | Khoảng 138 triệu tham số |
| **ReLU** (hàm chỉnh lưu) | Hàm $\max(0, z)$, giúp học nhanh hơn tanh/sigmoid | Đầu vào âm cho ra 0 |
| **Local Response Normalization** (chuẩn hóa đáp ứng cục bộ) | Chuẩn hóa giữa các kênh lân cận, nay ít dùng | Có trong AlexNet |
| **vanishing / exploding gradient** (gradient biến mất / bùng nổ) | Gradient quá nhỏ hoặc quá lớn khi lan truyền ngược | Lớp đầu gần như không được cập nhật |
| **plain network** (mạng thường) | Mạng xếp lớp tuần tự, không có đường tắt | Quá sâu thì lỗi huấn luyện có thể tăng |
| **skip connection** (kết nối tắt) | Đưa đầu ra một lớp thẳng tới lớp sâu hơn | $a^{[l]}$ nhảy tới lớp $l+2$ |
| **residual block** (khối dư) | Vài lớp kèm kết nối tắt, cộng trước ReLU cuối | Khối cơ bản của **ResNet** |
| **identity function** (hàm đồng nhất) | Hàm trả lại đúng đầu vào | $a^{[l+2]} = a^{[l]}$ |
| **1×1 convolution** (tích chập 1x1, gắn với ý tưởng **Network in Network**) | Kết hợp các kênh tại từng vị trí, như một lớp kết nối đầy đủ nhỏ | 192 kênh còn 32 kênh |
| **Inception module** (mô-đun Inception) | Chạy song song 1×1, 3×3, 5×5, pooling rồi ghép kênh | 64 + 128 + 32 + 32 = 256 |
| **channel concatenation** (ghép theo kênh) | Xếp chồng các đầu ra cùng chiều cao và rộng | Đầu ra 28×28×256 |
| **bottleneck layer** (lớp nút cổ chai) | Lớp 1×1 giảm số kênh trước bộ lọc lớn | 192 xuống 16 rồi mới 5×5 |
| **side branch** (nhánh phụ) | Softmax phụ gắn ở lớp giữa, có tác dụng điều chuẩn | Giảm overfitting |
| **GoogLeNet** | Inception v1 của Google, tên gợi nhớ LeNet | Sau đó có v2, v3, v4, Inception-ResNet |
| **depthwise convolution** (tích chập theo chiều sâu) | Mỗi kênh có một bộ lọc riêng | 3 kênh cần 3 bộ lọc 3×3 |
| **pointwise convolution** (tích chập theo điểm) | Tích chập 1×1 trộn thông tin giữa các kênh | Đổi 3 kênh thành 5 kênh |
| **depthwise separable convolution** (tích chập tách biệt theo chiều sâu) | Depthwise rồi pointwise, thay cho tích chập thường | Nền tảng của **MobileNet** |
| **expansion / projection** (mở rộng / chiếu) | Tăng số kênh bằng 1×1 rồi thu lại cũng bằng 1×1 | MobileNet v2 mở rộng 6 lần |
| **EfficientNet** | Họ mạng co giãn theo tài nguyên, do Mingxing Tan và Quoc Le đề xuất | Điện thoại yếu dùng bản nhỏ |
| **compound scaling** (co giãn kết hợp) | Chỉnh đồng thời độ phân giải $r$, độ sâu $d$, độ rộng $w$ | Tăng cả ba theo một tỷ lệ |
| **open source** (mã nguồn mở) | Mã công khai, có giấy phép sử dụng | Kho ResNet trên GitHub, giấy phép MIT |
| **transfer learning** (học chuyển giao) | Dùng trọng số đã huấn luyện cho nhiệm vụ mới | Thay softmax 1000 lớp bằng 3 lớp |
| **freezing / fine-tuning** (đóng băng / tinh chỉnh) | Giữ nguyên trọng số, hoặc huấn luyện tiếp chúng | Chỉ học lớp cuối khi ít ảnh |
| **data augmentation** (tăng cường dữ liệu) | Tạo biến thể từ ảnh đã có | Lật ngang, cắt ngẫu nhiên |
| **rotation, shearing, local warping, scaling** | Xoay, làm xiên, biến dạng cục bộ, đổi tỷ lệ | Xoay ảnh một góc nhỏ |
| **color shifting / PCA color augmentation** | Đổi màu trực tiếp, hoặc đổi theo thành phần chính của màu | Cách PCA được nêu trong bài báo AlexNet |
| **ImageNet, MS COCO, Pascal VOC** | Các tập dữ liệu ảnh công khai phổ biến | ImageNet bản thi có 1000 lớp |
| **object detection** (phát hiện đối tượng) | Tìm đối tượng và vị trí bằng **bounding box** (hộp bao) | Khoanh vị trí con bò |
| **hand-engineering** (thiết kế thủ công) | Tự thiết kế đặc trưng, kiến trúc khi thiếu dữ liệu | Tùy chỉnh mạng theo kinh nghiệm |
| **ensembling / multi-crop** | Trung bình nhiều mô hình, hoặc nhiều vùng cắt khi kiểm tra | Hay dùng để đua **benchmark** (bộ chuẩn đánh giá) |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Trong khối dư, $a^{[l]}$ được cộng trước ReLU: $a^{[l+2]} = g(z^{[l+2]} + a^{[l]})$, không phải cộng sau ReLU.
> Để ảnh ngả vàng, cần tăng đỏ và xanh lá, giảm xanh dương. Giảm đỏ và tăng hai kênh kia sẽ cho màu xanh lơ.
> Với bộ lọc 3×3, tích chập tách biệt rẻ hơn tối đa gần 9 lần, chưa tới 10 lần.

## 6. Ví dụ minh họa

### Giải mẫu câu 5: mạng sâu hơn mà lỗi huấn luyện cao hơn

1. Dấu hiệu quan trọng là lỗi **trên tập huấn luyện** tăng.
2. Overfitting làm lỗi huấn luyện thấp còn lỗi kiểm thử cao, nên bị loại.
3. Thiếu dữ liệu kiểm thử hay ảnh đầu vào không làm mạng 56 lớp học kém hơn mạng 20 lớp trên cùng dữ liệu.
4. Còn lại là khó tối ưu. Về lý thuyết, 36 lớp thêm vào chỉ cần học hàm đồng nhất, nhưng mạng thường khó làm được điều đó.

### Giải mẫu câu 9: chi phí khi có nút cổ chai

Số phép nhân của một lớp bằng số giá trị đầu ra nhân số phép nhân để tạo ra một giá trị.

1. Lớp 1×1 cho đầu ra 14×14×8, mỗi giá trị tốn 64 phép: $14 \cdot 14 \cdot 8 \cdot 64 = 100352$.
2. Lớp 5×5 cho đầu ra 14×14×32, mỗi giá trị tốn $5 \cdot 5 \cdot 8 = 200$ phép: $14 \cdot 14 \cdot 32 \cdot 200 = 1254400$.
3. Tổng là 1.354.752. Đáp án 1.254.400 quên lớp 1×1. Đáp án 10.035.200 là tích chập 5×5 trực tiếp.

### Giải mẫu câu 10: tích chập tách biệt

1. Depthwise: $3 \cdot 3 \cdot 10 \cdot 10 \cdot 8 = 7200$.
2. Pointwise: $1 \cdot 1 \cdot 8 \cdot 10 \cdot 10 \cdot 16 = 12800$.
3. Tổng 20.000. Hai phương án 7.200 và 12.800 chỉ tính một bước, còn 115.200 là tích chập thường.
4. Kiểm tra bằng tỷ số: $20000/115200 \approx 0{,}174$, khớp với $1/n_c' + 1/f^2 = 1/16 + 1/9$.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| 16 lớp của VGG-16 và số lớp tích chập | 16 gồm 13 lớp tích chập và 3 lớp kết nối đầy đủ |
| Cộng ở ResNet và ghép ở Inception | Cộng từng phần tử giữ số kênh; ghép kênh làm số kênh tăng |
| Tích chập 1×1 và pooling | 1×1 đổi số kênh; pooling giảm cao, rộng và giữ số kênh |
| Depthwise và tích chập thường | Depthwise không trộn các kênh; việc đó do pointwise làm |
| Nút cổ chai Inception và khối của MobileNet v2 | Inception thu hẹp kênh trước; MobileNet v2 mở rộng trước rồi chiếu về |
| Đóng băng và tinh chỉnh | Đóng băng không cập nhật trọng số; tinh chỉnh có cập nhật |
| Tăng cường dữ liệu và thu thập dữ liệu | Tăng cường chỉ biến đổi ảnh đã có, không thay được dữ liệu mới đa dạng |

> [!WARNING] Kích thước khi cộng tắt
> Phép cộng trong khối dư đòi hỏi hai vế cùng kích thước. Nếu $a^{[l]}$ có 128 chiều còn $z^{[l+2]}$ có 256 chiều, hãy cộng $W_s a^{[l]}$. Ma trận $W_s$ có thể được học, hoặc cố định theo kiểu đệm số 0.

## 8. Câu hỏi ôn tập

### Câu 1

LeNet-5 nhận ảnh 32×32×1. Mạng dùng 6 bộ lọc 5×5 (stride 1, không padding), pooling 2×2 stride 2, rồi 16 bộ lọc 5×5 và pooling 2×2 stride 2. Khối đưa vào phần kết nối đầy đủ có kích thước nào?

A. 10×10×16  
B. 14×14×6  
C. 5×5×16  
D. 5×5×6  

**Đáp án:** C. **Giải thích:** Kích thước đi theo chuỗi 32, 28, 14, 10, 5 và lớp cuối có 16 kênh, tức 400 giá trị. A là trước lần pooling cuối, B là sau lần pooling đầu, D sai số kênh.

### Câu 2

Ảnh 227×227×3 đi qua lớp đầu của AlexNet gồm 96 bộ lọc 11×11, stride 4, không padding. Đầu ra có kích thước nào?

A. 55×55×96  
B. 57×57×96  
C. 55×55×3  
D. 27×27×96  

**Đáp án:** A. **Giải thích:** $(227 - 11)/4 + 1 = 55$, số kênh bằng số bộ lọc là 96. B tính sai công thức, C lấy số kênh đầu vào, D là kích thước sau max pooling.

### Câu 3

Những nhận định nào đúng về VGG-16? (chọn nhiều)

A. Các lớp tích chập dùng bộ lọc 3×3, stride 1, same padding  
B. Mạng có 16 lớp tích chập và thêm 3 lớp kết nối đầy đủ  
C. Số kênh tăng dần từ 64 lên 512 khi đi sâu vào mạng  
D. Mạng có ít tham số hơn AlexNet nhờ dùng bộ lọc nhỏ  

**Đáp án:** A, C. **Giải thích:** VGG-16 có thiết kế đồng nhất với bộ lọc 3×3 và số kênh tăng dần. B sai vì chỉ có 13 lớp tích chập. D sai vì VGG-16 có khoảng 138 triệu tham số, AlexNet khoảng 60 triệu.

### Câu 4

Trong một khối dư hai lớp với hàm kích hoạt $g$ là ReLU, biểu thức nào tính đúng $a^{[l+2]}$?

A. $a^{[l+2]} = g(z^{[l+2]}) \cdot a^{[l]}$  
B. $a^{[l+2]} = g(z^{[l+2]} + a^{[l]})$  
C. $a^{[l+2]} = g(z^{[l+2]} + W^{[l+2]})$  
D. $a^{[l+2]} = g(z^{[l+2]}) - a^{[l]}$  

**Đáp án:** B. **Giải thích:** Đầu vào của khối được cộng vào $z^{[l+2]}$ rồi mới qua ReLU. A nhân thay vì cộng, C cộng trọng số thay vì kích hoạt, D trừ đường tắt.

### Câu 5

Giả sử nhóm của An tăng một mạng thường từ 20 lớp lên 56 lớp. Trên cùng tập huấn luyện, mạng 56 lớp lại có lỗi huấn luyện cao hơn. Cách giải thích nào hợp lý nhất?

A. Mạng 56 lớp bị overfitting nên lỗi huấn luyện tăng lên  
B. Tập kiểm thử quá nhỏ nên lỗi huấn luyện bị đo sai  
C. Ảnh đầu vào có quá ít kênh cho một mạng nhiều lớp  
D. Mạng sâu hơn khó tối ưu hơn khi không có kết nối tắt  

**Đáp án:** D. **Giải thích:** Đây là khó khăn tối ưu của mạng thường rất sâu, và kết nối tắt giúp giảm nó. A sai vì overfitting không làm lỗi huấn luyện tăng. B sai vì lỗi huấn luyện không đo trên tập kiểm thử. C không giải thích được khác biệt khi dữ liệu giống nhau.

### Câu 6

Đúng hay sai: Trong khối dư dùng ReLU, nếu $a^{[l]}$ là đầu ra của ReLU và $W^{[l+2]}$, $b^{[l+2]}$ đều bằng 0 thì $a^{[l+2]} = a^{[l]}$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khi đó $z^{[l+2]} = 0$ nên $a^{[l+2]} = \text{ReLU}(a^{[l]})$. Vì $a^{[l]}$ không âm, kết quả bằng chính nó. Nhờ vậy khối dư dễ học hàm đồng nhất.

### Câu 7

Một lớp tích chập 1×1 nhận đầu vào 28×28×192 và có 32 bộ lọc, mỗi bộ lọc kèm một bias. Lớp này có bao nhiêu tham số?

A. 225  
B. 6.176  
C. 25.088  
D. 150.528  

**Đáp án:** B. **Giải thích:** Mỗi bộ lọc có 192 trọng số và 1 bias, nên có $32 \cdot 193 = 6176$ tham số. A là cộng số kênh với số bộ lọc và bias, C và D là số giá trị đầu ra và đầu vào.

### Câu 8

Một mô-đun Inception nhận đầu vào 28×28×192. Bốn nhánh cho ra lần lượt 96, 160, 48 và 48 kênh, đều cao và rộng 28×28. Đầu ra sau khi ghép có kích thước nào?

A. 28×28×544  
B. 112×112×352  
C. 28×28×352  
D. 28×28×160  

**Đáp án:** C. **Giải thích:** Ghép theo kênh nên $96 + 160 + 48 + 48 = 352$, chiều cao và rộng giữ nguyên. A cộng thêm 192 kênh đầu vào, B phóng to không gian, D chỉ lấy nhánh lớn nhất.

### Câu 9

Đầu vào 14×14×64 đi qua lớp 1×1 có 8 bộ lọc, rồi lớp 5×5 same có 32 bộ lọc. Bỏ qua bias, tổng số phép nhân là bao nhiêu?

A. 1.254.400  
B. 1.354.752  
C. 10.035.200  
D. 10.135.552  

**Đáp án:** B. **Giải thích:** Lớp 1×1 tốn 100.352 phép, lớp 5×5 tốn 1.254.400 phép, tổng 1.354.752. A thiếu lớp 1×1, C là tích chập 5×5 trực tiếp, D cộng nhầm lớp 1×1 vào cách trực tiếp.

### Câu 10

Đầu ra cần có kích thước 10×10×16, đầu vào có 8 kênh. Dùng tích chập tách biệt theo chiều sâu với bộ lọc depthwise 3×3, bỏ qua bias. Tổng số phép nhân là bao nhiêu?

A. 7.200  
B. 12.800  
C. 115.200  
D. 20.000  

**Đáp án:** D. **Giải thích:** Depthwise tốn 7.200 phép và pointwise tốn 12.800 phép. A và B chỉ tính một bước, C là chi phí tích chập thường.

### Câu 11

Khối của MobileNet v2 có những thành phần hoặc đặc điểm nào? (chọn nhiều)

A. Lớp 1×1 mở rộng số kênh trước bước depthwise  
B. Kết nối dư khi đầu vào và đầu ra của khối cùng kích thước  
C. Một lớp 5×5 thường thay thế cho bước depthwise  
D. Lớp 1×1 chiếu số kênh xuống sau bước depthwise  

**Đáp án:** A, B, D. **Giải thích:** Khối gồm mở rộng, depthwise, chiếu và kết nối dư. C sai vì MobileNet v2 vẫn dùng depthwise để tiết kiệm phép tính.

### Câu 12

Giả sử Bình cần phân loại ảnh thành ba lớp: mèo Tigger, mèo Misty, không phải cả hai. Bình chỉ có ít ảnh và có sẵn một mạng đã huấn luyện trên ImageNet. Cách bắt đầu nào phù hợp nhất?

A. Thay softmax bằng 3 đầu ra, đóng băng phần còn lại  
B. Giữ softmax 1000 đầu ra và chỉ đổi tên ba lớp trong đó  
C. Khởi tạo ngẫu nhiên toàn mạng rồi huấn luyện lại từ đầu  
D. Đóng băng lớp softmax mới và huấn luyện các lớp đầu  

**Đáp án:** A. **Giải thích:** Dữ liệu ít nên chỉ học lớp cuối mới. B không tạo đúng ba lớp cần phân biệt. C bỏ phí trọng số có sẵn và dễ overfitting. D làm ngược, vì lớp mới chưa được học.

### Câu 13

Đúng hay sai: Đặc trưng đã tính sẵn và lưu ra đĩa vẫn dùng được nguyên vẹn khi ta tiếp tục cập nhật trọng số của các lớp tạo ra chúng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trọng số đổi thì đặc trưng của cùng một ảnh cũng đổi. Cách lưu sẵn chỉ đúng với các lớp đã đóng băng.

### Câu 14

Giả sử một công ty huấn luyện mạng đọc số nhà từ ảnh chụp. Phép tăng cường nào dễ làm sai nhãn nhất?

A. Tăng nhẹ độ sáng của toàn bộ ảnh  
B. Cắt bớt một viền nhỏ quanh các chữ số  
C. Xoay ảnh một góc nhỏ quanh tâm ảnh  
D. Lật ảnh theo chiều ngang  

**Đáp án:** D. **Giải thích:** Lật ngang làm chữ số bị ngược và đảo thứ tự. A, B, C ở mức nhẹ vẫn giữ được nội dung số.

### Câu 15

Giả sử một ứng dụng nhận diện ảnh phải chạy trên nhiều dòng điện thoại mạnh yếu khác nhau. Cách làm nào đúng tinh thần của EfficientNet?

A. Dùng một mạng lớn nhất cho mọi máy để giữ độ chính xác  
B. Chỉ giảm độ phân giải ảnh, không bao giờ đổi độ sâu hay rộng  
C. Co giãn đồng thời độ phân giải, độ sâu, độ rộng theo từng máy  
D. Thay mọi tích chập bằng pooling trên những máy yếu  

**Đáp án:** C. **Giải thích:** Compound scaling tìm tỷ lệ phù hợp giữa $r$, $d$, $w$ trong giới hạn tài nguyên. A bỏ qua giới hạn của máy yếu, B chỉ dùng một trong ba hướng, D làm mất khả năng học đặc trưng.

### Câu 16

Vì sao bài toán có ít dữ liệu, chẳng hạn phát hiện đối tượng, thường cần nhiều hand-engineering hơn? Nêu một cách khác để bù việc thiếu dữ liệu.

**Đáp án:** Dữ liệu không đủ để mạng tự học mọi đặc trưng, nên người làm phải đưa thêm hiểu biết vào qua thiết kế đặc trưng, kiến trúc và siêu tham số. Có thể bù bằng học chuyển giao từ mô hình đã huấn luyện trên tập lớn, hoặc tăng cường dữ liệu.

> [!TIP] Tự chấm
> Sai câu 1, 2, 7 đến 10 thì luyện lại phép tính kích thước và chi phí. Sai câu 12 đến 15 thì xem lại phần thực hành.

## 9. Tóm tắt kiến thức

- LeNet-5, AlexNet, VGG-16 cho thấy mạng lớn và sâu dần; VGG-16 đồng nhất nhưng rất nặng.
- Kết nối tắt giúp huấn luyện mạng rất sâu, ví dụ ResNet 152 lớp.
- Tích chập 1×1 chỉnh số kênh và thêm phi tuyến; nút cổ chai trong ví dụ Inception giảm khoảng 120 triệu phép nhân còn 12,4 triệu.
- MobileNet dùng depthwise và pointwise; v1 lặp khối 13 lần, v2 thêm mở rộng, kết nối dư và lặp 17 lần.
- EfficientNet co giãn đồng thời độ phân giải, độ sâu, độ rộng.
- Nên bắt đầu từ mã nguồn mở và trọng số có sẵn, vì tái tạo mô hình chỉ từ bài báo rất khó. Càng nhiều dữ liệu, càng có thể mở đóng băng nhiều lớp.
- Ensembling và multi-crop giúp tăng điểm benchmark (ensembling khoảng 1–2% theo tài liệu khóa học) nhưng tốn tài nguyên khi triển khai.

## 10. Bài học tiếp theo

Bạn đã biết cách phân loại một ảnh. Bài kế tiếp trả lời thêm câu hỏi đối tượng nằm ở đâu: [Định vị đối tượng và phát hiện mốc](../03-phat-hien-doi-tuong/01-dinh-vi-doi-tuong-va-phat-hien-moc.md).
