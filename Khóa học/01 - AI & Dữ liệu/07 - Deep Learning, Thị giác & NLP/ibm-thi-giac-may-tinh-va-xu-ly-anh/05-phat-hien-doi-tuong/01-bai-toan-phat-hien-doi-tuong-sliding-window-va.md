---
id: "ibm-cv--25"
title: "Bài toán phát hiện đối tượng, sliding window và bounding box"
description: "Phân biệt phân loại ảnh với phát hiện đối tượng, mô tả hộp giới hạn và giải thích cách cửa sổ trượt tìm vùng ảnh có đối tượng."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "phat-hien-doi-tuong", "bounding-box", "opencv"]
objectives:
  - "Giải thích sự khác nhau giữa classification, classification + localization và object detection."
  - "Mô tả quy trình sliding window và nêu các giới hạn chính của phương pháp."
  - "Biểu diễn bounding box bằng hai quy ước tọa độ và đọc một ví dụ cụ thể."
  - "Giải thích đầu ra gồm lớp, hộp dự đoán và score, cùng vai trò của ngưỡng."
prerequisites:
  - "Ôn tập: Mạng nơ-ron và CNN cho phân loại ảnh"
assessment: true
---

# Bài toán phát hiện đối tượng, sliding window và bounding box
> [!SUMMARY] Tóm tắt nhanh
> Bài này phân biệt việc gán nhãn cho cả ảnh với việc tìm từng đối tượng và vị trí của chúng. Bạn sẽ hiểu cửa sổ trượt, hộp giới hạn, điểm tin cậy và cách các thành phần đó kết hợp thành một dự đoán.

## 1. Tổng quan
Một bộ phân loại ảnh có thể trả lời ảnh có mèo hay xe, nhưng thường không nói đối tượng nằm ở đâu. Khi cần đánh dấu vị trí và tìm nhiều đối tượng trong cùng ảnh, ta dùng bài toán phát hiện đối tượng. Hộp giới hạn biểu diễn vị trí, còn nhãn lớp cho biết loại đối tượng. Cửa sổ trượt là một cách trực quan để quét ảnh bằng nhiều vùng nhỏ, nối kiến thức phân loại đã học với các phương pháp phát hiện sẽ gặp ở các bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích sự khác nhau giữa classification, classification + localization và object detection.
- [ ] Mô tả quy trình sliding window và nêu các giới hạn chính của phương pháp.
- [ ] Biểu diễn bounding box bằng hai quy ước tọa độ và đọc một ví dụ cụ thể.
- [ ] Giải thích đầu ra gồm lớp, hộp dự đoán và score, cùng vai trò của ngưỡng.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ nội dung [Ôn tập: Mạng nơ-ron và CNN cho phân loại ảnh](../04-mang-no-ron/05-on-tap-mang-no-ron-va-cnn-cho-phan-loai-anh.md), đặc biệt là ý tưởng mô hình nhận ảnh và dự đoán lớp. Hai điểm cần nhớ: ảnh được biểu diễn bằng các giá trị pixel; mô hình phân loại học cách ánh xạ dữ liệu ảnh sang một hoặc nhiều nhãn. Bài này mở rộng đầu ra bằng vị trí không gian.

## 4. Thử đoán trước
1. Nếu ảnh có hai chiếc xe, một nhãn “xe” duy nhất có đủ để mô tả vị trí của cả hai không?
2. Khi quét ảnh bằng một ô vuông cố định, điều gì xảy ra nếu vật thể dài và hẹp?
3. Điểm tin cậy thấp có đồng nghĩa hộp chắc chắn nằm sai vị trí không?

## 5. Kiến thức cốt lõi

### 5.1. Ba nhiệm vụ khác nhau
**Classification** (phân loại) dự đoán lớp có trong ảnh, chẳng hạn “mũ”. Kết quả chỉ là tên lớp, không cung cấp tọa độ. Trong bài toán **classification + localization** (phân loại kèm định vị), mô hình dự đoán một đối tượng và vị trí của nó, thường dưới dạng bounding box. **Object detection** (phát hiện đối tượng) tìm nhiều đối tượng, gán lớp và vị trí cho từng đối tượng.

| Nhiệm vụ | Kết quả đầu ra | Trường hợp phù hợp |
|---|---|---|
| Classification | Tên lớp của ảnh | Một ảnh cần được gắn nhãn tổng quát |
| Classification + localization | Tên lớp và một bounding box | Tìm một đối tượng chính |
| Object detection | Nhiều lớp và nhiều bounding box | Tìm các vật thể có thể xuất hiện nhiều lần |

Ranh giới này nằm ở thông tin đầu ra. Nếu chỉ cần biết ảnh thuộc lớp nào, tọa độ có thể không cần thiết. Nếu một ảnh có nhiều vật thể, một hộp duy nhất cũng không thể mô tả đầy đủ cảnh đó.

### 5.2. Cửa sổ trượt quét ảnh
**Sliding window** (cửa sổ trượt) đặt một vùng ảnh có kích thước cố định lên ảnh, phân loại vùng đó, rồi dịch cửa sổ để kiểm tra vùng kế tiếp. Cách quét thường bắt đầu ở góc trên bên trái, đi sang phải và khi đến cuối hàng thì xuống hàng tiếp theo, giống cách đọc trang.

```mermaid
flowchart LR
A["Ảnh đầu vào"] --> B["Đặt cửa sổ tại vùng đầu"]
B --> C["Trích xuất vùng ảnh"]
C --> D["Bộ phân loại đánh giá vùng"]
D --> E["Dịch sang phải hoặc xuống hàng"]
E --> C
D --> F["Giữ vùng có đối tượng"]
```

Mỗi vùng được trích xuất và đưa vào bộ phân loại. Nếu bộ phân loại cho rằng vùng có đối tượng, hệ thống ghi nhận lớp tương ứng và vị trí vùng đó. Để quét hết ảnh, cửa sổ cần được dịch qua nhiều vị trí; cách này đơn giản để hình dung nhưng có thể tạo ra rất nhiều lần đánh giá.

### 5.3. Hộp giới hạn và tọa độ
**Bounding box** (hộp giới hạn) là hình chữ nhật bao quanh đối tượng. Một quy ước lưu hai góc: góc trên trái $(x_{min}, y_{min})$ và góc dưới phải $(x_{max}, y_{max})$. Quy ước khác lưu một góc cùng chiều rộng và chiều cao, chẳng hạn $(x, y, w, h)$; cần thống nhất góc $(x,y)$ đang chỉ góc nào.

Ví dụ hộp từ $(0,1)$ đến $(7,8)$ có góc trên trái $(0,1)$ và góc dưới phải $(7,8)$. Theo cách tính hiệu tọa độ, chiều rộng là $7-0=7$ và chiều cao là $8-1=7$ đơn vị tọa độ. Đây là phép tính tay; khi làm việc với pixel, cách quy ước biên có thể ảnh hưởng việc tính kích thước một pixel hoặc nhiều pixel.

Ký hiệu $hat{y}$ thường chỉ lớp dự đoán; $hat{x}$ hoặc $hat{y}$ có thể được dùng trong một số tài liệu cho biến dự đoán nói chung, nên phải đọc định nghĩa ký hiệu tại chỗ. Để tránh nhầm, có thể viết $hat{y}$ cho lớp và $widehat{box}$ cho hộp dự đoán. Dấu mũ cho biết đây là giá trị mô hình dự đoán, không phải nhãn thật.

### 5.4. Pipeline và nhãn huấn luyện
**Bounding box pipeline** là quy trình từ ảnh đầu vào $x$ đến các dự đoán. Một mẫu huấn luyện cần ảnh, nhãn lớp và bounding box thật. Mô hình học tương tự bài toán phân loại ở phần dự đoán lớp, đồng thời có thêm đầu ra là tọa độ hộp. Vì vậy, ngoài câu hỏi “đối tượng thuộc lớp nào?”, mô hình còn phải học “đối tượng nằm ở đâu?”.

Một đầu ra có thể được ký hiệu là lớp $hat{y}$ và hộp $widehat{box}$. Khi phát hiện nhiều vật thể, kết quả là một tập các dự đoán lớp và hộp, chứ không chỉ một cặp duy nhất.

### 5.5. Score và threshold
Mỗi dự đoán thường đi kèm **score** (điểm tin cậy) trong khoảng từ 0 đến 1. Điểm thấp, ví dụ 0.5, biểu thị mô hình ít chắc chắn hơn; điểm cao, ví dụ 0.99, biểu thị mô hình rất tin tưởng dự đoán của mình. **Threshold** (ngưỡng) là giá trị dùng để quyết định dự đoán nào được giữ lại: dự đoán dưới ngưỡng có thể bị loại.

## 6. Giải thích chi tiết
Cửa sổ trượt làm rõ một ý tưởng căn bản: nếu bộ phân loại biết nhận ra đối tượng trong một vùng, ta có thể thử nhiều vùng và ghi lại vùng có phản hồi phù hợp. Nhưng kết quả phụ thuộc vào kích thước, hình dạng và vị trí cửa sổ. Một cửa sổ cố định có thể vừa với một chiếc mũ nhưng cắt mất một phần xe; nếu đổi cửa sổ liên tục ở nhiều kích thước, số lần đánh giá tăng lên.

Tỷ lệ khung hình (**aspect ratio**) là quan hệ giữa chiều rộng và chiều cao. Đối tượng dài, hẹp có thể không khớp cửa sổ vuông. Kích thước đối tượng cũng thay đổi: cùng một vật thể có thể chiếm phần lớn ảnh ở gần máy ảnh nhưng chỉ chiếm vùng nhỏ ở xa. Cửa sổ có kích thước duy nhất khó bao phủ cả hai tình huống. Đối tượng bị che lấp (**occlusion**) khiến vùng quan sát chỉ chứa một phần vật thể, làm phân loại khó hơn hoặc khiến hộp không bao trọn được vật thể.

Ảnh đen trắng tự nó không phải vấn đề riêng của sliding window. Bộ phân loại có thể được thiết kế để nhận ảnh đơn sắc; khó khăn chính được nêu ở đây đến từ tỷ lệ khung hình, kích thước và che khuất. Một hệ thống cụ thể vẫn có thể cần xử lý màu hoặc đơn sắc đúng với dữ liệu huấn luyện, nhưng đó là yêu cầu của dữ liệu và mô hình, không phải hạn chế hình học cốt lõi của thao tác trượt cửa sổ.

> [!TIP] Mẹo
> Khi đọc một kết quả, tách ba câu hỏi: lớp là gì, hộp nằm ở đâu, và score cao đến mức nào. Chúng là ba thông tin liên quan nhưng không thay thế cho nhau.

Score 0.99 không chứng minh hộp chính xác tuyệt đối. Nó diễn tả mức tin tưởng của mô hình theo cách mô hình đã học; score không phải bảo đảm rằng nhãn đúng, hộp ôm sát vật thể hay xác suất đã được hiệu chỉnh hoàn hảo. Tương tự, score thấp không chỉ rõ lỗi nằm ở lớp hay ở hộp nếu hệ thống chỉ đưa ra một score tổng hợp.

> [!WARNING] Cảnh báo
> Chọn ngưỡng quá cao có thể bỏ sót đối tượng mà mô hình nhận ra với score thấp. Chọn quá thấp có thể giữ thêm dự đoán sai. Ngưỡng là một quyết định vận hành cần cân nhắc theo mục đích sử dụng.

## 7. Ví dụ minh họa
Giả sử một ảnh có một chiếc mũ trên bàn và một chiếc mũ đang được đội. Ta muốn tìm cả hai.

1. Với classification, hệ thống có thể trả lời “mũ”, nhưng chưa chỉ ra chiếc nào ở đâu. Lý do là đầu ra chỉ có tên lớp.
2. Ta chia ảnh thành các vùng bằng cửa sổ trượt: bắt đầu ở góc trên trái, kiểm tra từng vùng, đi sang phải rồi xuống hàng. Mỗi vùng được đưa qua bộ phân loại.
3. Giả sử một vùng chứa chiếc mũ trên bàn được phân loại là “mũ”. Hệ thống lưu vị trí của vùng đó dưới dạng hộp. Tiếp tục quét, một vùng khác có thể bao quanh chiếc mũ đang đội và tạo hộp thứ hai.
4. Mỗi dự đoán chứa lớp “mũ”, hộp và score. Nếu đặt threshold, chẳng hạn dựa vào tiêu chí của ứng dụng, dự đoán dưới ngưỡng có thể bị loại. Ngưỡng cụ thể không có một giá trị tối ưu chung cho mọi bài toán.
5. Nếu cửa sổ chỉ có một tỷ lệ hoặc kích thước, nó có thể không vừa với hai chiếc mũ có kích thước hiển thị khác nhau. Vùng che khuất cũng có thể làm bộ phân loại không nhận ra chiếc mũ đang đội.

Tình huống này cho thấy vì sao phát hiện đối tượng cần nhiều hộp, còn cửa sổ trượt chỉ là chiến lược tìm vùng ứng viên. Nó không làm mất đi các giới hạn của bộ phân loại hay của hình dạng cửa sổ.

## 8. Thực hành
Một ảnh có hai đối tượng cùng lớp ở hai vị trí khác nhau. Hãy viết ra cách lưu kết quả sao cho mỗi vật thể được mô tả đủ lớp, vị trí và mức tin cậy. Sau đó nêu một khó khăn nếu dùng cửa sổ vuông cố định để quét ảnh.

- [ ] Ghi riêng một nhãn lớp cho từng đối tượng.
- [ ] Ghi một hộp giới hạn cho mỗi đối tượng, dùng nhất quán một quy ước tọa độ.
- [ ] Ghi score cho từng dự đoán và giải thích threshold sẽ làm gì.
- [ ] Nêu khó khăn liên quan đến tỷ lệ khung hình, kích thước hoặc che khuất.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mỗi đối tượng có thể được lưu thành một bộ gồm lớp, hộp và score; ảnh có hai đối tượng thì có hai bộ dự đoán. Ví dụ hộp có thể dùng hai góc $(x_{min},y_{min})$, $(x_{max},y_{max})$, miễn là quy ước được dùng nhất quán. Threshold loại các dự đoán có score thấp hơn giá trị đã chọn. Cửa sổ vuông cố định có thể không khớp đối tượng dài và hẹp hoặc không phù hợp khi kích thước đối tượng thay đổi.

</details>

## 9. Những lỗi thường gặp
- **Nhầm classification với object detection** — classification gán lớp cho ảnh; object detection trả về lớp và hộp cho từng đối tượng, có thể có nhiều đối tượng.
- **Nhầm hộp với nhãn lớp** — bounding box mô tả vị trí và phạm vi hình chữ nhật; tên lớp mô tả loại vật thể.
- **Nhầm score cao với độ chính xác được bảo đảm** — score thể hiện mức tin tưởng của mô hình, không chứng minh mọi phần của dự đoán đều đúng.
- **Nhầm ảnh đen trắng với trở ngại cốt lõi của sliding window** — các vấn đề chính là tỷ lệ khung hình, kích thước khác nhau và che lấp; ảnh đơn sắc có thể được xử lý nếu mô hình phù hợp.

## 10. Giải thích bằng lời của bạn
1. Viết một câu phân biệt classification với object detection.
2. Mô tả đường đi của cửa sổ từ góc trái trên qua ảnh.
3. Giải thích hai cách biểu diễn bounding box và điều kiện để tránh nhầm tọa độ.
4. Nói score và threshold giúp quyết định điều gì, đồng thời nêu một giới hạn của score.

## 11. Câu hỏi ôn tập

### Câu 1
Một bộ phân loại ảnh thông thường trực tiếp trả về loại thông tin nào?

A. Tên lớp của ảnh  
B. Nhiều hộp cho từng vật thể  
C. Tọa độ hai góc của mọi đối tượng  
D. Vị trí và score cho mỗi pixel  

**Đáp án:** A. **Giải thích:** Classification trả về tên lớp; các lựa chọn còn lại mô tả thông tin định vị hoặc đầu ra chi tiết hơn.

### Câu 2
Nhiệm vụ nào dự đoán lớp cùng một bounding box cho đối tượng chính?

A. Phân đoạn ảnh  
B. Classification + localization  
C. Classification thuần túy  
D. Tăng cường dữ liệu  

**Đáp án:** B. **Giải thích:** Classification + localization kết hợp dự đoán lớp với vị trí của một đối tượng; classification thuần túy không có hộp.

### Câu 3
Trong sliding window, sau khi kiểm tra vùng ở gần góc trên bên trái, cửa sổ thường được dịch thế nào để quét ảnh?

A. Chỉ phóng to tại chỗ  
B. Nhảy ngẫu nhiên đến góc dưới phải  
C. Đi sang phải rồi xuống hàng tiếp theo  
D. Xoay ảnh sau mỗi lần phân loại  

**Đáp án:** C. **Giải thích:** Cửa sổ dịch sang phải trên một hàng rồi xuống hàng kế tiếp để lần lượt kiểm tra các vùng.

### Câu 4
Một bounding box có hai góc $(0,1)$ và $(7,8)$. Theo hiệu tọa độ, chiều rộng và chiều cao lần lượt là bao nhiêu?

A. 8 và 7  
B. 0 và 1  
C. 1 và 8  
D. 7 và 7  

**Đáp án:** D. **Giải thích:** Hiệu hoành độ là $7-0=7$ và hiệu tung độ là $8-1=7$.

### Câu 5
Đặc điểm nào là giới hạn thường gặp của cửa sổ trượt có một kích thước cố định? (chọn nhiều)

A. Đối tượng có kích thước hiển thị khác nhau  
B. Đối tượng dài hẹp không khớp cửa sổ vuông  
C. Một phần đối tượng bị vật khác che khuất  
D. Ảnh được lưu dưới dạng đen trắng  

**Đáp án:** A, B. **Giải thích:** Cửa sổ một kích thước khó bắt đối tượng to nhỏ khác nhau hoặc có tỷ lệ khung khác hình vuông. Che khuất là khó khăn chung của mọi bộ phát hiện, không do kích thước cửa sổ; ảnh đen trắng không phải giới hạn của phương pháp.

### Câu 6
Đúng hay sai: Một score cao bảo đảm rằng bounding box dự đoán ôm sát chính xác đối tượng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Score biểu thị mức tin tưởng của mô hình, không bảo đảm độ chính xác tuyệt đối của hộp hay nhãn.

### Câu 7
Vì sao đầu ra phát hiện đối tượng cần cả lớp và bounding box? **Đáp án:** Lớp cho biết đối tượng thuộc loại nào, còn bounding box cho biết đối tượng nằm ở đâu trong ảnh. Khi ảnh có nhiều vật thể, mỗi vật thể cần một dự đoán lớp và hộp tương ứng.

## 12. Tóm tắt kiến thức
- Classification chỉ dự đoán lớp; classification + localization thêm vị trí một đối tượng; object detection có thể tìm nhiều đối tượng và nhiều hộp.
- Sliding window trượt vùng cố định qua ảnh, phân loại từng vùng, thường quét từ trái sang phải rồi xuống hàng.
- Bounding box là hình chữ nhật quanh vật thể, có thể lưu bằng hai góc hoặc một góc kèm chiều rộng và chiều cao.
- Pipeline nhận ảnh, dự đoán lớp và hộp; dữ liệu huấn luyện cần ảnh, nhãn lớp và hộp thật.
- Score từ 0 đến 1 biểu thị mức tin tưởng; threshold có thể lọc dự đoán nhưng không biến score thành bảo đảm chính xác.
- Sliding window gặp khó khăn với tỷ lệ khung hình, kích thước khác nhau và che khuất; ảnh đen trắng không phải trở ngại cốt lõi.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Introduction to Computer Vision and Image Processing (IBM), Coursera.
- Object Detection
- Bounding Box Regression
- Sliding Window

## 14. Bài học tiếp theo
Tiếp tục với [Haar Cascade và phát hiện đối tượng bằng CNN](./02-haar-cascade-va-phat-hien-doi-tuong-bang-cnn.md) để tìm hiểu các cách xây dựng bộ phát hiện đối tượng cụ thể.
