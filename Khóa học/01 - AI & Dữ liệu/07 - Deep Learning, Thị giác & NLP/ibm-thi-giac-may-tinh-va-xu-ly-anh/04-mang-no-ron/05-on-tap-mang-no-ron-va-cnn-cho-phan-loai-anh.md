---
id: "ibm-cv--24"
title: "Ôn tập: Mạng nơ-ron và CNN cho phân loại ảnh"
description: "Hệ thống hóa mạng nơ-ron, CNN và học chuyển tiếp để bạn giải thích kiến trúc, chọn thành phần phù hợp và tự kiểm tra kiến thức phân loại ảnh."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "mang-no-ron", "cnn", "phan-loai-anh"]
objectives:
  - "Giải thích cách mạng nơ-ron biểu diễn ranh giới quyết định phi tuyến và tạo dự đoán."
  - "So sánh vai trò của lớp tích chập, pooling, flattening và lớp kết nối đầy đủ trong CNN."
  - "Phân biệt các ý tưởng chính của LeNet-5, AlexNet, VGGNet, ResNet và học chuyển tiếp."
  - "Vận dụng kiến thức để chọn cấu trúc hoặc kỹ thuật huấn luyện cho tình huống phân loại ảnh."
prerequisites:
  - "Kiến trúc CNN nổi tiếng và học chuyển tiếp"
assessment: true
---

# Ôn tập: Mạng nơ-ron và CNN cho phân loại ảnh

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối lại các ý từ hàm quyết định đến mạng nơ-ron nhiều lớp, CNN và học chuyển tiếp. Nắm được luồng dữ liệu qua mạng giúp bạn đọc kiến trúc, hiểu dự đoán và chọn cách huấn luyện phù hợp.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module bắt đầu từ câu hỏi làm sao gán nhãn cho dữ liệu, rồi mở rộng bộ phân loại tuyến tính thành mạng có thể học ranh giới phi tuyến. Các lớp ẩn biến đổi đầu vào; hàm kích hoạt tạo tính phi tuyến để mạng biểu diễn những mẫu phức tạp hơn một đường thẳng.

Với ảnh, CNN giữ cấu trúc không gian và học bộ lọc cục bộ thay vì phải tự thiết kế toàn bộ đặc trưng. Các lớp tích chập và gộp tạo đặc trưng, sau đó tầng phân loại đưa ra nhãn. Cuối cùng, các kiến trúc như LeNet-5, AlexNet, VGGNet, ResNet minh họa những cách tổ chức mạng khác nhau; học chuyển tiếp tận dụng mô hình đã huấn luyện cho nhiệm vụ mới.

Bài ôn này giúp bạn kiểm tra mạch kiến thức, nhận ra nhầm lẫn thường gặp và giải thích được vì sao một thành phần có mặt trong quy trình.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích mạng nơ-ron có thể tạo ranh giới quyết định phi tuyến như thế nào.
- [ ] Mô tả luồng dữ liệu qua CNN từ ảnh đầu vào đến dự đoán lớp.
- [ ] So sánh vai trò của ReLU, Softmax, pooling, dropout và skip connection.
- [ ] Chọn cách dùng mô hình tiền huấn luyện trong một bài toán phân loại ảnh mới.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Ôn lại [Mạng nơ-ron xấp xỉ hàm quyết định](./01-mang-no-ron-xap-xi-ham-quyet-dinh.md) để nhớ cách nhiều phép biến đổi học được tạo ra ranh giới phân loại phi tuyến. [Mạng kết nối đầy đủ, ReLU và kỹ thuật huấn luyện](./02-mang-ket-noi-day-du-relu-va-ky-thuat-huan-luyen.md) giúp bạn xem lại kích thước lớp, gradient và các cách giảm quá khớp. Sau đó kết nối với [Mạng tích chập (CNN)](./03-mang-tich-chap-cnn.md) và [Kiến trúc CNN nổi tiếng và học chuyển tiếp](./04-kien-truc-cnn-noi-tieng-va-hoc-chuyen-tiep.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Ảnh và nhãn"] --> B["Hàm quyết định"]
B --> C["Mạng nơ-ron"]
C --> D["Lớp ẩn và kích hoạt"]
D --> E["CNN: tích chập"]
E --> F["Pooling và đặc trưng"]
F --> G["Flatten và phân loại"]
G --> H["Kiến trúc CNN"]
H --> I["Học chuyển tiếp"]
```

Bài toán phân loại nhận dữ liệu và dự đoán nhãn; với ảnh, đầu vào có thể là ảnh thô hoặc đặc trưng đã trích. Mạng nơ-ron kết hợp các phép biến đổi tuyến tính và kích hoạt để biểu diễn quan hệ phi tuyến. CNN khai thác vùng lân cận của ảnh bằng các bộ lọc được học, rồi thu gọn và tổng hợp đặc trưng. Tầng cuối ánh xạ biểu diễn thành điểm hoặc xác suất lớp. Mô hình tiền huấn luyện có thể cung cấp bộ trích đặc trưng cho một nhiệm vụ mới.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Decision function** (hàm quyết định) | Quy tắc ánh xạ đầu vào thành nhãn hoặc giá trị dùng để chọn nhãn. Một hàm hộp có thể trả về 1 trong một vùng xác định và 0 bên ngoài. | Đầu ra gần 0 là mèo, gần 1 là chó. |
| **Activation function** (hàm kích hoạt) | Hàm áp dụng lên tổng có trọng số để tạo đầu ra của nơ-ron; nó giúp mạng học quan hệ phi tuyến. | Sigmoid đưa giá trị về khoảng 0 đến 1. |
| **Hidden layer** (lớp ẩn) | Lớp nằm giữa đầu vào và đầu ra, học cách biến đổi biểu diễn dữ liệu. | Hai nơ-ron ẩn tạo hai activation làm tọa độ mới. |
| **Forward propagation** (lan truyền xuôi) | Quá trình tính đầu ra qua từng lớp theo chiều từ đầu vào đến lớp dự đoán. | Tính tổng có trọng số, kích hoạt, rồi tính lớp kế tiếp. |
| **Feedforward neural network** (mạng nơ-ron truyền xuôi) | Mạng trong đó tín hiệu đi từ đầu vào qua các lớp đến đầu ra, không tạo vòng lặp. Mạng kết nối đầy đủ là một dạng thường gặp. | Mỗi lớp nhận đầu ra của lớp trước. |
| **Softmax** (hàm Softmax) | Hàm biến các điểm đầu ra thành phân phối xác suất trên các lớp; lớp có giá trị cao nhất được chọn làm dự đoán. | Nơ-ron điểm lớp 2 cao nhất thì dự đoán lớp 2. |
| **Overfitting** (quá khớp) | Tình trạng mô hình bám quá sát dữ liệu huấn luyện và khó khái quát sang dữ liệu mới. | Mạng lớn ghi nhớ ví dụ huấn luyện nhưng dự đoán kém ảnh chưa gặp. |
| **Vanishing gradient** (mất gradient) | Gradient suy giảm khi truyền ngược qua nhiều lớp, khiến các lớp trước cập nhật rất chậm. Sigmoid ở vùng bão hòa có thể làm vấn đề nặng hơn. | Mạng sâu học chậm dù quá trình huấn luyện vẫn chạy. |
| **ReLU** (đơn vị tuyến tính chỉnh lưu) | Hàm trả về 0 khi đầu vào không dương và giữ nguyên đầu vào khi dương. Thường dùng ở lớp ẩn. | ReLU(5) = 5; ReLU(-2) = 0. |
| **Dropout** (loại bỏ ngẫu nhiên nơ-ron) | Kỹ thuật huấn luyện tạm bỏ một số nơ-ron để giảm phụ thuộc quá mức và hạn chế quá khớp. | Một nhóm nơ-ron bị tắt ngẫu nhiên trong lượt huấn luyện. |
| **Batch normalization** (chuẩn hóa theo lô) | Chuẩn hóa các activation trung gian theo từng lô dữ liệu để làm quá trình huấn luyện ổn định hơn. | Chuẩn hóa đầu ra trung gian trước lớp tiếp theo. |
| **Skip connection** (kết nối tắt) | Kết nối chuyển thông tin qua một hoặc nhiều lớp, hỗ trợ đường truyền gradient trong mạng sâu. | ResNet cộng nhánh đầu vào với đầu ra của một khối. |
| **Convolutional neural network, CNN** (mạng nơ-ron tích chập) | Mạng thường dùng cho ảnh, học bộ lọc để tạo đặc trưng không gian từ đầu vào. | Một bộ lọc đáp ứng với cạnh hoặc họa tiết. |
| **Kernel** (bộ lọc) | Tập trọng số được học, trượt trên ảnh hoặc bản đồ đặc trưng để tạo phản hồi cục bộ. | Bộ lọc có thể học nhận ra cạnh. |
| **Activation map** (bản đồ kích hoạt) | Bản đồ phản hồi được tạo bởi một bộ lọc trên các vị trí không gian. | M bộ lọc tạo M bản đồ đặc trưng. |
| **Receptive field** (trường tiếp nhận) | Vùng của ảnh đầu vào có ảnh hưởng đến một điểm ở bản đồ đặc trưng. | Xếp thêm lớp tích chập làm vùng ảnh hưởng tăng. |
| **Pooling** (gộp) | Phép tóm tắt cục bộ các giá trị trong bản đồ, thường làm giảm kích thước không gian và giữ phản hồi nổi bật. | Max pooling trong cửa sổ 2×2 lấy giá trị lớn nhất. |
| **Flattening** (làm phẳng) | Chuyển các bản đồ đặc trưng thành một vector để đưa vào tầng phân loại. | Bản đồ 7×7 trở thành vector 49 phần tử. |
| **Fully connected layer** (lớp kết nối đầy đủ) | Lớp mà mỗi nơ-ron kết hợp toàn bộ giá trị đầu vào của lớp trước. | Vector đặc trưng được đưa tới các nơ-ron đầu ra. |
| **Transfer learning** (học chuyển tiếp) | Dùng kiến thức của mô hình đã huấn luyện cho một bài toán mới, thường thay hoặc tinh chỉnh phần phân loại cuối. | Giữ CNN làm bộ trích đặc trưng và huấn luyện Softmax mới. |
| **Feature extractor** (bộ trích đặc trưng) | Phần mô hình chuyển ảnh thành biểu diễn có ích cho bộ phân loại sau đó. | CNN tiền huấn luyện tạo vector đặc trưng từ ảnh mới. |
| **Validation set** (tập kiểm định) | Tập dữ liệu dùng để so sánh lựa chọn mô hình trong quá trình phát triển. | Chọn kiến trúc có kết quả kiểm định phù hợp hơn. |
| **Loss surface** (bề mặt hàm mất mát) | Cách giá trị mất mát thay đổi theo các tham số mô hình; hình dạng phức tạp khiến tối ưu khó. | Gradient descent cập nhật tham số để giảm loss. |
| **Benchmark** (bộ chuẩn so sánh) | Dữ liệu và thiết lập dùng để so sánh phương pháp theo một nhiệm vụ. | ImageNet được dùng để đánh giá phân loại ảnh. |

Một nơ-ron tuyến tính tính $z = w \cdot x + b$ trước khi đưa qua activation. Trong mạng hai nơ-ron ẩn, hai đầu ra $a_1$ và $a_2$ tạo thành biểu diễn hai chiều; lớp sau có thể phân chia điểm trong không gian mới dù dữ liệu gốc không tách được bằng một đường thẳng.

Đối với CNN, ảnh màu có ba kênh đầu vào. Mỗi kernel ở lớp sau kết hợp thông tin từ các bản đồ của lớp trước; số bản đồ đầu ra bằng số kernel. Pooling có thể giảm kích thước và tăng tính bền vững với dịch chuyển nhỏ, nhưng không bảo đảm bất biến hoàn toàn.

| Kiến trúc | Ý tưởng gợi nhớ | Điểm cần nhớ |
|---|---|---|
| LeNet-5 | CNN sớm cho chữ số viết tay | Tích chập, pooling rồi các lớp kết nối đầy đủ |
| AlexNet | CNN tạo bước ngoặt trên ImageNet năm 2012 | Mạng lớn, lớp đầu dùng kernel 11×11 |
| VGGNet | Tăng độ sâu với kernel nhỏ | VGG-16 và VGG-19 xếp các kernel 3×3 |
| ResNet | Học phần dư với kết nối tắt | Hỗ trợ huấn luyện mạng sâu |

> [!NOTE] Cần phân biệt
> Softmax thường dùng ở đầu ra cho phân loại nhiều lớp; ReLU thường dùng trong các lớp ẩn. Một mô hình sâu có tiềm năng biểu diễn mạnh hơn, nhưng không tự động tốt hơn: nó khó huấn luyện và có thể quá khớp.

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu 4** kiểm tra trình tự lan truyền xuôi. Trước hết phải tính $z_1$ và $z_2$ từ đầu vào với trọng số tương ứng. Tiếp theo đưa từng $z$ qua sigmoid để được $a_1, a_2$. Chỉ sau đó lớp đầu ra mới kết hợp vector $[a_1,a_2]$ và tạo dự đoán. Phương án đảo thứ tự activation với phép kết hợp bỏ qua cấu trúc hai lớp; phương án đưa nhãn trước khi tính đầu ra cũng sai vì ngưỡng áp dụng sau dự đoán.

**Câu 7** phân biệt pooling với tích chập. Với các giá trị cửa sổ $\begin{bmatrix}1 & 4 \\ 2 & 3\end{bmatrix}$, max pooling cho 4 vì chọn giá trị lớn nhất. Chọn trung bình là một phép gộp khác, không phải max pooling; tạo bộ lọc học được thuộc về tích chập; flattening chỉ đổi cách sắp xếp thành vector.

**Câu 11** về học chuyển tiếp cần xác định phần nào được giữ và phần nào đổi. Khi dùng CNN tiền huấn luyện làm bộ trích đặc trưng, có thể giữ phần CNN và thay tầng phân loại cuối bằng số đầu ra tương ứng số lớp mới, rồi huấn luyện tầng mới. Thay toàn bộ CNN từ đầu không phải cách đơn giản nhất; Softmax cũ cũng không thể đảm bảo đúng số lớp của nhiệm vụ mới.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Sigmoid và Softmax:** sigmoid thường biểu diễn đầu ra nhị phân hoặc độc lập; Softmax phân phối điểm trên các lớp loại trừ nhau.
- **ReLU và tầng đầu ra:** ReLU phổ biến ở lớp ẩn; không nên thay Softmax bằng ReLU nếu cần phân phối xác suất đa lớp.
- **Tích chập và pooling:** tích chập dùng kernel có trọng số để tạo bản đồ; pooling tóm tắt các giá trị cục bộ, thường không có trọng số học được.
- **Flattening và fully connected:** flattening chỉ chuyển tensor thành vector; lớp kết nối đầy đủ mới học phép kết hợp các giá trị đó.
- **Sâu hơn và tốt hơn:** thêm lớp có thể học đặc trưng phức tạp, đồng thời tăng khó khăn tối ưu và nguy cơ quá khớp.
- **Kết quả kiểm định và huấn luyện:** dùng dữ liệu huấn luyện để cập nhật tham số; tập kiểm định giúp chọn kiến trúc và cấu hình, không thay vai trò tập huấn luyện.
- **Bản đồ đặc trưng và nhãn:** bản đồ là biểu diễn trung gian; nhãn là kết quả phân loại cuối cùng.
- **Kết nối tắt và bỏ lớp:** skip connection tạo đường truyền thông tin; nó không có nghĩa là xóa các lớp bên trong khối.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Một tập dữ liệu một chiều có các điểm của hai lớp xen kẽ nhau, nên không thể tách hai lớp bằng một ngưỡng duy nhất. Vì sao một mạng nơ-ron có lớp ẩn và activation phi tuyến có thể hữu ích?

A. Nó có thể kết hợp nhiều phép biến đổi để tạo ranh giới phi tuyến.  
B. Nó tự loại bỏ mọi điểm nhiễu trước khi học.  
C. Nó biến mọi bài toán thành một bài toán tuyến tính.  
D. Nó không cần dữ liệu có nhãn để học bộ phân loại.  

**Đáp án:** A. **Giải thích:** Lớp ẩn cùng activation cho phép ghép nhiều vùng quyết định; mạng không đảm bảo loại nhiễu (B), không làm bài toán thành tuyến tính (C), và huấn luyện phân loại có giám sát vẫn cần nhãn (D).

### Câu 2

Với một nơ-ron có đầu vào $x$, trọng số $w$ và độ lệch $b$, biểu thức nào mô tả giá trị tuyến tính trước activation?

A. $z = x + w + b$  
B. $z = w \cdot x + b$  
C. $z = \operatorname{sigmoid}(x) + b$  
D. $z = w / (x+b)$  

**Đáp án:** B. **Giải thích:** Nơ-ron tính tổng có trọng số $w \cdot x + b$ trước activation; các biểu thức còn lại không mô tả phép biến đổi tuyến tính chuẩn.

### Câu 3

Một bài toán có bốn lớp loại trừ nhau. Cách nào phù hợp cho tầng đầu ra và chọn dự đoán?

A. Một sigmoid duy nhất, chọn giá trị nhỏ nhất.  
B. ReLU cho bốn nơ-ron, lấy trung bình đầu ra.  
C. Bốn nơ-ron với Softmax, chọn nơ-ron có xác suất cao nhất.  
D. Bốn nơ-ron tuyến tính, luôn chọn nơ-ron đầu tiên.  

**Đáp án:** C. **Giải thích:** Mỗi lớp có một đầu ra, Softmax tạo phân phối xác suất và lớp có giá trị lớn nhất là dự đoán; các lựa chọn khác không quy định phân loại đa lớp phù hợp.

### Câu 4

Trong mạng có hai nơ-ron ở lớp ẩn và một nơ-ron đầu ra, thứ tự lan truyền xuôi nào đúng?

A. Áp dụng ngưỡng lên ảnh, tính trọng số, rồi tạo activation.  
B. Tính đầu ra cuối trước, rồi suy ra các activation của lớp ẩn.  
C. Tính $z_1,z_2$, ghép chúng trực tiếp, rồi bỏ lớp đầu ra.  
D. Tính $z_1,z_2$, lấy $a_1,a_2$ qua activation, tính đầu ra rồi áp dụng ngưỡng.  

**Đáp án:** D. **Giải thích:** Lớp ẩn trước hết tạo giá trị tuyến tính và activation; lớp đầu ra dùng các activation đó, rồi mới chuyển đầu ra thành nhãn bằng ngưỡng. A, B và C đảo hoặc bỏ bước cần thiết.

### Câu 5

Đầu vào của một lớp có 3 giá trị, lớp kế tiếp có 2 nơ-ron. Mỗi nơ-ron ở lớp kế tiếp nhận bao nhiêu giá trị đầu vào?

A. 2  
B. 3  
C. 5  
D. 6  

**Đáp án:** B. **Giải thích:** Mỗi nơ-ron nhận toàn bộ vector 3 chiều từ lớp trước. Số nơ-ron của lớp hiện tại là 2; 5 và 6 không phải số đầu vào của mỗi nơ-ron.

### Câu 6

Đúng hay sai: ReLU trả về 0 khi đầu vào không dương và giữ nguyên giá trị khi đầu vào dương.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là định nghĩa ReLU: $\operatorname{ReLU}(x)=\max(0,x)$.

### Câu 7

Một cửa sổ pooling 2×2 có các giá trị 1, 4, 2 và 3. Max pooling tạo ra giá trị nào?

A. 1  
B. 2,5  
C. 4  
D. 10  

**Đáp án:** C. **Giải thích:** Max pooling lấy giá trị lớn nhất trong cửa sổ, ở đây là 4; 2,5 là trung bình, 10 là tổng, còn 1 là giá trị nhỏ nhất.

### Câu 8

(Câu chọn nhiều) Đặc điểm nào đúng về lớp tích chập trong CNN?

A. Kernel là các trọng số có thể được học từ dữ liệu.  
B. Mỗi kernel có thể tạo một bản đồ đặc trưng riêng.  
C. Lớp này luôn biến toàn bộ ảnh thành một vector ngay lập tức.  
D. Lớp sau có thể nhận các bản đồ đặc trưng của lớp trước làm đầu vào.  

**Đáp án:** A, B, D. **Giải thích:** Kernel được học, tạo phản hồi không gian và các bản đồ có thể đi tiếp qua lớp sau. Chuyển toàn bộ đầu ra thành vector là vai trò của flattening, không phải tích chập (C).

### Câu 9

Một bản đồ đặc trưng có kích thước 7×7 được làm phẳng. Vector thu được có bao nhiêu phần tử?

A. 14  
B. 7  
C. 21  
D. 49  

**Đáp án:** D. **Giải thích:** Tính tay: $7 \times 7 = 49$. Flattening giữ số phần tử, chỉ đổi tensor thành vector; 14 là tổng hai chiều, không phải số phần tử.

### Câu 10

Giả sử một nhóm đang chọn giữa một mạng nông và một mạng có nhiều lớp ẩn. Vì sao cần xem xét kết quả trên tập validation?

A. Để tập validation cập nhật trọng số thay cho tập huấn luyện.  
B. Để so sánh khả năng khái quát của các cấu hình trước khi chọn.  
C. Để bảo đảm mạng sâu luôn chính xác hơn.  
D. Để bỏ hoàn toàn việc đánh giá trên dữ liệu chưa dùng.  

**Đáp án:** B. **Giải thích:** Tập validation hỗ trợ so sánh cấu hình và chọn mô hình. Nó không thay tập huấn luyện (A), mạng sâu không luôn tốt hơn (C), và đánh giá dữ liệu mới vẫn cần thiết (D).

### Câu 11

Giả sử một nhóm chỉ có ít ảnh gán nhãn cho nhiệm vụ mới và có một CNN đã huấn luyện sẵn. Cách nào mô tả hợp lý việc dùng transfer learning đơn giản?

A. Giữ CNN làm bộ trích đặc trưng, thay tầng phân loại cuối cho số lớp mới và huấn luyện tầng đó.  
B. Bỏ toàn bộ phần CNN, giữ nguyên Softmax cũ dù số lớp khác.  
C. Chỉ dùng pooling làm bộ phân loại mà không cần đầu ra lớp.  
D. Thêm kernel cho đến khi mô hình không còn cần dữ liệu.  

**Đáp án:** A. **Giải thích:** CNN có thể cung cấp đặc trưng, còn tầng cuối được điều chỉnh cho lớp của bài toán mới; với ít dữ liệu, một bộ phân loại như SVM cũng có thể được cân nhắc. Softmax cũ có thể sai số lớp (B), pooling không tự dự đoán nhãn (C), và thêm kernel không thay thế dữ liệu (D).

### Câu 12

Đúng hay sai: Skip connection trong ResNet tạo đường nối giúp thông tin và gradient đi qua các lớp, hỗ trợ huấn luyện mạng sâu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Kết nối tắt tạo đường truyền bổ sung qua khối mạng, góp phần giảm khó khăn do gradient suy giảm.

### Câu 13

Nêu vai trò khác nhau của tích chập, pooling và fully connected trong một CNN phân loại ảnh.

**Đáp án:** Tích chập học và áp dụng kernel để tạo bản đồ đặc trưng. Pooling tóm tắt vùng cục bộ, thường giảm kích thước không gian. Fully connected kết hợp vector đặc trưng để tạo điểm hoặc dự đoán lớp.

### Câu 14

Nêu một ý tưởng thiết kế nổi bật của VGGNet và một điểm đáng nhớ của AlexNet.

**Đáp án:** VGGNet tăng độ sâu bằng cách xếp chồng kernel 3×3. AlexNet là kiến trúc CNN lớn tạo dấu mốc trong phân loại ImageNet năm 2012 và dùng kernel 11×11 ở lớp đầu.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Mạng nơ-ron học tham số để biến đổi đầu vào thành ranh giới quyết định, kể cả khi ranh giới đó phi tuyến.
- Lớp ẩn tạo biểu diễn trung gian; activation như sigmoid hoặc ReLU cho mạng khả năng biểu diễn phi tuyến.
- Trong phân loại nhiều lớp, Softmax tạo phân phối xác suất để chọn lớp có điểm cao nhất.
- CNN học đặc trưng cục bộ qua kernel; pooling tóm tắt, còn flattening chuẩn bị vector cho tầng phân loại.
- ReLU, dropout, batch normalization và skip connection giải quyết những khía cạnh khác nhau của huấn luyện.
- LeNet-5, AlexNet, VGGNet và ResNet thể hiện các hướng thiết kế; kết quả cần được kiểm định thay vì giả định mạng lớn hơn luôn tốt hơn.
- Transfer learning tận dụng CNN đã huấn luyện, thường thay tầng phân loại cuối cho bài toán mới.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học sâu hơn về CNN, phát hiện và phân đoạn đối tượng).

Tiếp theo, bạn sẽ chuyển từ phân loại toàn ảnh sang xác định vị trí từng vật thể trong ảnh qua [Bài toán phát hiện đối tượng, sliding window và bounding box](../05-phat-hien-doi-tuong/01-bai-toan-phat-hien-doi-tuong-sliding-window-va.md).
