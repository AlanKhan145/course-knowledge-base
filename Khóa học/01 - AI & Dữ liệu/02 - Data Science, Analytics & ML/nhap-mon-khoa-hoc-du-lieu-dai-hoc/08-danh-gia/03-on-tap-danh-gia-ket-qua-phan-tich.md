---
id: "nmkhdl--32"
title: "Ôn tập: Đánh giá kết quả phân tích"
description: "Hệ thống hóa cách chia dữ liệu, chọn tham số và dùng chỉ số để đánh giá mô hình đáng tin cậy."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "danh-gia-mo-hinh", "hoc-may", "cross-validation"]
objectives:
  - "Giải thích và so sánh các cách chia dữ liệu để đánh giá mô hình."
  - "Mô tả quy trình chọn tham số và bảo vệ tập kiểm tra khỏi rò rỉ thông tin."
  - "Tính và diễn giải accuracy, precision, recall và F1-score từ ma trận nhầm lẫn."
  - "Vận dụng tiêu chí hiệu năng, độ tin cậy và chi phí để đề xuất cách đánh giá."
prerequisites:
  - "Lựa chọn tham số và chỉ số đánh giá"
assessment: true
---

# Ôn tập: Đánh giá kết quả phân tích

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối cách chia dữ liệu, chọn tham số và đo hiệu năng thành một quy trình đánh giá có ý nghĩa. Đánh giá cẩn thận giúp ước lượng tốt hơn cách mô hình hoạt động trên dữ liệu mới.

## 1. Tổng quan

Module này tập trung vào câu hỏi: mô hình có hoạt động tốt ngoài dữ liệu đã dùng để xây dựng nó không? Ta đã học cách chia dữ liệu, dùng kiểm tra chéo, chọn tham số và đọc các chỉ số phù hợp. Đánh giá không chỉ là một con số chính xác; còn cần xem dữ liệu, mục tiêu, chi phí tính toán, khả năng chống nhiễu và mức độ dễ giải thích.

Bài ôn tập gom các ý đó thành một bản đồ và bộ câu hỏi. Khi làm đề, hãy phân biệt rõ dữ liệu dùng huấn luyện, chọn tham số và đánh giá cuối cùng. Nếu dùng dữ liệu kiểm tra để liên tục chỉnh mô hình, kết quả cuối sẽ lạc quan quá mức.

## 2. Mục tiêu học tập

- [ ] So sánh hold-out, repeated hold-out, k-fold, leave-one-out và bootstrap.
- [ ] Trình bày quy trình chọn tham số bằng tập validation và đánh giá cuối bằng test.
- [ ] Phân biệt accuracy, precision, recall và F1-score qua ma trận nhầm lẫn.
- [ ] Chọn chiến lược đánh giá dựa trên kích thước dữ liệu, mất cân bằng lớp và chi phí.

## 3. Kiến thức cần chuẩn bị

Nên ôn lại cách chia mẫu và đánh giá qua [Hold-out, cross-validation và bootstrap](./01-hold-out-cross-validation-va-bootstrap.md), sau đó xem [Lựa chọn tham số và chỉ số đánh giá](./02-lua-chon-tham-so-va-chi-so-danh-gia.md). Các khái niệm phân loại và hồi quy trong [Phân loại, hồi quy, không giám sát và overfitting](../06-hoc-may/02-phan-loai-hoi-quy-khong-giam-sat-va-overfitting.md) giúp hiểu vì sao không có một chỉ số dùng tốt cho mọi bài toán.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
A["Dữ liệu"] --> B["Chia train validation test"]
B --> C["Huấn luyện mô hình"]
C --> D["Chọn tham số"]
D --> E["Đánh giá cuối trên test"]
B --> F["Hold-out hoặc cross-validation"]
F --> D
E --> G["Chỉ số và tiêu chí"]
G --> H["Kết luận về khả năng tổng quát"]
```

Một phép đánh giá bắt đầu từ cách chia dữ liệu. Hold-out đơn giản, còn kiểm tra chéo lặp việc huấn luyện và kiểm tra trên các phần khác nhau để kết quả bớt phụ thuộc vào một lần chia.

Tham số như λ trong ridge regression hay C trong linear SVM được chọn bằng validation, thường qua grid search hoặc random search; Bayesian optimization cũng là một cách tìm kiếm. Cross-validation có thể được dùng thay một lần hold-out để so sánh cấu hình ổn định hơn.

Tập test được giữ lại cho đánh giá cuối. Chỉ số phải khớp mục tiêu: accuracy có thể gây hiểu nhầm khi lớp mất cân bằng, còn precision, recall và F1 làm rõ các loại sai lầm ở bài toán phân loại.

Ngoài điểm số, cần xem tốc độ hội tụ, thời gian chạy, lượng dữ liệu cần thiết, khả năng chống nhiễu, tài nguyên, khả năng mở rộng, diễn giải và độ phức tạp. Đánh giá lý thuyết và quan sát thực nghiệm bổ sung cho nhau.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Hold-out** (chia giữ lại) | Chia dữ liệu thành hai phần không giao nhau: train để học và test để đánh giá. | Dùng khoảng hai phần ba làm train, một phần ba làm test là tỷ lệ thường gặp trong tài liệu khóa học. |
| **Stratified sampling** (lấy mẫu phân tầng) | Chia mẫu sao cho tỷ lệ lớp ở các phần xấp xỉ tỷ lệ trong dữ liệu ban đầu; hữu ích với dữ liệu nhỏ hoặc mất cân bằng. | Giữ tỷ lệ lớp dương gần tương tự ở train và test. |
| **Repeated hold-out** (hold-out lặp lại) | Lặp nhiều lần cách chia ngẫu nhiên train/test khác nhau rồi lấy trung bình lỗi. Các tập test giữa những lần lặp có thể trùng ví dụ. | So sánh mô hình qua nhiều lần chia để bớt phụ thuộc vào một lần chia. |
| **Cross-validation** (kiểm tra chéo) | Chia dữ liệu thành các fold; mỗi lượt dùng một fold làm test và phần còn lại làm train, rồi tổng hợp kết quả. | K-fold thường dùng k bằng 5 hoặc 10 theo tài liệu khóa học. |
| **k-fold** (kiểm tra chéo k phần) | Trường hợp kiểm tra chéo chia dữ liệu thành k phần và luân phiên giữ lại từng phần. | Với k phần, mỗi phần lần lượt được dùng kiểm tra. |
| **Leave-one-out** (để lại một mẫu) | Kiểm tra chéo với k bằng số ví dụ; mỗi lượt giữ đúng một ví dụ làm test. | Hợp với tập rất nhỏ nhưng tốn tính toán. |
| **Bootstrap sampling** (lấy mẫu bootstrap) | Lấy mẫu có hoàn lại để tạo train; ví dụ không được lấy vào train tạo tập kiểm tra ngoài mẫu. | Một ví dụ có thể xuất hiện nhiều lần trong train. |
| **Hyperparameter** (siêu tham số) | Giá trị người dùng chọn cho phương pháp học máy, ảnh hưởng cách mô hình được huấn luyện. | λ của ridge regression hoặc C của linear SVM. |
| **Validation set** (tập validation) | Phần dữ liệu dùng để so sánh cấu hình và chọn tham số, không phải đánh giá cuối cùng. | Chọn λ có hiệu năng tốt nhất trên validation. |
| **Grid search** (tìm kiếm lưới) | Thử các tổ hợp giá trị tham số đã định trước. | Thử từng giá trị λ trong tập ứng viên. |
| **Random search** (tìm kiếm ngẫu nhiên) | Lấy thử các cấu hình từ không gian tham số theo cách ngẫu nhiên. | Thử một số tổ hợp thay vì mọi tổ hợp. |
| **Bayesian optimization** (tối ưu Bayes) | Dùng kết quả các lần thử trước để hướng dẫn lần thử tham số tiếp theo. | Ưu tiên thử vùng có triển vọng khi mỗi lần huấn luyện tốn kém. |
| **Accuracy** (độ chính xác tổng thể) | Tỷ lệ dự đoán đúng trên tổng số dự đoán trong phân loại. | Có thể cao dù bỏ sót lớp hiếm. |
| **Precision** (độ chính xác dương tính) | Trong các dự đoán thuộc lớp dương, tỷ lệ thực sự dương: $TP/(TP+FP)$. | Quan trọng khi báo động giả gây tốn kém. |
| **Recall** (độ nhạy) | Trong các trường hợp thực sự dương, tỷ lệ được nhận diện: $TP/(TP+FN)$. | Quan trọng khi bỏ sót trường hợp dương nguy hiểm. |
| **F1-score** (điểm F1) | Trung bình điều hòa của precision và recall: $2PR/(P+R)$. | Cân bằng hai khía cạnh precision và recall. |
| **Confusion matrix** (ma trận nhầm lẫn) | Bảng đếm dự đoán đúng/sai theo lớp thật và lớp dự đoán. | TP là dương tính đúng; FP là âm tính bị báo dương; FN là dương tính bị bỏ sót. |
| **MSE** (sai số bình phương trung bình) | Trung bình bình phương chênh lệch giữa giá trị dự đoán và giá trị thật trong hồi quy. | Phạt mạnh hơn những sai số lớn. |
| **MAE** (sai số tuyệt đối trung bình) | Trung bình trị tuyệt đối của sai số dự đoán trong hồi quy. | Diễn giải theo độ lớn sai lệch trung bình. |
| **Robustness** (độ vững) | Mức độ mô hình duy trì hoạt động khi dữ liệu có nhiễu, lỗi hoặc thiếu. | Quan sát hiệu năng trên dữ liệu bị nhiễu phù hợp với tình huống sử dụng. |
| **Scalability** (khả năng mở rộng) | Khả năng xử lý dữ liệu lớn hơn hoặc tải cao hơn. | Theo dõi tài nguyên khi quy mô dữ liệu tăng. |
| **Interpretability** (khả năng diễn giải) | Mức độ con người hiểu được cách mô hình đưa ra kết quả. | Một mô hình dễ giải thích có thể thuận tiện cho rà soát quyết định. |

> [!NOTE] Hiệu chỉnh
> TP chỉ dự đoán đúng thuộc lớp dương; không phải mọi dự đoán đúng. Accuracy khác precision: accuracy tính trên toàn bộ dự đoán, precision tính trong các dự đoán dương. Với bootstrap, khoảng 63,2% và 36,8% là tỷ lệ số ví dụ phân biệt kỳ vọng trong mẫu bootstrap và ngoài mẫu khi lấy cùng cỡ mẫu có hoàn lại; các con số này theo tài liệu khóa học và không phải tỷ lệ luôn đúng trong từng lần lấy.

## 6. Ví dụ minh họa

**Ví dụ minh họa: chọn tham số mà không làm rò rỉ test.** Giả sử nhóm thử các giá trị λ trên tập train và validation. Với mỗi giá trị, huấn luyện trên train rồi đo chỉ số đã chọn trên validation; chọn λ tốt nhất theo mục tiêu. Sau đó huấn luyện lại trên train cộng validation với λ đã chọn, rồi chỉ đánh giá một lần trên test. Nếu chọn λ dựa vào test, test đã tham gia vào quyết định và không còn là đánh giá độc lập.

**Ví dụ minh họa: đọc precision và recall.** Giả sử một bộ phân loại có TP = 8, FP = 2, FN = 4. Tính tay, precision = 8/(8+2) = 0,8; recall = 8/(8+4) = 2/3. F1 tính tay bằng trung bình điều hòa của hai giá trị, xấp xỉ 0,73. Không lấy TN làm mẫu số cho precision hay recall; accuracy mới tính số dự đoán đúng trên toàn bộ mẫu.

**Ví dụ minh họa: chọn cách chia.** Với dữ liệu nhỏ và lớp hiếm, stratified k-fold giúp mỗi fold giữ tỷ lệ lớp gần với dữ liệu ban đầu. Leave-one-out dùng tối đa dữ liệu train mỗi lượt nhưng có thể đòi hỏi nhiều lần huấn luyện. Vì vậy không mặc định rằng phương pháp dùng dữ liệu nhiều nhất cũng luôn tốt nhất: chi phí tính toán và độ ổn định cần cân nhắc.

## 7. Những lỗi thường gặp

- **Train, validation và test:** train học tham số mô hình; validation chọn cấu hình; test đánh giá sau cùng. Đổi vai trò test và validation làm kết quả đánh giá bị thiên lệch.
- **Repeated hold-out và k-fold:** repeated hold-out có thể kiểm tra lại cùng ví dụ ở các lần chia; k-fold phân hoạch dữ liệu sao cho mỗi ví dụ nằm trong một fold và được giữ lại kiểm tra một lượt.
- **Bootstrap và chia không hoàn lại:** bootstrap cho phép một ví dụ xuất hiện nhiều lần trong train; ví dụ không được lấy vào train tạo nhóm ngoài mẫu.
- **Accuracy và precision:** accuracy xét mọi dự đoán; precision xét các dự đoán dương. Khi lớp mất cân bằng, accuracy đơn lẻ có thể che khuất lỗi ở lớp hiếm.
- **Precision và recall:** precision bị giảm bởi FP; recall bị giảm bởi FN. Chọn chỉ số theo loại sai lầm quan trọng.
- **Đánh giá lý thuyết và thực nghiệm:** phân tích hội tụ, thời gian và lượng ví dụ cần thiết khác với quan sát trên dữ liệu thực; nên tổng hợp nhiều góc nhìn.
- **Độ chính xác và hiệu quả:** một mô hình có thể dự đoán tốt nhưng tốn nhiều thời gian hoặc bộ nhớ. Cần cân nhắc cả efficiency, robustness, scalability, interpretability và complexity.

## 8. Câu hỏi ôn tập

### Câu 1

Hold-out có đặc điểm nào?

A. Train và test không giao nhau, test được giữ lại để đánh giá.  
B. Mỗi ví dụ bắt buộc xuất hiện nhiều lần trong train.  
C. Mọi fold đều đồng thời là train và test trong cùng lượt.  
D. Chỉ áp dụng được cho bài toán hồi quy.  

**Đáp án:** A. **Giải thích:** Hold-out tách train và test; bootstrap mới lấy mẫu có hoàn lại, còn kiểm tra chéo luân phiên fold.

### Câu 2

Khi lớp dương hiếm, mục tiêu chính của stratified sampling là gì?

A. Làm cho số lượng lớp dương bằng lớp âm trong mọi tập.  
B. Giữ tỷ lệ lớp ở các tập con gần với tỷ lệ của dữ liệu gốc.  
C. Loại bỏ mọi trường hợp âm tính khỏi tập kiểm tra.  
D. Tăng số lượng dữ liệu bằng cách sao chép toàn bộ lớp hiếm.  

**Đáp án:** B. **Giải thích:** Lấy mẫu phân tầng bảo toàn gần đúng phân bố lớp, không tự cân bằng hay nhân bản dữ liệu.

### Câu 3

Repeated hold-out lặp lại việc chia train/test. Hạn chế nào có thể xảy ra?

A. Không thể tính lỗi trung bình qua các lần chia.  
B. Mỗi ví dụ chỉ được phép xuất hiện trong đúng một tập test.  
C. Ví dụ có thể trùng trong các tập test của những lần lặp khác nhau.  
D. Phương pháp không huấn luyện mô hình.  

**Đáp án:** C. **Giải thích:** Các lần chia khác nhau có thể đưa cùng ví dụ vào test ở nhiều lượt; lỗi thường được tổng hợp bằng trung bình.

### Câu 4

Trong k-fold cross-validation, quy trình nào đúng?

A. Mọi fold đều bị bỏ khỏi huấn luyện ở tất cả các lượt.  
B. Một fold làm test mỗi lượt, các fold còn lại làm train.  
C. Một ví dụ duy nhất luôn làm test trong mọi lượt.  
D. Chỉ dùng một lần chia train/test rồi dừng.  

**Đáp án:** B. **Giải thích:** Các fold lần lượt làm test; cách để lại một ví dụ là leave-one-out.

### Câu 5

Leave-one-out phù hợp nhất với mô tả nào?

A. Mỗi lượt giữ một ví dụ làm test; chi phí có thể cao.  
B. Mỗi lượt giữ một nửa dữ liệu làm test cố định.  
C. Mọi ví dụ được lấy có hoàn lại vào tập test.  
D. Chỉ dùng khi dữ liệu rất lớn để giảm số lần chạy.  

**Đáp án:** A. **Giải thích:** Leave-one-out có k bằng kích thước dữ liệu, tận dụng nhiều dữ liệu để huấn luyện mỗi lượt nhưng tạo nhiều lượt.

### Câu 6

Bootstrap tạo tập train như thế nào?

A. Lấy mẫu không hoàn lại và cấm một ví dụ xuất hiện hai lần.  
B. Lấy mẫu có hoàn lại, rồi dùng ví dụ không được chọn làm tập ngoài mẫu.  
C. Đặt toàn bộ dữ liệu vào test và không có train.  
D. Chia dữ liệu thành đúng hai phần bằng nhau.  

**Đáp án:** B. **Giải thích:** Bootstrap cho phép lặp ví dụ trong train; ví dụ không xuất hiện trong train có thể dùng làm test.

### Câu 7

Trong bootstrap cùng cỡ mẫu, các tỷ lệ xấp xỉ nào mô tả số ví dụ phân biệt trong train và ngoài mẫu theo tài liệu khóa học?

A. 50% và 50%.  
B. 75% và 25%.  
C. 63,2% và 36,8%.  
D. 90% và 10%.  

**Đáp án:** C. **Giải thích:** Tỷ lệ xấp xỉ là 63,2% ví dụ phân biệt trong train và 36,8% ngoài mẫu; số lần xuất hiện trong train có thể nhiều hơn do lấy có hoàn lại.

### Câu 8

Trong chọn tham số, tập validation dùng để làm gì?

A. Chọn cấu hình theo hiệu năng, sau đó dành test cho đánh giá cuối.  
B. Thay thế hoàn toàn dữ liệu huấn luyện.  
C. Báo cáo kết quả cuối sau khi liên tục chỉnh theo test.  
D. Tạo nhãn đúng cho dữ liệu chưa gán nhãn.  

**Đáp án:** A. **Giải thích:** Validation hỗ trợ lựa chọn tham số; dùng test để chỉnh lựa chọn làm mất tính độc lập của đánh giá cuối.

### Câu 9

Một mô hình phân loại cho TP = 8, FP = 2, FN = 4. Precision bằng bao nhiêu?

A. 8/12.  
B. 8/14.  
C. 12/14.  
D. 8/10.  

**Đáp án:** D. **Giải thích:** Precision = TP/(TP+FP) = 8/(8+2) = 8/10 = 0,8.

### Câu 10

Cũng với TP = 8, FP = 2, FN = 4, recall bằng bao nhiêu?

A. 8/10.  
B. 8/12.  
C. 2/10.  
D. 4/12.  

**Đáp án:** B. **Giải thích:** Recall = TP/(TP+FN) = 8/(8+4) = 8/12.

### Câu 11

Giả sử một nhóm phát hiện bệnh muốn hạn chế bỏ sót người thực sự mắc bệnh. Chỉ số nào cần ưu tiên xem xét?

A. Recall, vì FN làm giảm tỷ lệ nhận diện ca dương.  
B. Precision, vì chỉ số này trực tiếp đếm tất cả ca âm.  
C. MSE, vì mọi bài toán phân loại dùng sai số bình phương.  
D. Complexity, vì độ phức tạp là tỷ lệ ca bệnh nhận diện đúng.  

**Đáp án:** A. **Giải thích:** Recall phản ánh tỷ lệ trường hợp dương thực sự được nhận diện; FN là trường hợp dương bị bỏ sót.

### Câu 12

Một mô hình có precision = 0,8 và recall = 2/3. F1-score được tính theo cách nào?

A. Trung bình cộng của accuracy và MSE.  
B. Tỷ lệ TP trên tổng số ví dụ âm.  
C. Trung bình điều hòa của precision và recall.  
D. Hiệu của precision trừ recall.  

**Đáp án:** C. **Giải thích:** F1 = 2PR/(P+R), là trung bình điều hòa của precision và recall; giá trị tính tay xấp xỉ 0,73.

### Câu 13

Đúng hay sai: Accuracy là tỷ lệ dự đoán đúng trên toàn bộ dự đoán, còn precision chỉ xét các dự đoán được xếp vào lớp dương.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Hai chỉ số có mẫu số khác nhau: toàn bộ ví dụ so với các dự đoán dương.

### Câu 14

Đúng hay sai: Có thể dùng tập test để chọn λ rồi vẫn xem kết quả trên chính tập test đó là đánh giá độc lập.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khi test đã ảnh hưởng lựa chọn tham số, nó không còn là đánh giá độc lập; chọn λ bằng validation rồi mới dùng test.

### Câu 15

Giả sử một nhóm so sánh hai mô hình trên nhiều fold. Ngoài độ chính xác trung bình, họ nên xem thêm yếu tố nào để hiểu mức ổn định giữa các fold?

A. Độ lệch chuẩn của kết quả qua các fold.  
B. Tên biến trong mã nguồn.  
C. Số màu trong biểu đồ kết quả.  
D. Số lượng nhãn của tập train được đổi tên.  

**Đáp án:** A. **Giải thích:** Độ lệch chuẩn cho biết mức dao động giữa các lượt; module đề cập độ chính xác và độ lệch chuẩn khi so sánh.

### Câu 16

Nêu ba tiêu chí ngoài chỉ số dự đoán mà nhóm có thể cân nhắc khi đánh giá mô hình.

**Đáp án:** Có thể nêu hiệu quả về thời gian và bộ nhớ, độ vững trước nhiễu hoặc dữ liệu thiếu, khả năng mở rộng, khả năng diễn giải và độ phức tạp. Tốc độ hội tụ và số ví dụ cần thiết cũng là các khía cạnh đánh giá.

## 9. Tóm tắt kiến thức

- Hold-out tách dữ liệu; stratified sampling giữ gần đúng phân bố lớp ở từng phần.
- Repeated hold-out lặp cách chia; k-fold luân phiên fold; leave-one-out là trường hợp mỗi lượt để lại một ví dụ.
- Bootstrap lấy mẫu có hoàn lại; ví dụ không được lấy vào train tạo nhóm ngoài mẫu.
- Chọn tham số bằng validation; test chỉ dùng cho đánh giá cuối, sau khi lựa chọn đã chốt.
- Accuracy, precision, recall và F1 có ý nghĩa khác nhau; FP ảnh hưởng precision, FN ảnh hưởng recall.
- Đánh giá mô hình còn xét thời gian, tài nguyên, độ vững, mở rộng, diễn giải, độ phức tạp và độ ổn định.

## 10. Bài học tiếp theo

Đây là bài cuối khóa. Bước tiếp theo phù hợp là thực hành một dự án dữ liệu đầu cuối, từ thu thập và làm sạch đến phân tích, xây dựng mô hình và đánh giá trên dữ liệu chưa thấy; đồng thời học sâu hơn về học máy.
