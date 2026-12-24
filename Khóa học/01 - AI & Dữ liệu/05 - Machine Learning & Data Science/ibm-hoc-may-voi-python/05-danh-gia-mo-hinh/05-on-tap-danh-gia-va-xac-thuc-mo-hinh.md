---
id: "ibm-ml--24"
title: "Ôn tập: Đánh giá và xác thực mô hình"
description: "Ôn lại cách chọn chỉ số, xác thực mô hình và tránh rò rỉ dữ liệu để đánh giá khả năng tổng quát hóa một cách đáng tin cậy."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "danh-gia-mo-hinh", "xac-thuc"]
objectives:
  - "Giải thích và lựa chọn chỉ số phù hợp cho phân loại, hồi quy và phân cụm."
  - "Phân biệt tập huấn luyện, tập xác thực, tập kiểm tra và cross-validation."
  - "So sánh Ridge và Lasso, đồng thời nhận diện rò rỉ dữ liệu."
  - "Vận dụng các chỉ số và nguyên tắc xác thực để phân tích tình huống."
prerequisites:
  - "Dự án cuối khóa: từ bài toán đến mô hình được đánh giá"
assessment: true
---

# Ôn tập: Đánh giá và xác thực mô hình

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống cách đo hiệu năng phân loại, hồi quy, phân cụm và cách xác thực mô hình trên dữ liệu chưa thấy. Chọn đúng chỉ số và giữ dữ liệu kiểm tra độc lập giúp tránh kết luận quá lạc quan trước khi triển khai.

## 1. Tổng quan

Module này bắt đầu từ câu hỏi: mô hình dự đoán tốt đến đâu trên dữ liệu chưa gặp? Với phân loại, ta kiểm tra nhãn dự đoán bằng ma trận nhầm lẫn và các chỉ số như accuracy, precision, recall, F1. Với hồi quy, ta đo độ lớn sai số bằng MAE, MSE, RMSE hoặc xem mức biến thiên được giải thích qua R². Với học không giám sát, không có nhãn chuẩn trong nhiều trường hợp, nên cần đánh giá nội tại, trực quan hóa hoặc kiểm tra tính ổn định.

Đánh giá chỉ có ý nghĩa khi cách chia dữ liệu mô phỏng đúng tình huống sử dụng. Tập kiểm tra không được dùng để chọn mô hình hay tinh chỉnh siêu tham số. Cross-validation tận dụng dữ liệu hiệu quả hơn; regularization hạn chế mô hình quá khớp; pipeline giúp các bước tiền xử lý được học riêng trong từng fold. Bài ôn tập này nối các ý đó thành quy trình ra quyết định, thay vì tìm một chỉ số duy nhất cho mọi bài toán.

## 2. Mục tiêu học tập

- [ ] Giải thích được ý nghĩa và giới hạn của các chỉ số phân loại, hồi quy, phân cụm và giảm chiều.
- [ ] Chọn cách chia dữ liệu và cross-validation phù hợp với tình huống.
- [ ] Phân biệt Ridge, Lasso và các dạng rò rỉ dữ liệu.
- [ ] Phân tích được các bẫy về chỉ số, mất cân bằng lớp và feature importance.

## 3. Kiến thức cần chuẩn bị

- [Đánh giá mô hình phân loại](./01-danh-gia-mo-hinh-phan-loai.md) giới thiệu ma trận nhầm lẫn và các chỉ số cho phân loại.
- [Đánh giá mô hình hồi quy và mô hình không giám sát](./02-danh-gia-mo-hinh-hoi-quy-va-mo-hinh-khong-giam-sat.md) trình bày lỗi hồi quy và đánh giá cụm.
- [Cross-validation, regularization và rò rỉ dữ liệu](./03-cross-validation-regularization-va-ro-ri-du-lieu.md) giải thích xác thực và các bẫy dữ liệu.
- [Dự án cuối khóa: từ bài toán đến mô hình được đánh giá](./04-du-an-cuoi-khoa-tu-bai-toan-den-mo-hinh-duoc-danh.md) là điểm nối sang phần ôn tập này.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Chia dữ liệu"] --> B["Huấn luyện và xác thực"]
B --> C["Chọn chỉ số phù hợp"]
C --> D["Phân loại: confusion matrix"]
C --> E["Hồi quy: sai số và R²"]
C --> F["Phân cụm: nội tại và bên ngoài"]
B --> G["Regularization và pipeline"]
G --> H["Kiểm soát leakage"]
```

Trước hết, dữ liệu được chia để đo khả năng tổng quát hóa thay vì chỉ ghi nhớ mẫu huấn luyện. Loại bài toán quyết định nhóm chỉ số cần xem; trong phân loại, ma trận nhầm lẫn cho biết dạng sai nào đang xảy ra. Với phân cụm, đánh giá phải xét cả cấu trúc cụm lẫn nhãn thật nếu có. Cuối cùng, cross-validation, regularization và pipeline giúp lựa chọn mô hình có kỷ luật và hạn chế rò rỉ.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Train-test split** (chia tập huấn luyện và kiểm tra) | Chia dữ liệu thành phần để học và phần giữ lại để đánh giá; thường khoảng 70–80% cho train, phần còn lại cho test theo tài liệu khóa học. | Chỉ đo kết quả cuối trên phần test chưa dùng. |
| **Confusion matrix** (ma trận nhầm lẫn) | Bảng đối chiếu nhãn thực tế với nhãn dự đoán; TP là dương đúng, TN là âm đúng, FP là dự đoán dương sai, FN là bỏ sót ca dương. | Bộ lọc báo thư rác nhầm thư thường là FP. |
| **Accuracy** (tỷ lệ dự đoán đúng) | Số dự đoán đúng trên tổng số dự đoán: $(TP+TN)/(TP+TN+FP+FN)$. | Hữu ích khi lớp tương đối cân bằng và chi phí lỗi tương tự. |
| **Precision** (độ chính xác của dự đoán dương) | Trong các trường hợp mô hình dự đoán dương, tỷ lệ thực sự dương: $TP/(TP+FP)$. | Cao nghĩa là ít cảnh báo dương giả. |
| **Recall** (độ bao phủ lớp dương) | Trong các trường hợp thực tế dương, tỷ lệ được phát hiện: $TP/(TP+FN)$. | Quan trọng khi cần hạn chế bỏ sót bệnh. |
| **F1 score** (điểm F1) | Trung bình điều hòa của precision và recall: $2PR/(P+R)$; hữu ích khi cần cân bằng hai chỉ số. | Một điểm tổng hợp khi cả dương giả và âm giả đều đáng quan tâm. |
| **Regression error** (sai số hồi quy) | Hiệu giữa giá trị thực và giá trị dự đoán; hồi quy dự đoán giá trị liên tục như điểm thi. | Dự đoán lệch điểm thực là một sai số. |
| **MAE** (sai số tuyệt đối trung bình) | Trung bình độ lớn sai số tuyệt đối: $(1/n)\sum_i \vert y_i-\hat y_i \vert$. | Không để dấu âm và dương triệt tiêu nhau. |
| **MSE** (sai số bình phương trung bình) | Trung bình bình phương sai số: $(1/n)\sum_i(y_i-\hat y_i)^2$. | Sai số lớn bị phạt mạnh hơn sai số nhỏ. |
| **RMSE** (căn sai số bình phương trung bình) | Căn bậc hai của MSE; có đơn vị giống biến mục tiêu. | Có thể diễn giải sai số theo đơn vị điểm thi. |
| **R-squared (R²)** (hệ số xác định) | Mức phương sai đầu ra được giải thích bởi đầu vào; 1 là hoàn hảo, 0 tương ứng dự đoán bằng trung bình, dưới 0 tệ hơn mốc trung bình trên dữ liệu đánh giá. | So sánh với dự đoán trung bình làm mốc. |
| **Heuristics** (đánh giá theo kinh nghiệm) | Dùng hiểu biết miền và trực quan hóa để xem kết quả có hợp lý không. | Xem cụm khách hàng có thể giải thích được không. |
| **Internal evaluation** (đánh giá nội tại) | Đánh giá cụm không cần nhãn gốc. | Silhouette cao thường biểu thị cụm rõ hơn. |
| **Silhouette score** (điểm silhouette) | Chỉ số từ -1 đến 1; giá trị cao hơn thường tốt hơn về độ tách biệt và gắn kết cụm. | Dùng cùng biểu đồ silhouette để phát hiện cụm kém rõ. |
| **Davies-Bouldin Index** (chỉ số Davies–Bouldin) | Chỉ số chất lượng cụm nội tại; giá trị thấp hơn tốt hơn. | So sánh hai cách phân cụm trên cùng dữ liệu. |
| **Inertia** (tổng bình phương trong cụm) | Với K-Means, tổng độ phân tán trong các cụm; thường giảm khi tăng số cụm nên cần cân nhắc cùng tiêu chí khác. | Không dùng một mình để kết luận số cụm tối ưu. |
| **External evaluation** (đánh giá bên ngoài) | So sánh phân cụm với nhãn thật khi nhãn có sẵn. | Đối chiếu nhóm dự đoán với nhóm đã gán. |
| **Adjusted Rand Index (ARI)** (chỉ số Rand hiệu chỉnh) | Đo mức tương đồng giữa phân cụm và nhãn; miền giá trị [-1, 1], 1 là trùng khớp hoàn hảo. | Giá trị càng gần 1 càng phù hợp. |
| **Normalized Mutual Information (NMI)** (thông tin tương hỗ chuẩn hóa) | Đo lượng thông tin chung giữa cụm và nhãn thật, miền [0, 1]. | NMI cao cho thấy hai cách chia sẻ nhiều thông tin. |
| **Fowlkes-Mallows Index (FMI)** (chỉ số Fowlkes–Mallows) | Trung bình hình học của precision và recall khi so sánh cặp điểm trong phân cụm. | Tóm hợp precision và recall của quyết định ghép cặp. |
| **Stability evaluation** (đánh giá tính ổn định) | Kiểm tra kết quả cụm khi dữ liệu có nhiễu hoặc được chia lại. | Cụm không nên thay đổi thất thường khi mẫu hơi khác. |
| **Explained variance ratio** (tỷ lệ phương sai giải thích) | Trong PCA, tỷ lệ phương sai được giữ lại bởi các thành phần chính. | Dùng để cân nhắc số chiều giữ lại. |
| **Reconstruction error** (sai số tái tạo) | Sai khác giữa dữ liệu gốc và dữ liệu dựng lại từ biểu diễn giảm chiều. | Sai số thấp nghĩa là tái tạo gần dữ liệu ban đầu hơn. |
| **Neighborhood preservation** (bảo toàn lân cận) | Mức độ giữ các điểm gần nhau sau khi giảm chiều, đặc biệt đáng quan tâm với t-SNE và UMAP. | Quan sát láng giềng có còn gần nhau trên biểu đồ không. |
| **Model validation** (xác thực mô hình) | Kiểm tra khả năng tổng quát hóa trên dữ liệu chưa thấy, hỗ trợ chọn cấu hình và siêu tham số. | Chọn cấu hình qua validation, không qua test. |
| **Data snooping** (dò xét dữ liệu kiểm tra) | Dùng thông tin từ test để tinh chỉnh mô hình, khiến test không còn là đánh giá độc lập. | Thử nhiều cấu hình theo điểm test rồi chọn cấu hình cao nhất. |
| **Training set** (tập huấn luyện) | Dữ liệu dùng để học tham số mô hình và, trong quy trình phù hợp, tinh chỉnh cấu hình. | Fit mô hình trong fold train. |
| **Validation set** (tập xác thực) | Phần dữ liệu dùng trong quá trình lựa chọn hoặc tinh chỉnh mô hình. | Chọn siêu tham số trước khi mở test. |
| **Test set** (tập kiểm tra) | Phần giữ kín trong huấn luyện và điều chỉnh, chỉ dùng đánh giá cuối. | Đánh giá một lần mô hình đã chốt. |
| **K-fold cross-validation** (xác thực chéo K phần) | Chia dữ liệu thành K fold; mỗi lượt dùng một fold làm validation, các fold còn lại làm train; lấy trung bình điểm qua K lượt. | Tận dụng dữ liệu tốt hơn một validation split đơn lẻ. |
| **Stratified cross-validation** (xác thực chéo phân tầng) | Chia fold sao cho tỷ lệ lớp được bảo toàn gần tương tự, phù hợp với phân loại mất cân bằng. | Mỗi fold có đại diện cho lớp hiếm. |
| **Regularization** (điều chuẩn) | Thêm thành phần phạt vào hàm mất mát để ràng buộc độ lớn hệ số và giảm overfitting. | Hạn chế hệ số quá lớn. |
| **Ridge (L2)** (điều chuẩn Ridge) | Phạt bình phương hệ số; co nhỏ các hệ số nhưng thường không triệt tiêu hoàn toàn. | Hợp khi nhiều đặc trưng đều có ích trong môi trường nhiễu. |
| **Lasso (L1)** (điều chuẩn Lasso) | Phạt trị tuyệt đối hệ số; có thể đưa một số hệ số về 0, qua đó hỗ trợ chọn đặc trưng. | Hợp khi chỉ ít đặc trưng quan trọng. |
| **Data leakage** (rò rỉ dữ liệu) | Mô hình nhận thông tin không thể có tại thời điểm dự đoán thực tế, làm điểm đánh giá lạc quan giả tạo. | Tính trung bình chuẩn hóa trên toàn bộ dữ liệu trước khi chia tập. |
| **Pipeline** (quy trình xử lý liên kết) | Đóng gói tiền xử lý và mô hình để các bước được fit chỉ trên dữ liệu train của từng fold. | Scaling, PCA rồi mô hình trong cùng quy trình CV. |
| **Feature importance** (mức độ quan trọng của đặc trưng) | Thước đo đóng góp theo cách định nghĩa của mô hình/phương pháp; không tự chứng minh quan hệ nhân quả. | Đặc trưng tương quan cao có thể chia sẻ tầm quan trọng. |

## 6. Ví dụ minh họa

**Câu về precision và recall:** Khi phân loại bệnh, bỏ sót người mắc bệnh có thể nguy hiểm. Recall là trọng tâm vì mẫu số gồm toàn bộ ca dương thực tế; FN làm recall giảm. Precision trả lời câu hỏi khác: trong các cảnh báo dương, bao nhiêu cảnh báo đúng. Không chọn accuracy chỉ vì dễ đọc, nhất là khi lớp bệnh hiếm có thể làm accuracy trông cao dù bỏ sót nhiều ca.

**Câu về K-fold và test:** Nếu cần chọn siêu tham số, chia dữ liệu thành train/validation hoặc dùng cross-validation trên phần phát triển. K-fold lần lượt giữ từng fold làm validation, huấn luyện K lượt và tổng hợp điểm. Sau khi chốt cấu hình, dùng test độc lập cho đánh giá cuối. Chọn cấu hình theo test là data snooping, vì khi ấy test đã ảnh hưởng tới quyết định.

**Câu về tiền xử lý:** Giả sử một pipeline gồm scaling, PCA và mô hình được đánh giá bằng cross-validation. Ở mỗi lượt, scaler và PCA phải được fit trên fold train rồi áp dụng lên fold validation. Fit chúng trước trên toàn bộ dữ liệu cho phép thống kê từ validation lọt vào quá trình học, tạo leakage. Một pipeline thực hiện tuần tự các bước trong từng fold giúp ngăn lỗi này.

## 7. Những lỗi thường gặp

- **Accuracy và precision:** Accuracy tính mọi dự đoán đúng; precision chỉ xét các dự đoán dương. Với lớp mất cân bằng, accuracy có thể che khuất việc bỏ sót lớp hiếm.
- **Precision và recall:** Precision giảm khi có nhiều FP; recall giảm khi có nhiều FN. Chọn chỉ số theo chi phí của loại lỗi trong tình huống.
- **MAE và MSE/RMSE:** MAE giữ sai số tuyến tính và dễ diễn giải; MSE bình phương sai số nên nhạy hơn với lỗi lớn; RMSE đưa kết quả về đơn vị mục tiêu.
- **R² và độ chính xác tuyệt đối:** R² là mức giải thích tương đối theo mốc trung bình, không cho biết trực tiếp sai số có nhỏ theo đơn vị thực tế hay không.
- **Đánh giá nội tại và bên ngoài:** Internal evaluation không cần nhãn; external evaluation cần nhãn thật để đối chiếu. Heuristics và hình vẽ bổ sung góc nhìn, không thay thế mọi phép đo.
- **Validation và test:** Validation hỗ trợ lựa chọn; test chỉ dành cho kiểm tra cuối. Xem điểm test nhiều lần để quyết định cấu hình làm mất tính độc lập.
- **Ridge và Lasso:** Ridge co các hệ số; Lasso có thể triệt tiêu một số hệ số. Không nên hiểu hệ số lớn là bằng chứng nhân quả.
- **Tầm quan trọng và tương quan:** Các đặc trưng tương quan cao có thể chia sẻ mức quan trọng. Một số mô hình như Random Forest học được tương tác nhưng cách thể hiện có thể không rõ ràng.
- **Tiền xử lý và leakage:** Không tính thống kê, chọn đặc trưng hay giảm chiều từ toàn bộ dữ liệu trước khi cross-validation. Với dữ liệu phụ thuộc thời gian, cách chia ngẫu nhiên có thể để thông tin tương lai ảnh hưởng đánh giá.
- **Tự động hóa và hiểu dữ liệu:** AutoML không thay thế việc chọn đúng chỉ số, xử lý mất cân bằng hay hiểu nguồn gốc dữ liệu.

> [!WARNING] Tránh rò rỉ
> Mọi phép biến đổi học tham số từ dữ liệu phải được fit bên trong từng fold train. Giữ test tách biệt cho đến khi mô hình và quy trình đã được chốt.

## 8. Câu hỏi ôn tập

### Câu 1

Chỉ số nào biểu thị tỷ lệ dự đoán đúng trên toàn bộ mẫu được đánh giá?

A. Recall  
B. Accuracy  
C. Precision  
D. F1 score  

**Đáp án:** B. **Giải thích:** Accuracy tính cả TP và TN trên toàn bộ dự đoán. Recall chỉ xét ca dương thật, precision chỉ xét dự đoán dương, còn F1 kết hợp precision và recall.

### Câu 2

Trong sàng lọc bệnh, cần giảm số ca mắc bệnh bị bỏ sót. Chỉ số nào cần được chú ý trực tiếp nhất?

A. Inertia  
B. Precision  
C. Recall  
D. R-squared  

**Đáp án:** C. **Giải thích:** Recall đo tỷ lệ ca dương thực tế được phát hiện; FN làm chỉ số này giảm. Precision đo độ đúng của cảnh báo dương, còn inertia và R² thuộc ngữ cảnh khác.

### Câu 3

Dùng các thành phần ma trận nhầm lẫn, công thức nào là precision?

A. $TP/(TP+FP)$  
B. $TP/(TP+FN)$  
C. $(TP+TN)/(TP+TN+FP+FN)$  
D. $2PR/(P+R)$  

**Đáp án:** A. **Giải thích:** Precision lấy TP chia cho toàn bộ dự đoán dương, gồm TP và FP. B là recall, C là accuracy, D là F1.

### Câu 4

Đúng hay sai: MSE bình phương sai số nên các sai số lớn có ảnh hưởng mạnh hơn so với khi lấy trị tuyệt đối.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bình phương làm độ lớn sai số tăng nhanh hơn tuyến tính. MAE dùng trị tuyệt đối nên không phạt lỗi lớn theo mức bình phương.

### Câu 5

Chọn tất cả nhận định đúng về đánh giá phân cụm khi không có nhãn gốc (chọn nhiều).

A. Silhouette score nằm trong khoảng -1 đến 1 và giá trị cao hơn thường tốt hơn.  
B. Davies-Bouldin Index càng thấp thường càng tốt.  
C. ARI và NMI vẫn cần nhãn gốc để đối chiếu kết quả cụm.  
D. Inertia của K-Means tự nó luôn xác định số cụm tốt nhất.  

**Đáp án:** A, B, C. **Giải thích:** Silhouette và Davies-Bouldin là chỉ số nội tại, tính được không cần nhãn (A, B đúng). ARI và NMI là chỉ số bên ngoài nên vẫn cần nhãn gốc để đối chiếu (C đúng). Inertia thường giảm khi tăng số cụm nên tự nó không xác định được số cụm tốt nhất (D sai).

### Câu 6

Trong K-fold cross-validation, quy trình nào mô tả đúng một lượt đánh giá?

A. Dùng một fold làm test cuối, các fold còn lại chỉ để báo cáo.  
B. Dùng toàn bộ dữ liệu làm validation và không huấn luyện lại.  
C. Chia dữ liệu thành K tập test độc lập rồi bỏ phần train.  
D. Dùng một fold làm validation, các fold còn lại làm training.  

**Đáp án:** D. **Giải thích:** Mỗi lượt giữ một fold để xác thực và học trên các fold còn lại; lặp K lượt rồi tổng hợp điểm. Cross-validation không làm mất vai trò của test độc lập cuối cùng.

### Câu 7

Giả sử bài toán phân loại có lớp dương hiếm. Cách chia fold nào giúp mỗi fold giữ tỷ lệ lớp gần tương tự dữ liệu ban đầu?

A. Chia theo thứ tự bảng chữ cái của nhãn.  
B. Stratified cross-validation.  
C. Chỉ dùng fold có nhiều mẫu dương nhất.  
D. Chọn fold dựa trên điểm test cao nhất.  

**Đáp án:** B. **Giải thích:** Stratified cross-validation bảo toàn gần đúng tỷ lệ lớp trong từng fold, phù hợp với phân loại mất cân bằng. Các lựa chọn khác làm lệch hoặc rò rỉ quy trình lựa chọn.

### Câu 8

Đúng hay sai: Nếu dùng điểm trên tập test để chọn siêu tham số, tập test vẫn là đánh giá cuối hoàn toàn độc lập.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dùng test để chọn cấu hình là data snooping. Quyết định mô hình đã dựa vào test, nên điểm cuối có thể lạc quan và không còn độc lập.

### Câu 9

Đặc điểm nào phân biệt Lasso với Ridge?

A. Lasso dùng phạt bình phương hệ số và không bao giờ giảm hệ số.  
B. Ridge dùng trị tuyệt đối và thường xóa hệ số.  
C. Lasso dùng phạt trị tuyệt đối và có thể đưa một số hệ số về 0.  
D. Ridge và Lasso không thêm penalty vào hàm mất mát.  

**Đáp án:** C. **Giải thích:** Lasso dùng L1 và có thể triệt tiêu hệ số, hỗ trợ chọn đặc trưng. Ridge dùng L2, co nhỏ các hệ số nhưng thường không đưa chúng về đúng 0.

### Câu 10

Giả sử nhóm phân tích chuẩn hóa toàn bộ dữ liệu trước khi chia fold cross-validation. Rủi ro chính là gì?

A. Thống kê từ fold validation có thể lọt vào bước tiền xử lý đã fit.  
B. Tất cả hệ số của mô hình sẽ tự bằng 0.  
C. Accuracy và recall trở thành cùng một công thức.  
D. Các fold tự động biến thành tập test cuối.  

**Đáp án:** A. **Giải thích:** Fit scaler trên toàn bộ dữ liệu làm lộ thông tin từ validation vào tiền xử lý, gây leakage. Cần fit scaler trong pipeline trên phần train của mỗi fold.

### Câu 11

Chọn tất cả cách kiểm tra giảm chiều phù hợp (chọn nhiều).

A. Explained variance ratio của PCA xem phần phương sai được giữ lại.  
B. Reconstruction error đo sai số dựng lại dữ liệu từ không gian giảm chiều.  
C. Neighborhood preservation xem quan hệ lân cận còn được giữ sau giảm chiều.  
D. Accuracy là thước đo bắt buộc cho mọi biểu diễn giảm chiều không nhãn.  

**Đáp án:** A, B, C. **Giải thích:** Ba tiêu chí đầu lần lượt đánh giá phương sai, khả năng tái tạo và lân cận. Accuracy cần nhãn và không phải thước đo bắt buộc cho mọi bài toán giảm chiều.

### Câu 12

Đúng hay sai: Đặc trưng có hệ số lớn luôn quan trọng hơn và chứng minh đặc trưng đó gây ra đầu ra.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Độ lớn hệ số không tự chứng minh mức quan trọng hay quan hệ nhân quả; thang đo và tương quan giữa đặc trưng cũng ảnh hưởng diễn giải. Cần chuẩn hóa phù hợp và xem xét bối cảnh, phương pháp đánh giá.

### Câu 13

Giả sử hệ thống gợi ý phim muốn hạn chế tối đa các phim được gắn nhãn phù hợp nhưng thực ra người dùng không thích. Chỉ số nào phản ánh trực tiếp mục tiêu này?

A. Precision  
B. Recall  
C. RMSE  
D. Davies-Bouldin Index  

**Đáp án:** A. **Giải thích:** FP là gợi ý dương sai; precision đo tỷ lệ dự đoán dương đúng nên phù hợp để hạn chế kiểu lỗi đó. Recall tập trung vào bao phủ toàn bộ trường hợp dương thật.

### Câu 14

Nêu vai trò của training, validation và test trong quy trình chọn mô hình.

**Đáp án:** Training dùng để học mô hình, validation dùng để so sánh cấu hình hoặc tinh chỉnh siêu tham số, còn test được giữ kín và chỉ dùng đánh giá cuối sau khi đã chốt quy trình.

### Câu 15

Vì sao không nên kết luận chất lượng phân cụm chỉ từ hình scatter plot PCA, t-SNE hoặc UMAP?

**Đáp án:** Hình chiếu giúp quan sát cấu trúc nhưng chỉ thể hiện dữ liệu trong biểu diễn giảm chiều và có thể làm biến dạng khoảng cách. Nên kết hợp chỉ số phù hợp, hiểu biết miền và kiểm tra độ ổn định.

### Câu 16

Nêu một lợi ích và một giới hạn của K-fold cross-validation.

**Đáp án:** K-fold tận dụng dữ liệu hiệu quả và cho biết độ ổn định qua nhiều lượt chia. Nó cần huấn luyện nhiều lần, và nếu dữ liệu phụ thuộc thời gian thì chia fold thông thường có thể không phù hợp.

## 9. Tóm tắt kiến thức

- Chọn chỉ số theo loại bài toán và chi phí của từng kiểu sai; không có chỉ số duy nhất phù hợp mọi tình huống.
- Confusion matrix tách TP, TN, FP, FN; precision, recall và F1 bổ sung thông tin mà accuracy có thể che khuất.
- MAE, MSE, RMSE đo sai số theo cách khác nhau; R² so sánh mức giải thích với mốc dự đoán trung bình.
- Phân cụm có thể được đánh giá nội tại, đối chiếu nhãn thật, kiểm tra ổn định và trực quan hóa.
- K-fold và stratified cross-validation hỗ trợ đánh giá; test độc lập chỉ dùng ở bước cuối.
- Ridge và Lasso điều chuẩn hệ số theo cách khác nhau; pipeline giúp tiền xử lý nằm trong từng fold.
- Leakage, data snooping, mất cân bằng lớp và diễn giải quá mức feature importance có thể làm kết luận sai lệch.

## 10. Bài học tiếp theo

Đây là bài cuối khóa. Bước tiếp theo gợi ý là học sâu về mạng nơ-ron hoặc tự xây dựng một dự án học máy trên dữ liệu thật, từ xác định mục tiêu đến đánh giá và xem xét các rủi ro rò rỉ dữ liệu.
