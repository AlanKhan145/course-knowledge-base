---
id: "ibm-cv--08"
title: "Biến đổi hình học: co giãn, tịnh tiến, xoay"
description: "Giải thích và vận dụng phép co giãn, tịnh tiến, xoay cùng nội suy bằng Pillow và OpenCV."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "opencv", "pillow", "bien-doi-hinh-hoc"]
objectives:
  - "Giải thích hệ tọa độ ảnh và phép biến đổi affine."
  - "So sánh co giãn, tịnh tiến và xoay theo tọa độ, kích thước đầu ra."
  - "Vận dụng resize, rotate, getRotationMatrix2D và warpAffine."
  - "Nhận biết vai trò của nội suy và vùng ảnh ngoài khung."
prerequisites:
  - "Histogram, biến đổi cường độ và ngưỡng hóa"
assessment: true
---

# Biến đổi hình học: co giãn, tịnh tiến, xoay
> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách thay đổi vị trí và kích thước ảnh bằng cách ánh xạ tọa độ điểm ảnh. Hiểu chiều ánh xạ, nội suy và kích thước khung đầu ra giúp bạn dùng Pillow và OpenCV đúng mục đích.

## 1. Tổng quan
Ảnh số có thể xem như một hàm nhận tọa độ và trả về giá trị điểm ảnh; ảnh màu trả về nhiều giá trị kênh tại mỗi tọa độ. Biến đổi hình học thay đổi vị trí hoặc hình dạng biểu kiến của ảnh bằng cách thay đổi quan hệ giữa các tọa độ. Co giãn đổi kích thước, tịnh tiến dịch chuyển, còn xoay quay quanh một tâm. Đây là bước xử lý cơ bản trong OpenCV và Pillow, sau phần histogram và trước các phép lọc không gian.

## 2. Mục tiêu học tập
- [ ] Giải thích hệ tọa độ ảnh và phép biến đổi affine.
- [ ] So sánh co giãn, tịnh tiến và xoay theo tọa độ, kích thước đầu ra.
- [ ] Vận dụng resize, rotate, getRotationMatrix2D và warpAffine.
- [ ] Nhận biết vai trò của nội suy và vùng ảnh ngoài khung.

## 3. Kiến thức cần chuẩn bị
Bài trước: [Histogram, biến đổi cường độ và ngưỡng hóa](./03-histogram-bien-doi-cuong-do-va-nguong-hoa.md). Hãy nhớ ảnh số lưu mẫu tại những vị trí rời rạc, và ảnh màu thường có nhiều kênh được xử lý đồng thời. Tọa độ ảnh thường viết theo thứ tự $(x,y)$ khi mô tả điểm: $x$ là cột, $y$ là hàng. Trong mảng NumPy, truy cập lại theo thứ tự `[y, x]`.

## 4. Thử đoán trước
1. Nếu nhân tọa độ ngang với 2, một vật thể sẽ thay đổi ra sao?
2. Khi dịch ảnh sang phải, vùng nào có thể không còn dữ liệu ảnh gốc?
3. Vì sao xoay ảnh có thể tạo ra pixel không nằm đúng vị trí nguyên?

## 5. Kiến thức cốt lõi

### 5.1. Hệ tọa độ và ánh xạ
**Biến đổi hình học** là phép đổi vị trí hoặc hình dạng ảnh thông qua tọa độ điểm ảnh. Trục $x$ chạy ngang từ trái sang phải; trục $y$ chạy dọc từ trên xuống dưới. Dù ta có thể tính tọa độ thực như $(2.4, 3.1)$, ảnh số chỉ lưu mẫu trên lưới nguyên như $(0,0)$, $(1,1)$. Với ảnh nhiều kênh, nếu không chỉ định khác, cùng một phép ánh xạ áp dụng lên mọi kênh.

Có thể mô tả ảnh đầu ra $g$ bằng cách lấy giá trị từ ảnh đầu vào $f$. Tuy nhiên, cần phân biệt ánh xạ điểm đầu vào đi tới đâu với ánh xạ ngược từ mỗi pixel đầu ra về nơi lấy mẫu trong ảnh đầu vào. Thư viện thường dùng cách thứ hai để tránh bỏ trống pixel đầu ra.

### 5.2. Ba phép biến đổi thường gặp
**Co giãn** thay đổi kích thước theo chiều ngang, chiều dọc hoặc cả hai. **Tịnh tiến** cộng độ dịch vào tọa độ. **Xoay** quay quanh một tâm xác định; góc dương thường được mô tả ngược chiều kim đồng hồ trong hệ tọa độ toán học. Do trục $y$ của ảnh hướng xuống, dấu và hướng hiển thị có thể khác trực giác trên mặt phẳng toán học; hãy kiểm tra quy ước của API đang dùng.

### 5.3. Phép affine và ma trận
**Biến đổi affine** kết hợp biến đổi tuyến tính (như co giãn, xoay, xiên) với tịnh tiến, đồng thời giữ các đường thẳng và tính song song. Dạng ma trận 2×3 thường dùng là:

$$\begin{bmatrix}x'\\y'\end{bmatrix}=\begin{bmatrix}a&b\\c&d\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}+\begin{bmatrix}t_x\\t_y\end{bmatrix}$$

Tương đương, ma trận affine là $\begin{bmatrix}a&b&t_x\\c&d&t_y\end{bmatrix}$. Các hệ số $a,d$ có thể biểu diễn co giãn theo hai trục khi không có thành phần trộn; $t_x,t_y$ là độ dịch theo pixel. $b,c$ cho phép phối hợp trục, như khi xoay.

| Phép | Tác động tọa độ | Tham số điển hình |
|---|---|---|
| Co giãn | Nhân tọa độ theo trục | $a$ ngang, $d$ dọc |
| Tịnh tiến | Cộng độ dịch | $t_x$, $t_y$ |
| Xoay | Quay quanh tâm | góc $\theta$, tâm, tỷ lệ |

### 5.4. Co giãn và nội suy
Khi $a=2$, điểm $(x,y)$ được chuyển thành $(2x,y)$ trong phép ánh xạ xuôi. Tính tay: $(0,0)\to(0,0)$, $(5,0)\to(10,0)$, $(0,5)\to(0,5)$, $(5,5)\to(10,5)$. Ảnh kéo rộng theo chiều ngang. Khi $d=2$, $(x,y)\to(x,2y)$; chẳng hạn $(5,0)\to(5,0)$ và $(5,5)\to(5,10)$, ảnh giãn dọc. Hệ số nhỏ hơn 1 làm ảnh thu nhỏ theo trục tương ứng.

Các pixel đầu ra có thể cần giá trị tại vị trí không nguyên hoặc không khớp mẫu cũ. **Nội suy** ước lượng giá trị đó từ các mẫu lân cận. Láng giềng gần nhất lấy mẫu gần nhất; các phương pháp khác cho kết quả mượt hơn tùy dữ liệu và mục đích. Pillow và OpenCV cung cấp nhiều lựa chọn nội suy.

### 5.5. Tịnh tiến, xoay và kích thước
Dịch ngang với $t_x>0$ đẩy ảnh sang phải; dịch dọc với $t_y>0$ đẩy xuống. Nếu giữ nguyên khung, phần đi ra ngoài bị cắt và phần mới lộ ra cần giá trị nền, thường có thể đặt là đen. Có thể tăng khung đầu ra để giữ toàn bộ ảnh sau dịch.

Xoay dùng tâm, góc $\theta$ và hệ số tỷ lệ $r$. Với $r=1$, không thêm co giãn. Khi xoay quanh tâm ảnh, nhiều thư viện có thể tạo ma trận cần thiết từ góc và tâm thay vì bạn tự triển khai toàn bộ công thức.

### 5.6. API Pillow và OpenCV
Trong Pillow, `resize()` nhận kích thước đích là số nguyên; `rotate()` nhận góc theo độ. Trong OpenCV, `resize()` nhận kích thước hoặc hệ số theo trục $x,y$ và lựa chọn nội suy; hệ số có thể là số thực. `warpAffine()` nhận ảnh, ma trận affine và kích thước đầu ra. `getRotationMatrix2D()` tạo ma trận xoay từ tâm, góc độ và hệ số tỷ lệ, thường là 1; đưa ma trận này cùng ảnh vào `warpAffine()`.

```python
import cv2
from PIL import Image

img_cv = cv2.imread("input.jpg")
scaled = cv2.resize(img_cv, None, fx=2.0, fy=1.0,
                    interpolation=cv2.INTER_LINEAR)
h, w = img_cv.shape[:2]
M = cv2.getRotationMatrix2D((w / 2, h / 2), 30, 1.0)
rotated = cv2.warpAffine(img_cv, M, (w, h))

img_pil = Image.open("input.jpg")
small = img_pil.resize((320, 240), Image.Resampling.BILINEAR)
turned = img_pil.rotate(30, expand=True)
```

## 6. Giải thích chi tiết
Một phép biến đổi không chỉ quyết định vị trí hình học; nó còn quyết định cách lấp các điểm đầu ra. Nếu phóng to gấp đôi theo $x$, phép ánh xạ xuôi đưa các cột cũ tới những cột mới cách xa nhau. Các vị trí giữa cần được nội suy hoặc chọn pixel gần nhất. Nếu thu nhỏ, nhiều mẫu đầu vào có thể được gom vào ít pixel đầu ra; lựa chọn nội suy ảnh hưởng độ nét và răng cưa.

> [!TIP] Chọn kích thước
> Với OpenCV, `dsize` có thứ tự `(rộng, cao)`, còn `shape` của mảng thường được đọc là `(cao, rộng, kênh)`. Ghi rõ tên biến `w` và `h` để tránh đảo trục.

Ma trận affine trong OpenCV được đưa dưới dạng mảng 2×3. `warpAffine` cần kích thước đầu ra; nếu đặt bằng kích thước ảnh vào, vùng bị dịch hoặc xoay ra ngoài khung sẽ mất. Pillow `rotate()` có tùy chọn `expand=True` để nới khung bao khi xoay, nhưng kích thước mới và cách xử lý biên phụ thuộc API.

> [!WARNING] Nhầm chiều tọa độ
> Công thức ánh xạ xuôi dễ tạo lỗ khi điểm rơi giữa lưới. Thư viện thường lấy mẫu ngược từ pixel đầu ra về ảnh nguồn. Vì vậy, đừng tự đảo ma trận hoặc diễn giải dấu dịch chỉ từ một công thức mà không đối chiếu quy ước hàm đang gọi.

Một hạn chế chung là biến đổi làm thay đổi vị trí và có thể làm mất thông tin. Xoay hoặc co giãn lặp đi lặp lại nhiều lần sẽ liên tục nội suy; nếu có thể, nên gộp biến đổi cần thiết và áp dụng một lần. Phép affine cũng không mô tả mọi biến dạng phối cảnh; ví dụ mặt phẳng nhìn xiên thường cần phép biến đổi phối cảnh khác.

## 7. Ví dụ minh họa
Giả sử bạn cần tạo ảnh xem trước rộng gấp đôi, dịch sang phải 3 pixel và giữ khung đầu ra như cũ.

1. Co giãn ngang với $a=2$, dọc giữ nguyên với $d=1$. Theo ánh xạ xuôi, điểm $(4,2)$ chuyển thành $(8,2)$.
2. Tịnh tiến thêm $t_x=3$, $t_y=0$, nên điểm đó thành $(11,2)$.
3. Dùng ma trận có phần tuyến tính $\begin{bmatrix}2&0\\0&1\end{bmatrix}$ và vector dịch $(3,0)$; gộp hai phép thành một phép affine.
4. Đặt kích thước đầu ra. Nếu khung không đủ rộng, điểm ảnh gần mép có thể bị cắt. Pixel mới cần nội suy từ ảnh nguồn, còn vùng ngoài ảnh được gán nền.

Lý do gộp phép là mỗi lần lấy mẫu lại có thể làm mềm hoặc biến đổi giá trị pixel. Nếu mục đích là chỉ dịch và phóng to, không cần xoay thì không cần thêm thành phần xoay vào ma trận.

## 8. Thực hành
Tạo một đoạn mã xử lý ảnh bất kỳ có sẵn trên máy: phóng ngang 1.5 lần, giữ nguyên chiều dọc, rồi xoay quanh tâm ảnh 20 độ với tỷ lệ 1. Hãy quyết định rõ kích thước đầu ra và cách xử lý vùng trống.

- [ ] Đọc ảnh và lấy đúng chiều cao, chiều rộng.
- [ ] Co giãn bằng OpenCV `resize()` với hệ số thực và chọn nội suy.
- [ ] Tạo ma trận bằng `getRotationMatrix2D()` rồi gọi `warpAffine()`.
- [ ] Ghi chú phần nào có thể bị cắt và vì sao.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
import cv2

img = cv2.imread("input.jpg")
if img is None:
    raise FileNotFoundError("Không đọc được input.jpg")
scaled = cv2.resize(img, None, fx=1.5, fy=1.0,
                    interpolation=cv2.INTER_LINEAR)
h, w = scaled.shape[:2]
M = cv2.getRotationMatrix2D((w / 2, h / 2), 20, 1.0)
result = cv2.warpAffine(scaled, M, (w, h))
cv2.imwrite("transformed.jpg", result)
```

Kích thước đầu ra vẫn là `(w, h)` của ảnh đã co giãn, nên phần xoay vượt biên có thể bị cắt; vùng mới trong khung được điền theo chế độ biên mặc định.
</details>

## 9. Những lỗi thường gặp
- **Nhầm $(x,y)$ với thứ tự chỉ số mảng** — tọa độ là cột rồi hàng, nhưng mảng NumPy truy cập `[y, x]`.
- **Nhầm co giãn với đổi kích thước khung** — hệ số biến đổi vị trí; kích thước đầu ra vẫn cần được chọn hoặc suy ra riêng.
- **Nhầm tịnh tiến với xoay** — tịnh tiến cộng độ dịch như nhau cho mọi điểm; xoay đổi hướng tương đối quanh tâm.
- **Nhầm nội suy với khôi phục chi tiết** — nội suy ước lượng mẫu mới, không thể đảm bảo tạo lại thông tin đã mất.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả hệ trục $x,y$ trong ảnh số.
2. Hãy giải thích bằng ví dụ phép affine kết hợp co giãn và dịch chuyển.
3. Hãy nói vì sao cần nội suy khi biến đổi hình học.
4. Hãy nêu khác biệt giữa giữ nguyên khung và mở rộng khung khi xoay.

## 11. Câu hỏi ôn tập

### Câu 1
Trong hệ tọa độ ảnh, trục $y$ thường hướng theo chiều nào?

A. Từ trên xuống dưới  
B. Từ trái sang phải  
C. Từ dưới lên trên  
D. Theo chiều kim đồng hồ quanh tâm ảnh  

**Đáp án:** A. **Giải thích:** $y$ chỉ hàng và tăng từ trên xuống; $x$ tăng từ trái sang phải.

### Câu 2
Với phép co giãn ngang có hệ số $a=2$, điểm $(5,5)$ được ánh xạ xuôi tới đâu?

A. $(5,10)$  
B. $(10,5)$  
C. $(7,5)$  
D. $(5,5)$  

**Đáp án:** B. **Giải thích:** Nhân hoành độ $x=5$ với 2, còn tung độ giữ nguyên.

### Câu 3
Vì sao nội suy cần thiết khi phóng to ảnh?

A. Để tự động đổi ảnh màu thành ảnh xám  
B. Để xác định tâm xoay khi chưa biết kích thước  
C. Vì vị trí pixel đầu ra có thể không trùng mẫu đầu vào  
D. Vì ma trận affine chỉ lưu được số nguyên  

**Đáp án:** C. **Giải thích:** Phóng to có thể tạo vị trí cần giá trị giữa các mẫu nguồn; nội suy ước lượng giá trị đó.

### Câu 4
Phát biểu nào đúng về tịnh tiến ảnh sang phải với khung đầu ra giữ nguyên?

A. Mọi pixel được quay quanh tâm ảnh  
B. Ảnh luôn tự tăng chiều rộng để giữ đủ nội dung  
C. Các điểm được nhân tọa độ ngang với hệ số lớn hơn 1  
D. Nội dung dịch phải, vùng vượt biên có thể bị cắt  

**Đáp án:** D. **Giải thích:** Tịnh tiến cộng độ dịch ngang; với khung cố định, phần ra ngoài không còn hiển thị.

### Câu 5
Khi dùng OpenCV `getRotationMatrix2D()`, các đối số cốt lõi được cung cấp là gì?

A. Tâm xoay, góc theo độ và hệ số tỷ lệ  
B. Ảnh đầu vào, số kênh và ngưỡng cường độ  
C. Chiều rộng, chiều cao và số pixel bị cắt  
D. Hệ số ngang, hệ số dọc và tên bộ lọc  

**Đáp án:** A. **Giải thích:** Hàm tạo ma trận xoay từ tâm, góc và tỷ lệ; ma trận được dùng với `warpAffine()`.

### Câu 6
Chọn nhiều thao tác có thể dùng để biến đổi hình học (chọn nhiều).

A. Pillow `resize()` để đổi kích thước  
B. OpenCV `warpAffine()` với ma trận affine  
C. OpenCV `getRotationMatrix2D()` để tạo ma trận xoay  
D. Histogram để cộng độ dịch tọa độ  

**Đáp án:** A, B, C. **Giải thích:** Ba lựa chọn đầu thuộc quy trình biến đổi hình học; histogram phân tích phân bố cường độ, không dịch tọa độ.

### Câu 7
Đúng hay sai: ảnh số lưu giá trị tại mọi tọa độ thực liên tục.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ảnh số lấy mẫu trên lưới tọa độ rời rạc, thường là các vị trí nguyên.

### Câu 8
Vì sao kích thước đầu ra cần được cân nhắc khi xoay ảnh?

**Đáp án:** Khi giữ nguyên khung, các góc hoặc cạnh của ảnh sau xoay có thể vượt ra ngoài và bị cắt. Mở rộng khung giúp giữ nội dung nhưng làm thay đổi kích thước ảnh đầu ra.

## 12. Tóm tắt kiến thức
- Hệ tọa độ ảnh có $x$ hướng sang phải, $y$ hướng xuống; ảnh chỉ lưu mẫu rời rạc.
- Co giãn nhân tọa độ theo trục, tịnh tiến cộng độ dịch, xoay quay quanh tâm.
- Ma trận affine 2×3 có thể gộp co giãn, xoay và tịnh tiến.
- Nội suy ước lượng giá trị pixel khi vị trí mới không trùng mẫu cũ.
- Pillow có `resize()` và `rotate()`; OpenCV có `resize()`, `getRotationMatrix2D()` và `warpAffine()`.

## 13. Tài liệu tham khảo
- Introduction to Computer Vision and Image Processing (IBM)
- OpenCV: Geometric Image Transformations
- Pillow: Image transformations

## 14. Bài học tiếp theo
Tiếp tục với [Lọc không gian: tích chập, làm mịn, phát hiện biên](./05-loc-khong-gian-tich-chap-lam-min-phat-hien-bien.md) để tìm hiểu cách các láng giềng ảnh hưởng tới giá trị pixel và cách làm nổi bật cấu trúc.
