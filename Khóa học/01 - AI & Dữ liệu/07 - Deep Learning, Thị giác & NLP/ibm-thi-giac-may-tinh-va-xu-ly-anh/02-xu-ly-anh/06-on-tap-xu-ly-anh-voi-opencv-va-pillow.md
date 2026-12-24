---
id: "ibm-cv--10"
title: "Ôn tập: Xử lý ảnh với OpenCV và Pillow"
description: "Hệ thống hóa biểu diễn ảnh, thao tác pixel, biến đổi cường độ, hình học và lọc để chọn đúng cách xử lý bằng Pillow hoặc OpenCV."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "opencv", "pillow", "xu-ly-anh"]
objectives:
  - "Giải thích được cách biểu diễn ảnh số, ảnh xám, ảnh màu và mặt nạ."
  - "So sánh được thao tác theo pixel, biến đổi cường độ, biến đổi hình học và phép toán không gian."
  - "Chọn được API Pillow hoặc OpenCV phù hợp cho đọc ảnh, chuyển màu, vẽ và lọc ảnh."
  - "Phân tích được tác động của histogram, ngưỡng hóa, nội suy và các bộ lọc cơ bản."
prerequisites:
  - "Lọc không gian: tích chập, làm mịn, phát hiện biên"
assessment: true
---

# Ôn tập: Xử lý ảnh với OpenCV và Pillow

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các thao tác cơ bản trên pixel với biến đổi cường độ, hình học và lọc không gian. Nắm được mối liên hệ giúp bạn chọn công cụ phù hợp và hiểu vì sao ảnh đầu ra thay đổi.

## 1. Tổng quan

Module này bắt đầu từ cách ảnh số được lưu thành lưới pixel, sau đó thực hành đọc, hiển thị, cắt, lật, vẽ và ghi chữ bằng Pillow hoặc OpenCV. Các phần tiếp theo xem ảnh như dữ liệu để điều chỉnh sáng tối, tương phản, tách đối tượng, thay đổi tọa độ và khai thác quan hệ giữa pixel lân cận.

Bài ôn tập gom các ý đó thành một bản đồ: mỗi nhóm phép toán giải quyết một loại vấn đề. Nếu chỉ đổi một pixel dựa trên chính giá trị của nó, đó là biến đổi cường độ. Nếu đổi vị trí pixel thì là phép hình học. Nếu dùng vùng lân cận để tính giá trị mới thì là phép toán không gian, thường thực hiện bằng kernel và tích chập.

## 2. Mục tiêu học tập

- [ ] Giải thích biểu diễn pixel, cường độ, kênh màu và thứ tự tọa độ.
- [ ] Phân biệt thao tác trực tiếp theo pixel với lọc dựa trên vùng lân cận.
- [ ] Mô tả tác dụng của histogram, biến đổi sáng tương phản, cân bằng histogram và ngưỡng hóa.
- [ ] Đọc được các thao tác xử lý ảnh thông dụng bằng Pillow và OpenCV.

## 3. Kiến thức cần chuẩn bị

- [Ảnh số, định dạng ảnh, Pillow và OpenCV](./01-anh-so-dinh-dang-anh-pillow-va-opencv.md): pixel, kênh màu, định dạng và cách đọc ảnh.
- [Sao chép, lật, cắt và vẽ lên ảnh theo pixel](./02-sao-chep-lat-cat-va-ve-len-anh-theo-pixel.md): chỉ số, slicing và vẽ.
- [Histogram, biến đổi cường độ và ngưỡng hóa](./03-histogram-bien-doi-cuong-do-va-nguong-hoa.md): phân bố sáng và tách vùng.
- [Biến đổi hình học: co giãn, tịnh tiến, xoay](./04-bien-doi-hinh-hoc-co-gian-tinh-tien-xoay.md): đổi tọa độ và nội suy.
- [Lọc không gian: tích chập, làm mịn, phát hiện biên](./05-loc-khong-gian-tich-chap-lam-min-phat-hien-bien.md): kernel, làm mượt và gradient.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Ảnh số và pixel"] --> B["Thao tác pixel"]
A --> C["Histogram và cường độ"]
A --> D["Biến đổi hình học"]
A --> E["Lọc không gian"]
B --> F["Pillow và OpenCV"]
C --> G["Ngưỡng hóa và phân đoạn"]
D --> H["Co giãn tịnh tiến xoay"]
E --> I["Làm mượt và phát hiện biên"]
```

Ảnh là một mảng số; ảnh xám thường có hai chiều, ảnh màu có thêm chiều kênh. Thao tác pixel có thể cắt, vẽ hoặc chép vùng dữ liệu. Biến đổi cường độ nhìn vào giá trị từng pixel, còn phép hình học thay đổi vị trí và có thể cần nội suy. Lọc không gian xét lân cận để làm mượt, làm sắc nét hoặc tìm biên. Pillow thuận tiện cho thao tác ảnh thông dụng; OpenCV có nhiều chức năng xử lý và thường biểu diễn ảnh đọc vào dưới dạng mảng NumPy.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **digital image** (ảnh số) | Lưới hình chữ nhật gồm các con số, mỗi số mô tả pixel. | Ảnh xám có thể là mảng hai chiều. |
| **pixel** (điểm ảnh) | Phần tử nhỏ tại một vị trí trong lưới ảnh. | Pixel ở hàng 2, cột 3. |
| **intensity** (cường độ sáng) | Giá trị biểu diễn độ sáng của pixel; ảnh xám 8-bit có 256 mức từ 0 đến 255. | 0 là đen, 255 là trắng. |
| **grayscale image** (ảnh xám) | Ảnh mỗi pixel chỉ mang một giá trị sáng thay vì nhiều kênh màu. | Mảng 2D dùng mức xám. |
| **contrast** (độ tương phản) | Mức chênh lệch giữa các cường độ trong ảnh. | Vùng sáng và tối tách biệt rõ tạo tương phản cao. |
| **RGB image** (ảnh RGB) | Ảnh màu có ba kênh đỏ, xanh lá và xanh dương; mỗi kênh có thể xem như ảnh xám. | Mảng thường có dạng hàng, cột, kênh. |
| **BGR** (thứ tự xanh dương, xanh lá, đỏ) | Thứ tự kênh màu phổ biến khi OpenCV đọc ảnh bằng `imread`. | Kênh 0 là xanh dương. |
| **image mask** (mặt nạ ảnh) | Ảnh nhị phân đánh dấu vùng cần giữ hoặc đối tượng. | 1 là vùng đối tượng, 0 là nền. |
| **video sequence** (chuỗi video) | Chuỗi khung hình; mỗi khung hình là một ảnh tĩnh. | Các frame liên tiếp tạo chuyển động. |
| **histogram** (biểu đồ tần suất) | Đếm số pixel ứng với từng mức cường độ. | Cột cao tại mức tối cho thấy nhiều pixel tối. |
| **intensity transformation** (biến đổi cường độ) | Ánh xạ giá trị mỗi pixel độc lập theo hàm $s=T(r)$. | Cộng một lượng sáng vào từng pixel. |
| **image negative** (ảnh âm bản) | Đảo mức sáng theo công thức $g(i,j)=255-f(i,j)$ với ảnh 8-bit. | Pixel 20 thành 235. |
| **histogram equalization** (cân bằng histogram) | Tự tính phép ánh xạ để cải thiện phân bố cường độ và độ tương phản. | `cv2.equalizeHist` cho ảnh xám. |
| **thresholding** (ngưỡng hóa) | Chia pixel thành các nhóm theo ngưỡng; nhị phân thường cho 0 hoặc 255. | Pixel lớn hơn ngưỡng thành trắng. |
| **segmentation** (phân đoạn ảnh) | Tách ảnh thành vùng có ý nghĩa, chẳng hạn đối tượng và nền. | Dùng ngưỡng để tách vật sáng khỏi nền tối. |
| **affine transformation** (biến đổi affine) | Biến đổi tọa độ gồm các phép tuyến tính như co giãn, xoay cùng tịnh tiến. | Ma trận affine biểu diễn dịch ảnh. |
| **interpolation** (nội suy) | Ước lượng giá trị tại vị trí mới khi biến đổi hình học tạo điểm chưa có mẫu gốc. | Láng giềng gần nhất lấy mẫu gần nhất. |
| **neighbourhood** (vùng lân cận) | Nhóm pixel quanh vị trí đang xử lý. | Cửa sổ 3×3. |
| **convolution** (tích chập) | Trượt kernel qua ảnh, nhân từng cặp phần tử rồi cộng để tính pixel đầu ra. | Kernel trung bình làm mượt. |
| **kernel** (bộ lọc) | Ma trận nhỏ chứa trọng số dùng trong phép lọc. | Kernel Sobel ước lượng gradient. |
| **padding** (đệm biên) | Thêm giá trị quanh ảnh để xử lý vùng sát rìa khi lọc. | Zero padding thêm số 0. |
| **low-pass filter** (bộ lọc thông thấp) | Làm mượt, giảm dao động nhanh và nhiễu, thường làm mờ biên. | Mean filter lấy trung bình lân cận. |
| **edge detection** (phát hiện biên) | Tìm nơi cường độ thay đổi mạnh giữa các pixel. | Sobel tính gradient theo x và y. |
| **median filter** (bộ lọc trung vị) | Thay pixel bằng trung vị của các giá trị lân cận, hữu ích với nhiễu muối tiêu. | Cửa sổ 3×3 lấy giá trị thứ năm sau sắp xếp. |

## 6. Ví dụ minh họa

**Câu về tăng sáng và tương phản:** Với mô hình $g(i,j)=\alpha f(i,j)+\beta$, hãy xác định vai trò của hai tham số. $β$ cộng vào từng pixel nên đẩy mức sáng lên hoặc xuống; $α$ nhân với giá trị pixel nên làm độ chênh giữa các mức rộng ra hoặc co lại. Vì vậy phương án tráo vai trò hai hệ số sai. Nếu $α$ quá lớn, giá trị vượt dải có thể bị cắt về 255 và vùng sáng mất chi tiết. `convertScaleAbs` của OpenCV giới hạn kết quả vào dải 8-bit.

**Câu về phép tích chập:** Phát hiện biên, làm sắc nét và làm mờ đều có thể dùng kernel, nên đáp án bao quát cả ba. Chỉ chọn “làm mờ” bỏ qua kernel Sobel và kernel sharpen. Tích chập không phải thao tác thêm văn bản; nó tính giá trị pixel mới từ vùng lân cận.

**Câu về RGB và BGR:** Pillow thường đưa ảnh màu ở mode RGB, còn ảnh OpenCV đọc bằng `cv2.imread` có thứ tự BGR. Do đó nếu hiển thị trực tiếp mảng OpenCV bằng công cụ hiểu RGB, đỏ và xanh dương có thể bị đổi chỗ. Dùng `cv2.cvtColor(img, cv2.COLOR_BGR2RGB)` khi cần chuyển thứ tự. Đây là khác biệt về quy ước kênh, không có nghĩa dữ liệu pixel bị hỏng.

## 7. Những lỗi thường gặp

- **RGB và BGR:** Ba kênh giống nhau về thành phần, nhưng thứ tự khác. Kiểm tra thư viện và cách hiển thị trước khi đổi màu.
- **Hàng-cột và x-y:** Mảng NumPy thường truy cập `array[hàng, cột]`; tọa độ vẽ thường viết `(x, y)` tức `(cột, hàng)`. Nhầm hai quy ước làm vùng chọn lệch vị trí.
- **Gán và sao chép:** `b = a` thường tạo tham chiếu cùng dữ liệu; `copy()` tạo bản độc lập. Nếu sửa một bên thấy bên kia đổi, hãy kiểm tra bộ nhớ dùng chung.
- **Cường độ và vị trí:** Cộng sáng không di chuyển vật thể; tịnh tiến không tự đổi độ sáng. Một phép tác động lên giá trị, phép kia lên tọa độ.
- **Pixel đơn và vùng lân cận:** Ngưỡng hóa cơ bản xét từng pixel; mean, median và Sobel cần lân cận.
- **Làm mượt và giữ biên:** Mean filter giảm nhiễu nhưng có thể làm nhòe cạnh. Median thường xử lý nhiễu muối tiêu tốt hơn, nhưng vẫn có thể làm biến dạng chi tiết nhỏ.
- **Ảnh xám và ảnh nhị phân:** Ảnh xám có nhiều mức sáng; ảnh nhị phân chỉ dùng hai giá trị. Ngưỡng hóa chuyển từ loại thứ nhất sang loại thứ hai.
- **Kích thước sau biến đổi:** Phóng to hoặc xoay thường tạo vị trí không trùng mẫu cũ, nên kết quả phụ thuộc nội suy và cách xử lý biên.

## 8. Câu hỏi ôn tập

### Câu 1

Trong ảnh xám 8-bit, pixel có cường độ 0 và 255 lần lượt biểu diễn điều gì?

A. Trắng hoàn toàn và đen hoàn toàn  
B. Đen hoàn toàn và trắng hoàn toàn  
C. Hai mức xám trung bình  
D. Hai giá trị kênh màu xanh lá  

**Đáp án:** B. **Giải thích:** 0 là đen, 255 là trắng; các phương án còn lại đảo thứ tự hoặc nhầm với kênh màu.

### Câu 2

OpenCV đọc ảnh màu bằng `cv2.imread` thường sắp xếp kênh theo thứ tự nào?

A. BGR  
B. RGB  
C. GRB  
D. BRG  

**Đáp án:** A. **Giải thích:** Thứ tự mặc định là xanh dương, xanh lá, đỏ; các thứ tự khác không phải quy ước đọc ảnh màu mặc định của OpenCV.

### Câu 3

Đúng hay sai: Một video số có thể được xem là chuỗi các khung hình tĩnh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Video gồm các frame liên tiếp, mỗi frame là một ảnh tĩnh.

### Câu 4

Biểu thức nào mô tả ảnh âm bản cho ảnh xám 8-bit?

A. $g(i,j)=f(i,j)+255$  
B. $g(i,j)=f(i,j)/255$  
C. $g(i,j)=255-f(i,j)$  
D. $g(i,j)=2f(i,j)$  

**Đáp án:** C. **Giải thích:** Lấy 255 trừ cường độ gốc đảo mức tối thành sáng và ngược lại; các biểu thức khác không thực hiện phép đảo.

### Câu 5

Trong mô hình $g=\alpha f+\beta$, hệ số nào điều chỉnh tương phản và hệ số nào điều chỉnh độ sáng?

A. $α$ là độ tương phản, $β$ là độ sáng  
B. $α$ là độ sáng, $β$ là độ tương phản  
C. Cả hai chỉ đổi vị trí pixel  
D. Cả hai chỉ xác định số kênh màu  

**Đáp án:** A. **Giải thích:** $α$ nhân cường độ nên ảnh hưởng độ chênh; $β$ cộng đều nên dịch sáng tối. Hai hệ số không phải phép hình học hay mô tả kênh.

### Câu 6

Một chương trình cần giảm nhiễu muối tiêu và muốn giữ cạnh tốt hơn so với lấy trung bình vùng. Nên thử phép nào?

A. Cân bằng histogram  
B. Tịnh tiến ảnh  
C. Ngưỡng hóa nhị phân  
D. Lọc trung vị  

**Đáp án:** D. **Giải thích:** Median filter dùng trung vị vùng lân cận và thường phù hợp nhiễu muối tiêu. Các lựa chọn khác không thay thế phép lọc loại nhiễu này.

### Câu 7

Những thao tác nào có thể được thực hiện bằng tích chập với kernel phù hợp? (chọn nhiều)

A. Làm mờ ảnh  
B. Phát hiện biên  
C. Làm sắc nét ảnh  
D. Ghi tên tệp vào đĩa  

**Đáp án:** A, B, C. **Giải thích:** Kernel trung bình làm mờ, Sobel phát hiện biên và kernel sharpen tăng độ sắc nét. Ghi tệp là thao tác lưu, không phải tích chập.

### Câu 8

Đúng hay sai: Trong ảnh màu RGB, mỗi kênh có thể được xem như một ảnh xám riêng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi kênh lưu cường độ của một thành phần màu trên lưới pixel; ghép ba kênh tạo ảnh màu.

### Câu 9

Giả sử cần lấy các hàng có chỉ số 2, 3 và 4 từ mảng ảnh NumPy. Biểu thức slicing nào phù hợp?

A. `array[2:5]`  
B. `array[1:3]`  
C. `array[:, 2:5]`  
D. `array[2, 5]`  

**Đáp án:** A. **Giải thích:** Slicing lấy điểm đầu và loại điểm cuối, nên `2:5` gồm hàng 2, 3, 4. B chọn dải khác, C chọn cột, D truy cập một vị trí.

### Câu 10

Muốn dịch ảnh sang phải bằng OpenCV, nhóm thao tác nào phù hợp?

A. Gọi `equalizeHist` để thay đổi tọa độ  
B. Gọi `warpAffine` với ma trận có thành phần dịch ngang  
C. Gọi `threshold` với ngưỡng bằng 0  
D. Gọi `ImageOps.grayscale` để đổi vị trí  

**Đáp án:** B. **Giải thích:** `warpAffine` áp dụng ma trận affine, trong đó có thể đặt độ dịch ngang. Các API khác lần lượt điều chỉnh histogram, ngưỡng hóa hoặc chuyển ảnh xám.

### Câu 11

Giả sử ảnh có histogram hai đỉnh, một vùng tương ứng vật thể và vùng khác là nền. Cách nào có thể tách hai vùng thành ảnh nhị phân?

A. Tăng kích thước ảnh bằng `resize`  
B. Chia ảnh thành ba kênh màu  
C. Chọn ngưỡng giữa hai nhóm cường độ rồi nhị phân hóa  
D. Lật ảnh theo chiều ngang  

**Đáp án:** C. **Giải thích:** Ngưỡng nằm giữa hai nhóm có thể phân loại pixel thành đối tượng và nền. Những thao tác còn lại không phân loại theo cường độ.

### Câu 12

Khi khó chọn ngưỡng thủ công, tùy chọn OpenCV nào yêu cầu Otsu tự chọn ngưỡng?

A. `cv2.THRESH_BINARY` kết hợp `cv2.THRESH_OTSU`  
B. `cv2.COLOR_BGR2RGB` kết hợp `cv2.THRESH_BINARY`  
C. `cv2.ROTATE_90_CLOCKWISE` kết hợp `cv2.THRESH_OTSU`  
D. `cv2.INTER_NEAREST` kết hợp `cv2.THRESH_BINARY`  

**Đáp án:** A. **Giải thích:** Otsu được ghép với kiểu ngưỡng nhị phân; các hằng số còn lại liên quan chuyển màu, xoay hoặc nội suy.

### Câu 13

Giả sử sau khi phóng to ảnh, nhiều vị trí đầu ra không khớp với pixel gốc. Khái niệm nào giúp ước lượng giá trị tại các vị trí đó?

A. Padding  
B. Histogram equalization  
C. Image mask  
D. Interpolation  

**Đáp án:** D. **Giải thích:** Nội suy ước lượng giá trị ở vị trí mới, ví dụ bằng láng giềng gần nhất. Padding xử lý vùng biên khi lọc; hai lựa chọn khác không lấp mẫu mới do biến đổi hình học.

### Câu 14

Giải thích ngắn vì sao tăng $β$ trong $g=\alpha f+\beta$ thường làm histogram dịch sang phải.

**Đáp án:** $β$ được cộng vào từng cường độ, nên các giá trị sáng hơn và phân bố dịch về mức cao. Giá trị vượt dải hợp lệ có thể bị giới hạn ở 255.

### Câu 15

Nêu sự khác nhau giữa mean filter và Sobel filter.

**Đáp án:** Mean filter lấy trung bình vùng lân cận để làm mượt và giảm nhiễu nhưng có thể làm mờ biên. Sobel ước lượng gradient theo hướng x hoặc y để làm nổi vùng cường độ thay đổi mạnh.

## 9. Tóm tắt kiến thức

- Ảnh số là lưới pixel; ảnh xám thường có một giá trị sáng, ảnh RGB có ba kênh màu.
- OpenCV thường dùng BGR khi đọc ảnh; Pillow thường dùng RGB. Cần để ý quy ước khi chuyển hoặc hiển thị.
- Histogram mô tả số pixel ở mỗi mức sáng; phép biến đổi cường độ ánh xạ từng pixel độc lập.
- Ngưỡng hóa tạo ảnh nhị phân; Otsu hỗ trợ tự chọn ngưỡng khi phân bố phù hợp.
- Phép hình học đổi tọa độ, còn nội suy ước lượng giá trị tại các điểm mới.
- Tích chập dùng kernel trên vùng lân cận; mean làm mượt, Sobel phát hiện biên, median hữu ích với nhiễu muối tiêu.

## 10. Bài học tiếp theo

Tiếp theo, học cách biểu diễn ảnh thành dữ liệu có nhãn và xây dựng bộ phân loại trong [Bài toán phân loại ảnh và học có giám sát](../03-phan-loai-anh/01-bai-toan-phan-loai-anh-va-hoc-co-giam-sat.md).
