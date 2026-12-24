---
id: "pyai--30"
title: "Ôn tập: Thực hành dữ liệu tự sinh cho AI"
description: "Hệ thống hóa cách tạo, xử lý, đánh giá và tái lập dự án dữ liệu nhỏ cho AI bằng Python."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "numpy", "dữ-liệu-tự-sinh"]
objectives:
  - "Giải thích vai trò của vector hóa, seed và chia tập dữ liệu trong quy trình AI."
  - "So sánh các thước đo phân loại và nhận diện rò rỉ dữ liệu."
  - "Liệt kê các bước cần có để một dự án dữ liệu chạy lại được."
  - "Vận dụng kiến thức để đọc tình huống và chọn cách xử lý dữ liệu phù hợp."
prerequisites:
  - "Quy trình làm việc tái lập và bước tiếp theo"
assessment: true
---

# Ôn tập: Thực hành dữ liệu tự sinh cho AI
> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối thao tác NumPy, các dự án dữ liệu tự sinh, đánh giá mô hình và quy trình tái lập thành một luồng làm việc thống nhất. Nắm được các điểm kiểm tra giúp bạn tránh kết luận quá mức từ dữ liệu giả lập và biết cách tiến tới học máy nhập môn.

## 1. Tổng quan

Module này đưa kiến thức Python và phân tích dữ liệu vào các bài toán gần với AI. Bạn biểu diễn vector, ma trận và batch bằng NumPy; dùng phép toán vector hóa, tích vô hướng, chuẩn hóa và số ngẫu nhiên. Sau đó, bạn tạo dữ liệu nhà ở để thử hồi quy, tạo dữ liệu phản hồi tiếp thị để thử phân loại, rồi kết hợp khám phá dữ liệu và báo cáo.

Các dự án không nhằm chứng minh mô hình sẽ hoạt động tốt trong đời thực. Dữ liệu được tự sinh theo giả định do người viết đặt ra. Vì vậy, cần xem tương quan, sai số hoặc precision/recall như kết quả trong phạm vi dữ liệu mô phỏng, đồng thời nêu rõ giới hạn. Bước cuối là tổ chức mã, kiểm tra thao tác làm sạch, ghi lại cách chạy và quản lý các yếu tố ảnh hưởng đến kết quả.

Bài ôn này giúp bạn nối từng kỹ thuật với mục đích sử dụng, phân biệt lỗi dễ gặp, và tự kiểm tra khả năng giải thích một quy trình dữ liệu từ đầu đến cuối.

## 2. Mục tiêu học tập

- [ ] Giải thích được vector hóa, tích vô hướng, chuẩn hóa và seed trong ngữ cảnh dữ liệu AI.
- [ ] Mô tả được luồng tạo dữ liệu, chia tập, huấn luyện và đánh giá trong hai dự án.
- [ ] Phân biệt được precision, recall, mất cân bằng lớp và rò rỉ dữ liệu.
- [ ] Đề xuất được cách lưu, kiểm thử và chạy lại một dự án nhỏ.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [NumPy trong tính toán AI](./01-numpy-trong-tinh-toan-ai.md), [Dự án dữ liệu tự sinh 2: dự đoán giá nhà](./02-du-an-du-lieu-tu-sinh-2-du-doan-gia-nha.md), [Dự án dữ liệu tự sinh 3: phân loại chiến dịch tiếp thị](./03-du-an-du-lieu-tu-sinh-3-phan-loai-chien-dich-tiep.md) và [Dự án tích hợp: khám phá dữ liệu và báo cáo](./04-du-an-tich-hop-kham-pha-du-lieu-va-bao-cao.md). Bài ngay trước là [Quy trình làm việc tái lập và bước tiếp theo](./05-quy-trinh-lam-viec-tai-lap-va-buoc-tiep-theo.md).

Cần biết cách đọc mảng và DataFrame, gọi hàm, xử lý tệp và hiểu ý nghĩa cơ bản của tập huấn luyện, tập kiểm tra. Không cần thuộc lòng API; quan trọng hơn là biết dữ liệu đang đi qua bước nào và vì sao.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["NumPy: vector và batch"] --> B["Sinh dữ liệu có seed"]
 B --> C["Làm sạch và khám phá"]
 C --> D["Chia tập dữ liệu"]
 D --> E["Hồi quy hoặc phân loại"]
 E --> F["Đánh giá sai số và nhầm lẫn"]
 F --> G["Báo cáo và giả định"]
 G --> H["Lưu và chạy lại"]
```

Mảng giúp tính toán theo lô thay vì xử lý từng phần tử bằng vòng lặp Python. Seed làm cho lần sinh ngẫu nhiên có thể tái lập trong cùng điều kiện. Dữ liệu được khám phá và làm sạch trước khi dùng cho mô hình; việc chia tập giúp dành dữ liệu để kiểm tra khả năng dự đoán trên phần chưa dùng khi huấn luyện.

Hai dự án minh họa hai loại đầu ra: giá nhà là giá trị số liên tục, còn phản hồi chiến dịch là nhãn phân loại. Kết quả chỉ có ý nghĩa khi được báo cáo cùng giả định, cách chia dữ liệu, cách đánh giá và giới hạn của dữ liệu giả lập.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **vector** (véc-tơ) | Dãy số có thứ tự dùng để biểu diễn một mẫu hoặc đại lượng. | Diện tích và số phòng có thể là hai thành phần đặc trưng. |
| **matrix** (ma trận) | Mảng hai chiều gồm các hàng và cột. | Hàng là khách hàng, cột là đặc trưng. |
| **batch** (lô dữ liệu) | Một nhóm nhiều mẫu được xử lý cùng lúc. | Một mảng có nhiều hàng khách hàng. |
| **vectorization** (phép toán vector hóa) | Thực hiện phép tính trên cả mảng bằng thao tác mảng thay vì viết vòng lặp cho từng phần tử. | Cộng một giá trị vào toàn bộ vector. |
| **dot product** (tích vô hướng) | Tổng tích của các cặp phần tử tương ứng trong hai vector cùng độ dài. | Trọng số nhân đặc trưng rồi cộng để tạo điểm dự đoán. |
| **normalization** (chuẩn hóa) | Biến đổi thang đo dữ liệu theo một quy tắc để các đặc trưng dễ so sánh hoặc tối ưu hơn. | Đưa đặc trưng về thang đo dự kiến; phải xác định quy tắc từ tập huấn luyện. |
| **random seed** (seed ngẫu nhiên) | Giá trị khởi tạo bộ sinh số giả ngẫu nhiên để cùng cấu hình có thể tạo lại chuỗi kết quả. | Đặt seed trước khi sinh diện tích và nhiễu. |
| **synthetic data** (dữ liệu tự sinh) | Dữ liệu được tạo theo quy tắc mô phỏng thay vì thu thập trực tiếp từ tình huống thực. | Tạo diện tích, số phòng, giá và nhiễu theo quy tắc. |
| **correlation** (tương quan) | Mức độ hai đại lượng biến thiên cùng nhau; không tự nó chứng minh quan hệ nhân quả. | Kiểm tra diện tích có xu hướng đi cùng giá trong dữ liệu nhà. |
| **training set** (tập huấn luyện) | Phần dữ liệu dùng để điều chỉnh mô hình. | Các hàng được đưa cho hồi quy học hệ số. |
| **test set** (tập kiểm tra) | Phần dữ liệu giữ lại để đánh giá sau khi mô hình đã được huấn luyện. | Dùng để tính sai số trên các mẫu chưa dùng lúc học. |
| **linear regression** (hồi quy tuyến tính) | Mô hình dự đoán giá trị số bằng tổ hợp tuyến tính của đặc trưng và hệ số. | Ước lượng giá nhà từ diện tích. |
| **classification** (phân loại) | Bài toán dự đoán một nhãn thuộc nhóm rời rạc. | Dự đoán khách hàng phản hồi hay không. |
| **baseline** (đường cơ sở) | Cách dự đoán đơn giản làm mốc so sánh với mô hình phức tạp hơn. | Luôn chọn lớp phổ biến nhất để có mốc ban đầu. |
| **confusion matrix** (ma trận nhầm lẫn) | Bảng đếm dự đoán đúng và sai theo lớp thực tế và lớp dự đoán. | Thấy số khách phản hồi bị mô hình bỏ sót. |
| **precision** (độ chính xác dự đoán dương) | Trong các mẫu được dự đoán là dương, tỷ lệ thực sự dương: $TP/(TP+FP)$. | Quan trọng khi muốn hạn chế liên hệ nhầm khách không phản hồi. |
| **recall** (độ bao phủ dương) | Trong các mẫu thực sự dương, tỷ lệ được dự đoán đúng: $TP/(TP+FN)$. | Quan trọng khi muốn tìm được nhiều khách có khả năng phản hồi. |
| **class imbalance** (mất cân bằng lớp) | Tình trạng số mẫu giữa các nhãn chênh lệch đáng kể. | Lớp không phản hồi có thể phổ biến hơn lớp phản hồi. |
| **data leakage** (rò rỉ dữ liệu) | Thông tin từ tập kiểm tra hoặc thông tin không sẵn có lúc dự đoán lọt vào quá trình huấn luyện. | Tính ngưỡng chuẩn hóa từ toàn bộ dữ liệu trước khi chia tập. |
| **reproducibility** (tính tái lập) | Khả năng chạy lại quy trình với đầu vào và cấu hình được ghi rõ để kiểm tra hoặc tái tạo kết quả. | Ghi seed, phiên bản thư viện và lệnh chạy. |
| **assumption** (giả định) | Điều kiện hoặc quy tắc được chấp nhận khi tạo dữ liệu hay xây dựng phân tích. | Giả sử giá tăng tuyến tính theo diện tích trong dữ liệu mô phỏng. |

## 6. Ví dụ minh họa

**Giả sử** một mảng đặc trưng có diện tích và số phòng, còn một vector trọng số chứa hệ số tương ứng. Để tính điểm dự đoán cho một căn nhà, lấy tích từng cặp rồi cộng lại, tức tích vô hướng. Nếu có nhiều căn, các hàng của ma trận tạo thành batch; phép toán mảng áp dụng cho cả batch thường ngắn gọn hơn vòng lặp thủ công. Điều này không có nghĩa mọi phép toán vector hóa luôn nhanh hơn trong mọi trường hợp, nhưng là cách biểu đạt tự nhiên cho tính toán mảng.

Trong đề, câu về chuẩn hóa trước khi chia tập là điểm dễ mắc lỗi. Nếu trung bình, độ lệch chuẩn hoặc ngưỡng được ước lượng từ cả tập kiểm tra, thông tin của tập giữ lại đã ảnh hưởng đến bước tiền xử lý. Cách đúng là chia trước, ước lượng tham số biến đổi từ tập huấn luyện, rồi áp dụng cùng tham số đó lên tập kiểm tra. Vì vậy lựa chọn cho phép dùng thông tin của test set là sai.

Câu về precision và recall cũng dễ lẫn. Precision nhìn từ các dự đoán dương: trong số mô hình báo “sẽ phản hồi”, có bao nhiêu thực sự phản hồi. Recall nhìn từ các mẫu dương thật: trong số khách thực sự phản hồi, mô hình tìm được bao nhiêu. Ma trận nhầm lẫn cung cấp các số đếm TP, FP và FN để tính hai tỷ lệ này. Không thể chọn thước đo chỉ vì tên nghe có vẻ tốt hơn; cần xét chi phí bỏ sót và báo động nhầm.

## 7. Những lỗi thường gặp

- **Tương quan và nhân quả:** diện tích đi cùng giá trong dữ liệu sinh không chứng minh diện tích là nguyên nhân duy nhất. Quy tắc sinh có thể đã tạo mối liên hệ đó.
- **Seed và tính đúng đắn:** seed giúp tái tạo dữ liệu giả ngẫu nhiên; nó không làm dữ liệu đại diện cho thực tế và không bảo đảm mô hình tốt.
- **Tập huấn luyện và tập kiểm tra:** dùng test set để chọn hệ số, ngưỡng hay cách biến đổi khiến đánh giá bị lạc quan do rò rỉ.
- **Precision và recall:** precision quan tâm dự đoán dương có đáng tin không; recall quan tâm tìm được bao nhiêu mẫu dương thật.
- **Đường cơ sở và mô hình tốt:** mô hình cần được so với baseline, nhưng vượt baseline trên dữ liệu mô phỏng vẫn chưa chứng minh hữu ích ngoài đời.
- **Làm sạch và mã hóa:** mã hóa biến phân loại không đồng nghĩa với sửa dữ liệu thiếu hoặc sai. Cần kiểm tra từng vấn đề dữ liệu riêng.
- **Notebook và script:** notebook thuận tiện khám phá; module, hàm và script hỗ trợ tổ chức, kiểm thử và chạy lại. Dù chọn dạng nào, đầu vào, đầu ra và cách chạy cần rõ ràng.
- **Kết quả và báo cáo:** một biểu đồ hoặc con số không đủ nếu thiếu mô tả giả định, cách chia dữ liệu, phiên bản thư viện và giới hạn.

> [!TIP] Tự kiểm tra
> Trước khi tin một kết quả, hãy hỏi: dữ liệu được sinh hoặc nạp thế nào, test set có bị dùng trong huấn luyện không, và người khác có thể chạy lại đúng quy trình không?

## 8. Câu hỏi ôn tập

### Câu 1

Trong NumPy, vector hóa chủ yếu có nghĩa gì?

A. Thay mọi ma trận bằng một danh sách chuỗi để dễ đọc.  
B. Thực hiện phép tính trên mảng mà không viết vòng lặp Python cho từng phần tử.  
C. Chuyển dữ liệu số thành nhãn phân loại trước khi tính toán.  
D. Lưu kết quả của mọi phép tính vào tệp để tránh tính lại.  

**Đáp án:** B. **Giải thích:** Vector hóa biểu đạt thao tác trên mảng. A, C và D mô tả việc khác, không phải ý nghĩa của vector hóa.

### Câu 2

Một batch thường được hiểu là gì?

A. Một nhóm mẫu được xử lý cùng lúc.  
B. Một hệ số duy nhất của mô hình hồi quy.  
C. Một phiên bản thư viện Python đã ghim.  
D. Một biểu đồ duy nhất trong báo cáo.  

**Đáp án:** A. **Giải thích:** Batch là một lô mẫu đưa vào xử lý cùng lúc; các lựa chọn khác là hệ số, cấu hình hoặc đầu ra trình bày.

### Câu 3

Tích vô hướng của hai vector cùng độ dài được tính như thế nào?

A. Lấy phần tử lớn nhất của mỗi vector rồi cộng.  
B. Ghép hai vector thành ma trận rồi đếm số hàng.  
C. Nhân từng cặp phần tử tương ứng rồi cộng các tích.  
D. Chia tổng phần tử của vector thứ nhất cho vector thứ hai.  

**Đáp án:** C. **Giải thích:** Định nghĩa tích vô hướng là tổng các tích theo vị trí tương ứng; A, B và D không thực hiện phép tính đó.

### Câu 4

Vì sao đặt seed trước khi sinh dữ liệu giả ngẫu nhiên?

A. Để bảo đảm dữ liệu sinh ra giống hoàn toàn dữ liệu thực.  
B. Để buộc mọi thư viện tạo cùng kết quả dù thuật toán khác nhau.  
C. Để tự động loại bỏ nhiễu khỏi dữ liệu.  
D. Để có thể tái tạo chuỗi kết quả trong cùng cấu hình bộ sinh.  

**Đáp án:** D. **Giải thích:** Seed hỗ trợ tái lập trong cùng điều kiện; nó không loại nhiễu, không bảo đảm tính thực tế và không đồng nhất mọi thư viện.

### Câu 5

Trong dự án dự đoán giá nhà, biến nào là mục tiêu hồi quy?

A. Nhãn phản hồi chiến dịch.  
B. Giá nhà cần dự đoán.  
C. Tên hàm làm sạch.  
D. Seed dùng để sinh số ngẫu nhiên.  

**Đáp án:** B. **Giải thích:** Hồi quy dự đoán một giá trị số, ở đây là giá. Các lựa chọn khác không phải mục tiêu giá nhà.

### Câu 6

Cách chia dữ liệu nào phù hợp để đánh giá mô hình sau huấn luyện?

A. Dùng toàn bộ mẫu để huấn luyện rồi đánh giá trên chính chúng.  
B. Chọn test set sau khi xem kết quả và điều chỉnh mô hình nhiều lần.  
C. Giữ riêng test set, chỉ dùng nó để đánh giá sau khi huấn luyện.  
D. Đưa nhãn của test set vào đặc trưng để mô hình dự đoán dễ hơn.  

**Đáp án:** C. **Giải thích:** Test set được giữ lại để kiểm tra trên mẫu chưa dùng lúc huấn luyện. A không đo khả năng tổng quát, B làm test set thành dữ liệu lựa chọn, còn D gây rò rỉ.

### Câu 7

Trong phân loại chiến dịch, precision trả lời câu hỏi nào?

A. Trong số mẫu dự đoán dương, bao nhiêu mẫu thực sự dương?  
B. Trong số mẫu thực sự dương, bao nhiêu mẫu được dự đoán đúng?  
C. Có bao nhiêu đặc trưng trong ma trận dữ liệu?  
D. Có bao nhiêu mẫu được giữ lại trong tập kiểm tra?  

**Đáp án:** A. **Giải thích:** Precision là $TP/(TP+FP)$, xét các dự đoán dương. B là cách diễn đạt recall; C và D không phải thước đo phân loại.

### Câu 8

Trong phân loại phản hồi, recall đo điều gì?

A. Tỷ lệ dự đoán âm trong số tất cả dự đoán âm.  
B. Mức độ cân bằng giữa số hàng và số cột của ma trận.  
C. Tỷ lệ dự đoán dương đúng trong tất cả dự đoán dương.  
D. Tỷ lệ mẫu dương thật được mô hình phát hiện.  

**Đáp án:** D. **Giải thích:** Recall là $TP/(TP+FN)$ và phản ánh mức tìm được lớp dương. C là precision; A, B không phải định nghĩa recall.

### Câu 9

Dấu hiệu nào mô tả mất cân bằng lớp?

A. Mỗi đặc trưng có đơn vị đo khác nhau.  
B. Một nhãn có số mẫu nhiều hơn hẳn nhãn còn lại.  
C. Mọi mẫu trong tập dữ liệu đều có cùng số cột.  
D. Tập kiểm tra được lưu trong một tệp riêng.  

**Đáp án:** B. **Giải thích:** Mất cân bằng lớp nói về phân bố số mẫu giữa các nhãn. A là vấn đề thang đo, C là cấu trúc thường thấy của bảng, D là cách tổ chức dữ liệu.

### Câu 10

Giả sử một nhóm chuẩn hóa đặc trưng bằng trung bình tính trên toàn bộ dữ liệu rồi mới chia train và test. Nhận định nào đúng?

A. Không có vấn đề vì phép chuẩn hóa không dùng nhãn.  
B. Đây là cách bảo đảm test set đại diện cho mọi tình huống.  
C. Có nguy cơ rò rỉ vì thống kê từ test set ảnh hưởng phép biến đổi.  
D. Đây là đường cơ sở phân loại vì dữ liệu đã được đổi thang.  

**Đáp án:** C. **Giải thích:** Tham số chuẩn hóa nên được ước lượng từ train rồi áp dụng sang test. Không dùng nhãn vẫn có thể làm lộ thông tin phân bố của test; A, B và D không đúng.

### Câu 11

Một ma trận nhầm lẫn hữu ích vì lý do nào? (chọn nhiều)

A. Cho thấy số dự đoán đúng và sai theo từng lớp.  
B. Tự chứng minh dữ liệu mô phỏng đại diện cho khách hàng thật.  
C. Cung cấp các số đếm cần để tính precision và recall.  
D. Thay thế hoàn toàn việc chia tập huấn luyện và kiểm tra.  

**Đáp án:** A, C. **Giải thích:** Ma trận nhầm lẫn phân rã dự đoán theo lớp và cung cấp TP, FP, FN. Nó không chứng minh tính đại diện và không thay thế chia tập.

### Câu 12

Một đường cơ sở phân loại có vai trò gì?

A. Là cách dự đoán đơn giản làm mốc để so sánh mô hình.  
B. Là mô hình phức tạp nhất để đảm bảo không bỏ sót mẫu.  
C. Là bước mã hóa nhãn trước khi chia dữ liệu.  
D. Là thước đo duy nhất cần báo cáo khi lớp mất cân bằng.  

**Đáp án:** A. **Giải thích:** Baseline tạo mốc so sánh đơn giản. Nó không nhất thiết phức tạp, không phải bước mã hóa và không thay thế đánh giá phù hợp.

### Câu 13

Đúng hay sai: Tương quan giữa diện tích và giá trong dữ liệu tự sinh chứng minh diện tích là nguyên nhân duy nhất làm giá tăng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tương quan không tự chứng minh nhân quả. Quy tắc sinh dữ liệu có thể tạo ra liên hệ mà không phản ánh đầy đủ quan hệ thực tế.

### Câu 14

Đúng hay sai: Seed giúp tái tạo dữ liệu giả ngẫu nhiên trong cùng cấu hình, nhưng không bảo đảm dữ liệu mô phỏng phù hợp với thực tế.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Seed hỗ trợ lặp lại kết quả ngẫu nhiên giả. Tính tái lập không đồng nghĩa với tính đại diện hoặc độ đúng của giả định.

### Câu 15

Giả sử một dự án tích hợp cần được đồng đội chạy lại. Hãy nêu ba thông tin hoặc thành phần nên ghi lại hay lưu trong dự án.

**Đáp án:** Có thể nêu seed, phiên bản thư viện, cấu trúc notebook/script, dữ liệu đầu vào và đầu ra, giả định, kết quả, các bước kiểm thử hoặc lệnh chạy. Cần ghi đủ để người khác hiểu quy trình và tái tạo kết quả.

### Câu 16

Vì sao cần nêu giới hạn của dữ liệu tự sinh khi báo cáo kết quả mô hình?

**Đáp án:** Vì dữ liệu được tạo từ các quy tắc và giả định mô phỏng, nên kết quả chỉ phản ánh phạm vi đó. Nó chưa chứng minh mô hình sẽ dự đoán tốt trên dữ liệu thực.

## 9. Tóm tắt kiến thức

- NumPy biểu diễn dữ liệu bằng vector, ma trận và batch; vector hóa giúp diễn đạt phép tính trên mảng.
- Seed hỗ trợ tái lập dữ liệu giả ngẫu nhiên, nhưng không xác nhận dữ liệu có tính đại diện.
- Dự án giá nhà dùng hồi quy và cần xem tương quan, sai số cùng giới hạn của mô phỏng.
- Dự án tiếp thị dùng phân loại, baseline, ma trận nhầm lẫn, precision và recall.
- Mất cân bằng lớp có thể khiến một chỉ số đơn lẻ gây hiểu nhầm; cần đọc các lỗi theo từng lớp.
- Chia train/test đúng cách và chỉ ước lượng bước tiền xử lý từ train giúp tránh rò rỉ.
- Ghi seed, phiên bản, giả định, đầu vào, đầu ra và cách chạy giúp dự án dễ kiểm tra, tái lập.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo gợi ý là thực hiện một dự án khoa học dữ liệu hoặc học máy nhập môn bằng Python, sau đó học sâu hơn về scikit-learn, đánh giá mô hình và đạo đức dữ liệu.
