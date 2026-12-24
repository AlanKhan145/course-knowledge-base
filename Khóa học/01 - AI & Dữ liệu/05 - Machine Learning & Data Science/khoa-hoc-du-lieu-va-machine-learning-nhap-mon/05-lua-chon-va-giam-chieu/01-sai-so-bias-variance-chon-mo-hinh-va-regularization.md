---
id: "ds-ml--16"
title: "Sai số, bias-variance, chọn mô hình và regularization"
description: "Giải thích bias và variance, chẩn đoán underfitting và overfitting, rồi chọn mô hình và regularization theo mục tiêu thực tế."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "chon-mo-hinh", "regularization"]
objectives:
  - "Giải thích bias, variance và mối liên hệ với underfitting, overfitting."
  - "So sánh mô hình theo dữ liệu, chỉ số đánh giá và ràng buộc triển khai."
  - "Mô tả quy trình thử mô hình và tìm siêu tham số bằng GridSearchCV hoặc RandomizedSearchCV."
  - "Giải thích tác dụng của regularization và cách chọn mức phạt."
prerequisites:
  - "Ôn tập: Các thuật toán tiêu biểu"
assessment: true
---

# Sai số, bias-variance, chọn mô hình và regularization

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp đọc sai số để nhận ra mô hình quá đơn giản hay quá phức tạp, rồi chọn mô hình phù hợp với dữ liệu và yêu cầu triển khai. Regularization là một cách hạn chế độ phức tạp để cải thiện khả năng khái quát hóa.

## 1. Tổng quan

Một mô hình có thể dự đoán chưa tốt vì nó chưa học đủ quy luật, hoặc vì nó học cả những chi tiết ngẫu nhiên của tập huấn luyện. Hai tình huống này liên quan đến bias và variance. Chúng giúp ta hiểu underfitting và overfitting, nhưng việc chọn mô hình còn phụ thuộc vào dữ liệu, chỉ số cần tối ưu và giới hạn khi triển khai. Bài này nối phần thuật toán với các kỹ thuật chọn mô hình và giảm chiều ở phần tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích bias, variance và mối liên hệ với underfitting, overfitting.
- [ ] So sánh mô hình theo dữ liệu, chỉ số đánh giá và ràng buộc triển khai.
- [ ] Mô tả quy trình thử mô hình và tìm siêu tham số bằng GridSearchCV hoặc RandomizedSearchCV.
- [ ] Giải thích tác dụng của regularization và cách chọn mức phạt.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Ôn tập: Các thuật toán tiêu biểu](../04-thuat-toan/04-on-tap-cac-thuat-toan-tieu-bieu.md). Cần nhớ rằng mô hình học từ đặc trưng để dự đoán nhãn hoặc giá trị; tập huấn luyện dùng để khớp mô hình, còn tập kiểm tra dùng để ước lượng khả năng hoạt động trên dữ liệu chưa thấy.

Hai khái niệm hữu ích: sai số trên tập huấn luyện phản ánh mức mô hình khớp dữ liệu đã học; sai số trên tập kiểm tra phản ánh khả năng áp dụng sang dữ liệu mới. Chênh lệch lớn giữa hai sai số thường là tín hiệu cần điều tra.

## 4. Thử đoán trước

1. Nếu mô hình sai nhiều trên cả tập huấn luyện lẫn tập kiểm tra, bạn nghiêng về vấn đề nào?
2. Nếu mô hình gần như hoàn hảo trên tập huấn luyện nhưng kém trên tập kiểm tra, điều gì có thể đang xảy ra?
3. Một mô hình chính xác hơn nhưng quá chậm cho ứng dụng thời gian thực có chắc là lựa chọn tốt nhất không?

## 5. Kiến thức cốt lõi

### 5.1. Bias và variance

**Bias** (độ chệch) mô tả sai lệch có tính hệ thống giữa dự đoán của mô hình và giá trị thực. Bias cao thường cho thấy mô hình giả định quá đơn giản, bỏ lỡ cấu trúc quan trọng. Hệ quả thường là sai số cao trên cả tập huấn luyện và tập kiểm tra, gọi là **underfitting** (khớp thiếu).

**Variance** (độ biến thiên) mô tả mức dự đoán hoặc mô hình thay đổi khi dữ liệu huấn luyện thay đổi. Variance cao thường đi cùng mô hình quá phức tạp: nó bám sát các ví dụ huấn luyện, kể cả nhiễu. Đây là **overfitting** (khớp quá mức): sai số huấn luyện thấp nhưng sai số kiểm tra cao.

| Dấu hiệu | Bias cao | Variance cao |
|---|---|---|
| Độ phức tạp thường gặp | Mô hình quá đơn giản | Mô hình quá phức tạp |
| Tập huấn luyện | Sai số cao | Sai số thấp |
| Tập kiểm tra | Sai số cao | Sai số cao, thường cách xa sai số huấn luyện |
| Hướng xử lý để thử | Mô hình linh hoạt hơn, đặc trưng hữu ích hơn | Regularization, mô hình đơn giản hơn, thêm dữ liệu phù hợp |

Bias và variance là hai góc nhìn để chẩn đoán, không phải nhãn tuyệt đối gắn cố định với một thuật toán. Chẳng hạn, cây quyết định có thể khớp thiếu nếu bị giới hạn mạnh, hoặc khớp quá mức nếu phát triển quá sâu.

### 5.2. Đánh đổi bias-variance

**Bias-variance tradeoff** (đánh đổi bias-variance) là việc cân bằng giữa sai lệch do mô hình quá đơn giản và độ nhạy do mô hình quá phức tạp. Tăng độ linh hoạt có thể giảm bias nhưng làm variance tăng. Regularization có thể giảm variance bằng cách hạn chế độ phức tạp, nhưng nếu phạt quá mạnh thì bias tăng và mô hình lại khớp thiếu.

Không có một mô hình tốt nhất cho mọi dữ liệu. Chọn mô hình dựa trên biểu hiện của nó qua kiểm định, chứ không chỉ dựa vào tên thuật toán.

### 5.3. Ghép mô hình với dữ liệu

Một số gợi ý ban đầu trong tài liệu khóa học:

- Khi có nhiều dữ liệu và ít đặc trưng, có thể thử cây quyết định, rừng ngẫu nhiên, k-láng giềng gần nhất (K-nearest neighbors) hoặc SVM kernel. Đây là nhóm có khả năng mô tả quan hệ linh hoạt; vẫn cần kiểm định và xem chi phí tính toán.
- Khi có ít dữ liệu và nhiều đặc trưng, có thể bắt đầu với hồi quy tuyến tính, hồi quy logistic hoặc SVM tuyến tính. Mô hình tuyến tính thường ít linh hoạt hơn, nhờ đó có thể tránh học quá sát dữ liệu nhỏ.
- Khi dữ liệu có nhiều đặc trưng, có thể cân nhắc giảm chiều, chẳng hạn PCA, hoặc mạng nơ-ron nếu bài toán và lượng dữ liệu phù hợp. Giảm chiều và PCA sẽ được học riêng ở các bài tiếp theo.

Các gợi ý này không phải luật cứng. Chất lượng nhãn, nhiễu, cách đo khoảng cách, chuẩn hóa đặc trưng và dạng quan hệ giữa đặc trưng với mục tiêu đều ảnh hưởng kết quả.

### 5.4. Chọn theo mục tiêu kinh doanh và triển khai

Trước khi chọn, xác định chỉ số nào phù hợp: **accuracy** (độ chính xác tổng thể), **precision** (độ chính xác trong các dự đoán dương), **recall** (khả năng tìm được trường hợp dương), hay **F1** (trung bình điều hòa giữa precision và recall). Với phát hiện bệnh, bỏ sót ca bệnh có thể nghiêm trọng; với lọc cảnh báo, số cảnh báo sai cũng có thể gây tốn kém. Vì vậy, “độ chính xác” không phải lúc nào cũng là tiêu chí duy nhất.

Cần xét thêm yêu cầu vận hành:

- **Tốc độ:** ứng dụng xe tự lái cần phản hồi thời gian thực.
- **Bộ nhớ:** mô hình triển khai trên thiết bị nhúng cần nhỏ gọn.
- **Độ chính xác:** lĩnh vực y tế thường đặt yêu cầu cao về độ tin cậy dự đoán, nhưng cần xác định rõ chỉ số và hậu quả của từng loại lỗi.
- **Khả năng diễn giải:** có cần giải thích kết quả không? Có cần biết đặc trưng nào quan trọng không?

Một mô hình có điểm kiểm định tốt nhưng không đáp ứng độ trễ hoặc bộ nhớ vẫn có thể không phù hợp với nơi triển khai.

### 5.5. Quy trình thử mô hình và siêu tham số

**Siêu tham số** là thiết lập được chọn trước hoặc trong quá trình tìm kiếm, như độ sâu tối đa của cây hay mức phạt regularization. Bắt đầu bằng mô hình đơn giản. Nếu đã đủ tốt theo chỉ số và yêu cầu triển khai, không cần thử thêm chỉ để làm quy trình phức tạp.

Nếu chưa đạt, thử một số mô hình khác nhau rồi rút gọn thành nhóm ứng viên tốt. Tìm siêu tham số cho từng ứng viên bằng kiểm định chéo trên dữ liệu huấn luyện. **GridSearchCV** duyệt mọi tổ hợp trong lưới đã định, phù hợp khi số tổ hợp nhỏ. **RandomizedSearchCV** lấy mẫu một số tổ hợp từ không gian tìm kiếm, hữu ích khi số tổ hợp lớn. Cuối cùng so sánh các mô hình tốt nhất cùng siêu tham số tốt nhất theo tiêu chí đã chọn.

Không dùng tập kiểm tra cuối để chọn siêu tham số lặp đi lặp lại; nếu làm vậy, quyết định sẽ dần thích nghi với chính tập kiểm tra. Giữ tập kiểm tra cho đánh giá cuối cùng sau khi đã chốt lựa chọn.

### 5.6. Regularization

**Regularization** (điều chuẩn hóa) thêm một mức phạt độ phức tạp vào mục tiêu huấn luyện. Ví dụ, hồi quy tuyến tính có thể tối thiểu hóa tổng sai số cộng với một khoản phạt độ lớn của hệ số:

$$J = \text{MSE} + lambda sum_j w_j^2$$

Ở đây, $w_j$ là hệ số của đặc trưng thứ $j$, còn $lambda$ điều khiển độ mạnh của phạt. Đây là dạng L2 minh họa. Khi tăng $lambda$, mô hình bị khuyến khích dùng hệ số nhỏ hơn, thường giảm độ nhạy với dữ liệu huấn luyện. Nếu $lambda$ quá lớn, mô hình có thể quá đơn giản và sai số tăng ở cả hai tập. Cần chọn mức phạt bằng quy trình kiểm định, không chọn dựa trên tập kiểm tra cuối.

## 6. Giải thích chi tiết

### Đọc hai sai số cùng nhau

Hãy nhìn sai số huấn luyện và kiểm định cùng lúc. Nếu cả hai cao và gần nhau, mô hình có thể chưa đủ linh hoạt hoặc đặc trưng chưa thể hiện thông tin cần thiết. Nếu sai số huấn luyện thấp còn kiểm định cao, mô hình có thể đang học chi tiết riêng của tập huấn luyện. Nếu cả hai thấp và gần nhau, đó là dấu hiệu tốt, nhưng vẫn phải kiểm tra chỉ số có phù hợp với mục tiêu không.

### Vì sao phải có baseline đơn giản?

Mô hình đơn giản tạo mốc so sánh và thường dễ huấn luyện, giải thích, triển khai. Nếu nó đã đáp ứng yêu cầu, mô hình phức tạp hơn có thể không mang lại lợi ích đủ lớn. Nếu chưa đạt, kết quả ban đầu giúp nhận ra vấn đề cần cải thiện: biểu diễn đặc trưng, thuật toán, ngưỡng phân loại hay dữ liệu.

> [!TIP] Mẹo
> Trước khi tìm siêu tham số, ghi rõ chỉ số chính, giới hạn tốc độ hoặc bộ nhớ, và mức sai số có thể chấp nhận. Như vậy việc “tốt nhất” có tiêu chuẩn cụ thể.

### Tìm kiếm có kiểm soát

GridSearchCV dễ hiểu và đầy đủ trong lưới nhỏ, nhưng chi phí tăng theo số tổ hợp. RandomizedSearchCV hữu ích khi có nhiều tổ hợp khả dĩ và ta muốn khảo sát một phần không gian. Cả hai cần đặt trong quy trình tiền xử lý và kiểm định đúng cách để tránh rò rỉ dữ liệu. Những bước như chuẩn hóa phải được học riêng trên từng phần huấn luyện của mỗi lượt kiểm định.

> [!WARNING] Cảnh báo
> Nếu chọn mô hình dựa trên tập kiểm tra nhiều lần, điểm cuối cùng không còn là ước lượng công bằng cho dữ liệu mới. Dùng kiểm định chéo để chọn, rồi chỉ đánh giá tập kiểm tra cuối một lần sau khi đã chốt quy trình.

### Regularization làm thay đổi điều gì?

Regularization không thêm dữ liệu mới. Nó thay đổi tiêu chí mà mô hình tối ưu, khiến mô hình chấp nhận sai số huấn luyện lớn hơn một chút để có cấu trúc ít nhạy hơn. Tác dụng phụ thuộc loại mô hình và dữ liệu; chẳng hạn, việc co hệ số có ý nghĩa khác với giới hạn độ sâu cây. Vì vậy, hãy xem regularization là một hướng thử có cơ sở khi nghi variance cao, rồi xác nhận bằng kiểm định.

## 7. Ví dụ minh họa

Giả sử nhóm xây dựng bộ phân loại email cần chọn mô hình để lọc thư rác. Họ có nhiều dữ liệu nhưng ít đặc trưng đã được chọn, đồng thời hệ thống cần phản hồi nhanh.

1. **Chốt mục tiêu.** Nhóm hỏi liệu bỏ sót thư rác hay đánh dấu nhầm thư tốt gây thiệt hại lớn hơn. Nếu cần cân bằng precision và recall, họ có thể theo dõi F1; nếu một loại lỗi quan trọng hơn, chọn chỉ số tương ứng làm chính.
2. **Tạo mốc.** Bắt đầu với hồi quy logistic hoặc SVM tuyến tính. Đây là lựa chọn đơn giản để so sánh, không phải cam kết rằng nó sẽ thắng.
3. **Đọc sai số.** Nếu sai số huấn luyện và kiểm định đều cao, thử đặc trưng hữu ích hơn hoặc mô hình linh hoạt hơn. Nếu huấn luyện thấp nhưng kiểm định cao, cân nhắc regularization hoặc mô hình đơn giản hơn.
4. **Tìm siêu tham số.** Với một lưới nhỏ, dùng GridSearchCV. Nếu không gian tổ hợp lớn, dùng RandomizedSearchCV. Lựa chọn dựa trên kiểm định chéo.
5. **Kiểm tra vận hành.** So sánh ứng viên tốt nhất theo chỉ số cùng tốc độ dự đoán và bộ nhớ. Sau khi chốt, mới dùng tập kiểm tra cuối để ước lượng chất lượng tổng thể.

Tính tay một ví dụ về sai số: nếu giá trị thực là 8 và dự đoán là 6, sai số tuyệt đối là $|8-6|=2$. Một sai số đơn lẻ không đủ để kết luận mô hình có bias hay variance cao; cần xem nhiều quan sát và so sánh giữa các tập.

## 8. Thực hành

Giả sử bạn dự đoán giá thuê nhà. Mô hình A có sai số cao trên cả huấn luyện và kiểm định. Mô hình B có sai số rất thấp trên huấn luyện nhưng cao trên kiểm định. Hãy ghi chẩn đoán, nêu một hướng thử cho từng mô hình, rồi chọn hai tiêu chí triển khai cần hỏi người dùng hệ thống.

- [ ] Gắn underfitting hoặc overfitting cho mỗi mô hình.
- [ ] Nêu một hành động có thể kiểm tra bằng kiểm định.
- [ ] Chọn tiêu chí triển khai ngoài sai số dự đoán.
- [ ] Giải thích vì sao không dùng tập kiểm tra cuối để dò siêu tham số.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mô hình A có dấu hiệu underfitting vì sai số cao ở cả hai tập; có thể thử mô hình linh hoạt hơn hoặc bổ sung đặc trưng liên quan, rồi kiểm định lại. Mô hình B có dấu hiệu overfitting vì khoảng cách giữa sai số huấn luyện và kiểm định lớn; có thể thử regularization hoặc mô hình đơn giản hơn. Hai tiêu chí triển khai có thể là tốc độ và bộ nhớ. Không nên dò siêu tham số trên tập kiểm tra cuối vì lựa chọn sẽ thích nghi với tập đó, làm đánh giá cuối kém khách quan.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bias với variance** — bias là sai lệch có tính hệ thống; variance là độ nhạy khi dữ liệu huấn luyện thay đổi.
- **Nhầm sai số huấn luyện thấp với mô hình tốt** — cần xem sai số trên dữ liệu chưa dùng để khớp.
- **Nhầm mô hình phức tạp luôn tốt hơn** — độ linh hoạt có thể giảm bias nhưng tăng variance và chi phí triển khai.
- **Nhầm accuracy với mục tiêu duy nhất** — chọn chỉ số dựa trên loại lỗi quan trọng và bối cảnh sử dụng.

## 10. Giải thích bằng lời của bạn

1. Bias cao trông như thế nào khi so sánh sai số huấn luyện với kiểm định?
2. Vì sao variance cao thường khiến mô hình khó áp dụng cho dữ liệu mới?
3. Khi nào bạn chọn GridSearchCV, khi nào chọn RandomizedSearchCV?
4. Regularization có thể giúp gì và gây hại gì nếu mức phạt quá mạnh?

## 11. Câu hỏi ôn tập

### Câu 1

Mô hình có sai số cao trên cả tập huấn luyện và tập kiểm định. Chẩn đoán nào phù hợp nhất?

A. Có thể đang underfitting do mô hình quá đơn giản  
B. Chắc chắn đang overfitting vì sai số kiểm định cao  
C. Có thể bỏ kiểm định vì sai số huấn luyện đã cho biết kết quả  
D. Cần tăng độ phức tạp tối đa mà không đánh giá lại  

**Đáp án:** A. **Giải thích:** Sai số cao ở cả hai tập thường gợi ý bias cao hoặc khớp thiếu; vẫn cần xem dữ liệu và đặc trưng để xác định nguyên nhân.

### Câu 2

Một mô hình có sai số huấn luyện thấp nhưng sai số kiểm định cao. Hướng giải thích nào hợp lý nhất?

A. Mô hình chắc chắn có bias thấp và variance thấp  
B. Mô hình có thể overfitting, nên thử giảm độ phức tạp hoặc regularization  
C. Tập kiểm định nên được nhập vào tập huấn luyện trước khi so sánh  
D. Chỉ cần báo cáo sai số huấn luyện vì nó nhỏ hơn  

**Đáp án:** B. **Giải thích:** Khoảng cách lớn giữa hai sai số thường là dấu hiệu variance cao; cần đánh giá hướng xử lý trên quy trình kiểm định hợp lệ.

### Câu 3

Khi số tổ hợp siêu tham số cần xét nhỏ, lựa chọn nào phù hợp?

A. Dùng tập kiểm tra để lần lượt chọn từng tổ hợp  
B. Chọn ngẫu nhiên một tổ hợp mà không đánh giá  
C. Dùng GridSearchCV trên tập huấn luyện cùng kiểm định chéo  
D. Bỏ qua siêu tham số vì mọi mô hình đều tự chọn giống nhau  

**Đáp án:** C. **Giải thích:** GridSearchCV duyệt toàn bộ lưới nhỏ; tập kiểm tra cuối cần giữ riêng cho đánh giá cuối.

### Câu 4

Giả sử ứng dụng chạy trên thiết bị nhúng có giới hạn bộ nhớ. Ngoài chất lượng dự đoán, nhóm nên cân nhắc điều gì?

A. Chỉ số accuracy của dữ liệu huấn luyện  
B. Số lượng tên thuật toán trong báo cáo  
C. Độ lớn của tập kiểm tra cuối  
D. Kích thước mô hình khi triển khai  

**Đáp án:** D. **Giải thích:** Giới hạn bộ nhớ là ràng buộc trực tiếp khi triển khai trên thiết bị nhúng.

### Câu 5

Regularization tác động thế nào trong mô hình hồi quy có phạt L2? (chọn nhiều)

A. Thêm khoản phạt liên quan đến độ lớn hệ số vào mục tiêu  
B. Bảo đảm sai số kiểm định luôn giảm khi tăng mức phạt  
C. Khuyến khích hệ số nhỏ hơn và có thể giảm độ nhạy  
D. Tạo thêm các quan sát huấn luyện mới  

**Đáp án:** A, C. **Giải thích:** Phạt L2 tác động lên hệ số và có thể giảm variance; phạt quá mạnh lại gây khớp thiếu. Nó không tạo dữ liệu mới và không bảo đảm kiểm định luôn tốt hơn.

### Câu 6

Đúng hay sai: Nếu mô hình đơn giản đã đáp ứng chỉ số và giới hạn triển khai, ta có thể không cần thử mô hình phức tạp hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mô hình đơn giản đủ tốt là lựa chọn hợp lệ; độ phức tạp thêm chỉ cần thiết nếu mang lại lợi ích phù hợp.

### Câu 7

Vì sao nên dùng kiểm định chéo để chọn siêu tham số và giữ tập kiểm tra cuối cho đánh giá sau khi chốt mô hình?

**Đáp án:** Kiểm định chéo giúp so sánh các lựa chọn trên những phần dữ liệu huấn luyện khác nhau. Nếu liên tục chọn theo tập kiểm tra, quyết định sẽ thích nghi với tập đó và kết quả cuối không còn là ước lượng độc lập tốt.

## 12. Tóm tắt kiến thức

- Bias cao thường đi với underfitting và sai số cao trên cả huấn luyện lẫn kiểm định.
- Variance cao thường đi với overfitting, sai số huấn luyện thấp nhưng kiểm định cao.
- Chọn mô hình theo dữ liệu, chỉ số mục tiêu, tốc độ, bộ nhớ và yêu cầu diễn giải.
- Bắt đầu bằng mô hình đơn giản; dùng GridSearchCV cho lưới nhỏ, RandomizedSearchCV khi số tổ hợp lớn.
- Regularization hạn chế độ phức tạp; mức phạt quá cao có thể gây khớp thiếu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Khoa học dữ liệu và Machine Learning nhập môn với Python
- Bias-variance tradeoff
- Regularization trong học máy
- Kiểm định chéo và tìm kiếm siêu tham số

## 14. Bài học tiếp theo

Tiếp tục với [Giảm chiều: chọn và trích xuất đặc trưng](./02-giam-chieu-chon-va-trich-xuat-dac-trung.md) để tìm hiểu cách giảm số đặc trưng hoặc tạo biểu diễn gọn hơn cho mô hình.
