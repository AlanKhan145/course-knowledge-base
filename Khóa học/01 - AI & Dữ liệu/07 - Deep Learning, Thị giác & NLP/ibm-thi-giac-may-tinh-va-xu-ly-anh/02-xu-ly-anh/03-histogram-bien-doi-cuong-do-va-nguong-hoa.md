---
id: "ibm-cv--07"
title: "Histogram, biến đổi cường độ và ngưỡng hóa"
description: "Đọc histogram và vận dụng các phép biến đổi cường độ, cân bằng histogram cùng ngưỡng hóa để làm rõ hoặc tách vùng ảnh."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "opencv", "histogram", "nguong-hoa"]
objectives:
  - "Giải thích cách histogram biểu diễn số pixel theo mức cường độ."
  - "So sánh ảnh âm bản, điều chỉnh độ sáng, tương phản và cân bằng histogram."
  - "Vận dụng ngưỡng hóa nhị phân và Otsu để tạo ảnh nhị phân."
  - "Nhận diện giới hạn của histogram và ngưỡng hóa khi phân tích ảnh."
prerequisites:
  - "Sao chép, lật, cắt và vẽ lên ảnh theo pixel"
assessment: true
---

# Histogram, biến đổi cường độ và ngưỡng hóa
> [!SUMMARY] Tóm tắt nhanh
> Bài học chỉ ra cách đọc phân bố mức sáng và thay đổi giá trị pixel để tăng khả năng quan sát hoặc tách đối tượng khỏi nền. Đây là các thao tác cơ bản trước khi chuyển sang biến đổi hình học và lọc ảnh.

## 1. Tổng quan
Sau khi đã thao tác trực tiếp với pixel, ta có thể xem ảnh qua phân bố mức sáng thay vì chỉ nhìn bằng mắt. Histogram giúp nhận ra ảnh tập trung ở vùng tối, vùng sáng hay có độ tương phản hẹp. Các phép biến đổi cường độ thay đổi từng pixel độc lập, còn ngưỡng hóa gộp pixel thành các lớp như đen và trắng. Những thao tác này là bước chuẩn bị cho các bài lọc ảnh và phân tích đặc trưng về sau.

## 2. Mục tiêu học tập
- [ ] Giải thích cách histogram biểu diễn số pixel theo mức cường độ.
- [ ] So sánh ảnh âm bản, điều chỉnh độ sáng, tương phản và cân bằng histogram.
- [ ] Vận dụng ngưỡng hóa nhị phân và Otsu để tạo ảnh nhị phân.
- [ ] Nhận diện giới hạn của histogram và ngưỡng hóa khi phân tích ảnh.

## 3. Kiến thức cần chuẩn bị
Đọc [Sao chép, lật, cắt và vẽ lên ảnh theo pixel](./02-sao-chep-lat-cat-va-ve-len-anh-theo-pixel.md). Cần nhớ ảnh xám 8 bit có các mức cường độ từ 0 (đen) đến 255 (trắng), và mỗi pixel có thể được truy cập bằng chỉ số hàng, cột. Trong bài này, phép biến đổi cường độ không cần biết pixel bên cạnh.

## 4. Thử đoán trước
1. Nếu cộng cùng một lượng vào mọi pixel, histogram thường dịch theo hướng nào?
2. Ảnh có một vùng đối tượng tối và nền sáng có thể tách bằng thao tác nào?
3. Vì sao làm ảnh tương phản mạnh hơn đôi khi khiến ảnh mất chi tiết?

## 5. Kiến thức cốt lõi

### 5.1. Histogram đếm pixel theo mức sáng
**Histogram** (biểu đồ tần suất) của ảnh xám đếm số pixel ứng với từng mức cường độ. Có thể lưu nó dưới dạng mảng: chỉ số là mức $r$, giá trị tại chỉ số đó là số pixel có mức $r$. Với ảnh xám 8 bit, có 256 mức từ 0 đến 255. Trên đồ thị, trục ngang biểu diễn cường độ từ tối đến sáng; cột cao ở bên trái cho biết nhiều pixel tối, cột cao bên phải cho biết nhiều pixel sáng.

Giả sử một ảnh nhỏ có một pixel mức 0, năm pixel mức 1 và hai pixel mức 2. Histogram tương ứng là $[1,5,2]$. Tổng các số đếm bằng tổng số pixel. Đây là ví dụ ba mức đơn giản để minh họa cách đọc, không phải ảnh 8 bit.

### 5.2. Biến đổi cường độ là phép tính từng pixel
**Intensity transformation** (biến đổi cường độ) áp dụng độc lập lên từng pixel, không dựa vào pixel lân cận. Gọi ảnh gốc là $f$, ảnh kết quả là $g$, và hàm ánh xạ cường độ là $s=T(r)$. Khi đó, giá trị đầu ra tại tọa độ $(i,j)$ được tính từ giá trị tại đúng tọa độ ấy: $g(i,j)=T(f(i,j))$. Ta lặp lại phép tính cho mọi pixel. Nếu nhiều giá trị đầu vào cùng ánh xạ về một giá trị đầu ra, histogram sẽ co cụm; phép ánh xạ khác có thể làm nó dịch chuyển hoặc giãn rộng.

### 5.3. Ảnh âm bản đảo vùng tối và sáng
**Image negative** (ảnh âm bản) đảo mức cường độ theo công thức $g(i,j)=255-f(i,j)$. Pixel đen mức 0 thành trắng mức 255; pixel 255 thành 0. Các giá trị trung gian cũng đảo tương ứng, chẳng hạn 40 thành 215. Histogram bị lật từ đầu tối sang đầu sáng và ngược lại. Phép này có thể làm một số chi tiết dễ nhìn hơn, nhưng không đảm bảo ảnh rõ hơn với mọi nội dung.

### 5.4. Độ sáng và tương phản
Một mô hình tuyến tính thường dùng là $g(i,j)=\alpha f(i,j)+\beta$. Hệ số $\beta$ điều chỉnh độ sáng bằng cách cộng một lượng gần như đồng đều; $\alpha$ điều chỉnh tương phản bằng cách kéo các giá trị xa hoặc gần nhau quanh mức tham chiếu. Tăng $\beta$ thường đẩy histogram sang phải. Tăng $\alpha$ thường làm phân bố giãn rộng; nếu quá lớn, nhiều giá trị vượt phạm vi biểu diễn sẽ bị giới hạn ở 255 và vùng sáng bị cháy.

OpenCV có hàm `cv2.convertScaleAbs(f, alpha=..., beta=...)` để áp dụng hệ số và giới hạn kết quả trong khoảng 0–255, đồng thời lấy trị tuyệt đối. Vì vậy, nếu chủ đích là một ánh xạ tuyến tính có thể cho giá trị âm, cần lưu ý bước trị tuyệt đối của hàm này có thể khác với ý nghĩa phép cắt ngưỡng thông thường.

### 5.5. Cân bằng histogram
**Histogram equalization** (cân bằng histogram) tự xây dựng một ánh xạ cường độ nhằm phân bố mức sáng rộng hơn, thường để cải thiện độ tương phản toàn cục. Trong OpenCV, `cv2.equalizeHist(img)` nhận ảnh xám 8 bit và trả ảnh đã cân bằng. Tên gọi “cân bằng” không có nghĩa mọi ảnh đầu ra sẽ có histogram phẳng hoàn hảo. Kết quả phụ thuộc phân bố ảnh; chi tiết yếu có thể rõ hơn, nhưng nhiễu hoặc khác biệt nhỏ cũng có thể bị nhấn mạnh.

### 5.6. Ngưỡng hóa tạo ảnh nhị phân
**Thresholding** (ngưỡng hóa) kiểm tra từng pixel với một ngưỡng $t$. Trong ngưỡng hóa nhị phân, nếu giá trị lớn hơn ngưỡng thì đặt thành trắng; nếu nhỏ hơn hoặc bằng thì đặt thành đen. Vì vậy ảnh đầu ra chỉ có hai mức, dù ảnh đầu vào có nhiều mức. **Segmentation** (phân đoạn ảnh) là việc chia ảnh thành vùng có ý nghĩa; ngưỡng hóa có thể hỗ trợ phân đoạn khi đối tượng và nền khác nhau đủ rõ về cường độ.

```mermaid
flowchart LR
A["Ảnh xám"] --> B["Đếm mức sáng"]
B --> C["Chọn ngưỡng"]
C --> D["Pixel trên ngưỡng thành trắng"]
C --> E["Pixel còn lại thành đen"]
```

Trong OpenCV, `cv2.threshold(img, thresh_value, 255, cv2.THRESH_BINARY)` trả về một cặp gồm ngưỡng được dùng và ảnh kết quả. Đối số thứ ba là giá trị trắng tối đa; kiểu `THRESH_BINARY` xác định đầu ra là 0 hoặc giá trị tối đa. Theo quy tắc nhị phân của OpenCV, pixel lớn hơn ngưỡng thành giá trị tối đa, còn pixel bằng hoặc nhỏ hơn thành 0. Ví dụ ngưỡng 1, giá trị tối đa 255 sẽ biến pixel 0 và 1 thành đen, pixel từ 2 trở lên thành trắng.

### 5.7. Otsu chọn ngưỡng tự động
**Otsu’s method** (phương pháp Otsu) ước lượng một ngưỡng từ histogram để phân chia ảnh thành hai nhóm cường độ. Có thể dùng khi chưa rõ nên chọn ngưỡng thủ công nào, đặc biệt khi phân bố có hai cụm tương đối tách biệt. Trong OpenCV, truyền ngưỡng ban đầu 0 cùng `cv2.THRESH_BINARY + cv2.THRESH_OTSU`; giá trị `ret` là ngưỡng được tính, còn `new_img` là ảnh sau ngưỡng hóa. Kết quả có thể gần với ngưỡng thủ công hợp lý, nhưng không đảm bảo phù hợp khi histogram phức tạp hoặc hai vùng chồng lấn mạnh.

| Phương pháp | Điều khiển chính | Dùng khi |
|---|---|---|
| Ngưỡng thủ công | Người dùng chọn $t$ | Có hiểu biết về dải cường độ cần tách |
| Otsu | Ước lượng $t$ từ histogram | Hai cụm cường độ có xu hướng tách biệt |
| Cân bằng histogram | Ánh xạ phân bố cường độ | Muốn cải thiện tương phản toàn cục |

## 6. Giải thích chi tiết
Histogram cho biết có bao nhiêu pixel ở mỗi mức, nhưng không cho biết chúng nằm ở đâu. Hai ảnh có thể có histogram giống nhau mà bố cục hoàn toàn khác: một ảnh có vùng tối ở góc, ảnh kia có các pixel tối rải đều. Vì vậy, histogram hữu ích để khảo sát phân bố toàn ảnh, nhưng không thay thế việc quan sát không gian và vị trí đối tượng.

Khi biến đổi cường độ, ta không đổi tọa độ pixel. Điều này phân biệt các phép biến đổi trong bài với co giãn, tịnh tiến hay xoay sẽ học ở bài tiếp theo. Trong ảnh âm bản, thứ tự sáng tối đảo. Với phép cộng $\beta$, hình dạng phân bố gần như giữ nguyên nếu không giá trị nào bị cắt ở biên. Phép nhân $\alpha$ làm các chênh lệch lớn hơn hoặc nhỏ hơn. Sau cùng, mọi phép toán phải được biểu diễn trong dải pixel hợp lệ; việc cắt giá trị ngoài dải làm mất thông tin.

> [!TIP] Đọc nhanh histogram
> Hãy nhìn vị trí các cột tập trung trước khi chọn thao tác. Cụm cột hẹp thường gợi ý dải cường độ hẹp; histogram không tự nói nguyên nhân là ánh sáng, vật liệu hay bố cục.

> [!WARNING] Ngưỡng không hiểu ngữ cảnh
> Một pixel sáng ở nền và một pixel sáng thuộc đối tượng được xử lý giống nhau nếu chúng có cùng cường độ. Bóng, ánh sáng không đều hoặc nền có độ sáng tương tự đối tượng có thể khiến một ngưỡng toàn cục tách sai.

Đôi khi histogram có hai đỉnh, gọi là phân bố hai đỉnh (**bimodal**). Có thể hình dung một cụm thuộc đối tượng cần giữ lại và cụm kia thuộc nền cần loại bỏ, chẳng hạn người đứng trước nền sáng hoặc người quay phim trong một cảnh có độ tương phản phù hợp. Tuy nhiên, đỉnh thấp không mặc nhiên là đối tượng và đỉnh cao không mặc nhiên là nền; phải kiểm tra ý nghĩa của ảnh và xem kết quả. Otsu hỗ trợ tìm ranh giới cường độ, không tự nhận diện “người” hay “camera man”.

## 7. Ví dụ minh họa
Giả sử nhóm kiểm tra ảnh xám của một vật tối trên nền sáng và muốn tạo mặt nạ trắng đen để bước sau xử lý vùng vật thể. Các giá trị dưới đây chỉ là ví dụ tính tay cho một hàng pixel: $[0, 40, 90, 150, 210, 255]$.

1. **Đọc phân bố:** mỗi giá trị xuất hiện một lần, nên histogram có một pixel ở mỗi mức vừa liệt kê. Đây là mô tả số lượng, chưa xác định vị trí nào là vật thể.
2. **Thử tăng độ sáng:** với $\alpha=1$ và $\beta=30$, phép tính cho kết quả chưa giới hạn là $[30,70,120,180,240,285]$. Giới hạn vào 0–255 đưa giá trị cuối về 255. Tính tay cho thấy pixel sáng nhất bị chạm trần.
3. **Tạo ảnh âm bản từ ảnh ban đầu:** lấy 255 trừ mỗi giá trị được $[255,215,165,105,45,0]$. Các đầu tối và sáng đảo ngược.
4. **Ngưỡng hóa ảnh ban đầu ở $t=100$:** giá trị 0, 40 và 90 thành 0; 150, 210 và 255 thành 255. Kết quả là $[0,0,0,255,255,255]$.
5. **Đánh giá:** nếu vật thể nằm trong nhóm tối, kết quả ở bước 4 có thể cần đảo màu để vật thể thành trắng. Cần xem vị trí và mục đích của mặt nạ; chỉ histogram không xác nhận nhóm nào là đối tượng.

## 8. Thực hành
Tự làm trên một ảnh xám nhỏ hoặc một ảnh xám bạn có sẵn. Ghi lại nhận xét bằng lời; không cần đánh giá chất lượng bằng con số.

- [ ] Vẽ hoặc liệt kê các mức cường độ xuất hiện và số lần xuất hiện để mô tả histogram.
- [ ] Tính ảnh âm bản theo công thức $255-f$ cho ba pixel bạn chọn.
- [ ] So sánh ảnh gốc với ảnh khi tăng $\beta$ và khi tăng $\alpha$; ghi nhận vùng nào có thể bị cắt về 0 hoặc 255.
- [ ] Thử ngưỡng thủ công, rồi thử Otsu nếu dùng OpenCV; quan sát pixel đối tượng và nền có bị phân loại nhầm không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Histogram là số đếm theo từng mức sáng, nên tổng số đếm phải bằng số pixel ảnh. Ảnh âm bản đảo từng mức, không đổi vị trí pixel. Tăng $\beta$ làm ảnh sáng hơn và tăng $\alpha$ có thể mở rộng độ chênh; nếu kết quả vượt dải thì phần vượt bị giới hạn. Ngưỡng thủ công áp dụng quy tắc cứng trên mọi pixel; Otsu tự ước lượng ngưỡng, nhưng cả hai đều có thể nhầm khi nền và đối tượng có cường độ chồng lấn.

</details>

## 9. Những lỗi thường gặp
- **Nhầm histogram với ảnh** — histogram chỉ đếm tần suất theo mức sáng, không giữ bố cục pixel.
- **Nhầm tăng sáng với tăng tương phản** — $\beta$ dịch mức sáng; $\alpha$ thay đổi độ chênh giữa các mức.
- **Nhầm cân bằng với làm phẳng tuyệt đối** — cân bằng histogram tạo ánh xạ tăng tương phản, không cam kết các cột cao bằng nhau.
- **Nhầm Otsu với nhận diện đối tượng** — Otsu chọn ngưỡng theo phân bố cường độ, không hiểu vật thể nào cần giữ.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích một histogram cho biết điều gì và không cho biết điều gì.
2. Hãy mô tả ảnh âm bản bằng công thức và một ví dụ pixel.
3. Hãy so sánh ảnh hưởng của $\alpha$ và $\beta$ lên ảnh.
4. Hãy nói khi nào ngưỡng hóa hoặc Otsu có thể thất bại.

## 11. Câu hỏi ôn tập

### Câu 1

Trong histogram ảnh xám, giá trị tại một chỉ số cường độ thường biểu diễn điều gì?

A. Số pixel có mức cường độ đó  
B. Tọa độ hàng của pixel sáng nhất  
C. Khoảng cách từ pixel tới tâm ảnh  
D. Số kênh màu được lưu trong ảnh  

**Đáp án:** A. **Giải thích:** Histogram đếm số pixel ứng với mỗi mức; nó không mã hóa tọa độ hay số kênh.

### Câu 2

Với ảnh xám 8 bit, công thức nào tạo ảnh âm bản?

A. $g(i,j)=f(i,j)+255$  
B. $g(i,j)=255-f(i,j)$  
C. $g(i,j)=f(i,j)/255$  
D. $g(i,j)=f(i,j)^2$  

**Đáp án:** B. **Giải thích:** Lấy 255 trừ cường độ sẽ đảo mức tối và sáng trong dải 0–255.

### Câu 3

Trong mô hình $g=\alpha f+\beta$, tham số nào chủ yếu điều chỉnh độ sáng bằng phép cộng?

A. $f$  
B. $g$  
C. $\beta$  
D. $\alpha$  

**Đáp án:** C. **Giải thích:** $\beta$ cộng vào giá trị pixel; $\alpha$ điều chỉnh độ chênh cường độ.

### Câu 4

Khi áp dụng ngưỡng nhị phân OpenCV với ngưỡng $t$, pixel bằng đúng $t$ thường được gán thế nào?

A. Giá trị tối đa  
B. Giữ nguyên giá trị ban đầu  
C. Trung bình của láng giềng  
D. 0  

**Đáp án:** D. **Giải thích:** Với `THRESH_BINARY`, chỉ giá trị lớn hơn ngưỡng thành giá trị tối đa; giá trị bằng hoặc thấp hơn thành 0.

### Câu 5

Phát biểu nào mô tả chính xác nhất vai trò của Otsu?

A. Tự ước lượng ngưỡng từ histogram để chia cường độ thành hai nhóm  
B. Tìm tọa độ và tên của mọi vật thể trong ảnh  
C. Xoay ảnh sao cho histogram có hai đỉnh  
D. Thay thế mọi pixel bằng giá trị trung bình của ảnh  

**Đáp án:** A. **Giải thích:** Otsu tìm ngưỡng dựa trên phân bố cường độ, không nhận diện ngữ nghĩa hay thay đổi hình học.

### Câu 6

Chọn các nhận định đúng về biến đổi cường độ (chọn nhiều).

A. Có thể ánh xạ nhiều pixel đầu vào về cùng một mức đầu ra  
B. Mỗi đầu ra bắt buộc phải phụ thuộc các pixel lân cận  
C. Ảnh âm bản đảo thứ tự tối và sáng trong dải cường độ  
D. Tăng tương phản quá mạnh có thể làm vùng sáng dồn về 255  

**Đáp án:** A, C, D. **Giải thích:** Biến đổi áp dụng từng pixel độc lập; ảnh âm bản đảo mức, còn tương phản quá mạnh có thể gây cắt ngưỡng vùng sáng.

### Câu 7

Đúng hay sai: Histogram cho biết chính xác vị trí không gian của từng pixel tối trong ảnh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Histogram chỉ đếm số pixel theo mức cường độ và bỏ qua vị trí của chúng.

### Câu 8

Vì sao một ngưỡng toàn cục có thể tách sai đối tượng khỏi nền trong ảnh có ánh sáng không đều?

**Đáp án:** Vì cùng một ngưỡng được áp dụng cho mọi vị trí, trong khi độ sáng của nền hoặc đối tượng có thể thay đổi theo vùng. Pixel nền và pixel đối tượng có thể chồng lấn về cường độ, khiến chúng bị gán cùng lớp.

## 12. Tóm tắt kiến thức
- Histogram đếm pixel theo từng mức cường độ; với ảnh xám 8 bit có 256 mức từ 0 đến 255.
- Biến đổi cường độ ánh xạ từng pixel độc lập và có thể làm histogram dịch chuyển hoặc giãn ra.
- Ảnh âm bản dùng $255-f$; $\beta$ điều chỉnh độ sáng, $\alpha$ điều chỉnh tương phản.
- Cân bằng histogram có thể cải thiện tương phản toàn cục nhưng không bảo đảm histogram phẳng hoàn toàn.
- Ngưỡng hóa tạo hai mức; Otsu ước lượng ngưỡng, còn chất lượng phân đoạn phụ thuộc vào độ tách biệt cường độ và ngữ cảnh ảnh.

## 13. Tài liệu tham khảo
- Introduction to Computer Vision and Image Processing (IBM)
- OpenCV: Histogram Equalization
- OpenCV: Thresholding Operations
- Image histogram
- Otsu’s method

## 14. Bài học tiếp theo
Tiếp tục với [Biến đổi hình học: co giãn, tịnh tiến, xoay](./04-bien-doi-hinh-hoc-co-gian-tinh-tien-xoay.md) để tìm hiểu cách thay đổi vị trí và kích thước nội dung ảnh thay vì chỉ đổi cường độ pixel.
