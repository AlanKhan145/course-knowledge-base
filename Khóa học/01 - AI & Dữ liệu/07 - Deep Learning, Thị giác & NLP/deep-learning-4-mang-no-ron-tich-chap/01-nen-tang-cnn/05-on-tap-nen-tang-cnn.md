---
id: "dl4--05"
title: "Ôn tập: Nền tảng CNN"
description: "Hệ thống lại nền tảng CNN, tính được kích thước đầu ra và số tham số, và tự kiểm tra bằng bộ câu hỏi có giải thích."
order: 5
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "convolution", "pooling", "on-tap"]
objectives:
  - "Giải thích phép tích chập và cách bộ lọc phát hiện đặc trưng"
  - "Tính kích thước đầu ra khi có padding, stride và nhiều kênh"
  - "Tính số tham số của lớp tích chập và lớp kết nối đầy đủ"
  - "So sánh lớp tích chập, lớp pooling và lớp kết nối đầy đủ"
prerequisites:
  - "Bài trước: Một CNN đơn giản, pooling và lý do dùng tích chập"
assessment: true
---

# Ôn tập: Nền tảng CNN

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý chính về mạng nơ-ron tích chập thành bảng thuật ngữ, ví dụ giải mẫu và đề tự kiểm tra. Nắm chắc kích thước và số tham số ở đây, bạn sẽ đọc được các kiến trúc lớn hơn.

## 1. Tổng quan

**Computer vision** (thị giác máy tính) giúp máy tính hiểu ảnh và video. Các bài toán tiêu biểu là **image classification** (phân loại ảnh: có mèo hay không), **object detection** (phát hiện đối tượng: ô tô nằm ở đâu) và **neural style transfer** (chuyển phong cách: giữ nội dung ảnh này, vẽ theo phong cách ảnh kia).

Khó khăn chính là đầu vào rất lớn. Ảnh màu 1000×1000 có 3 triệu giá trị, nên nối đầy đủ sẽ sinh ra quá nhiều tham số. Module này giải quyết bằng phép tích chập, sau đó ghép padding, stride, pooling và lớp kết nối đầy đủ thành một mạng hoàn chỉnh. Bài ôn giúp bạn kiểm tra xem mình có tự tính được các con số đó không.

## 2. Mục tiêu học tập

- [ ] Giải thích được vì sao một bộ lọc nhỏ phát hiện được cạnh và các đặc trưng khác.
- [ ] Tính được kích thước đầu ra của lớp tích chập và lớp pooling.
- [ ] Đếm được tham số của một lớp tích chập và một lớp kết nối đầy đủ.
- [ ] Nêu được hai lý do khiến tích chập cần ít tham số.

## 3. Kiến thức cần chuẩn bị

Nếu mục nào còn lơ mơ, hãy xem lại trước khi làm đề:

- [Thị giác máy tính và phát hiện biên](./01-thi-giac-may-tinh-va-phat-hien-bien.md)
- [Padding và stride](./02-padding-va-stride.md)
- [Tích chập trên khối 3D và một lớp CNN](./03-tich-chap-tren-khoi-3d-va-mot-lop-cnn.md)
- Bài ngay trước: [Một CNN đơn giản, pooling và lý do dùng tích chập](./04-mot-cnn-don-gian-pooling-va-ly-do-dung-tich-chap.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Ảnh đầu vào"] --> B["Tích chập với bộ lọc"]
    C["Padding và stride"] --> B
    B --> D["Cộng bias và ReLU"]
    D --> E["Pooling"]
    E --> F["Làm phẳng"]
    F --> G["Lớp kết nối đầy đủ"]
    G --> H["Sigmoid hoặc softmax"]
    I["Chia sẻ tham số và kết nối thưa"] --> B
```

Ảnh đi qua các bộ lọc để tạo bản đồ đặc trưng, còn padding và stride quyết định kích thước của bản đồ đó. Bias và hàm kích hoạt hoàn tất một lớp tích chập, pooling thu nhỏ kết quả. Sau vài nhóm như vậy, mạng làm phẳng khối đặc trưng và đưa vào lớp kết nối đầy đủ để dự đoán. Toàn bộ trọng số và bias được học bằng lan truyền ngược cùng gradient descent, Momentum, RMSProp hoặc Adam.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Convolution** (tích chập) | Trượt bộ lọc trên đầu vào, tại mỗi vị trí nhân từng phần tử rồi cộng lại | Ảnh 6×6 qua bộ lọc 3×3 ra 4×4 |
| **Filter / kernel** (bộ lọc) | Khối số nhỏ để dò một đặc trưng, các giá trị được học | Bộ lọc dò cạnh dọc |
| **Edge detection** (phát hiện cạnh) | Tìm nơi độ sáng đổi mạnh; dấu của kết quả cho biết chiều đổi | Sáng sang tối ra số dương |
| **Sobel, Scharr** | Hai bộ lọc cạnh thiết kế tay, nhấn mạnh hàng hoặc cột giữa | Sobel dùng 1, 2, 1; Scharr dùng 3, 10, 3 |
| **Cross-correlation** (tương quan chéo) | Nhân và cộng mà không lật bộ lọc; học sâu vẫn gọi là tích chập | Phép tính trong lớp Conv |
| **Padding** (đệm) | Thêm viền pixel quanh đầu vào trước khi tích chập | $p = 1$ biến 6×6 thành 8×8 |
| **Valid convolution** | Tích chập không đệm, $p = 0$ | 6×6 ra 4×4 với $f = 3$ |
| **Same convolution** | Đệm để đầu ra bằng đầu vào; khi $s = 1$ thì $p = (f-1)/2$ | $f = 5$ cần $p = 2$ |
| **Stride** (bước nhảy) | Số ô bộ lọc dịch mỗi lần | 7×7, $f = 3$, $s = 2$ ra 3×3 |
| **Channel** (kênh) | Số lớp dữ liệu của một khối; bộ lọc phải có cùng số kênh với đầu vào | Ảnh RGB có 3 kênh, ảnh xám có 1 |
| **Depth** (độ sâu) | Có khi chỉ số kênh, có khi chỉ số lớp của mạng | Cần đọc theo ngữ cảnh |
| **Bias** (độ chệch) | Một số thực cộng vào toàn bộ đầu ra của mỗi bộ lọc | 10 bộ lọc có 10 bias |
| **ReLU** | Hàm kích hoạt $\max(0, z)$, tạo tính phi tuyến | $-30$ thành $0$ |
| **Convolutional layer** (lớp tích chập) | Tích chập, cộng bias, áp dụng hàm kích hoạt, xếp chồng kết quả | 2 bộ lọc ra 2 kênh |
| **Pooling layer** (lớp gộp) | Tóm tắt từng vùng trên từng kênh, không có tham số học | $f = 2$, $s = 2$ giảm nửa cạnh |
| **Max / average pooling** | Lấy giá trị lớn nhất hoặc trung bình của vùng | Max pooling phổ biến hơn |
| **Fully connected layer** (lớp kết nối đầy đủ) | Mỗi đầu ra nối với mọi đầu vào | 400 đầu vào sang 120 nơ-ron |
| **Flatten** (làm phẳng) | Duỗi khối 3D thành vector | 7×7×40 thành 1960 phần tử |
| **Parameter sharing** (chia sẻ tham số) | Một bộ lọc dùng lại ở mọi vị trí | Dò cạnh dọc khắp ảnh |
| **Sparsity of connections** (kết nối thưa) | Mỗi đầu ra chỉ phụ thuộc một vùng nhỏ của đầu vào | Bộ lọc 3×3 trên ảnh xám nhìn 9 pixel |
| **Hyperparameter** (siêu tham số) | Giá trị do người thiết kế chọn, không học bằng gradient | $f$, $s$, $p$, số bộ lọc |

Ba công thức cần thuộc cho lớp $l$. Chiều cao đầu ra (chiều rộng tính tương tự, pooling cũng dùng công thức này):

$$n_H^{[l]} = \left\lfloor \frac{n_H^{[l-1]} + 2p^{[l]} - f^{[l]}}{s^{[l]}} \right\rfloor + 1$$

Số kênh đầu ra $n_C^{[l]}$ của lớp tích chập bằng số bộ lọc. Số tham số của lớp tích chập:

$$\left(f^{[l]} \times f^{[l]} \times n_C^{[l-1]} + 1\right) \times n_C^{[l]}$$

## 6. Ví dụ minh họa

### Giải mẫu câu 1 và câu 2: chiều của cạnh

Bộ dò cạnh dọc phải so cột trái với cột phải, nên có dạng ba hàng giống nhau $[1, 0, -1]$. Phương án có hàng trên là 1, hàng dưới là $-1$ so trên với dưới, tức dò cạnh ngang. Phương án toàn số 1 chỉ cộng độ sáng. Phương án có số 8 ở giữa phản ứng với điểm khác biệt theo mọi phía, không riêng cạnh dọc.

Áp vào vùng có mỗi hàng là $[10, 10, 0]$: mỗi hàng cho $10 \cdot 1 + 10 \cdot 0 + 0 \cdot (-1) = 10$, ba hàng cho 30.

### Giải mẫu câu 3: phép làm tròn xuống

1. Thay số: $(32 + 0 - 5)/2 = 13{,}5$.
2. Làm tròn xuống được 13. Phần lẻ nghĩa là bộ lọc không còn đủ chỗ cho bước cuối.
3. Cộng 1 được 14.

Đáp án 13 là do quên cộng 1. Đáp án 28 là do bỏ qua stride. Đáp án 16 là do chia đôi 32 mà không trừ kích thước bộ lọc.

### Giải mẫu câu 5: đếm tham số

1. Một bộ lọc phủ đủ 3 kênh: $5 \times 5 \times 3 = 75$ trọng số.
2. Thêm 1 bias được 76.
3. Nhân 16 bộ lọc được 1216.

Kích thước 64×64 không xuất hiện trong phép tính. Đáp án 416 quên nhân số kênh, còn 1200 quên bias.

Bạn có thể tự kiểm tra các bài tính bằng hai hàm sau:

```python
def output_size(n, f, p=0, s=1):
    return (n + 2 * p - f) // s + 1

def conv_params(f, channels_in, filters):
    return (f * f * channels_in + 1) * filters

print(output_size(32, f=5, s=2))
print(conv_params(5, channels_in=3, filters=16))
```

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Valid và same | Valid không đệm nên ảnh nhỏ đi; same đệm để giữ kích thước |
| Padding và stride | Padding thêm viền; stride đổi khoảng cách giữa các lần đặt bộ lọc |
| Số kênh bộ lọc và số bộ lọc | Số kênh bộ lọc theo đầu vào; số bộ lọc quyết định số kênh đầu ra |
| Lớp conv và lớp pooling | Conv có trọng số và trộn các kênh; pooling không học và xử lý từng kênh |
| Tham số và siêu tham số | Tham số là $W$, $b$ được học; siêu tham số được chọn trước |

Hai điểm yếu của valid convolution cũng hay bị nhớ thiếu: ảnh co dần qua mỗi lớp, và pixel ở rìa được dùng ít hơn pixel ở giữa. Bộ lọc thường có cạnh lẻ để đệm đối xứng và có ô trung tâm.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Ma trận có các hàng (1,1,1), (0,0,0), (-1,-1,-1) dò cạnh ngang, không phải cạnh dọc. Bộ dò cạnh dọc là ma trận chuyển vị của nó. Sobel và Scharr cũng theo quy tắc này.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Lớp gồm 6 bộ lọc 5×5 trên ảnh 32×32×3 có $(5 \times 5 \times 3 + 1) \times 6 = 456$ tham số, không phải 156. Lớp kết nối đầy đủ nối 3072 đầu vào với 4704 đầu ra vẫn lớn hơn rất nhiều, khoảng 14 triệu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Trong mạng ví dụ nhận chữ số, lớp tích chập thứ hai cần 16 bộ lọc: 14×14×6 thành 10×10×16, pooling còn 5×5×16, tức 400 giá trị, rồi qua các lớp 120, 84 và 10. Không có lớp tích chập thứ ba cho ra 10×10 từ khối 5×5.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Riêng tích chập có tính **translation equivariance** (đẳng biến tịnh tiến): vật dịch đi thì bản đồ đặc trưng dịch theo, nếu bỏ qua hiệu ứng ở biên và stride. Tính bất biến, tức dự đoán gần như không đổi, chỉ đạt được một cách xấp xỉ nhờ pooling, các lớp phía sau và dữ liệu huấn luyện.

## 8. Câu hỏi ôn tập

### Câu 1

Bộ lọc 3×3 nào dùng để phát hiện cạnh dọc?

A. Ba hàng lần lượt là (1, 1, 1), (0, 0, 0), (-1, -1, -1)  
B. Ba hàng lần lượt là (1, 1, 1), (1, 1, 1), (1, 1, 1)  
C. Ba hàng đều là (1, 0, -1)  
D. Ba hàng lần lượt là (-1, -1, -1), (-1, 8, -1), (-1, -1, -1)  

**Đáp án:** C. **Giải thích:** C lấy cột trái trừ cột phải nên phản ứng với cạnh dọc. A dò cạnh ngang. B chỉ cộng độ sáng trong vùng. D làm nổi chi tiết khác biệt theo mọi hướng, không chuyên cho cạnh dọc.

### Câu 2

Một vùng ảnh 3×3 có cả ba hàng là (10, 10, 0). Bộ lọc 3×3 có cả ba hàng là (1, 0, -1). Giá trị đầu ra tại vị trí này là bao nhiêu?

A. -30  
B. 30  
C. 0  
D. 60  

**Đáp án:** B. **Giải thích:** Mỗi hàng cho 10, ba hàng cho 30. Giá trị -30 xuất hiện khi vùng tối ở trái và vùng sáng ở phải. Giá trị 0 ứng với vùng đồng màu. Giá trị 60 là do cộng cả cột giữa vào thay vì nhân với 0.

### Câu 3

Ảnh 32×32 đi qua bộ lọc 5×5 với stride 2 và không padding. Cạnh của đầu ra là bao nhiêu?

A. 13  
B. 16  
C. 28  
D. 14  

**Đáp án:** D. **Giải thích:** $\lfloor (32-5)/2 \rfloor + 1 = 14$. A quên cộng 1. B chỉ chia đôi cạnh ảnh. C là kết quả khi stride bằng 1.

### Câu 4

Với stride 1 và bộ lọc 7×7, cần padding bao nhiêu để đầu ra cùng kích thước với đầu vào?

A. 3  
B. 1  
C. 6  
D. 7  

**Đáp án:** A. **Giải thích:** $p = (7-1)/2 = 3$. Giá trị 1 chỉ đủ cho bộ lọc 3×3. Giá trị 6 là tổng số pixel thêm trên một chiều, trong khi $p$ tính cho mỗi phía. Giá trị 7 làm đầu ra lớn hơn đầu vào.

### Câu 5

Đầu vào có kích thước 64×64×3. Một lớp tích chập dùng 16 bộ lọc cạnh 5×5, mỗi bộ lọc có một bias. Lớp này có bao nhiêu tham số?

A. 416  
B. 1200  
C. 1216  
D. 65552  

**Đáp án:** C. **Giải thích:** $(5 \times 5 \times 3 + 1) \times 16 = 1216$. A quên nhân 3 kênh. B quên 16 bias. D đưa kích thước ảnh vào phép đếm, trong khi tham số của lớp tích chập không phụ thuộc cạnh ảnh.

### Câu 6

Đầu vào là khối 28×28×8. Lớp tích chập dùng 32 bộ lọc 3×3, padding 1, stride 1. Mỗi bộ lọc và khối đầu ra có kích thước nào?

A. Bộ lọc 3×3×32, đầu ra 28×28×8  
B. Bộ lọc 3×3×8, đầu ra 28×28×32  
C. Bộ lọc 3×3×3, đầu ra 26×26×32  
D. Bộ lọc 3×3×8, đầu ra 26×26×8  

**Đáp án:** B. **Giải thích:** Số kênh bộ lọc bằng 8 kênh đầu vào, số kênh đầu ra bằng 32 bộ lọc, và padding 1 giữ cạnh 28. A đảo hai con số kênh. C giả định đầu vào là ảnh RGB và quên padding. D quên padding và lấy sai số kênh đầu ra.

### Câu 7

Phát biểu nào đúng về max pooling? (chọn nhiều)

A. Không có trọng số cần học  
B. Trộn các kênh đầu vào thành một kênh duy nhất  
C. Giữ nguyên số kênh của đầu vào  
D. Lấy trung bình các giá trị trong mỗi vùng  

**Đáp án:** A, C. **Giải thích:** Max pooling chỉ có siêu tham số và được áp dụng độc lập trên từng kênh. B sai vì các kênh không bị trộn. D mô tả average pooling.

### Câu 8

Ma trận 4×4 có bốn hàng lần lượt là (2, 8, 1, 4), (5, 3, 7, 0), (6, 1, 2, 9), (4, 2, 3, 5). Max pooling với $f = 2$, $s = 2$ cho kết quả nào?

A. Hàng trên (8, 4), hàng dưới (6, 5)  
B. Hàng trên (5, 7), hàng dưới (6, 9)  
C. Hàng trên (4.5, 3), hàng dưới (3.25, 4.75)  
D. Hàng trên (8, 7), hàng dưới (6, 9)  

**Đáp án:** D. **Giải thích:** Giá trị lớn nhất của bốn vùng 2×2 là 8, 7, 6 và 9. A và B bỏ sót giá trị lớn nhất ở một số vùng. C là kết quả của average pooling.

### Câu 9

Đúng hay sai: Số tham số của một lớp tích chập không đổi khi tăng chiều cao và chiều rộng ảnh đầu vào, nếu giữ nguyên bộ lọc và số kênh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tham số chỉ phụ thuộc kích thước bộ lọc, số kênh đầu vào và số bộ lọc. Ảnh lớn hơn làm tăng số phép tính và kích thước đầu ra, không thêm trọng số.

### Câu 10

Đúng hay sai: Lớp tích chập trong học sâu thường lật bộ lọc theo cả hai chiều trước khi nhân và cộng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bước lật thuộc định nghĩa tích chập trong toán học và xử lý tín hiệu. Học sâu bỏ bước này, thực chất tính tương quan chéo, vì bộ lọc được học nên mạng có thể tự học dạng cần thiết.

### Câu 11

Những đặc điểm nào giúp lớp tích chập cần ít tham số hơn lớp kết nối đầy đủ? (chọn nhiều)

A. Dùng hàm kích hoạt ReLU sau phép nhân và cộng  
B. Một bộ lọc được dùng lại ở nhiều vị trí  
C. Xếp chồng đầu ra của các bộ lọc thành khối 3D  
D. Mỗi đầu ra chỉ nối với một vùng nhỏ của đầu vào  

**Đáp án:** B, D. **Giải thích:** B là chia sẻ tham số, D là kết nối thưa. ReLU tạo phi tuyến và không làm giảm số tham số. Xếp chồng chỉ là cách tổ chức đầu ra.

### Câu 12

Giả sử An xây mạng nhiều lớp tích chập 3×3, stride 1, không padding. Đặc trưng co lại quá nhanh và pixel ở rìa ít được dùng. An nên sửa thế nào?

A. Dùng same convolution với padding 1  
B. Tăng stride của mọi lớp tích chập lên 2  
C. Thêm một lớp max pooling sau mỗi lớp tích chập  
D. Tăng gấp đôi số bộ lọc ở mỗi lớp tích chập  

**Đáp án:** A. **Giải thích:** Padding 1 giữ nguyên cạnh và cho pixel rìa tham gia nhiều phép tính hơn. Tăng stride hoặc thêm pooling làm khối co nhanh hơn. Thêm bộ lọc chỉ đổi số kênh.

### Câu 13

Giả sử Bình cần đánh dấu mọi cạnh dọc mạnh trong ảnh, không phân biệt cạnh sáng sang tối hay tối sang sáng. Sau khi áp bộ lọc cạnh dọc, Bình nên làm gì?

A. Áp ReLU để giữ lại các giá trị dương  
B. Cộng mọi giá trị đầu ra thành một số  
C. Lấy giá trị tuyệt đối của đầu ra  
D. Áp max pooling trực tiếp lên đầu ra  

**Đáp án:** C. **Giải thích:** Giá trị tuyệt đối bỏ dấu nên giữ cả hai chiều cạnh. ReLU xóa các cạnh cho giá trị âm. Cộng toàn bộ làm mất vị trí và các dấu triệt tiêu nhau. Max pooling ưu tiên giá trị dương hơn giá trị âm có độ lớn cao.

### Câu 14

Khối đặc trưng 7×7×40 được làm phẳng rồi nối vào một nơ-ron đầu ra có bias để phân loại mèo hay không mèo. Lớp đầu ra có bao nhiêu tham số?

A. 1960  
B. 1961  
C. 50  
D. 2000  

**Đáp án:** B. **Giải thích:** Làm phẳng được $7 \times 7 \times 40 = 1960$ giá trị, mỗi giá trị một trọng số, cộng 1 bias. A quên bias. C chỉ đếm 7×7 và một bias. D cộng thêm 40 bias như thể đây là lớp tích chập.

### Câu 15

Vì sao nên để mạng tự học giá trị bộ lọc thay vì chỉ dùng Sobel hoặc Scharr?

**Đáp án:** Không có bộ lọc thiết kế tay nào tốt nhất cho mọi dữ liệu. Khi coi các giá trị là tham số và tối ưu bằng lan truyền ngược, mạng tìm được bộ lọc hợp với bài toán, kể cả cạnh chéo và các đặc trưng khó mô tả bằng tay.

### Câu 16

Một bộ lọc 3×3×3 cần làm gì để chỉ dò cạnh trên kênh đỏ của ảnh RGB, và làm gì để dò cạnh trên cả ba kênh?

**Đáp án:** Để chỉ dò kênh đỏ, đặt mẫu cạnh ở lát đỏ và đặt toàn số 0 ở hai lát còn lại. Để dùng cả ba kênh, đặt cùng mẫu cạnh ở ba lát.

## 9. Tóm tắt kiến thức

- Tích chập trượt một bộ lọc nhỏ, nhân từng phần tử và cộng lại để tạo bản đồ đặc trưng.
- Padding giữ kích thước và thông tin ở rìa; stride lớn hơn 1 thu nhỏ đầu ra.
- Bộ lọc có cùng số kênh với đầu vào; số bộ lọc bằng số kênh đầu ra.
- Một lớp CNN gồm tích chập, cộng bias, hàm kích hoạt; số tham số không phụ thuộc cạnh ảnh.
- Pooling không có tham số học, xử lý từng kênh, thường dùng $f = 2$, $s = 2$.
- Mạng điển hình lặp các nhóm conv và pooling, rồi làm phẳng và nối vào lớp kết nối đầy đủ; cạnh giảm dần còn số kênh tăng dần.
- Chia sẻ tham số và kết nối thưa giúp giảm tham số và giảm nguy cơ overfitting. Khi chọn siêu tham số, nên bắt đầu từ kiến trúc đã hiệu quả trên bài toán tương tự.

## 10. Bài học tiếp theo

Tiếp theo là [Kiến trúc kinh điển: LeNet, AlexNet, VGG](../02-kien-truc/01-kien-truc-kinh-dien-lenet-alexnet-vgg.md), nơi các khối bạn vừa ôn được ghép thành những mạng cụ thể.
