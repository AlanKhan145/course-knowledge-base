---
id: "ibm-cv--05"
title: "Ảnh số, định dạng ảnh, Pillow và OpenCV"
description: "Giải thích cách ảnh được biểu diễn bằng pixel, phân biệt định dạng phổ biến và đọc, chuyển đổi ảnh bằng Pillow cùng OpenCV."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "opencv", "pillow", "anh-so"]
objectives:
  - "Giải thích cách pixel, cường độ sáng và kênh màu biểu diễn ảnh số."
  - "So sánh ảnh xám, ảnh RGB, mặt nạ ảnh và khung hình video."
  - "Phân biệt JPEG và PNG theo cách nén và khả năng hỗ trợ trong suốt."
  - "Vận dụng Pillow và OpenCV để mở, chuyển đổi, tách kênh và lưu ảnh."
prerequisites:
  - "Ôn tập: Giới thiệu thị giác máy tính"
assessment: true
---

# Ảnh số, định dạng ảnh, Pillow và OpenCV
> [!SUMMARY] Tóm tắt nhanh
> Ảnh số là dữ liệu dạng lưới, trong đó mỗi pixel lưu cường độ sáng hoặc các giá trị màu. Hiểu cách dữ liệu được sắp xếp giúp bạn đọc ảnh đúng, tránh nhầm kênh màu và chọn công cụ phù hợp.

## 1. Tổng quan
Máy tính không nhìn ảnh như con người mà xử lý một mảng số. Mỗi phần tử của mảng tương ứng với một điểm ảnh, và cách diễn giải các con số quyết định ảnh là xám, màu hay mặt nạ. Trong module này, đây là nền tảng trước khi thao tác pixel, histogram, biến đổi hình học và lọc ảnh. Ta sẽ dùng Pillow để thao tác ảnh ở mức tiện dụng và OpenCV cho các thao tác xử lý thị giác phổ biến. Mục tiêu là biết dữ liệu mình đang cầm có cấu trúc gì trước khi biến đổi nó.

## 2. Mục tiêu học tập
- [ ] Giải thích cách pixel, cường độ sáng và kênh màu biểu diễn ảnh số.
- [ ] So sánh ảnh xám, ảnh RGB, mặt nạ ảnh và khung hình video.
- [ ] Phân biệt JPEG và PNG theo cách nén và khả năng hỗ trợ trong suốt.
- [ ] Dùng Pillow và OpenCV để mở, chuyển đổi, tách kênh và lưu ảnh.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Ôn tập: Giới thiệu thị giác máy tính](../01-gioi-thieu-thi-giac-may-tinh/04-on-tap-gioi-thieu-thi-giac-may-tinh.md). Cần nhớ ảnh đầu vào là dữ liệu mà chương trình có thể biểu diễn và xử lý; Python dùng biến để giữ dữ liệu, còn chỉ số mảng thường bắt đầu từ 0.

## 4. Thử đoán trước
1. Nếu pixel xám có giá trị 0, bạn dự đoán nó đen hay trắng?
2. Một ảnh RGB có bao nhiêu giá trị màu tại mỗi pixel?
3. Vì sao ảnh đọc bằng OpenCV có thể hiện màu sai khi đưa thẳng sang cách hiển thị thường dùng RGB?

## 5. Kiến thức cốt lõi

### 5.1. Ảnh số là lưới các con số
**Digital image** (ảnh số) là một mảng hình chữ nhật gồm các số. Mỗi ô của lưới là **pixel** (điểm ảnh), mang giá trị cường độ sáng hoặc giá trị màu. Ảnh xám chỉ cần một giá trị cho mỗi pixel. Với kiểu biểu diễn 8 bit thường gặp, giá trị nằm từ 0 đến 255, tức 256 mức: 0 là đen hoàn toàn, 255 là trắng hoàn toàn.

**Intensity** (cường độ sáng) mô tả pixel sáng hay tối. **Contrast** (độ tương phản) là mức chênh lệch cường độ giữa các vùng. Khi vùng sáng và tối khác biệt rõ, đường nét thường dễ nhận ra hơn; tương phản cao không tự động đồng nghĩa ảnh tốt hơn trong mọi trường hợp, vì chi tiết vùng quá sáng hoặc quá tối có thể mất.

### 5.2. Số mức sáng và tọa độ
Giảm số mức sáng nghĩa là gom nhiều giá trị gần nhau thành ít mức đại diện. Theo ví dụ trong tài liệu khóa học: 256 mức giữ nguyên độ sắc nét; 32 mức nhìn vẫn rõ và ít thay đổi; 16 mức có thể mờ nhẹ ở vùng ít tương phản; 8 mức bắt đầu trông kỳ lạ; còn 2 mức tạo cảm giác tranh đen trắng hoặc hoạt hình. Đây là mô tả trực quan, không phải cam kết cho mọi ảnh.

Kích thước ảnh thường viết theo chiều cao và chiều rộng: số hàng là **height** (chiều cao), số cột là **width** (chiều rộng). Pixel được định vị bằng (hàng, cột): hàng tăng từ trên xuống, cột tăng từ trái sang phải. Vì vậy pixel ở góc trên trái thường có chỉ số hàng 0, cột 0.

### 5.3. Ảnh màu, mặt nạ và video
Ảnh **RGB** (đỏ, xanh lá, xanh dương) có ba kênh. Có thể xem mỗi kênh như một ảnh xám mô tả cường độ của màu đó. Một mảng ảnh màu thường có ba chiều: hàng, cột, kênh. Trong quy ước RGB, chỉ số kênh 0 là đỏ, 1 là xanh lá và 2 là xanh dương.

**Image mask** (mặt nạ ảnh) là ảnh nhị phân dùng để xác định vùng cần quan tâm. Quy ước thường dùng là 1 cho vùng đối tượng (trắng) và 0 cho nền (đen), dù một số thư viện hoặc thao tác có thể biểu diễn trắng bằng 255. Video có thể hiểu là chuỗi **frames** (khung hình); mỗi khung hình là một ảnh tĩnh được ghi ở một thời điểm.

### 5.4. Định dạng tệp và thư viện
JPEG thường nén mạnh nên tệp nhỏ, thích hợp cho ảnh chụp; cách nén này có thể làm thay đổi dữ liệu ảnh. PNG thường giữ dữ liệu chính xác hơn và hỗ trợ nền trong suốt. Định dạng tệp không đồng nhất với cấu trúc mảng trong bộ nhớ: một ảnh PNG sau khi mở vẫn có thể được chuyển thành RGB hoặc ảnh xám.

**Pillow** (thư viện Python xử lý ảnh, gói được nhập dưới tên PIL) có API tiện để mở ảnh, xem thuộc tính, chuyển xám và tách kênh. **OpenCV** (thư viện thị giác máy tính) cung cấp các thao tác đọc, chuyển đổi và xử lý ảnh. Một khác biệt dễ gây lỗi là OpenCV thường đọc ảnh màu theo thứ tự BGR, còn Pillow dùng RGB.

| Đặc điểm | JPEG | PNG |
|---|---|---|
| Nén | Thường nén tốt, tệp nhỏ | Thường giữ dữ liệu chính xác hơn |
| Trong suốt | Không phải lựa chọn thông thường cho nền trong suốt | Hỗ trợ nền trong suốt |
| Thường dùng | Ảnh chụp, khi cần dung lượng gọn | Đồ họa, ảnh cần vùng trong suốt |

### 5.5. Quy trình dữ liệu ảnh
```mermaid
flowchart LR
A["Tệp ảnh"] --> B["Pillow hoặc OpenCV đọc ảnh"]
B --> C["Mảng pixel"]
C --> D["Chuyển màu hoặc tách kênh"]
D --> E["Hiển thị hoặc lưu tệp"]
```

## 6. Giải thích chi tiết
Trong Pillow, `image.size` trả về (rộng, cao), tức thứ tự khác với cách mô tả mảng theo (hàng, cột). `image.mode` cho biết kiểu dữ liệu màu, chẳng hạn `RGB` hoặc `L` (ảnh xám), còn `image.format` cho biết định dạng tệp mà Pillow nhận diện. Luôn kiểm tra các thuộc tính này thay vì suy đoán chỉ từ phần mở rộng tên tệp.

Khi chuyển đối tượng ảnh thành NumPy array, ảnh xám thường thành mảng hai chiều; ảnh RGB thường thành mảng ba chiều theo hàng, cột, kênh. Điều này cho phép thư viện xử lý dữ liệu số trực tiếp. Hình màu có thể có thêm kênh alpha biểu diễn độ trong suốt, nên không phải ảnh nào cũng chỉ có ba kênh.

> [!TIP] Kiểm tra thứ tự
> Trước khi hiển thị hoặc đưa mảng vào bước tiếp theo, kiểm tra `shape`, `mode` và quy ước kênh màu. Nếu màu đỏ và xanh bị đổi chỗ, hãy nghi ngờ khác biệt RGB/BGR.

OpenCV có thể trả về `None` nếu đường dẫn không đọc được, chẳng hạn do sai tên tệp hoặc tệp không hợp lệ. Kiểm tra kết quả trước khi gọi `cvtColor`. Khi lưu bằng `imwrite`, phần mở rộng thường quyết định định dạng mã hóa; lưu JPEG cũng có thể làm mất dữ liệu do nén.

> [!WARNING] Không nhầm trục
> `size` của Pillow là (rộng, cao), trong khi chỉ số mảng ảnh thường truy cập theo `[hàng, cột]`. Đổi thứ tự có thể khiến vùng ảnh được chọn sai ở các bước sau.

Ví dụ chuyển BGR sang RGB không làm thay đổi nội dung cảnh; nó đổi cách sắp xếp các kênh để công cụ nhận RGB diễn giải đúng. Chuyển sang grayscale gộp thông tin màu thành cường độ sáng, nên sau đó không thể lấy lại chính xác màu ban đầu chỉ từ ảnh xám.

## 7. Ví dụ minh họa
Giả sử bạn mở một ảnh chụp bằng OpenCV để hiển thị bằng thư viện mong đợi RGB.

1. Đọc tệp bằng `cv2.imread`. Mảng màu OpenCV có thứ tự BGR.
2. Đổi sang RGB bằng `cv2.cvtColor(img, cv2.COLOR_BGR2RGB)` trước khi hiển thị. Lý do là cùng ba con số nhưng thứ tự khác sẽ làm màu đỏ và xanh bị diễn giải nhầm.
3. Nếu chỉ cần độ sáng, tạo ảnh xám bằng `cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)`. Kết quả có một giá trị mỗi pixel.
4. Nếu muốn thao tác theo kiểu Pillow, mở ảnh và kiểm tra `format`, `size`, `mode`. Với ảnh màu RGB, `image.split()` trả về ba kênh `r, g, b`.

Mã tối thiểu với Pillow:
```python
from PIL import Image, ImageOps
import numpy as np

image = Image.open("ten_tep.jpg")
print(image.format, image.size, image.mode)
gray = ImageOps.grayscale(image)
r, g, b = image.convert("RGB").split()
arr = np.array(image)
```
`convert("RGB")` giúp bảo đảm thao tác tách ba kênh phù hợp nếu ảnh gốc ở chế độ khác. Mảng `arr` là dữ liệu số để xử lý tiếp.

## 8. Thực hành
Dùng một tệp ảnh sẵn có trên máy. Tự viết chương trình để mở ảnh bằng Pillow, xem thuộc tính, tạo ảnh xám, chuyển thành mảng NumPy; sau đó đọc cùng tệp bằng OpenCV, đổi BGR sang RGB, tách ba kênh và lưu ảnh mới.

- [ ] In `format`, `size` và `mode` của ảnh Pillow.
- [ ] Tạo ảnh xám bằng `ImageOps.grayscale`.
- [ ] Chuyển ảnh sang NumPy array và quan sát số chiều.
- [ ] Đọc bằng OpenCV, kiểm tra trường hợp đọc thất bại.
- [ ] Chuyển BGR sang RGB và lưu kết quả bằng `cv2.imwrite`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
from PIL import Image, ImageOps
import numpy as np
import cv2

path = "ten_tep.jpg"
image = Image.open(path)
print(image.format, image.size, image.mode)
gray = ImageOps.grayscale(image)
arr = np.array(image)

img = cv2.imread(path)
if img is None:
    raise FileNotFoundError(path)
img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
blue, green, red = cv2.split(img)
cv2.imwrite("anh_moi.jpg", img)
```

`cv2.split` trả các kênh theo thứ tự tương ứng với mảng BGR của OpenCV. Tên biến `blue`, `green`, `red` thể hiện thứ tự đó.
</details>

## 9. Những lỗi thường gặp
- **Nhầm RGB với BGR** — kiểm tra thư viện tạo mảng; đổi bằng `cv2.COLOR_BGR2RGB` khi cần RGB.
- **Nhầm kích thước với shape** — Pillow `size` là (rộng, cao), còn mảng thường có trục đầu là hàng.
- **Nhầm ảnh xám với ảnh nhị phân** — ảnh xám có nhiều mức sáng; mặt nạ nhị phân chỉ phân vùng đối tượng và nền.
- **Nhầm định dạng với mode** — JPEG/PNG là định dạng tệp; `RGB`/`L` là cách biểu diễn ảnh trong bộ nhớ.

## 10. Giải thích bằng lời của bạn
Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau:
1. Ảnh số là mảng gì, và mỗi pixel mang thông tin nào?
2. Vì sao giảm số mức sáng có thể làm ảnh trông khác đi?
3. Nêu khác biệt giữa RGB của Pillow và thứ tự màu thường gặp trong OpenCV.
4. Khi nào bạn sẽ chọn PNG thay vì JPEG?

## 11. Câu hỏi ôn tập

### Câu 1
Trong ảnh xám 8 bit theo quy ước đang học, giá trị nào biểu diễn trắng hoàn toàn?

A. 0  
B. 128  
C. 255  
D. 256  

**Đáp án:** C. **Giải thích:** Dải giá trị là 0 đến 255; 255 là trắng, còn 0 là đen.

### Câu 2
Một ảnh có 40 hàng và 60 cột. Kích thước theo (rộng, cao) là gì?

A. (60, 40)  
B. (40, 60)  
C. (40, 40)  
D. (60, 60)  

**Đáp án:** A. **Giải thích:** Chiều rộng bằng số cột là 60 và chiều cao bằng số hàng là 40.

### Câu 3
Chọn nhiều nhận định đúng về ảnh màu RGB. (chọn nhiều)

A. Mỗi pixel có thể có giá trị ở ba kênh màu.  
B. Kênh 0 theo quy ước RGB là xanh dương.  
C. Mỗi kênh có thể xem như một ảnh xám riêng.  
D. Mảng ảnh RGB thường có trục hàng, cột và kênh.  

**Đáp án:** A, C, D. **Giải thích:** RGB gồm đỏ, xanh lá, xanh dương theo thứ tự; vì vậy kênh 0 là đỏ, không phải xanh dương.

### Câu 4
Đúng hay sai: Video có thể được biểu diễn như chuỗi khung hình, trong đó mỗi khung hình là một ảnh tĩnh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi frame là một ảnh tĩnh tại một thời điểm; chuỗi frame tạo thành video.

### Câu 5
Cần lưu biểu tượng có vùng nền trong suốt. Lựa chọn nào phù hợp hơn?

A. JPEG vì luôn giữ nền trong suốt.  
B. PNG vì hỗ trợ nền trong suốt.  
C. JPEG vì không nén dữ liệu.  
D. PNG vì chỉ chứa ảnh xám.  

**Đáp án:** B. **Giải thích:** PNG hỗ trợ nền trong suốt; JPEG không phải lựa chọn thông thường cho đặc tính này.

### Câu 6
Khi dùng `cv2.imread` để đọc ảnh màu, thứ tự kênh thường gặp là gì?

A. RGB  
B. GBR  
C. BGR  
D. GRB  

**Đáp án:** C. **Giải thích:** OpenCV thường lưu kênh theo BGR; có thể đổi sang RGB bằng `cv2.cvtColor`.

### Câu 7
Nêu hai thuộc tính của ảnh Pillow và giải thích chúng cho biết điều gì.

**Đáp án:** `size` cho biết kích thước ảnh theo (rộng, cao), còn `mode` cho biết cách biểu diễn màu như RGB hoặc L. `format` cho biết định dạng tệp như JPEG hoặc PNG.

## 12. Tóm tắt kiến thức
- Ảnh số là lưới pixel; ảnh xám thường dùng cường độ từ 0 đến 255 với 256 mức.
- Hàng đi từ trên xuống, cột đi từ trái sang; RGB có ba kênh màu.
- Mặt nạ phân biệt vùng đối tượng với nền; video là chuỗi khung hình.
- JPEG thường gọn; PNG hỗ trợ trong suốt và thường giữ dữ liệu chính xác hơn.
- Pillow thuận tiện cho thao tác ảnh; OpenCV thường dùng thứ tự BGR khi đọc ảnh màu.

## 13. Tài liệu tham khảo
- Introduction to Computer Vision and Image Processing (IBM), khóa học trên Coursera.
- Pillow Image Class và ImageOps.
- OpenCV image processing và color conversions.
- NumPy array indexing.

## 14. Bài học tiếp theo
[Sao chép, lật, cắt và vẽ lên ảnh theo pixel](./02-sao-chep-lat-cat-va-ve-len-anh-theo-pixel.md) giúp bạn dùng cấu trúc pixel vừa học để thao tác trực tiếp lên ảnh.
