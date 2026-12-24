---
id: "ibm-cv--29"
title: "Ôn tập: Phát hiện đối tượng và dự án cuối"
description: "Hệ thống hóa các cách phát hiện đối tượng và vận dụng chúng để đánh giá một quy trình nhận diện biển báo."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "phat-hien-doi-tuong", "cnn", "hoc-chuyen-tiep"]
objectives:
  - "Phân biệt phân loại ảnh, định vị đối tượng và phát hiện nhiều đối tượng."
  - "Giải thích bounding box, điểm tin cậy và các bước của pipeline phát hiện."
  - "So sánh Haar Cascade, mô hình region-based và mô hình single-stage."
  - "Vận dụng tiêu chí dữ liệu, đầu ra và hàm mất mát để phân tích một hệ thống phát hiện."
prerequisites:
  - "Dự án cuối: nhận diện biển báo giao thông bằng học chuyển tiếp"
assessment: true
---

# Ôn tập: Phát hiện đối tượng và dự án cuối

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các khái niệm từ hộp giới hạn đến các kiến trúc phát hiện hiện đại.
> Nắm được đầu ra, độ tin cậy và đánh đổi tốc độ–độ chính xác giúp bạn chọn cách giải phù hợp cho dữ liệu thực tế.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module bắt đầu từ câu hỏi: máy tính cần trả lời điều gì khi nhìn một bức ảnh? **Classification** (phân loại) chỉ cần gọi tên lớp. **Classification + Localization** (phân loại kết hợp định vị) còn xác định vị trí của một đối tượng. **Object detection** (phát hiện đối tượng) tìm nhiều đối tượng, mỗi đối tượng có lớp và vị trí riêng.

Tiếp đó, module dùng **sliding window** (cửa sổ trượt) để minh họa cách quét ảnh bằng các vùng con. **Bounding box** (hộp giới hạn) biểu diễn vị trí đối tượng. Một hệ thống thực tế còn phải ước lượng lớp, hộp và điểm tin cậy. Các bài sau giới thiệu Haar Cascade, CNN, rồi so sánh các họ mô hình như R-CNN, SSD và YOLO.

Bài ôn tập này giúp bạn kiểm tra xem mình có phân biệt được các nhiệm vụ và đầu ra, hiểu cách mô hình học tọa độ hộp, cũng như nhận ra sự đánh đổi giữa tốc độ và độ chính xác hay không. Phần dự án cuối gắn kiến thức đó với một quy trình nhận diện biển báo bằng học chuyển tiếp: dữ liệu, nhãn, dự đoán và đánh giá phải ăn khớp với nhau.

## 2. Mục tiêu học tập — danh sách - [ ] … (3–4 mục).

- [ ] Phân biệt đầu ra của phân loại, phân loại kết hợp định vị và phát hiện đối tượng.
- [ ] Mô tả cách biểu diễn bounding box và vai trò của score.
- [ ] Giải thích các thành phần chính của Haar Cascade và CNN detection.
- [ ] So sánh mô hình region-based với single-stage và xác định thành phần loss phù hợp.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

- [Bài toán phát hiện đối tượng, sliding window và bounding box](./01-bai-toan-phat-hien-doi-tuong-sliding-window-va.md) giới thiệu nhiệm vụ, cửa sổ trượt và cách xác định tọa độ.
- [Haar Cascade và phát hiện đối tượng bằng CNN](./02-haar-cascade-va-phat-hien-doi-tuong-bang-cnn.md) trình bày hai hướng phát hiện dựa trên đặc trưng thủ công và mạng tích chập.
- [SSD, YOLO và Faster R-CNN](./03-ssd-yolo-va-faster-r-cnn.md) giúp đặt các kiến trúc hiện đại cạnh nhau.
- [Dự án cuối: nhận diện biển báo giao thông bằng học chuyển tiếp](./04-du-an-cuoi-nhan-dien-bien-bao-giao-thong-bang-hoc.md) là bài trước và là bối cảnh vận dụng kiến thức.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Nhiệm vụ thị giác"] --> B["Phân loại"]
A --> C["Phân loại và định vị"]
A --> D["Phát hiện nhiều đối tượng"]
D --> E["Cửa sổ trượt"]
D --> F["Bounding box và score"]
F --> G["Haar Cascade"]
F --> H["CNN detection"]
H --> I["Region-based"]
H --> J["Single-stage"]
```

Phân loại chỉ trả về lớp, còn định vị gắn thêm tọa độ cho đối tượng. Phát hiện mở rộng bài toán để xử lý nhiều đối tượng trong cùng ảnh. Cửa sổ trượt là cách quét vùng ảnh trực tiếp, nhưng phải xử lý khác biệt về kích thước và tỷ lệ đối tượng. Các detector học được kết hợp dự đoán lớp với hồi quy tọa độ hộp. Haar Cascade, region-based và single-stage là các hướng triển khai có đặc điểm và đánh đổi khác nhau.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Classification** (phân loại) | Dự đoán lớp có trong ảnh; kết quả không nhất thiết có tọa độ. | Gọi ảnh là “xe đạp”. |
| **Classification + Localization** (phân loại kết hợp định vị) | Dự đoán lớp và vị trí của một đối tượng bằng hộp giới hạn. | “Xe đạp” cùng một hộp bao quanh. |
| **Object detection** (phát hiện đối tượng) | Tìm nhiều đối tượng trong ảnh và dự đoán lớp cùng vị trí của từng đối tượng. | Hai xe và một người, mỗi vật có một hộp. |
| **Sliding window** (cửa sổ trượt) | Trượt vùng ảnh có kích thước đã chọn qua ảnh, phân loại từng vùng để tìm đối tượng. | Quét từ trái sang phải, rồi xuống hàng kế tiếp. |
| **Aspect ratio** (tỷ lệ khung hình) | Tỷ lệ giữa chiều rộng và chiều cao của vùng hoặc đối tượng. | Cửa sổ vuông có thể không khớp biển báo dài. |
| **Overlapping** (chồng lấp/che khuất) | Tình huống vùng đối tượng bị đối tượng khác che một phần hoặc các vùng dự đoán chồng nhau. | Xe đi sau bị xe phía trước che. |
| **Bounding box** (hộp giới hạn) | Hình chữ nhật bao quanh đối tượng, thường biểu diễn bằng hai góc hoặc góc cùng chiều rộng và chiều cao. | Hai góc (0,1) và (7,8). |
| **Score / confidence** (điểm/độ tin cậy) | Giá trị từ 0 đến 1 biểu thị mức tin cậy của một dự đoán. | 0.5 thể hiện ít chắc chắn hơn 0.99. |
| **Threshold** (ngưỡng) | Mốc score dùng để giữ hoặc loại dự đoán. | Loại các hộp có score dưới ngưỡng đã chọn. |
| **Haar wavelet features** (đặc trưng Haar) | Đặc trưng tương phản vùng ảnh, hữu ích để nhận ra cạnh, đường và mẫu hình đơn giản. | So sánh vùng sáng với vùng tối cạnh nhau. |
| **Integral Image** (ảnh tích phân) | Biểu diễn tích lũy giúp tính tổng điểm ảnh trong hình chữ nhật nhanh hơn. | Tính tổng vùng chữ nhật từ các giá trị tích lũy. |
| **AdaBoost** (tăng cường thích nghi) | Kết hợp nhiều bộ phân loại yếu thành bộ phân loại mạnh và chọn đặc trưng hữu ích. | Nhiều phép kiểm tra đơn giản cùng bỏ phiếu. |
| **Cascade of Classifiers** (chuỗi bộ phân loại) | Các tầng lọc lần lượt loại vùng không phù hợp, để vùng triển vọng đi tiếp. | Vùng không giống khuôn mặt bị loại ở tầng sớm. |
| **CNN** (mạng nơ-ron tích chập) | Mạng học đặc trưng không gian từ ảnh và có thể tạo đầu ra phân loại cùng tọa độ hộp. | ResNet hoặc VGG làm phần trích xuất đặc trưng. |
| **Softmax** (hàm softmax) | Chuyển điểm lớp thành phân phối xác suất để chọn lớp có xác suất cao nhất. | So sánh chó, mèo, chim và nền. |
| **Regression** (hồi quy) | Dự đoán giá trị liên tục, ở đây là tọa độ hộp. | Dự đoán x_min và y_max. |
| **L2 Loss** (mất mát L2) | Đo sai khác bình phương giữa tọa độ hộp thật và hộp dự đoán. | Sai tọa độ lớn bị phạt mạnh hơn sai nhỏ. |
| **Cross Entropy** (entropy chéo) | Hàm mất mát đo sai khác giữa dự đoán phân lớp và lớp đúng. | Phạt khi mô hình gán xác suất thấp cho lớp đúng. |
| **Multitask Loss** (mất mát đa nhiệm) | Kết hợp mất mát hồi quy hộp và mất mát phân loại trong một mục tiêu huấn luyện. | L2 Loss cộng Cross Entropy. |
| **Region-based detector** (bộ phát hiện dựa trên vùng) | Họ mô hình xử lý các vùng đề xuất để nhận diện và định vị, thường ưu tiên độ chính xác nhưng chậm hơn. | R-CNN, Fast R-CNN, Faster R-CNN. |
| **Single-stage detector** (bộ phát hiện một giai đoạn) | Họ mô hình dự đoán đối tượng trực tiếp trong một giai đoạn, thường nhanh hơn nhưng có thể kém chính xác hơn. | SSD và YOLO. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề.

**Câu về đầu ra của mô hình:** Trước hết, xác định số đối tượng cần tìm. Nếu đề nói ảnh có nhiều vật và yêu cầu vị trí từng vật, chỉ tên lớp là chưa đủ. Phân loại kết hợp định vị cho một đối tượng cũng chưa đáp ứng đầy đủ. Ta cần nhiều cặp lớp và hộp, nên chọn phát hiện đối tượng.

**Câu về loss:** Tọa độ hộp là các giá trị liên tục, do đó phần hộp thuộc hồi quy và có thể dùng L2 Loss. Tên lớp là lựa chọn rời rạc, nên dùng Cross Entropy. Chỉ dùng một trong hai sẽ bỏ qua một nhiệm vụ; Multitask Loss kết hợp cả hai.

**Câu về lựa chọn kiến trúc:** Nếu tình huống nhấn mạnh tốc độ, SSD hoặc YOLO là lựa chọn hợp lý trong nhóm single-stage. Nếu nhấn mạnh độ chính xác và chấp nhận xử lý chậm hơn, nhóm region-based như Faster R-CNN phù hợp hơn. Không nên kết luận rằng mọi mô hình trong cùng nhóm luôn có kết quả giống nhau; đây là so sánh đặc tính khái quát của hai họ mô hình.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Phân loại và phát hiện:** phân loại trả lời “vật gì?”, phát hiện còn trả lời “có những vật nào và ở đâu?”. Một ảnh chỉ có nhãn lớp không thể hiện vị trí.
- **Phân loại kết hợp định vị và phát hiện nhiều đối tượng:** dạng thứ nhất thường định vị một đối tượng mục tiêu; dạng thứ hai dự đoán nhiều lớp và nhiều hộp.
- **Tọa độ hộp và kích thước hộp:** có thể dùng hai góc $(x_{min}, y_{min})$, $(x_{max}, y_{max})$; cũng có thể dùng tọa độ góc cộng chiều rộng, chiều cao. Đừng trộn hệ tọa độ ảnh với độ rộng/cao.
- **Score và nhãn lớp:** nhãn cho biết mô hình dự đoán gì; score thể hiện độ tin cậy của dự đoán đó. Score cao không tự chứng minh dự đoán đúng.
- **Ngưỡng và độ chính xác:** threshold lọc các dự đoán theo score. Đổi ngưỡng làm thay đổi những hộp được giữ, nhưng không đồng nghĩa mô hình đã được huấn luyện tốt hơn.
- **Cửa sổ trượt và ảnh đen trắng:** ảnh đen trắng tự nó không phải trở ngại nguyên lý của sliding window. Khó khăn chính là kích thước đối tượng khác nhau, aspect ratio, và các đối tượng chồng lấp hoặc bị che.
- **L2 Loss và Cross Entropy:** L2 phù hợp với sai số tọa độ liên tục; Cross Entropy phù hợp với phân loại lớp. Multitask Loss ghép hai mục tiêu.
- **Haar Cascade và CNN:** Haar Cascade dựa trên đặc trưng Haar, Integral Image, AdaBoost và các tầng lọc. CNN học biểu diễn ảnh, thường có nhánh dự đoán lớp và nhánh tọa độ.
- **Region-based và single-stage:** nhóm region-based thường chính xác cao nhưng chậm; SSD/YOLO thuộc nhóm single-stage thường nhanh nhưng có thể kém chính xác hơn. Đây là đánh đổi tổng quát, không phải cam kết cho mọi dữ liệu.

## 8. Câu hỏi ôn tập

### Câu 1

Đầu ra nào mô tả đúng bài toán phân loại ảnh cơ bản?

A. Một lớp dự đoán cho ảnh, không bắt buộc có tọa độ  
B. Một lớp và bốn tọa độ cho mỗi đối tượng trong ảnh  
C. Nhiều hộp nhưng không có nhãn lớp  
D. Bản đồ biên của mọi vật thể  

**Đáp án:** A. **Giải thích:** Phân loại cơ bản dự đoán lớp; B đã thêm định vị, còn C và D không mô tả đầu ra phân loại.

### Câu 2

Nhiệm vụ nào phù hợp khi ảnh có nhiều đối tượng và cần biết lớp cùng vị trí của từng đối tượng?

A. Phân loại ảnh  
B. Phát hiện đối tượng  
C. Tăng cường ảnh  
D. Phân đoạn cường độ  

**Đáp án:** B. **Giải thích:** Phát hiện đối tượng trả về nhiều lớp và nhiều bounding box; các lựa chọn còn lại không nêu đầu ra đó.

### Câu 3

Một bounding box có góc trái trên (0,1) và góc phải dưới (7,8). Nếu biểu diễn bằng góc trái trên cùng chiều rộng và chiều cao, giá trị nào đúng theo phép trừ tọa độ?

A. Góc (7,8), rộng 0, cao 1  
B. Góc (1,0), rộng 8, cao 7  
C. Góc (0,1), rộng 7, cao 7  
D. Góc (0,1), rộng 8, cao 8  

**Đáp án:** C. **Giải thích:** Hiệu hai hoành độ là $7-0=7$, hiệu hai tung độ là $8-1=7$. A, B và D không dùng đúng góc bắt đầu hoặc phép tính chiều rộng, chiều cao.

### Câu 4

Một dự đoán có score 0.5, còn dự đoán khác có score 0.99. Phát biểu nào phù hợp nhất?

A. Dự đoán 0.5 chắc chắn sai và dự đoán 0.99 chắc chắn đúng  
B. Hai dự đoán có cùng độ tin cậy vì đều là score  
C. Score 0.99 là tọa độ góc phải dưới  
D. Mô hình tin cậy dự đoán 0.99 hơn, nhưng score không bảo đảm đúng tuyệt đối  

**Đáp án:** D. **Giải thích:** Score thể hiện độ tin cậy, không phải chứng minh chân lý. A khẳng định quá mức; B bỏ qua khác biệt giá trị; C nhầm score với tọa độ.

### Câu 5

Những vấn đề nào có thể gây khó khăn cho sliding window? (chọn nhiều)

A. Đối tượng có kích thước khác nhau  
B. Ảnh được biểu diễn ở dạng đen trắng  
C. Tỷ lệ khung hình của cửa sổ không khớp đối tượng  
D. Đối tượng bị che khuất hoặc các vùng dự đoán chồng lấp  

**Đáp án:** A, C, D. **Giải thích:** Kích thước, aspect ratio và che khuất/chồng lấp là những khó khăn nêu trong module. Ảnh đen trắng tự nó không phải vấn đề nguyên lý.

### Câu 6

Trong một Haar Cascade, thành phần nào giúp tính nhanh tổng điểm ảnh trên vùng chữ nhật?

A. Softmax  
B. Integral Image  
C. Cross Entropy  
D. Bounding box regression  

**Đáp án:** B. **Giải thích:** Integral Image tăng tốc phép tính tổng trên vùng chữ nhật. Softmax dùng cho xác suất lớp; Cross Entropy là loss phân loại; hồi quy hộp dự đoán tọa độ.

### Câu 7

Thành phần nào kết hợp nhiều bộ phân loại yếu thành bộ phân loại mạnh và chọn đặc trưng hữu ích trong Haar Cascade?

A. AdaBoost  
B. Threshold  
C. CNN pooling  
D. Localization  

**Đáp án:** A. **Giải thích:** AdaBoost kết hợp các classifier yếu và chọn đặc trưng. Threshold chỉ là ngưỡng lọc; pooling và localization không thực hiện vai trò này.

### Câu 8

Phát biểu nào mô tả đúng một CNN detector theo kiến trúc được giới thiệu?

A. Chỉ xuất ra một nhãn ảnh, không thể dự đoán tọa độ  
B. Softmax tạo bốn tọa độ góc, còn bốn neuron đặt tên lớp  
C. Nhánh phân loại dùng Softmax; bốn đầu ra thực có thể biểu diễn tọa độ hộp  
D. Mọi đầu ra phải là ảnh nhị phân  

**Đáp án:** C. **Giải thích:** CNN detector có thể dự đoán lớp qua Softmax và bốn tọa độ $x_{min}, y_{min}, x_{max}, y_{max}$. A phủ nhận đầu ra định vị; B đảo vai trò; D không phải dạng đầu ra đã nêu.

### Câu 9

Mục tiêu nào phù hợp với hàm mất mát cho detector có cả dự đoán hộp và lớp?

A. Dùng Cross Entropy cho tọa độ, L2 cho tên lớp  
B. Chỉ dùng L2 cho cả tọa độ lẫn lớp  
C. Chỉ dùng Cross Entropy cho mọi đầu ra  
D. Dùng L2 cho sai số hộp và Cross Entropy cho lớp, rồi kết hợp thành Multitask Loss  

**Đáp án:** D. **Giải thích:** Tọa độ là đầu ra liên tục nên dùng loss hồi quy L2; lớp là bài toán phân loại nên dùng Cross Entropy. A đảo nhiệm vụ, còn B và C bỏ qua cách xử lý phù hợp cho một nhánh.

### Câu 10

Phát biểu nào đúng về hai họ detector được so sánh?

A. Region-based thường nhanh nhất; single-stage luôn chính xác hơn  
B. Region-based thường chính xác cao nhưng chậm; single-stage thường nhanh nhưng có thể kém chính xác hơn  
C. SSD và YOLO là region-based; R-CNN là single-stage  
D. Mọi detector đều có tốc độ và độ chính xác giống nhau  

**Đáp án:** B. **Giải thích:** Đây là đánh đổi tổng quát của hai họ. SSD và YOLO thuộc single-stage, còn R-CNN, Fast R-CNN và Faster R-CNN thuộc region-based; kết quả cụ thể tùy mô hình và dữ liệu.

### Câu 11

Giả sử nhóm phát triển cần phát hiện biển báo trong ảnh đường phố. Họ muốn mỗi biển có tên lớp và một hộp riêng. Đầu ra nào cần được lưu cho từng dự đoán?

A. Chỉ tên lớp của toàn ảnh  
B. Chỉ score của vùng ảnh  
C. Nhãn lớp, tọa độ bounding box và score  
D. Chỉ ảnh đã chuyển thành grayscale  

**Đáp án:** C. **Giải thích:** Mỗi dự đoán phát hiện cần lớp, hộp bao và độ tin cậy. A thiếu vị trí và từng đối tượng; B thiếu lớp/hộp; D chỉ là một dạng ảnh đầu vào.

### Câu 12

Đúng hay sai: Trong sliding window, quy trình có thể bắt đầu ở góc trái trên, đi sang phải rồi xuống hàng tiếp theo để đánh giá các vùng con.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đó là cách quét theo thứ tự như máy đánh chữ được mô tả. B phủ nhận quy trình này.

### Câu 13

Đúng hay sai: Trong Haar Cascade, các tầng phân loại có thể loại sớm vùng không phù hợp để vùng triển vọng tiếp tục được kiểm tra.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cascade lọc dần các vùng; vùng không phù hợp bị loại ở tầng sớm. B mô tả ngược chức năng của chuỗi tầng.

### Câu 14

Giả sử nhóm xây dựng detector biển báo dùng mạng CNN đã huấn luyện trước, rồi điều chỉnh cho các lớp biển báo của dự án. Hãy nêu hai loại nhãn cần có trong dữ liệu để huấn luyện detector.

**Đáp án:** Cần nhãn lớp của đối tượng và bounding box thật của đối tượng trong ảnh. **Giải thích:** Nhãn lớp phục vụ phân loại; hộp thật làm mục tiêu cho nhánh hồi quy tọa độ.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Phân loại dự đoán lớp; định vị thêm vị trí; phát hiện tìm nhiều đối tượng cùng lớp và hộp.
- Sliding window quét các vùng con, nhưng gặp khó khi kích thước, aspect ratio và che khuất thay đổi.
- Bounding box biểu diễn bằng hai góc hoặc tọa độ góc cùng chiều rộng, chiều cao.
- Dự đoán detection thường gồm lớp, hộp và score; threshold có thể lọc dự đoán theo độ tin cậy.
- Haar Cascade kết hợp đặc trưng Haar, Integral Image, AdaBoost và các tầng cascade.
- CNN detector có thể dùng Softmax cho lớp và bốn giá trị thực cho hộp; loss ghép L2 với Cross Entropy.
- Region-based thường ưu tiên độ chính xác, single-stage thường ưu tiên tốc độ; lựa chọn phụ thuộc yêu cầu dự án.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học sâu hơn về CNN, phát hiện và phân đoạn đối tượng).

Đây là bài cuối khóa. Bước tiếp theo gợi ý là học sâu hơn về CNN, các phương pháp phát hiện đối tượng và phân đoạn đối tượng; đồng thời thử nghiệm quy trình với dữ liệu có nhãn phù hợp cho bài toán của bạn.
