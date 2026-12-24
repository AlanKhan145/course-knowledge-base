---
id: "ibm-cv--09"
title: "Lọc không gian: tích chập, làm mịn, phát hiện biên"
description: "Giải thích và vận dụng tích chập, bộ lọc làm mịn, trung vị và Sobel để xử lý nhiễu, làm sắc nét và tìm biên ảnh."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "opencv", "loc-anh", "phat-hien-bien"]
objectives:
  - "Giải thích phép toán không gian, kernel, tích chập và padding."
  - "So sánh bộ lọc trung bình, Gaussian và trung vị theo mục đích và giới hạn."
  - "Tính gradient Sobel và giải thích ý nghĩa của Gx, Gy."
  - "Vận dụng filter2D, GaussianBlur và Sobel trong OpenCV."
prerequisites:
  - "Biến đổi hình học: co giãn, tịnh tiến, xoay"
assessment: true
---

# Lọc không gian: tích chập, làm mịn, phát hiện biên

> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách một bộ lọc dùng pixel lân cận để làm mượt, làm sắc nét hoặc làm lộ biên trong ảnh. Hiểu kernel và tác động của nó giúp bạn chọn phép lọc phù hợp thay vì áp dụng một thao tác mù quáng.

## 1. Tổng quan

Sau khi biến đổi vị trí pixel, ta có thể biến đổi giá trị pixel dựa trên các pixel xung quanh nó. Cách làm này gọi là xử lý không gian và là nền tảng của làm mượt, làm sắc nét, khử nhiễu và phát hiện biên. Khác với biến đổi cường độ tác động riêng lên từng pixel, phép lọc không gian tận dụng quan hệ giữa các điểm ảnh liền kề. Bài này nối tiếp [Biến đổi hình học: co giãn, tịnh tiến, xoay](./04-bien-doi-hinh-hoc-co-gian-tinh-tien-xoay.md) và chuẩn bị cho phần ôn tập xử lý ảnh.

## 2. Mục tiêu học tập

- [ ] Giải thích phép toán không gian, kernel, tích chập và padding.
- [ ] So sánh bộ lọc trung bình, Gaussian và trung vị theo mục đích và giới hạn.
- [ ] Tính gradient Sobel và giải thích ý nghĩa của Gx, Gy.
- [ ] Vận dụng filter2D, GaussianBlur và Sobel trong OpenCV.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ ảnh xám có thể xem như ma trận cường độ, còn ảnh màu có nhiều kênh. Bài trước, [Biến đổi hình học: co giãn, tịnh tiến, xoay](./04-bien-doi-hinh-hoc-co-gian-tinh-tien-xoay.md), xử lý tọa độ và cách lấy mẫu pixel; ở đây, ta giữ vùng ảnh và tính giá trị mới từ lân cận. Trong OpenCV ảnh thường được lưu như mảng NumPy; ảnh màu đọc vào thường có thứ tự kênh BGR.

## 4. Thử đoán trước

1. Vì sao lấy trung bình pixel lân cận có thể giảm nhiễu nhưng làm mất nét biên?
2. Nếu cường độ thay đổi mạnh theo hàng ngang, thành phần gradient nào có thể lớn?
3. Bộ lọc nào thường phù hợp hơn với nhiễu muối tiêu: trung bình hay trung vị?

## 5. Kiến thức cốt lõi

### 5.1. Phép toán không gian

**Spatial operation** (phép toán không gian) xét một vùng **neighbourhood** (lân cận) quanh pixel đang xử lý. Vùng có thể là 2×2 hoặc 3×3 pixel. Một hàm tính toán nhận các giá trị trong vùng và tạo giá trị mới cho pixel trung tâm. Dịch vùng đó qua từng hàng, từng cột sẽ tạo ảnh đầu ra.

Nhờ dùng quan hệ không gian, ta có thể tăng cường biên, làm mượt hoặc giảm nhiễu. Kết quả phụ thuộc vào hàm và kích thước vùng.

### 5.2. Tích chập và kernel

**Convolution** (tích chập), còn gọi trong ngữ cảnh này là **linear filtering** (lọc tuyến tính), áp dụng một ma trận trọng số nhỏ gọi là **kernel** (bộ lọc) lên từng vùng ảnh. Kernel thường có kích thước 3×3 hoặc 5×5 và được thiết kế theo tác vụ. Với ảnh đầu vào $X$, kernel $W$ và ảnh đầu ra $Z$, có thể viết gọn $Z = W * X$; dấu * ở đây chỉ tích chập.

Tại mỗi vị trí, nhân từng pixel với trọng số tương ứng rồi cộng các tích. Ví dụ minh họa: vùng pixel là
$$
\begin{bmatrix} 10 & 20 & 30 \\ 20 & 30 & 40 \\ 30 & 40 & 50 \end{bmatrix}
$$
và kernel trung bình có chín trọng số bằng $1/9$. Giá trị đầu ra tính tay là trung bình chín số, bằng 30. Sau đó kernel trượt sang vị trí kế tiếp.

### 5.3. Padding ở biên ảnh

Khi kernel đặt gần rìa, một phần vùng cần đọc nằm ngoài ảnh. Nếu không xử lý phần thiếu, đầu ra thường nhỏ hơn ảnh gốc. **Padding** (đệm biên) mở rộng ảnh để xử lý vùng này. Zero padding thêm pixel giá trị 0; replicate padding lặp lại giá trị pixel gần biên. Hai cách có thể tạo kết quả khác nhau sát mép ảnh, vì vậy cần chọn phù hợp.

### 5.4. Làm mượt bằng bộ lọc thông thấp

**Low-pass filter** (bộ lọc thông thấp) giảm dao động cường độ nhanh, thường dùng để làm mượt và giảm nhiễu. **Mean filter** (bộ lọc trung bình) thay pixel bằng trung bình các giá trị lân cận. Nó giảm nhiễu ngẫu nhiên, nhưng cũng làm mờ biên và chi tiết nhỏ vì các giá trị hai phía của biên bị trộn vào nhau.

**Gaussian blur** (làm mờ Gaussian) cũng làm mượt, nhưng gán trọng số lớn hơn cho pixel gần tâm vùng và nhỏ hơn cho pixel xa tâm. Trong OpenCV có thể dùng GaussianBlur. Làm mượt trước khi phát hiện biên thường giúp giảm phản ứng giả do nhiễu.

### 5.5. Gradient và Sobel

**Edge** (biên) là vị trí cường độ thay đổi đột ngột giữa các pixel liền kề. Ta ước lượng đạo hàm bằng sai phân. Theo quy ước chỉ số trong ghi chú, $G_x = I[i][j+1] - I[i][j]$ đo thay đổi khi dịch theo trục x. Vector gradient có các thành phần theo hai hướng.

**Sobel filter** (bộ lọc Sobel) dùng kernel để ước lượng gradient theo x và y, lần lượt là $G_x$ và $G_y$. Mỗi giá trị cho biết độ thay đổi tại vị trí đó. Tên thành phần biểu thị hướng đạo hàm được tính; gradient lớn thường chỉ ra một biên có hướng vuông góc với hướng biến thiên. Độ lớn có thể tính là $\sqrt{G_x^2+G_y^2}$; cách gần đúng $|G_x|+|G_y|$ cũng thường được dùng để kết hợp.

### 5.6. Bộ lọc trung vị

**Median filter** (bộ lọc trung vị) sắp xếp các giá trị trong vùng rồi lấy giá trị đứng giữa. Với vùng 3×3, nó thay pixel bằng trung vị của chín giá trị. Cách này đặc biệt hiệu quả với nhiễu muối tiêu (các điểm sáng hoặc tối bất thường), thường giữ cạnh tốt hơn bộ lọc trung bình. Tuy vậy nó vẫn có thể làm biến dạng vật thể nhỏ, chẳng hạn xóa mất một pixel nằm trên cạnh hình.

| Phép lọc | Phép tính chính | Hợp với | Hạn chế thường gặp |
|---|---|---|---|
| Trung bình | Trung bình lân cận | Làm mượt đơn giản | Làm mờ biên |
| Gaussian | Trung bình có trọng số theo khoảng cách | Làm mượt trước khi tìm biên | Vẫn làm nhòe chi tiết |
| Trung vị | Giá trị giữa sau khi sắp xếp | Nhiễu muối tiêu | Có thể xóa chi tiết rất nhỏ |
| Sobel | Sai phân có trọng số | Ước lượng gradient, làm lộ biên | Nhiễu có thể tạo biên giả |

### 5.7. Quy trình xử lý trong OpenCV

Hàm filter2D() áp kernel tuyến tính lên ảnh, thường xử lý từng kênh màu. Kernel trung bình làm ảnh mượt; kernel làm sắc nét tăng tương phản cục bộ quanh chi tiết. Với Sobel, làm mượt ảnh bằng GaussianBlur trước, tính đạo hàm theo x hoặc y bằng Sobel(), rồi dùng convertScaleAbs() để chuyển gradient sang ảnh 8-bit có thể hiển thị. addWeighted() có thể cộng hai ảnh gradient đã chuyển đổi để biểu diễn vùng biên. OpenCV có nhiều chức năng xử lý ảnh hơn PIL/Pillow nhưng cách dùng API có thể phức tạp hơn.

## 6. Giải thích chi tiết

Kernel không phải phép “làm đẹp” chung chung. Dấu và độ lớn trọng số quyết định pixel nào được tăng, giảm hoặc trộn. Kernel trung bình có trọng số tổng bằng một để giữ mức sáng tổng thể gần ổn định ở vùng đều. Kernel làm sắc nét thường nhấn mạnh tâm so với lân cận; nếu trọng số quá mạnh, nhiễu cũng nổi lên.

Trên ảnh màu, filter2D thường áp dụng phép lọc cho từng kênh riêng. Vì vậy một biên màu có thể phản ứng khác nhau giữa B, G và R. Với Sobel, ảnh xám thường giúp diễn giải cường độ đơn giản hơn. Nếu cần hiển thị hướng gradient, chỉ cộng độ lớn là chưa đủ; dấu của Gx và Gy cũng mang thông tin hướng.

> [!TIP] Chọn thứ tự
> Nếu ảnh nhiễu, hãy làm mượt nhẹ trước khi tính Sobel. So sánh ảnh gốc và kết quả để bảo đảm bước làm mượt chưa xóa mất biên mảnh cần nhận diện.

> [!WARNING] Mất chi tiết
> Mọi phép làm mượt đều có thể xóa chi tiết nhỏ. Kernel lớn hơn trộn nhiều pixel hơn; chọn kích thước vừa đủ với nhiễu và kích thước đối tượng.

> [!NOTE] Ảnh 8-bit
> Gradient có thể âm hoặc vượt miền giá trị hiển thị thông thường. convertScaleAbs() lấy trị tuyệt đối và chuyển kiểu để tạo ảnh 8-bit; do đó ảnh hiển thị không giữ dấu gradient ban đầu.

## 7. Ví dụ minh họa

Giả sử một ảnh xám có nền tối và một cạnh thẳng chuyển sang vùng sáng. Ta muốn làm lộ cạnh mà nhiễu lấm tấm không tạo quá nhiều phản ứng.

1. Làm mượt nhẹ bằng GaussianBlur. Lý do: các dao động nhỏ giảm trước khi lấy đạo hàm.
2. Tính Sobel theo x với dx=1, dy=0 để đo thay đổi ngang; tính Sobel theo y với dx=0, dy=1 để đo thay đổi dọc.
3. Chuyển từng gradient bằng convertScaleAbs() để có ảnh hiển thị 8-bit.
4. Dùng addWeighted() kết hợp hai ảnh gradient. Vùng chuyển từ tối sang sáng sẽ hiện rõ hơn vùng phẳng.
5. Nếu cạnh bị yếu, kiểm tra ảnh đầu vào và mức làm mượt trước khi tăng độ nhạy. Làm mượt quá mạnh có thể đã xóa cạnh.

Ví dụ mã ngắn:

```python
import cv2

image = cv2.imread("image.png", cv2.IMREAD_GRAYSCALE)
if image is None:
    raise FileNotFoundError("Không đọc được image.png")

smooth = cv2.GaussianBlur(image, (3, 3), 0)
gx = cv2.Sobel(smooth, cv2.CV_32F, 1, 0, ksize=3)
gy = cv2.Sobel(smooth, cv2.CV_32F, 0, 1, ksize=3)
abs_x = cv2.convertScaleAbs(gx)
abs_y = cv2.convertScaleAbs(gy)
edges = cv2.addWeighted(abs_x, 0.5, abs_y, 0.5, 0)
```

## 8. Thực hành

Tạo hoặc chọn một ảnh nhỏ có vùng phẳng, cạnh rõ và vài điểm nhiễu muối tiêu. So sánh lọc trung bình, Gaussian và trung vị; sau đó dùng Sobel tìm biên.

- [ ] Quan sát ảnh ban đầu và ghi lại vị trí nhiễu, cạnh.
- [ ] Áp dụng filter2D() với kernel trung bình và ghi nhận chi tiết nào bị mờ.
- [ ] Dùng GaussianBlur() rồi tính Sobel theo x và y.
- [ ] Thử median filter và xem cạnh hoặc chi tiết nhỏ nào thay đổi.
- [ ] Giải thích lựa chọn bộ lọc dựa trên loại nhiễu và chi tiết cần giữ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bộ lọc trung bình và Gaussian giảm nhiễu dao động nhưng thường làm nhòe cạnh. Trung vị thường xóa điểm muối tiêu tốt hơn mà vẫn giữ cạnh rõ hơn, dù chi tiết đơn lẻ có thể biến mất. GaussianBlur trước Sobel giúp hạn chế gradient giả do nhiễu. Gx và Gy lần lượt phản ánh thay đổi theo hai trục; kết hợp chúng làm biên ở nhiều hướng dễ thấy hơn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tích chập với biến đổi từng pixel** — tích chập dùng cả lân cận; biến đổi cường độ có thể xử lý từng pixel độc lập.
- **Nhầm Gx là mọi biên ngang** — Gx đo biến thiên theo x; hướng đường biên thường vuông góc với hướng biến thiên.
- **Nhầm làm mượt với khử mọi loại nhiễu** — bộ lọc trung bình hợp nhiễu ngẫu nhiên nhẹ; trung vị thường hợp nhiễu muối tiêu hơn.
- **Nhầm ảnh gradient hiển thị với gradient có dấu** — convertScaleAbs() lấy trị tuyệt đối nên làm mất dấu.

## 10. Giải thích bằng lời của bạn

1. Vì sao một pixel đầu ra của phép lọc không gian cần thông tin từ vùng lân cận?
2. Kernel trung bình và kernel Sobel khác nhau về mục tiêu như thế nào?
3. Khi nào bạn chọn median filter thay vì GaussianBlur?
4. Vì sao nên làm mượt ảnh trước khi dùng Sobel, và bước đó có giới hạn gì?

## 11. Câu hỏi ôn tập

### Câu 1

Lọc tuyến tính trong xử lý ảnh thường được thực hiện bằng thao tác nào?

A. Nhân kernel với các vùng ảnh rồi cộng các tích tương ứng  
B. Sắp xếp tên tệp ảnh theo thứ tự chữ cái  
C. Chuyển mọi pixel thành một chuỗi văn bản  
D. Cắt ảnh thành các hình chữ nhật mà không tính lại pixel  

**Đáp án:** A. **Giải thích:** Lọc tuyến tính áp kernel lên vùng ảnh bằng phép nhân và cộng có trọng số; các lựa chọn còn lại không mô tả phép lọc ảnh.

### Câu 2

Bộ lọc nào thường phù hợp để làm mượt ảnh trước khi tính gradient Sobel?

A. Bộ lọc Sobel theo x  
B. Gaussian blur  
C. Bộ lọc làm sắc nét  
D. Chuyển ảnh sang BGR  

**Đáp án:** B. **Giải thích:** Gaussian blur giảm dao động nhỏ trước khi lấy đạo hàm; Sobel phát hiện gradient, sharpening tăng chi tiết, còn đổi thứ tự kênh không làm mượt.

### Câu 3

Với phép sai phân $G_x = I[i][j+1] - I[i][j]$, $G_x$ đo điều gì?

A. Mức sáng trung bình toàn ảnh  
B. Số pixel nằm ngoài khung  
C. Thay đổi cường độ khi dịch theo trục x  
D. Trung vị của vùng 3×3  

**Đáp án:** C. **Giải thích:** Biểu thức lấy hiệu giữa hai vị trí kề nhau theo x, nên đo biến thiên cường độ theo hướng đó.

### Câu 4

Điều gì thường xảy ra nếu dùng bộ lọc trung bình để giảm nhiễu?

A. Ảnh mất toàn bộ kênh màu  
B. Biên và chi tiết nhỏ có thể bị làm mờ  
C. Mọi pixel âm được giữ nguyên  
D. Ảnh tự tăng độ phân giải  

**Đáp án:** B. **Giải thích:** Trung bình trộn cường độ lân cận, làm mượt nhiễu nhưng cũng làm nhòe cạnh và chi tiết.

### Câu 5

Với vùng 3×3 gồm các giá trị 1, 1, 1, 1, 2, 2, 2, 2, 9, trung vị được chọn làm pixel mới là bao nhiêu?

A. 1  
B. 9  
C. 3  
D. 2  

**Đáp án:** D. **Giải thích:** Khi sắp xếp, giá trị đứng thứ năm trong chín số là 2.

### Câu 6

Chọn tất cả thao tác có thể dùng kernel tích chập để thực hiện (chọn nhiều).

A. Làm mờ ảnh  
B. Đổi tên tệp ảnh  
C. Làm sắc nét ảnh  
D. Phát hiện biên  

**Đáp án:** A, C, D. **Giải thích:** Kernel có thể được thiết kế để làm mờ, làm sắc nét hoặc ước lượng gradient tìm biên; đổi tên tệp không phải xử lý pixel.

### Câu 7

Đúng hay sai: trong OpenCV, filter2D() có thể áp dụng kernel lên các kênh màu của ảnh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** filter2D() thực hiện lọc tuyến tính trên ảnh; với ảnh nhiều kênh, phép lọc được áp dụng cho từng kênh.

### Câu 8

Giải thích ngắn gọn vì sao median filter thường xử lý nhiễu muối tiêu tốt hơn mean filter và nêu một giới hạn của nó.  
**Đáp án:** Median filter lấy giá trị giữa nên các điểm sáng hoặc tối bất thường ít kéo lệch kết quả như phép lấy trung bình. Tuy nhiên, nó có thể làm mất chi tiết nhỏ, chẳng hạn một pixel nằm trên cạnh vật thể.

### Câu 9

Trong OpenCV, ảnh màu đọc vào thường có thứ tự kênh nào?

A. RGB  
B. BGR  
C. GRB  
D. BRG  

**Đáp án:** B. **Giải thích:** Thứ tự kênh màu mặc định thường gặp của ảnh đọc bằng OpenCV là BGR.

### Câu 10

Đúng hay sai: trong biểu thức $I_{out}=\alpha I_{in}+\beta$, alpha thường điều chỉnh tương phản và beta điều chỉnh độ sáng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Alpha nhân cường độ nên điều chỉnh độ tương phản; beta cộng vào cường độ nên dịch độ sáng.

## 12. Tóm tắt kiến thức

- Phép toán không gian tạo pixel đầu ra từ một vùng lân cận và tận dụng quan hệ giữa các pixel.
- Tích chập trượt kernel qua ảnh; padding xử lý vùng thiếu tại biên.
- Mean và Gaussian làm mượt nhưng có thể làm mờ cạnh; median hữu ích với nhiễu muối tiêu.
- Sobel ước lượng Gx, Gy; kết hợp gradient làm vùng biên nổi rõ.
- Trong OpenCV, filter2D lọc bằng kernel; GaussianBlur làm mượt và Sobel tính gradient.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Introduction to Computer Vision and Image Processing (IBM).
- Convolution và linear filtering
- Gaussian blur và median filter
- Sobel operator và image gradient
- OpenCV filter2D, GaussianBlur, Sobel

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Xử lý ảnh với OpenCV và Pillow](./06-on-tap-xu-ly-anh-voi-opencv-va-pillow.md) để củng cố các phép biến đổi và lọc ảnh đã học trong module.
