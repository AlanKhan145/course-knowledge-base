---
id: "toan-hoc-may-2--24"
title: "SVM trong bài toán thực tế"
description: "Bạn sẽ thiết kế, tinh chỉnh và đánh giá một quy trình SVM phù hợp với dữ liệu phân loại thực tế."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "svm", "phan-loai", "danh-gia-mo-hinh"]
objectives:
  - "Giải thích vai trò của chuẩn hóa đặc trưng và lựa chọn kernel trong SVM."
  - "Vận dụng xác thực chéo để chọn C và tham số kernel mà không rò rỉ dữ liệu."
  - "So sánh các chỉ số đánh giá phân loại và chọn chỉ số phù hợp với mục tiêu."
  - "Mô tả cách xử lý đa lớp, mất cân bằng, hiệu chỉnh xác suất và giới hạn diễn giải."
prerequisites:
  - "Kernel, giải số và cách đặt bài toán tối ưu"
assessment: true
---

# SVM trong bài toán thực tế

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối mô hình SVM với một quy trình phân loại có thể kiểm tra được: chuẩn bị dữ liệu, chọn tham số và đánh giá lỗi theo mục tiêu thực tế.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

SVM có thể tạo ranh giới tuyến tính hoặc phi tuyến, nhưng kết quả hữu ích phụ thuộc nhiều vào cách chuẩn bị dữ liệu và cách đánh giá. Trong thực tế, ta cần quyết định cách đưa đặc trưng về thang đo tương thích, kernel nào phù hợp, và mức phạt sai số nào nên dùng. Sau đó, ta phải đánh giá trên dữ liệu chưa dùng để huấn luyện, với chỉ số phản ánh đúng chi phí của từng loại lỗi. Bài này là bước chuyển từ hình học và tối ưu của SVM sang một quy trình chọn mô hình có trách nhiệm.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của chuẩn hóa đặc trưng và lựa chọn kernel trong SVM.
- [ ] Vận dụng xác thực chéo để chọn $C$ và tham số kernel mà không rò rỉ dữ liệu.
- [ ] So sánh các chỉ số đánh giá phân loại và chọn chỉ số phù hợp với mục tiêu.
- [ ] Mô tả cách xử lý đa lớp, mất cân bằng, hiệu chỉnh xác suất và giới hạn diễn giải.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Kernel, giải số và cách đặt bài toán tối ưu](./03-kernel-giai-so-va-cach-dat-bai-toan-toi-uu.md). Cần nhớ rằng SVM tìm một ranh giới có biên lớn, còn kernel cho phép tính tương tự trong không gian đặc trưng mà không cần dựng tường minh mọi tọa độ mới. Tham số $C$ điều khiển đánh đổi giữa biên và mức phạt vi phạm.

## 4. Thử đoán trước

1. Nếu một đặc trưng đo bằng nghìn còn một đặc trưng chỉ nằm trong khoảng từ 0 đến 1, vì sao SVM có thể bị chi phối bởi đặc trưng thứ nhất?
2. Khi bỏ sót lớp dương gây hậu quả lớn, accuracy có đủ để đánh giá mô hình không?
3. Nếu SVM đưa ra điểm quyết định, điểm đó có tự động là xác suất không?

## 5. Kiến thức cốt lõi

### 5.1. Chuẩn hóa đặc trưng

**Feature scaling** (chuẩn hóa thang đo đặc trưng) đưa các biến số về quy mô tương thích. Với chuẩn hóa z-score, mỗi giá trị được biến đổi thành $(x-mu)/s$, trong đó $mu$ là trung bình và $s$ là độ lệch chuẩn tính trên tập huấn luyện. Điều này quan trọng với SVM vì khoảng cách và tích vô hướng ảnh hưởng trực tiếp đến biên, kernel và nghiệm tối ưu. Biến có trị số lớn không nhất thiết quan trọng hơn về mặt nghiệp vụ, nhưng nếu không chuẩn hóa, nó có thể chi phối phép đo khoảng cách.

Các tham số chuẩn hóa phải được học chỉ từ phần huấn luyện của mỗi lần chia dữ liệu. Sau đó dùng đúng các tham số ấy biến đổi phần xác thực hoặc kiểm tra. Nếu tính trung bình và độ lệch chuẩn trên toàn bộ dữ liệu trước khi chia, thông tin từ tập kiểm tra đã lọt vào quy trình.

### 5.2. Chọn kernel và siêu tham số

**Kernel** (hàm nhân) tuyến tính thường là điểm khởi đầu hợp lý khi ranh giới gần tuyến tính, đặc trưng nhiều hoặc cần cách diễn giải tương đối đơn giản. Kernel RBF có thể mô tả ranh giới cong và thường hữu ích khi quan hệ giữa đặc trưng và nhãn phi tuyến. Tuy nhiên, kernel linh hoạt hơn cũng có thể khớp nhiễu nếu dữ liệu ít hoặc tham số không phù hợp.

Với RBF, $gamma$ điều chỉnh tầm ảnh hưởng của từng điểm: $gamma$ lớn tạo ảnh hưởng cục bộ hơn, có thể làm ranh giới uốn lượn; $gamma$ nhỏ tạo ảnh hưởng rộng và ranh giới trơn hơn. $C$ lớn phạt mạnh các vi phạm trên tập huấn luyện và có thể làm mô hình cố gắng khớp từng điểm; $C$ nhỏ cho phép nhiều vi phạm hơn để ưu tiên biên rộng. Không có một cặp $C,gamma$ tốt cho mọi dữ liệu.

### 5.3. Chọn mô hình bằng xác thực chéo

**Cross-validation** (xác thực chéo) chia phần dữ liệu huấn luyện thành nhiều lượt: mỗi lượt giữ một phần để đánh giá và dùng phần còn lại để khớp mô hình. Ta so sánh các lựa chọn kernel, $C$, và tham số kernel bằng chỉ số đã chọn trước. Nếu các lớp hiếm, nên chia tầng để tỷ lệ lớp trong các phần gần với toàn bộ tập.

Một **pipeline** (quy trình xử lý gắn kết) đặt bước chuẩn hóa và SVM trong cùng một chuỗi. Khi xác thực chéo, mỗi lượt chỉ học bộ chuẩn hóa từ phần huấn luyện của lượt đó. Tập kiểm tra cuối cùng chỉ được mở ra sau khi chốt quy trình; nó không dùng để chọn tham số.

### 5.4. Đọc chỉ số phân loại

Ma trận nhầm lẫn đếm bốn trường hợp nhị phân. Dương tính thật (TP) là mẫu dương được dự đoán dương; âm tính thật (TN) là mẫu âm được dự đoán âm. Dương tính giả (FP) là mẫu âm bị báo dương; âm tính giả (FN) là mẫu dương bị bỏ sót.

| Chỉ số | Công thức | Câu hỏi thực tế |
|---|---|---|
| Accuracy | $(TP+TN)/(TP+TN+FP+FN)$ | Tổng thể có bao nhiêu dự đoán đúng? |
| Precision | $TP/(TP+FP)$ | Trong các dự đoán dương, bao nhiêu là đúng? |
| Recall | $TP/(TP+FN)$ | Trong các mẫu dương thật, tìm được bao nhiêu? |
| F1 | $2PR/(P+R)$ | Cân bằng precision và recall ra sao? |

**ROC curve** (đường đặc trưng vận hành bộ phân loại) vẽ tỷ lệ dương tính thật theo tỷ lệ dương tính giả khi thay đổi ngưỡng quyết định. **AUC** là diện tích dưới đường ROC, tóm tắt khả năng xếp hạng dương cao hơn âm trên nhiều ngưỡng. ROC hữu ích khi cần xem đánh đổi theo ngưỡng; với lớp dương rất hiếm, đường precision-recall thường bổ sung góc nhìn rõ hơn về chất lượng dự đoán dương.

### 5.5. Đa lớp và dữ liệu mất cân bằng

SVM cơ bản là bộ phân loại nhị phân. Với nhiều lớp, cách **one-vs-rest** (một so với phần còn lại) huấn luyện một bộ phân loại cho mỗi lớp; lớp có điểm quyết định cao nhất được chọn. Cách **one-vs-one** (từng cặp lớp) huấn luyện một bộ cho mỗi cặp lớp rồi tổng hợp phiếu hoặc điểm. Hai cách có chi phí và hành vi khác nhau; thư viện thường triển khai một chiến lược cụ thể nên cần kiểm tra cấu hình.

Khi lớp hiếm, accuracy có thể cao dù mô hình bỏ sót gần hết lớp cần tìm. Có thể dùng trọng số lớp hoặc điều chỉnh ngưỡng, nhưng phải đánh giá lại precision, recall và chi phí lỗi. Chia dữ liệu ngẫu nhiên không phân tầng có thể tạo lượt xác thực thiếu hẳn lớp hiếm.

### 5.6. Điểm quyết định và xác suất

**Decision score** (điểm quyết định) của SVM biểu thị phía và độ mạnh tương đối của quyết định đối với ranh giới; nó không mặc nhiên là xác suất. Nếu ứng dụng cần xác suất, có thể dùng **probability calibration** (hiệu chỉnh xác suất), tức ánh xạ điểm mô hình thành xác suất dựa trên dữ liệu hiệu chỉnh tách biệt hoặc phương pháp nội bộ phù hợp. Cần kiểm tra độ tin cậy của xác suất, nhất là khi phân bố triển khai khác dữ liệu huấn luyện.

## 6. Giải thích chi tiết

Một quy trình đáng tin cậy bắt đầu bằng xác định đơn vị dự đoán, nhãn dương, và loại lỗi nào tốn kém hơn. Ví dụ trong sàng lọc, bỏ sót ca cần xem xét có thể quan trọng hơn việc gọi nhầm một ca là cần kiểm tra. Khi đó recall có thể là ưu tiên, nhưng precision vẫn cần theo dõi để tránh tạo quá nhiều cảnh báo sai. Không nên chọn chỉ số sau khi đã nhìn thấy kết quả rồi mới hợp thức hóa lựa chọn.

Luồng tổng quát:

```mermaid
flowchart LR
A["Chia dữ liệu"] --> B["Chuẩn hóa trong lượt huấn luyện"]
B --> C["Thử kernel và tham số"]
C --> D["Chọn theo chỉ số phù hợp"]
D --> E["Đánh giá tập kiểm tra"]
E --> F["Theo dõi khi triển khai"]
```

> [!TIP] Chọn thang đo
> Hãy kiểm tra phân phối và đơn vị của từng đặc trưng trước khi chọn kernel. Với RBF, thay đổi thang đo làm thay đổi khoảng cách giữa điểm, nên cũng làm thay đổi ý nghĩa thực tế của $gamma$.

> [!WARNING] Tránh rò rỉ
> Không chuẩn hóa, chọn đặc trưng hay chọn tham số bằng toàn bộ dữ liệu rồi mới chia tập. Tập kiểm tra cần đại diện cho dữ liệu chưa được dùng trong bất kỳ quyết định huấn luyện nào.

> [!NOTE] Chọn ngưỡng
> Ngưỡng mặc định trên điểm quyết định không nhất thiết phù hợp với chi phí lỗi. Hãy chọn ngưỡng trên tập xác thực, rồi báo cáo hiệu năng trên tập kiểm tra ở ngưỡng đã chốt.

**Interpretability** (khả năng diễn giải) cũng phụ thuộc kernel. Với kernel tuyến tính, dấu và độ lớn của trọng số có thể giúp mô tả hướng liên hệ trong không gian đặc trưng đã chuẩn hóa, nhưng không tự chứng minh quan hệ nhân quả. Với kernel phi tuyến, ranh giới là tổ hợp tương tác giữa các điểm huấn luyện; thường khó quy về một tác động đơn giản cho từng đặc trưng. Có thể dùng kiểm tra độ nhạy hoặc phương pháp giải thích bên ngoài, nhưng chúng là mô tả gần đúng và phụ thuộc dữ liệu.

## 7. Ví dụ minh họa

Giả sử một phòng khám giả định dùng mô hình để đánh dấu hồ sơ cần được nhân viên xem xét thêm. Lớp dương là hồ sơ cần xem xét. Phòng khám có hai đặc trưng: số lần tái khám và một điểm đã nằm trong khoảng nhỏ. Ta xây dựng quy trình như sau.

1. Chia dữ liệu thành tập huấn luyện, xác thực và kiểm tra, có phân tầng theo nhãn để giữ đại diện lớp hiếm.
2. Trong mỗi lượt xác thực chéo trên tập huấn luyện, tính z-score chỉ từ phần huấn luyện lượt đó, rồi áp dụng lên phần giữ lại.
3. Thử kernel tuyến tính và RBF với các giá trị $C$; với RBF cũng thử vài giá trị $gamma$ trên lưới đã định trước.
4. Vì bỏ sót hồ sơ cần xem xét là rủi ro chính, so sánh recall; đồng thời theo dõi precision để biết khối lượng cảnh báo sai. Chốt mô hình và ngưỡng trên xác thực.
5. Chỉ một lần dùng tập kiểm tra cuối cùng để ước lượng hiệu năng của quy trình đã chốt. Nếu cần xác suất, hiệu chỉnh bằng dữ liệu dành riêng cho việc đó hoặc bằng quy trình xác thực lồng phù hợp.

Các bước này không khẳng định kernel nào sẽ thắng. Chúng giúp lựa chọn dựa trên đánh giá ngoài mẫu và mục tiêu vận hành cụ thể.

## 8. Thực hành

Một bộ phân loại thư rác có tỷ lệ thư rác thấp cần giảm thư rác lọt vào hộp thư chính. Hãy viết kế hoạch ngắn, nêu cách xử lý thang đo, cách chọn tham số, chỉ số cần xem và cách tránh rò rỉ dữ liệu.

- [ ] Nêu cách đặt bước chuẩn hóa bên trong quy trình xác thực chéo.
- [ ] Chọn kernel khởi đầu và giải thích khi nào thử kernel RBF.
- [ ] Nêu vai trò của $C$ và $gamma$ trong tìm kiếm tham số.
- [ ] Chọn ít nhất hai chỉ số phù hợp và giải thích sự đánh đổi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể đặt chuẩn hóa và SVM trong một pipeline, rồi đánh giá bằng xác thực chéo phân tầng trên tập huấn luyện. Bắt đầu với kernel tuyến tính làm mốc; thử RBF nếu ranh giới có dấu hiệu phi tuyến và dữ liệu đủ để đánh giá. Tìm $C$ và, với RBF, $gamma$ trong lưới xác định trước. Theo dõi recall để đo thư rác được bắt, precision để biết tỷ lệ cảnh báo đúng; tùy khả năng chịu thư rác lọt và thư hợp lệ bị chặn, chọn ngưỡng trên tập xác thực. Giữ tập kiểm tra kín đến khi mọi lựa chọn đã chốt.

</details>

## 9. Những lỗi thường gặp

- **Nhầm accuracy với khả năng bắt lớp hiếm** — accuracy tính tỷ lệ đúng chung; recall đo phần lớp dương được tìm thấy.
- **Nhầm chuẩn hóa trước chia tập với chuẩn hóa an toàn** — thống kê chuẩn hóa phải học riêng trong từng phần huấn luyện.
- **Nhầm điểm quyết định với xác suất** — điểm SVM có thể âm hoặc dương và không nhất thiết biểu diễn xác suất.
- **Nhầm kernel phi tuyến với khả năng giải thích rõ hơn** — ranh giới linh hoạt thường làm quan hệ giữa đặc trưng và quyết định khó mô tả hơn.

## 10. Giải thích bằng lời của bạn

1. Vì sao SVM nhạy với thang đo đặc trưng, nhất là khi dùng kernel RBF?
2. Hãy giải thích $C$ và $gamma$ bằng lời của bạn.
3. Trong một bài toán có lớp dương hiếm, precision và recall trả lời hai câu hỏi nào?
4. Vì sao điểm quyết định của SVM không nên được gọi ngay là xác suất?

## 11. Câu hỏi ôn tập

### Câu 1

Điều gì có thể xảy ra nếu dùng đặc trưng có thang đo rất khác nhau trong SVM với kernel RBF?

A. Đặc trưng có trị số lớn có thể chi phối khoảng cách và làm thay đổi ranh giới.  
B. Mọi đặc trưng tự động được chuyển thành biến nhị phân trước khi tính kernel.  
C. SVM bỏ qua toàn bộ đặc trưng liên tục và chỉ giữ nhãn lớp.  
D. Hệ số $C$ bị loại khỏi bài toán tối ưu bất kể cách cài đặt.  

**Đáp án:** A. **Giải thích:** Khoảng cách RBF phụ thuộc quy mô đặc trưng; chuẩn hóa giúp mỗi biến không chi phối chỉ vì đơn vị đo.

### Câu 2

Trong SVM RBF, tác động điển hình của $gamma$ lớn là gì?

A. Mọi điểm huấn luyện có ảnh hưởng ngang nhau trên toàn không gian.  
B. Ảnh hưởng của điểm trở nên cục bộ hơn và ranh giới có thể phức tạp hơn.  
C. Mô hình trở thành hồi quy tuyến tính với sai số bình phương.  
D. Các nhãn được biến thành xác suất đã hiệu chỉnh.  

**Đáp án:** B. **Giải thích:** $gamma$ lớn làm hàm tương tự giảm nhanh theo khoảng cách, khiến ảnh hưởng mỗi điểm tập trung quanh vùng lân cận.

### Câu 3

Một hệ thống cần tìm càng nhiều trường hợp dương thật càng tốt. Chỉ số nào trực tiếp đo tỷ lệ trường hợp dương thật được phát hiện?

A. Accuracy  
B. Precision  
C. Recall  
D. Tỷ lệ âm tính thật  

**Đáp án:** C. **Giải thích:** Recall là $TP/(TP+FN)$, đo phần mẫu dương thật được nhận diện.

### Câu 4

Một bộ phân loại được đánh giá trên dữ liệu mất cân bằng; câu nào đúng? (chọn nhiều)

A. Accuracy cao vẫn có thể đi cùng recall thấp cho lớp hiếm.  
B. Phân tầng khi chia lượt có thể giúp duy trì đại diện lớp trong mỗi phần.  
C. Precision không liên quan đến số dự đoán dương tính giả.  
D. Có thể xem xét trọng số lớp và đánh giá lại các chỉ số phù hợp.  

**Đáp án:** A, B, D. **Giải thích:** Accuracy có thể bị lớp đa số chi phối; phân tầng hỗ trợ chia lượt, còn trọng số lớp là một lựa chọn cần được kiểm chứng. Precision phụ thuộc số dương tính giả.

### Câu 5

Đúng hay sai: Điểm quyết định do SVM tạo ra luôn là xác suất đã hiệu chỉnh của nhãn dương.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Điểm quyết định thể hiện phía và mức độ tương đối so với ranh giới; muốn có xác suất cần hiệu chỉnh riêng.

### Câu 6

Vì sao bước chuẩn hóa cần nằm bên trong pipeline được đánh giá bằng xác thực chéo?

A. Để phần xác thực tự quyết định nhãn huấn luyện thuận lợi hơn.  
B. Để mỗi lượt chỉ học tham số chuẩn hóa từ phần huấn luyện của lượt đó.  
C. Để loại bỏ nhu cầu giữ tập kiểm tra cuối cùng.  
D. Để biến mọi kernel thành kernel tuyến tính trước khi so sánh.  

**Đáp án:** B. **Giải thích:** Học chuẩn hóa từ toàn bộ dữ liệu trước chia lượt gây rò rỉ thông tin từ phần giữ lại vào huấn luyện.

### Câu 7

Nêu một khác biệt quan trọng giữa SVM đa lớp và SVM nhị phân cơ bản, cùng một giới hạn diễn giải của kernel phi tuyến.  
**Đáp án:** SVM cơ bản xử lý hai lớp; bài toán đa lớp thường ghép nhiều bộ phân loại nhị phân theo chiến lược một so với phần còn lại hoặc từng cặp lớp. Với kernel phi tuyến, ranh giới thường khó diễn giải bằng một trọng số đơn giản cho từng đặc trưng.

## 12. Tóm tắt kiến thức

- Chuẩn hóa thang đo giúp khoảng cách và kernel phản ánh dữ liệu thay vì đơn vị đo.
- Dùng xác thực chéo trên tập huấn luyện để chọn kernel, $C$ và tham số kernel; giữ tập kiểm tra cho đánh giá cuối.
- Ma trận nhầm lẫn, precision, recall và F1 mô tả các khía cạnh khác nhau của lỗi; ROC xem đánh đổi theo ngưỡng.
- Lớp mất cân bằng cần cách chia phù hợp và chỉ số theo mục tiêu, không chỉ accuracy.
- Điểm quyết định không mặc nhiên là xác suất; kernel phi tuyến cũng hạn chế khả năng diễn giải trực tiếp.

## 13. Tài liệu tham khảo

- Toán cho học máy II: bốn bài toán trung tâm.
- Mathematics for Machine Learning.
- Pattern Recognition and Machine Learning.
- The Elements of Statistical Learning.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Phân loại bằng SVM](./05-on-tap-phan-loai-bang-svm.md) để hệ thống hóa hình học, tối ưu, lựa chọn tham số và đánh giá mô hình.
