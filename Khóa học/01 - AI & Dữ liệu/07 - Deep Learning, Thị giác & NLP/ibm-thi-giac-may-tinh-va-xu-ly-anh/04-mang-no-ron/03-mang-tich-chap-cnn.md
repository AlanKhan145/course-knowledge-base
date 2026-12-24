---
id: "ibm-cv--22"
title: "Mạng tích chập (CNN)"
description: "Giải thích cấu trúc CNN, cách học đặc trưng cục bộ và cách biến đặc trưng thành dự đoán phân loại."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "cnn", "phan-loai-anh", "mang-no-ron"]
objectives:
  - "Giải thích vai trò của tích chập, kích hoạt, pooling, flattening và lớp kết nối đầy đủ."
  - "So sánh đặc trưng học được của CNN với đặc trưng HOG định sẵn."
  - "Mô tả bản đồ đặc trưng, receptive field và cách kết hợp nhiều kênh."
  - "Theo dõi luồng xử lý của CNN từ ảnh đến dự đoán."
prerequisites:
  - "Mạng kết nối đầy đủ, ReLU và kỹ thuật huấn luyện"
assessment: true
---

# Mạng tích chập (CNN)

> [!SUMMARY] Tóm tắt nhanh
> CNN học đặc trưng cục bộ từ ảnh bằng các bộ lọc được tối ưu qua dữ liệu, sau đó kết hợp đặc trưng để phân loại. Cách xử lý này giữ cấu trúc không gian hữu ích của ảnh.

## 1. Tổng quan

Ảnh có cấu trúc không gian: các pixel lân cận thường cùng tạo thành cạnh, góc hoặc bộ phận. Nếu trải phẳng ảnh ngay từ đầu, quan hệ lân cận không còn được biểu diễn trực tiếp. **Convolutional Neural Network (CNN)**, hay mạng nơ-ron tích chập, áp dụng các bộ lọc nhỏ trên ảnh để học mẫu cục bộ. Bài này tiếp nối mạng kết nối đầy đủ và ReLU, rồi chuẩn bị cho việc tìm hiểu các kiến trúc CNN nổi tiếng và học chuyển tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của tích chập, kích hoạt, pooling, flattening và lớp kết nối đầy đủ.
- [ ] So sánh đặc trưng học được của CNN với đặc trưng HOG định sẵn.
- [ ] Mô tả bản đồ đặc trưng, receptive field và cách kết hợp nhiều kênh.
- [ ] Theo dõi luồng xử lý của CNN từ ảnh đến dự đoán.

## 3. Kiến thức cần chuẩn bị

Bài này nối tiếp [Mạng kết nối đầy đủ, ReLU và kỹ thuật huấn luyện](./02-mang-ket-noi-day-du-relu-va-ky-thuat-huan-luyen.md). Hãy nhớ trọng số được học từ dữ liệu và ReLU đưa giá trị âm về 0. Ảnh xám có thể biểu diễn bằng ma trận; ảnh RGB thường có ba kênh màu.

## 4. Thử đoán trước

1. Vì sao kernel nhỏ có thể hữu ích hơn một nơ-ron nhận mọi pixel ngay từ đầu?
2. Thêm lớp tích chập có thể làm vùng ảnh ảnh hưởng đến đầu ra thay đổi thế nào?
3. Max pooling giữ lại gì và có thể làm mất thông tin nào?

## 5. Kiến thức cốt lõi

### 5.1. Tích chập học mẫu cục bộ

CNN là một loại mạng nơ-ron thường dùng cho xử lý ảnh. Mạng học cách trích xuất đặc trưng từ ảnh đầu vào để phân loại đối tượng. **Convolutional layer** (lớp tích chập) áp dụng các **kernel** (bộ lọc) lên các vùng nhỏ của đầu vào. Kernel là tham số học được. Chúng có thể phản hồi với cạnh, đường viền hoặc mẫu khác; các lớp sâu hơn kết hợp những mẫu đơn giản thành biểu diễn phức tạp hơn.

Khác với một bộ lọc ảnh cố định, trọng số CNN được điều chỉnh trong huấn luyện để phục vụ mục tiêu, chẳng hạn phân loại chó và mèo. Kernel được dùng lặp lại ở nhiều vị trí, nên cùng một mẫu có thể được phát hiện ở các vùng khác nhau. Đây cũng là cách CNN tận dụng tính lặp lại của cấu trúc ảnh.

### 5.2. Bản đồ đặc trưng và kênh

**Feature map** (bản đồ đặc trưng, còn gọi bản đồ kích hoạt) là kết quả của một kernel khi quét đầu vào. Mỗi kernel tạo một bản đồ; lớp có $M$ kernel sẽ tạo $M$ bản đồ. Mỗi giá trị cho biết kernel phản hồi mạnh đến đâu tại vùng tương ứng.

Lớp sau nhận các bản đồ từ lớp trước. Nếu lớp trước tạo ba bản đồ, kernel ở lớp sau có một phần trọng số cho mỗi bản đồ, tích chập từng bản đồ rồi cộng các kết quả trước khi áp dụng hàm kích hoạt. Ảnh RGB có ba kênh đầu vào; CNN kết hợp thông tin các kênh này theo cách tương tự.

### 5.3. CNN và HOG

**Histogram of Oriented Gradients (HOG)** là đặc trưng ảnh được thiết kế theo quy tắc, mô tả phân bố hướng gradient trong vùng. CNN cũng có thể học phản hồi với mẫu cục bộ như cạnh, nhưng kernel không cố định: chúng được học tự động từ dữ liệu. Qua nhiều lớp, các phản hồi có thể liên quan đến vùng mắt hoặc miệng chó. Không nên hiểu rằng một kernel riêng lẻ chắc chắn tương ứng với một bộ phận có tên rõ ràng.

### 5.4. ReLU và receptive field

**Activation function** (hàm kích hoạt), thường là ReLU, đưa tính phi tuyến vào mạng. Nếu chỉ xếp các phép biến đổi tuyến tính, toàn bộ vẫn tương đương một phép biến đổi tuyến tính, khó biểu diễn quan hệ phức tạp.

**Receptive field** (trường tiếp nhận) của một điểm trên bản đồ đặc trưng là vùng ảnh đầu vào có thể ảnh hưởng đến điểm ấy. Lớp sâu hơn thường kết hợp vùng của các bản đồ trước, nên điểm đầu ra có thể phụ thuộc vùng rộng hơn trên ảnh gốc. Thêm nhiều lớp tích chập với kernel nhỏ có thể tăng receptive field mà không cần tăng kích thước kernel; thường nhờ đó số trọng số trong mỗi kernel không tăng nhanh như khi phóng to kernel.

### 5.5. Pooling

**Pooling layer** (lớp gộp) tóm tắt vùng lân cận của bản đồ đặc trưng. **Max pooling** (gộp cực đại) với cửa sổ $2\times2$ lấy giá trị lớn nhất trong vùng. Nó giảm kích thước không gian, giữ phản hồi nổi bật, có thể giảm ảnh hưởng của nhiễu nhỏ và làm vùng ảnh gốc liên hệ với điểm đầu ra lớn hơn.

Pooling giúp đầu ra ổn định hơn với một số dịch chuyển nhỏ. Nếu mẫu nổi bật vẫn nằm trong cùng cửa sổ, giá trị lớn nhất có thể giữ nguyên. Nhưng đây không phải bất biến tuyệt đối: khi mẫu vượt ranh giới cửa sổ hoặc chuyển vị trí đáng kể, kết quả vẫn có thể đổi.

### 5.6. Flattening và Fully Connected

**Flattening** (làm phẳng) biến các bản đồ đặc trưng thành vector một chiều. Một bản đồ $7\times7$ trở thành vector 49 chiều. **Fully connected layer** (lớp kết nối đầy đủ) có mỗi nơ-ron nhận toàn bộ vector. Với 32 bản đồ, mỗi bản đồ $4\times4$, đầu vào có $32\times4\times4=512$ giá trị (tính tay). Lớp này kết hợp đặc trưng để tạo điểm số phân loại.

| Thành phần | Vai trò | Đầu ra |
|---|---|---|
| Tích chập | Học mẫu cục bộ | Bản đồ đặc trưng |
| ReLU | Tạo tính phi tuyến | Giá trị kích hoạt |
| Pooling | Tóm tắt vùng | Bản đồ nhỏ hơn |
| Flattening | Xếp giá trị thành dãy | Vector |
| Kết nối đầy đủ | Kết hợp đặc trưng | Điểm số lớp |

### 5.7. Quy trình CNN

```mermaid
flowchart LR
A["Ảnh xám hoặc RGB"] --> B["Tích chập"]
B --> C["ReLU"]
C --> D["Pooling"]
D --> E["Lặp khối đặc trưng"]
E --> F["Flattening"]
F --> G["Kết nối đầy đủ"]
G --> H["Dự đoán lớp"]
```

Quy trình thường lặp tích chập, ReLU và pooling nhiều lần; sau đó flattening chuyển tensor thành vector và lớp kết nối đầy đủ đưa ra điểm số. Chi tiết kiến trúc có thể khác nhau.

## 6. Giải thích chi tiết

Có thể hình dung CNN xây đặc trưng theo tầng. Lớp đầu phản hồi với cạnh hoặc đường viền; lớp tiếp theo phối hợp chúng thành góc, đường cong hay kết cấu; những lớp sâu hơn có thể nhận ra tổ hợp giống bộ phận. Đây là trực giác chứ không phải quy luật mọi kernel học đúng một khái niệm dễ gọi tên. Việc học phụ thuộc dữ liệu, kiến trúc và mục tiêu huấn luyện.

So với nối trực tiếp toàn bộ pixel vào một lớp dày đặc, tích chập tập trung vào vùng nhỏ và chia sẻ trọng số qua vị trí. Pooling tiếp tục rút gọn bản đồ để các lớp sau làm việc trên biểu diễn cô đọng hơn. Dẫu vậy, thông tin vị trí cũng bị giảm, nên lựa chọn pooling cần phù hợp nhiệm vụ.

> [!TIP] Theo dõi kích thước
> Sau mỗi lớp, ghi số kênh, chiều cao và chiều rộng. Tích $C\times H\times W$ cho biết số giá trị trước flattening và tránh nhầm số bản đồ với số phần tử trong mỗi bản đồ.

> [!WARNING] Mất chi tiết vị trí
> Pooling có thể làm mất vị trí chính xác của chi tiết nhỏ. Nếu nhiệm vụ phụ thuộc định vị chính xác, cần cân nhắc mức giảm kích thước.

> [!NOTE] Tham số của pooling
> Max pooling chuẩn chọn giá trị theo quy tắc, không học kernel trọng số. Nó có thể gián tiếp giảm số trọng số cần thiết ở lớp sau bằng cách làm bản đồ nhỏ hơn; tổng tham số còn tùy kiến trúc.

CNN mạnh trong phân loại ảnh và được dùng trong các bài toán như nhận diện khuôn mặt, nhận diện vật thể. Tuy nhiên, dịch chuyển, ánh sáng, nền và góc nhìn vẫn có thể ảnh hưởng dự đoán. Dropout là kỹ thuật có thể thử để điều chuẩn, không phải thành phần bắt buộc. Khi thử nghiệm, có thể thay số lớp, số kernel, pooling hoặc so sánh ReLU với sigmoid; cần so sánh trong điều kiện đánh giá nhất quán. TensorFlow và PyTorch là các framework thường dùng để thực hành.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn phân loại ảnh chó và mèo từ ảnh RGB.

1. Ảnh có ba kênh. Lớp tích chập áp dụng các kernel lên các vùng nhỏ và kết hợp thông tin từ ba kênh để tạo nhiều bản đồ đặc trưng.
2. ReLU đưa các phản hồi âm về 0, tạo phi tuyến để các lớp kết hợp mẫu linh hoạt hơn.
3. Max pooling với cửa sổ $2\times2$ giữ giá trị nổi bật nhất mỗi vùng. Bản đồ nhỏ hơn, nhưng vị trí chi tiết có thể kém chính xác.
4. Lớp tích chập tiếp theo nhận các bản đồ này. Kernel kết hợp mẫu ở nhiều kênh; qua nhiều lớp, phản hồi có thể liên quan đến mắt, miệng hay kết cấu lông.
5. Giả sử đầu ra có 32 bản đồ kích thước $4\times4$. Flattening tạo vector $32\times4\times4=512$ phần tử (tính tay). Lớp kết nối đầy đủ dùng vector để tạo điểm số chó và mèo; quy tắc dự đoán chọn lớp phù hợp.

Như vậy, mạng chuyển từ học cái nhìn cục bộ sang kết hợp đặc trưng toàn ảnh. Một bộ phận đơn lẻ không nhất thiết quyết định nhãn; bối cảnh và các vùng khác cũng có thể đóng góp.

## 8. Thực hành

Tự vẽ luồng phân loại ảnh xám gồm hai lớp tích chập, mỗi lớp theo sau bởi ReLU, pooling sau mỗi khối, rồi flattening và lớp kết nối đầy đủ. Ghi lý do của từng bước.

- [ ] Đánh dấu ảnh đầu vào có một kênh.
- [ ] Ghi mỗi kernel tạo một bản đồ đặc trưng.
- [ ] Nêu max pooling $2\times2$ lấy giá trị lớn nhất.
- [ ] Mô tả flattening biến bản đồ thành vector.
- [ ] Nêu lớp kết nối đầy đủ kết hợp vector để phân loại.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ảnh xám → tích chập → ReLU → max pooling → tích chập → ReLU → max pooling → flattening → lớp kết nối đầy đủ → điểm số lớp. Mỗi kernel tạo một bản đồ; lớp sau dùng các bản đồ đó làm kênh. Pooling tóm tắt vùng và giảm kích thước. Flattening gom các giá trị còn lại vào vector để lớp cuối kết hợp đặc trưng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kernel với bản đồ đặc trưng** — kernel là trọng số được áp dụng; bản đồ là kết quả quét đầu vào.
- **Nhầm pooling với tích chập** — pooling tóm tắt theo quy tắc; tích chập áp dụng trọng số học được.
- **Nhầm receptive field với kích thước kernel** — receptive field tính vùng ảnh gốc có thể ảnh hưởng đến điểm đầu ra và có thể lớn hơn kernel nhờ nhiều lớp.
- **Nhầm pooling tạo bất biến tuyệt đối** — pooling chỉ giúp ổn định với một số dịch chuyển nhỏ, không bảo đảm mọi dịch chuyển cho cùng kết quả.

## 10. Giải thích bằng lời của bạn

1. Vì sao CNN dùng kernel cục bộ thay vì nối mọi pixel ngay từ đầu?
2. Một lớp có nhiều kernel tạo ra bản đồ đặc trưng ra sao?
3. Vì sao receptive field có thể tăng khi xếp thêm lớp tích chập?
4. Hãy giải thích đường đi từ bản đồ đặc trưng đến dự đoán.

## 11. Câu hỏi ôn tập

### Câu 1

CNN thường phù hợp với ảnh vì đặc điểm nào?

A. Nó khai thác quan hệ cục bộ giữa các pixel.  
B. Nó không cần dữ liệu huấn luyện.  
C. Nó bỏ qua mọi quan hệ không gian.  
D. Nó chỉ thực hiện phép biến đổi tuyến tính.  

**Đáp án:** A. **Giải thích:** Tích chập xử lý vùng lân cận và chia sẻ kernel qua vị trí. Các phương án khác không đúng với CNN.

### Câu 2

Một lớp có 12 kernel áp dụng lên đầu vào. Điều gì đúng về đầu ra?

A. Lớp chắc chắn tạo 12 lớp phân loại.  
B. Mỗi kernel tạo một bản đồ đặc trưng, vậy có 12 bản đồ.  
C. Đầu ra luôn là vector 12 phần tử.  
D. Mỗi kernel chỉ áp dụng tại một vị trí.  

**Đáp án:** B. **Giải thích:** Mỗi kernel quét đầu vào để tạo một bản đồ; số lớp phân loại là phần khác của mạng.

### Câu 3

Một bản đồ đặc trưng $7\times7$ được làm phẳng. Vector có bao nhiêu phần tử?

A. 14  
B. 7  
C. 49  
D. 343  

**Đáp án:** C. **Giải thích:** Bản đồ có $7\times7=49$ giá trị (tính tay), được xếp thành vector.

### Câu 4

Khác biệt nào giữa CNN và HOG là chính xác?

A. HOG học kernel bằng lan truyền ngược, CNN dùng quy tắc cố định.  
B. CNN không biểu diễn cạnh, HOG chỉ biểu diễn màu.  
C. Hai phương pháp luôn dùng cùng đặc trưng cài sẵn.  
D. CNN học kernel từ dữ liệu, HOG trích xuất đặc trưng theo quy trình định sẵn.  

**Đáp án:** D. **Giải thích:** Kernel CNN được học trong huấn luyện, còn HOG được xác định bằng quy trình thiết kế trước.

### Câu 5

Có 32 bản đồ đặc trưng, mỗi bản đồ $4\times4$. Mỗi nơ-ron của lớp kết nối đầy đủ kế tiếp nhận bao nhiêu giá trị?

A. 128  
B. 512  
C. 32  
D. 16  

**Đáp án:** B. **Giải thích:** Có $32\times4\times4=512$ giá trị (tính tay) sau khi flattening.

### Câu 6

(chọn nhiều) Nhận định nào về max pooling là đúng?

A. Cửa sổ $2\times2$ có thể lấy giá trị lớn nhất trong vùng.  
B. Pooling chuẩn học kernel trọng số cho từng vùng.  
C. Pooling có thể giảm kích thước không gian của bản đồ.  
D. Pooling bảo đảm đầu ra không đổi với mọi dịch chuyển.  

**Đáp án:** A, C. **Giải thích:** Max pooling lấy cực đại và thường giảm kích thước. Nó không cần kernel học được và không tạo bất biến tuyệt đối.

### Câu 7

Đúng hay sai: thêm lớp tích chập có thể mở rộng receptive field dù giữ nguyên kích thước kernel.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Các lớp liên tiếp kết hợp vùng của lớp trước, làm điểm sâu hơn phụ thuộc vùng rộng hơn trên ảnh gốc.

### Câu 8

Vì sao CNN dùng flattening trước lớp kết nối đầy đủ trong một quy trình phân loại phổ biến?

**Đáp án:** Flattening chuyển các bản đồ đặc trưng còn lại thành vector. Lớp kết nối đầy đủ dùng toàn vector để kết hợp đặc trưng và tạo điểm số phân loại.

## 12. Tóm tắt kiến thức

- CNN dùng kernel học được để trích xuất mẫu cục bộ từ ảnh.
- Mỗi kernel tạo một bản đồ đặc trưng; lớp sau kết hợp nhiều bản đồ và kênh.
- ReLU tạo tính phi tuyến; xếp lớp có thể mở rộng receptive field.
- Pooling tóm tắt vùng và giảm kích thước, nhưng không bảo đảm bất biến tuyệt đối.
- Flattening tạo vector để lớp kết nối đầy đủ kết hợp đặc trưng thành dự đoán.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Introduction to Computer Vision and Image Processing (IBM)
- Convolutional Neural Networks
- Histogram of Oriented Gradients
- Receptive Field và Max Pooling

## 14. Bài học tiếp theo

Tiếp tục với [Kiến trúc CNN nổi tiếng và học chuyển tiếp](./04-kien-truc-cnn-noi-tieng-va-hoc-chuyen-tiep.md) để tìm hiểu các kiến trúc tiêu biểu và cách tận dụng mô hình đã huấn luyện.
