---
id: "ibm-cv--06"
title: "Sao chép, lật, cắt và vẽ lên ảnh theo pixel"
description: "Vận dụng sao chép, lật, cắt và vẽ theo pixel bằng Pillow, NumPy và OpenCV mà vẫn kiểm soát đúng tọa độ, kênh màu và dữ liệu ảnh."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "opencv", "pillow", "pixel"]
objectives:
  - "Giải thích sự khác nhau giữa gán tham chiếu và tạo bản sao ảnh độc lập."
  - "So sánh cách lật ảnh và quy ước tọa độ của Pillow với OpenCV."
  - "Vận dụng slicing để cắt ảnh xám và ảnh nhiều kênh theo hàng, cột."
  - "Tạo hình, ghi chữ và chồng một vùng ảnh bằng thao tác pixel hoặc API thư viện."
prerequisites:
  - "Ảnh số, định dạng ảnh, Pillow và OpenCV"
assessment: true
---

# Sao chép, lật, cắt và vẽ lên ảnh theo pixel
> [!SUMMARY] Tóm tắt nhanh
> Bài học này chỉ cách tạo bản sao độc lập, đổi hướng, lấy vùng con và thêm nét vẽ hoặc chữ lên ảnh. Nắm chắc thứ tự hàng, cột và kênh màu giúp bạn tránh làm hỏng ảnh gốc hoặc đặt nội dung sai vị trí.

## 1. Tổng quan
Ảnh số là mảng pixel, vì vậy nhiều thao tác tưởng như “chỉnh ảnh” thực chất là đọc, sắp xếp hoặc gán lại các phần tử của mảng. Trong module xử lý ảnh, bài này nối kiến thức biểu diễn ảnh với thao tác trực tiếp; tiếp theo, bạn sẽ học histogram, cường độ và ngưỡng hóa. Pillow cung cấp các hàm tiện cho lật, cắt, vẽ và dán ảnh; NumPy giúp truy cập theo chỉ số; OpenCV có các hàm vẽ và lật phổ biến. Ta sẽ làm rõ khi nào dữ liệu được dùng chung và hệ tọa độ của từng cách làm.

## 2. Mục tiêu học tập
- [ ] Giải thích sự khác nhau giữa gán tham chiếu và tạo bản sao ảnh độc lập.
- [ ] So sánh cách lật ảnh và quy ước tọa độ của Pillow với OpenCV.
- [ ] Vận dụng slicing để cắt ảnh xám và ảnh nhiều kênh theo hàng, cột.
- [ ] Tạo hình, ghi chữ và chồng một vùng ảnh bằng thao tác pixel hoặc API thư viện.

## 3. Kiến thức cần chuẩn bị
Đọc [Ảnh số, định dạng ảnh, Pillow và OpenCV](./01-anh-so-dinh-dang-anh-pillow-va-opencv.md). Cần nhớ ảnh xám thường là mảng hai chiều, còn ảnh màu thường có trục hàng, cột và kênh. Chỉ số hàng tăng từ trên xuống dưới, cột tăng từ trái sang phải; chỉ số Python bắt đầu từ 0.

## 4. Thử đoán trước
1. Nếu gán một ảnh vào hai biến rồi sửa pixel qua biến thứ nhất, biến thứ hai có thể bị ảnh hưởng không?
2. Với mảng ảnh, `array[2:5]` lấy những hàng nào?
3. Trong Pillow, tọa độ `(x, y)` của điểm vẽ có cùng thứ tự với `[hàng, cột]` không?

## 5. Kiến thức cốt lõi

### 5.1. Gán biến và sao chép ảnh
**Reference** (tham chiếu) là cách một biến trỏ tới đối tượng ảnh trong bộ nhớ. Nếu `A = baboon`, hai tên có thể cùng chỉ một đối tượng. Có thể dùng `id()` trong Python để kiểm tra danh tính đối tượng: nếu hai biến có cùng `id`, chúng trỏ tới cùng đối tượng tại thời điểm kiểm tra. Dùng `copy()` để tạo ảnh mới: `B = baboon.copy()`. Khi đó thay đổi dữ liệu ảnh gốc có thể ảnh hưởng `A`, nhưng không làm đổi bản sao `B`.

Sao chép hữu ích khi muốn giữ ảnh ban đầu để so sánh hoặc thử nhiều phép biến đổi. Không cần sao chép trong mọi tình huống; nếu dữ liệu đột nhiên thay đổi qua một biến khác, hãy kiểm tra xem các biến có đang cùng tham chiếu không.

### 5.2. Lật ảnh và đổi chỉ số
**Flipping** (lật ảnh) đổi vị trí pixel theo trục. Lật trái–phải đảo thứ tự cột; lật trên–dưới đảo thứ tự hàng. Một đường thẳng đứng sau khi lật trái–phải vẫn đứng nhưng đổi bên; nếu chuyển hàng và cột cho nhau thì đó là phép chuyển vị, không đơn giản là lật. Với ảnh màu, mọi kênh màu của pixel phải đi cùng pixel đó để màu không bị tách rời.

| Thao tác | Pillow | OpenCV | Ý nghĩa |
|---|---|---|---|
| Lật trên–dưới | `ImageOps.flip(image)` hoặc `FLIP_TOP_BOTTOM` | `cv2.flip(image, 0)` | Đảo thứ tự hàng |
| Lật trái–phải | `ImageOps.mirror(image)` hoặc `FLIP_LEFT_RIGHT` | `cv2.flip(image, 1)` | Đảo thứ tự cột |
| Lật cả hai chiều | Ghép hai phép lật | `cv2.flip(image, -1)` | Đảo hàng và cột |
| Xoay 90° theo chiều kim đồng hồ | Phép xoay/transpose phù hợp | `cv2.rotate(image, cv2.ROTATE_90_CLOCKWISE)` | Xoay, không chỉ phản chiếu |

Trong OpenCV, `flipCode` 0 nghĩa là lật quanh trục ngang (kết quả trên–dưới), 1 là lật quanh trục dọc (trái–phải), và -1 lật cả hai. Tên trục đôi khi gây nhầm; hãy kiểm tra bằng cách theo dõi hàng và cột bị đảo.

### 5.3. Cắt ảnh bằng chỉ số mảng
**Slicing** (cắt lát mảng) chọn một đoạn theo cú pháp `bắt_đầu:kết_thúc`, trong đó vị trí kết thúc không được lấy. Ví dụ, `array[2:5]` lấy hàng chỉ số 2, 3, 4. `array[:, 1:3]` giữ mọi hàng và lấy cột 1, 2. Phần cắt tạo ra vùng có hệ chỉ số riêng khi được xem như ảnh mới: pixel đầu vùng con trở thành hàng 0, cột 0.

Với ảnh màu dạng hàng–cột–kênh, `array[y0:y1, x0:x1, :]` chọn vùng chữ nhật và giữ toàn bộ kênh. Dấu `:` ở trục kênh nghĩa là lấy tất cả; có thể chọn một kênh cụ thể bằng chỉ số. Ảnh xám chỉ cần hai trục.

### 5.4. Cắt bằng Pillow và quy ước tọa độ
Pillow dùng `image.crop((left, upper, right, lower))`, với tọa độ theo thứ tự trái, trên, phải, dưới. Đây tương ứng với vùng từ hàng `upper` tới trước `lower`, và cột `left` tới trước `right`. Tên biến `upper` là hàng đầu tiên muốn lấy; `lower` xác định biên dưới. Tương tự, `left` là cột bắt đầu và `right` là biên phải. Nhớ rằng `image.size` trả về rộng, cao, còn mảng NumPy truy cập theo hàng, cột.

### 5.5. Gán pixel và vẽ hình
**Pixel manipulation** (thao tác pixel) là đổi giá trị tại một hoặc nhiều vị trí. Trong ảnh xám 8 bit, 0 là đen và 255 là trắng. Bắt đầu với mảng toàn số 0 rồi đặt một vùng thành 255 sẽ tạo hình chữ nhật sáng trên nền đen. Tương tự, gán vài pixel ở hàng 4 có thể tạo hai mắt; thêm pixel khác để gợi hình miệng.

Ảnh màu cần nêu rõ cả hàng, cột và kênh. Ví dụ mảng RGB dùng `[y, x, 0]` cho kênh đỏ. OpenCV thường lưu BGR nên kênh 0 là xanh dương. Muốn chồng một vùng ảnh lên ảnh đích, xác định tọa độ hàng/cột vùng đích, rồi gán các giá trị tương ứng; vùng nguồn và vùng đích phải có kích thước tương thích.

### 5.6. Vẽ, ghi chữ và dán ảnh bằng thư viện
Pillow có `ImageDraw.Draw(image_copy)` để tạo đối tượng vẽ. `rectangle()` nhận góc trên-trái, góc dưới-phải và `fill` để tô màu. `ImageFont` dùng để chọn font; `text()` nhận tọa độ góc trên-trái của chữ, nội dung và màu `fill`. `paste()` dán ảnh nguồn lên ảnh đích; tham số `box` chỉ tọa độ góc trên-trái. Chẳng hạn, có thể dán ảnh mèo lên ảnh Lenna tại vị trí đã chọn.

OpenCV dùng `cv2.rectangle(image, pt1, pt2, color, thickness)`, trong đó `pt1` là góc trái-trên, `pt2` là góc phải-dưới, `color` là màu và `thickness` là độ dày viền. Với `cv2.putText(image, text, org, font, scale, color, thickness)`, `org` là góc trái-dưới của chữ, khác Pillow. Tọa độ vẽ OpenCV là `(x, y)` tức cột trước, hàng sau.

```mermaid
flowchart LR
A["Ảnh gốc"] --> B["Sao chép nếu cần giữ nguyên"]
B --> C["Chọn phép lật hoặc vùng pixel"]
C --> D["Vẽ hoặc chồng nội dung"]
D --> E["Kiểm tra và lưu ảnh"]
```

## 6. Giải thích chi tiết
Sao chép và lật giải quyết hai vấn đề khác nhau. Sao chép tạo một đối tượng độc lập để các thay đổi sau đó không làm ảnh gốc bị ảnh hưởng. Lật tạo ảnh có thứ tự pixel khác, nhưng việc thư viện có tạo đối tượng mới hay không phụ thuộc API; nếu cần bảo toàn ảnh đầu vào, hãy chủ động sao chép trước khi dùng thao tác có thể sửa trực tiếp mảng.

> [!TIP] Theo dõi tọa độ
> Với mảng NumPy, viết `[y, x]` tức `[hàng, cột]`. Với Pillow và OpenCV khi vẽ, tọa độ thường viết `(x, y)` tức `(cột, hàng)`. Ghi tên biến `top`, `left`, `x`, `y` rõ ràng giúp giảm nhầm lẫn.

Slicing kết thúc ở biên loại trừ. Vì vậy nếu cần lấy hàng 2 đến 4 theo cách đếm chỉ số, phải viết `2:5`. Cắt theo pixel thường không nội suy: nó chọn lại dữ liệu đang có. Phép cắt không tự hiểu vật thể nào quan trọng; bạn phải chọn vùng dựa vào tọa độ.

> [!WARNING] Đừng đảo trục
> `array[y0:y1, x0:x1, :]` đặt hàng trước cột sau. Còn `crop((left, upper, right, lower))` đặt cột trước hàng. Đổi hai thứ tự này có thể tạo vùng sai hoặc vượt kích thước ảnh.

Khi vẽ trực tiếp bằng NumPy, một phép gán có thể sửa mảng tại chỗ. Giá trị cần phù hợp kiểu dữ liệu và số kênh: pixel xám là một số, pixel màu thường là bộ ba. Pillow và OpenCV giúp diễn đạt ý định dễ hơn, nhưng màu truyền cho OpenCV thường theo BGR, trong khi Pillow dùng RGB. Độ dày `thickness` của OpenCV là độ dày đường viền; giá trị âm thường dùng để tô kín hình chữ nhật.

Vẽ chữ có khác biệt tọa độ quan trọng: Pillow đặt điểm bắt đầu gần góc trên-trái của hộp chữ, OpenCV nhận gốc chữ ở phía dưới-trái. Nếu đổi thư viện mà dùng nguyên tọa độ, chữ có thể lệch lên hoặc xuống. Hãy xem trước ảnh đầu ra và điều chỉnh theo hệ tọa độ của API.

## 7. Ví dụ minh họa
Giả sử bạn có ảnh RGB và muốn giữ ảnh gốc, lấy vùng từ hàng 2 đến trước hàng 5, cắt cột 1 và 2, rồi vẽ một khung đỏ lên bản sao.

1. Tạo `image_copy = image.copy()` để phần vẽ không làm thay đổi đối tượng ban đầu.
2. Chuyển ảnh thành mảng NumPy. Dùng `arr[2:5, 1:3, :]`: lấy ba hàng có chỉ số 2, 3, 4; hai cột 1, 2; và toàn bộ kênh màu.
3. Tạo ảnh vùng con từ mảng đã cắt. Kích thước vùng con tính tay là 3 hàng × 2 cột, còn số kênh vẫn như ảnh gốc.
4. Dùng ImageDraw trên bản sao để vẽ khung. Pillow nhận tọa độ `(x, y)` và màu RGB, vì thế màu đỏ là `(255, 0, 0)` trong ảnh 8 bit.
5. Nếu cần đặt vùng con lên ảnh khác, dùng `paste()` với tọa độ góc trên-trái; kiểm tra vùng đích đủ chỗ và chọn cách xử lý alpha nếu ảnh có trong suốt.

Ví dụ mã cho phần cắt và vẽ bằng Pillow:

```python
from PIL import Image, ImageDraw
import numpy as np

image = Image.open("anh.jpg").convert("RGB")
image_copy = image.copy()
arr = np.array(image)
crop_array = arr[2:5, 1:3, :]
crop_image = Image.fromarray(crop_array)

draw = ImageDraw.Draw(image_copy)
draw.rectangle((1, 2, 20, 15), outline=(255, 0, 0), width=2)
```

Đoạn mã chỉ minh họa cấu trúc thao tác; kích thước ảnh thực tế cần đủ lớn để vùng vẽ nằm trong ảnh. Ở OpenCV, nếu thực hiện tương tự với `cv2.rectangle`, màu đỏ tương ứng BGR `(0, 0, 255)`.

## 8. Thực hành
Tạo ảnh xám đen trắng nhỏ bằng NumPy, vẽ một hình chữ nhật sáng bằng gán pixel, sau đó dùng Pillow tạo bản sao, lật trái–phải, cắt một vùng và ghi chữ. Tự chọn kích thước ảnh và tọa độ sao cho mọi vùng nằm trong biên.

- [ ] Khởi tạo mảng hai chiều có giá trị 0.
- [ ] Gán một vùng pixel thành 255 để tạo hình chữ nhật.
- [ ] Tạo bản sao và kiểm tra `id()` của hai đối tượng ảnh.
- [ ] Lật ảnh trái–phải, rồi cắt vùng bằng slicing hoặc `crop()`.
- [ ] Thêm chữ bằng `ImageDraw.text()` và kiểm tra ảnh gốc không đổi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
import numpy as np
from PIL import Image, ImageDraw, ImageOps

pixels = np.zeros((40, 60), dtype=np.uint8)
pixels[10:25, 15:35] = 255
image = Image.fromarray(pixels)
image_copy = image.copy()
flipped = ImageOps.mirror(image_copy)
cropped = flipped.crop((5, 5, 45, 30))

draw = ImageDraw.Draw(image_copy)
draw.text((2, 2), "A", fill=255)
```

Mảng ban đầu là ảnh xám, nên giá trị 255 tạo vùng trắng. `mirror()` lật trái–phải; `crop()` nhận trái, trên, phải, dưới. Chữ được vẽ trên bản sao, không phải ảnh `image` ban đầu.
</details>

## 9. Những lỗi thường gặp
- **Nhầm gán biến với sao chép** — gán thường tạo thêm tham chiếu; `copy()` tạo đối tượng ảnh độc lập.
- **Nhầm lật với xoay** — lật phản chiếu qua trục, còn xoay đổi hướng quanh tâm; xoay 90° không tương đương lật.
- **Nhầm hàng/cột với x/y** — mảng dùng `[y, x]`, tọa độ vẽ thường dùng `(x, y)`.
- **Nhầm màu RGB với BGR** — Pillow thường dùng RGB, OpenCV thường dùng BGR; hãy đổi thứ tự nếu chuyển giữa chúng.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả một tình huống nên dùng `copy()` trước khi chỉnh ảnh.
2. Hãy giải thích vì sao `array[2:5]` có ba hàng.
3. Hãy so sánh lật trái–phải với xoay 90 độ.
4. Hãy nêu một khác biệt giữa ghi chữ bằng Pillow và OpenCV.

## 11. Câu hỏi ôn tập

### Câu 1
Hai biến Python cùng có `id()` khi đang trỏ tới một đối tượng ảnh. Điều gì có khả năng xảy ra khi sửa dữ liệu qua một biến?

A. Biến kia có thể thấy thay đổi vì cùng tham chiếu đối tượng.  
B. Mỗi biến luôn giữ một bản sao pixel riêng.  
C. Ảnh tự chuyển thành ảnh xám.  
D. Python đổi thứ tự hàng và cột.  

**Đáp án:** A. **Giải thích:** Cùng `id()` cho biết hai tên đang trỏ tới cùng đối tượng; sửa đối tượng qua một tên có thể thấy qua tên kia.

### Câu 2
Trong mảng ảnh, biểu thức `array[2:5]` chọn những hàng nào?

A. Hàng 2, 3, 4, 5.  
B. Hàng 2, 3, 4.  
C. Hàng 1, 2, 3, 4.  
D. Hàng 0 đến 5.  

**Đáp án:** B. **Giải thích:** Điểm đầu được lấy còn điểm cuối 5 bị loại, nên các chỉ số là 2, 3, 4.

### Câu 3
Chọn nhiều nhận định đúng về cách lật ảnh màu (chọn nhiều).

A. Lật trái–phải đảo vị trí cột.  
B. Lật trên–dưới đảo vị trí hàng.  
C. Chỉ lật kênh đỏ, giữ nguyên vị trí xanh lá và xanh dương.  
D. Các kênh màu của cùng pixel cần di chuyển cùng nhau.  

**Đáp án:** A, B, D. **Giải thích:** Lật đổi vị trí pixel và toàn bộ giá trị kênh đi cùng pixel đó; chỉ đảo một kênh sẽ làm sai màu.

### Câu 4
Đúng hay sai: `array[:, 1:3, :]` trên ảnh màu giữ mọi hàng, lấy cột 1 và 2, đồng thời lấy tất cả kênh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dấu hai chấm lấy toàn bộ hàng hoặc kênh; lát cột `1:3` lấy cột 1 và 2.

### Câu 5
Trong OpenCV, `cv2.flip(image, 0)` thực hiện thao tác nào?

A. Lật trái–phải bằng cách đảo cột.  
B. Xoay 90 độ theo chiều kim đồng hồ.  
C. Lật trên–dưới bằng cách đảo hàng.  
D. Chuyển ảnh RGB sang ảnh xám.  

**Đáp án:** C. **Giải thích:** `flipCode` bằng 0 lật quanh trục ngang, tương ứng đảo hàng để đổi trên thành dưới.

### Câu 6
Khi gọi `cv2.putText`, `org` chỉ vị trí nào?

A. Góc trên-trái của hình chữ nhật bao quanh chữ.  
B. Tâm của toàn bộ ảnh.  
C. Góc trên-trái của ảnh.  
D. Góc trái-dưới làm gốc của chữ.  

**Đáp án:** D. **Giải thích:** OpenCV dùng góc trái-dưới của chữ làm gốc; Pillow thường định vị chữ từ phía trên-trái.

### Câu 7
Giả sử cần dán một ảnh mèo lên ảnh Lenna bằng Pillow tại vị trí bắt đầu ở cột 30, hàng 20. Tham số `box` của `paste()` nên mô tả điều gì?

A. Kích thước ảnh mèo theo hàng rồi cột.  
B. Tọa độ góc trên-trái `(30, 20)`.  
C. Kênh màu cần giữ lại khi dán.  
D. Góc dưới-phải của vùng ảnh nền.  

**Đáp án:** B. **Giải thích:** `box` nhận vị trí góc trên-trái, theo `(x, y)` tức `(cột, hàng)`.

### Câu 8
Nêu hai khác biệt cần nhớ khi vẽ một hình chữ nhật bằng Pillow và OpenCV.

**Đáp án:** Pillow dùng `ImageDraw.rectangle()` với tọa độ góc trên-trái và dưới-phải, còn OpenCV dùng `cv2.rectangle()` với `pt1`, `pt2`, màu và độ dày viền. Pillow thường biểu diễn màu RGB, trong khi OpenCV thường dùng BGR.

## 12. Tóm tắt kiến thức
- Gán biến có thể chia sẻ cùng một đối tượng; `copy()` tạo ảnh độc lập để chỉnh sửa an toàn hơn.
- Lật trên–dưới đảo hàng, lật trái–phải đảo cột; xoay 90° là phép biến đổi khác.
- Slicing dùng biên cuối loại trừ; ảnh màu thường truy cập theo hàng, cột, kênh.
- Pillow cắt theo trái, trên, phải, dưới; tọa độ vẽ thường là x, y.
- Có thể gán pixel, dùng ImageDraw, `paste()`, `cv2.rectangle()` và `cv2.putText()` để thêm nội dung.

## 13. Tài liệu tham khảo
- Introduction to Computer Vision and Image Processing (IBM), khóa học trên Coursera.
- Pillow ImageOps, ImageDraw và ImageFont.
- OpenCV Geometric Image Transformations và Drawing Functions.
- NumPy indexing and slicing.

## 14. Bài học tiếp theo
[Histogram, biến đổi cường độ và ngưỡng hóa](./03-histogram-bien-doi-cuong-do-va-nguong-hoa.md) giúp bạn phân tích phân bố độ sáng và biến đổi pixel dựa trên cường độ.
