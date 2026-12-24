---
id: "toan-hoc-may-2--04"
title: "Quy trình thực nghiệm học máy"
description: "Thiết kế, thực hiện và báo cáo một thực nghiệm học máy có thể kiểm tra và đánh giá công bằng trên dữ liệu chưa thấy."
order: 4
duration: 28
difficulty: intermediate
language: vi
tags: ["machine-learning", "thuc-nghiem", "danh-gia-mo-hinh", "du-lieu"]
objectives:
  - "Giải thích các giai đoạn huấn luyện, điều chỉnh và đánh giá cuối cùng."
  - "Liệt kê cách chia dữ liệu và phòng tránh rò rỉ dữ liệu."
  - "So sánh đường cơ sở và chỉ số đánh giá phù hợp với bài toán."
  - "Vận dụng quy trình để ghi cấu hình, hạt giống, độ bất định và kiểm tra sai lệch dữ liệu."
prerequisites:
  - "Ước lượng tham số, mô hình xác suất và lựa chọn mô hình"
assessment: true
---

# Quy trình thực nghiệm học máy
> [!SUMMARY] Tóm tắt nhanh
> Một quy trình thực nghiệm tốt giúp ta biết mô hình học được gì, dự đoán ra sao trên dữ liệu mới và kết quả có đáng tin không. Bài này kết nối việc chia dữ liệu, chọn chỉ số, điều chỉnh mô hình và báo cáo thành một chuỗi có thể lặp lại.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một mô hình tốt không chỉ có điểm số cao trên dữ liệu đã dùng để huấn luyện. Ta cần thiết kế phép thử để ước lượng khả năng hoạt động trên những trường hợp chưa gặp, đồng thời tránh vô tình để thông tin kiểm tra lọt vào quá trình chọn mô hình. Quy trình thực nghiệm làm rõ từ việc xác định câu hỏi và đơn vị quan sát đến cách lưu cấu hình, tính độ bất định và báo cáo giới hạn. Bài này đứng sau bài “Ước lượng tham số, mô hình xác suất và lựa chọn mô hình”; các bài tiếp theo sẽ áp dụng quy trình đó vào hồi quy, PCA, GMM và SVM.

## 2. Mục tiêu học tập
- [ ] Giải thích các giai đoạn huấn luyện, điều chỉnh và đánh giá cuối cùng.
- [ ] Liệt kê cách chia dữ liệu và phòng tránh rò rỉ dữ liệu.
- [ ] So sánh đường cơ sở và chỉ số đánh giá phù hợp với bài toán.
- [ ] Vận dụng quy trình để ghi cấu hình, hạt giống, độ bất định và kiểm tra sai lệch dữ liệu.

## 3. Kiến thức cần chuẩn bị
Có thể xem lại [Ước lượng tham số, mô hình xác suất và lựa chọn mô hình](./03-uoc-luong-tham-so-mo-hinh-xac-suat-va-lua-chon-mo.md). Hai ý cần nhớ: tham số được học từ dữ liệu huấn luyện; siêu tham số như mức chính quy hóa hay số thành phần được chọn bằng một quy trình điều chỉnh riêng. Tập kiểm tra chỉ nên dùng để đánh giá cuối cùng, không dùng để chọn giữa các phương án.

## 4. Thử đoán trước
1. Nếu chuẩn hóa toàn bộ dữ liệu trước khi chia tập, thông tin nào có thể bị rò rỉ?
2. Với dữ liệu lệch lớp, vì sao độ chính xác có thể gây hiểu nhầm?
3. Nếu chọn mô hình sau khi xem nhiều lần kết quả trên tập kiểm tra, con số cuối cùng còn là đánh giá độc lập không?

## 5. Kiến thức cốt lõi

### 5.1. Bắt đầu từ câu hỏi và đơn vị quan sát
Trước khi chọn thuật toán, xác định rõ mỗi dòng dữ liệu đại diện cho điều gì: một khách hàng, một giao dịch, một bệnh nhân hay một thời điểm. Đơn vị này cần khớp với cách mô hình sẽ được sử dụng. Nếu nhiều dòng thuộc cùng một người, chia ngẫu nhiên từng dòng có thể đưa dữ liệu của cùng người vào cả huấn luyện lẫn kiểm tra. Khi đó mô hình có thể tận dụng dấu hiệu riêng của người ấy thay vì học quy luật có thể khái quát.

Cũng cần xác định biến đích (target), tức đại lượng cần dự đoán, và thời điểm dự đoán. Với dự đoán rời bỏ dịch vụ, chẳng hạn, biến đầu vào phải là thông tin có trước thời điểm dự đoán; dùng dữ liệu phát sinh sau khi khách đã rời bỏ là rò rỉ.

### 5.2. Chia dữ liệu theo đúng mục tiêu
Tập huấn luyện (training set) dùng để ước lượng tham số. Tập kiểm định (validation set) dùng để so sánh cấu hình, siêu tham số hoặc mô hình. Tập kiểm tra (test set) được giữ riêng để ước lượng hiệu năng sau khi các lựa chọn đã chốt. Cách chia cần phản ánh tình huống triển khai: chia theo thời gian nếu dự đoán tương lai; chia theo nhóm nếu các bản ghi cùng đối tượng có liên hệ; chia ngẫu nhiên có phân tầng nếu muốn giữ tỷ lệ lớp trong mỗi phần.

Rò rỉ dữ liệu (data leakage) xảy ra khi quá trình huấn luyện hoặc lựa chọn mô hình được tiếp cận thông tin không nên có tại thời điểm dự đoán. Các bước tiền xử lý có tham số, như điền giá trị thiếu theo trung bình hay chuẩn hóa, phải được khớp trên phần huấn luyện của từng lượt chia rồi áp dụng lên phần kiểm định. Không được tính trung bình từ toàn bộ dữ liệu trước khi chia.

### 5.3. Đường cơ sở và chỉ số
Đường cơ sở (baseline) là phương án đơn giản để làm mốc: dự đoán giá trị trung bình trong hồi quy, hoặc luôn dự đoán lớp phổ biến nhất trong phân loại. Nếu mô hình phức tạp không vượt được đường cơ sở theo chỉ số phù hợp, cần xem lại dữ liệu, mục tiêu hoặc cách cài đặt.

Chọn chỉ số theo chi phí sai lầm. Hồi quy thường dùng sai số bình phương trung bình hoặc căn bậc hai của nó (RMSE), nhưng chỉ số này nhạy với sai số lớn. Phân loại có thể dùng độ chính xác, precision, recall, F1 hoặc AUC; khi bỏ sót lớp hiếm gây hậu quả lớn, recall có thể quan trọng hơn accuracy. Chỉ số chính cần được chọn trước khi xem kết quả để tránh lựa chọn tùy tiện chỉ số thuận lợi.

### 5.4. Các giai đoạn thực nghiệm
Quy trình phân biệt rõ huấn luyện, điều chỉnh và đánh giá cuối cùng. Trong huấn luyện, tham số được học từ tập huấn luyện. Trong điều chỉnh, ta dùng tập kiểm định hoặc kiểm định chéo để chọn cấu hình. Khi đã chốt mô hình và quy trình, mới đánh giá trên tập kiểm tra. Nếu sau đó quay lại thay đổi mô hình dựa trên điểm kiểm tra, tập đó đã trở thành một phần của quá trình lựa chọn và không còn là phép thử cuối độc lập.

```mermaid
flowchart LR
A["Định nghĩa nhiệm vụ"] --> B["Chia dữ liệu"]
B --> C["Huấn luyện trên tập train"]
C --> D["Chọn cấu hình bằng validation"]
D --> E["Chốt quy trình"]
E --> F["Đánh giá test một lần"]
```

### 5.5. Tính lặp lại và độ bất định
Lưu cấu hình (configuration) gồm dữ liệu và phiên bản tiền xử lý, đặc trưng, lớp mô hình, siêu tham số, chỉ số, cách chia và mã thực thi cần thiết. Hạt giống ngẫu nhiên (random seed) giúp tái tạo các phép chia hay khởi tạo ngẫu nhiên trong một môi trường xác định; nó không bảo đảm mọi phần cứng và thư viện cho kết quả bit giống hệt nhau.

Một điểm số đơn lẻ không cho biết kết quả biến động thế nào. Có thể báo cáo điểm trên các lượt chia hoặc các lần chạy, kèm trung bình và độ phân tán, hoặc khoảng tin cậy khi phương pháp tính phù hợp. Độ bất định này phản ánh dao động do lấy mẫu hay huấn luyện; nó không tự động bao quát sai lệch hệ thống hoặc dữ liệu triển khai khác phân phối.

### 5.6. Mất cân bằng và sai lệch dữ liệu
Mất cân bằng lớp (class imbalance) nghĩa là một số lớp xuất hiện ít hơn nhiều lớp khác. Khi đó accuracy cao vẫn có thể đi cùng việc bỏ sót gần như toàn bộ lớp hiếm. Xem ma trận nhầm lẫn, precision, recall và F1 theo từng lớp; cân nhắc cách chia phân tầng, trọng số lớp hoặc ngưỡng quyết định phù hợp với mục tiêu.

Sai lệch dữ liệu (data bias) có thể xuất hiện do cách thu thập, chọn mẫu, đo lường hoặc nhãn. So sánh phân phối giữa các nhóm liên quan và giữa dữ liệu huấn luyện với bối cảnh dự kiến triển khai. Điểm trung bình toàn cục có thể che khuất hiệu năng kém ở một nhóm. Phát hiện khác biệt là lý do để điều tra thêm, không tự nó chứng minh nguyên nhân.

## 6. Giải thích chi tiết
Chia dữ liệu là một phần của định nghĩa phép thử. Nếu hệ thống sẽ dự đoán tháng sau từ lịch sử, chia ngẫu nhiên có thể để các bản ghi tương lai giúp dự đoán quá khứ. Chia theo thời gian giữ đúng thứ tự sử dụng. Nếu mục tiêu là dự đoán cho người hoàn toàn mới, chia theo người mới đánh giá đúng hơn chia theo dòng.

Kiểm định chéo (cross-validation) xoay vòng phần dữ liệu giữ lại: mỗi lượt huấn luyện trên một số phần và đánh giá trên phần còn lại, sau đó tổng hợp kết quả. Nó tận dụng dữ liệu hiệu quả hơn một lần chia, nhưng tốn nhiều lượt huấn luyện. Nếu thử nhiều siêu tham số, dùng cùng một kết quả kiểm định để chọn có thể làm đánh giá lạc quan; thiết kế lồng kiểm định chéo hoặc giữ một tập kiểm tra độc lập giúp tách lựa chọn khỏi ước lượng cuối.

Đường cơ sở có ích vì nó kiểm tra xem mô hình có học được tín hiệu hữu ích hơn một quy tắc đơn giản không. Tuy nhiên, đường cơ sở phải dùng đúng thông tin sẵn có và cùng phép chia. Chỉ số cũng cần diễn giải trong ngữ cảnh. RMSE đo lỗi theo đơn vị của biến đích; F1 cân bằng precision và recall theo cách cụ thể nhưng không thay thế việc xem từng loại sai lầm.

> [!TIP] Ghi nhật ký
> Ghi lại câu hỏi thực nghiệm, cách chia, tiền xử lý, cấu hình, hạt giống, chỉ số và kết quả mỗi lượt. Nhật ký ngắn giúp phân biệt kết quả thực sự tái lập với một lần chạy tình cờ.

> [!WARNING] Giữ tập kiểm tra
> Không chọn mô hình, ngưỡng hay bước tiền xử lý dựa trên tập kiểm tra. Mỗi lần điều chỉnh theo kết quả đó đều làm tập kiểm tra bớt độc lập.

> [!NOTE] Độ bất định
> Dao động giữa các lượt chia cho thấy độ nhạy với mẫu dữ liệu. Hãy mô tả cách tính và phạm vi của độ bất định, thay vì trình bày một con số như chân lý tuyệt đối.

### 6.1. Một quy trình thực hành gọn
Một quy trình hợp lý có thể đi theo thứ tự: viết rõ nhiệm vụ và thời điểm dự đoán; xác định đơn vị quan sát, biến đích và nhóm cần quan tâm; kiểm tra chất lượng, mất cân bằng và sai lệch; chọn cách chia; lập đường cơ sở; chọn chỉ số; huấn luyện và điều chỉnh chỉ bằng dữ liệu được phép; chốt pipeline; đánh giá cuối; báo cáo độ bất định và giới hạn. Mỗi bước cần được ghi lại để người khác hiểu kết quả được tạo ra như thế nào.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn dự đoán liệu khách hàng có gia hạn dịch vụ trong kỳ tiếp theo hay không. Mỗi khách hàng có nhiều bản ghi theo tháng.

1. **Xác định đơn vị và đích:** đơn vị là khách hàng tại thời điểm chốt kỳ; đích là có gia hạn trong kỳ tiếp theo. Chỉ dùng đặc trưng được biết trước thời điểm chốt.
2. **Chia dữ liệu:** để dự đoán khách hàng ở giai đoạn tương lai, dùng các kỳ trước để huấn luyện và kỳ sau để kiểm tra. Nếu mục tiêu là khách hàng mới, đồng thời giữ các khách hàng kiểm tra tách khỏi huấn luyện.
3. **Ngăn rò rỉ:** tính cách điền thiếu và chuẩn hóa trên tập huấn luyện, rồi áp dụng nguyên các phép biến đổi đó cho validation và test. Không đưa biến ghi nhận việc gia hạn sau kỳ vào đầu vào.
4. **Lập mốc và chọn chỉ số:** baseline dự đoán lớp phổ biến nhất. Vì lớp không gia hạn có thể ít nhưng đáng quan tâm, xem recall và precision của lớp đó bên cạnh accuracy.
5. **Điều chỉnh rồi đánh giá:** chọn siêu tham số trên validation hoặc kiểm định chéo bên trong dữ liệu phát triển. Sau khi chốt cấu hình, tính chỉ số trên test một lần.
6. **Báo cáo:** lưu cách chia, cấu hình, seed, kết quả theo lớp và độ dao động qua lượt chia. Nêu rõ giới hạn nếu dữ liệu đến từ một nhóm khách hàng hoặc giai đoạn duy nhất.

Lý do của chuỗi này là mỗi quyết định đều gắn với cách hệ thống sẽ được dùng. Một phép chia ngẫu nhiên thuận tiện nhưng sai mục tiêu có thể tạo ra điểm số đẹp mà không đại diện cho triển khai.

## 8. Thực hành
Một bộ dữ liệu có nhiều giao dịch cho từng khách hàng; nhiệm vụ là dự đoán khách hàng có mua lại trong tháng kế tiếp. Hãy viết kế hoạch thực nghiệm ngắn, gồm đơn vị quan sát, biến đích, cách chia train/validation/test, một nguy cơ rò rỉ, baseline, hai chỉ số, và các thông tin cần lưu để tái lập.

- [ ] Chỉ rõ thời điểm mà đặc trưng được phép quan sát.
- [ ] Giải thích vì sao chọn cách chia theo khách hàng hoặc thời gian.
- [ ] Nêu cách điều chỉnh mô hình mà không dùng test.
- [ ] Nêu cách phản ánh mất cân bằng và độ bất định trong báo cáo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Một phương án là lấy khách hàng làm đơn vị và dự đoán mua lại trong tháng kế tiếp từ dữ liệu đã có trước thời điểm dự đoán. Chia theo thời gian nếu triển khai cho giai đoạn sau; nếu cần khái quát sang khách hàng mới, giữ khách hàng nguyên vẹn giữa các tập. Rò rỉ có thể xảy ra nếu dùng giao dịch tương lai để tạo đặc trưng. Baseline là dự đoán lớp phổ biến nhất. Báo cáo precision và recall theo lớp, rồi dùng validation để chọn cấu hình và chỉ đánh giá test sau khi chốt. Lưu cách chia, tiền xử lý, mô hình, siêu tham số, seed và kết quả theo các lượt đánh giá; mô tả độ dao động và giới hạn mẫu.
</details>

## 9. Những lỗi thường gặp
- **Nhầm validation với test** — validation hỗ trợ lựa chọn; test dành cho đánh giá cuối khi lựa chọn đã chốt.
- **Nhầm lặp lại được với chắc chắn đúng** — seed và cấu hình hỗ trợ tái lập, nhưng không loại bỏ sai lệch dữ liệu hay sai đặc tả.
- **Nhầm accuracy cao với mô hình hữu ích** — xem tỷ lệ lớp và chi phí của từng loại dự đoán sai.
- **Nhầm điểm trung bình với kết quả ổn định** — báo cáo độ phân tán hoặc khoảng bất định phù hợp, không chỉ một con số.

## 10. Giải thích bằng lời của bạn
1. Vì sao phải xác định đơn vị quan sát trước khi chia dữ liệu?
2. Một ví dụ rò rỉ dữ liệu có thể xảy ra trong bài toán bạn quan tâm là gì?
3. Baseline nào giúp kiểm tra mô hình có thêm giá trị?
4. Bạn sẽ giải thích độ bất định và sai lệch dữ liệu trong báo cáo ra sao?

## 11. Câu hỏi ôn tập

### Câu 1
Một tập dữ liệu có nhiều bản ghi của mỗi người; mục tiêu là dự đoán cho người chưa từng xuất hiện. Cách chia nào phù hợp nhất?

A. Chia ngẫu nhiên từng bản ghi, để mỗi người có thể xuất hiện ở cả hai tập  
B. Chia theo người, giữ toàn bộ bản ghi của một người trong cùng một tập  
C. Sắp xếp theo tên rồi lấy phần đầu làm huấn luyện  
D. Đưa mọi bản ghi vào huấn luyện và đánh giá lại trên chính chúng  

**Đáp án:** B. **Giải thích:** Chia theo người kiểm tra khả năng khái quát sang đối tượng mới; các cách còn lại gây đánh giá lạc quan hoặc không đo hiệu năng ngoài mẫu.

### Câu 2
Khi nào tập kiểm tra nên được dùng trong quy trình?

A. Để chọn giá trị siêu tham số tốt nhất sau mỗi lượt chạy  
B. Để quyết định đặc trưng nào cần loại trước khi huấn luyện  
C. Để thay validation vì test luôn lớn hơn  
D. Sau khi chốt mô hình và quy trình, nhằm ước lượng hiệu năng cuối  

**Đáp án:** D. **Giải thích:** Test cần giữ độc lập với các quyết định lựa chọn; dùng nó để điều chỉnh làm đánh giá cuối thiên lệch.

### Câu 3
Vì sao accuracy có thể gây hiểu nhầm khi dữ liệu phân loại mất cân bằng?

A. Mô hình có thể dự đoán lớp phổ biến và vẫn bỏ sót phần lớn lớp hiếm  
B. Accuracy chỉ tính được khi đầu ra là số thực liên tục  
C. Accuracy tự động phạt mọi lớp theo tỷ lệ bằng nhau  
D. Mất cân bằng làm cho việc chia dữ liệu không thể thực hiện  

**Đáp án:** A. **Giải thích:** Tỷ lệ lớp phổ biến có thể chi phối accuracy; cần xem chỉ số theo lớp như recall và precision.

### Câu 4
Chọn tất cả phát biểu đúng về kiểm định chéo (chọn nhiều).

A. Mỗi lượt dùng một phần làm validation và phần còn lại làm training  
B. Kiểm định chéo luôn rẻ hơn một lần chia dù mô hình rất tốn huấn luyện  
C. Kết quả các lượt có thể được tổng hợp để ước lượng hiệu năng  
D. Kiểm định chéo cho phép dùng tập test để chọn mô hình mà không ảnh hưởng đánh giá cuối  

**Đáp án:** A, C. **Giải thích:** Các lượt xoay vòng validation và kết quả được tổng hợp; chi phí huấn luyện tăng, còn test vẫn cần được giữ ngoài quá trình chọn.

### Câu 5
Đúng hay sai: Nếu chuẩn hóa đầu vào bằng trung bình và độ lệch chuẩn tính trên toàn bộ dữ liệu trước khi chia, tập kiểm tra vẫn hoàn toàn độc lập với huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Thống kê chuẩn hóa đã sử dụng thông tin của tập kiểm tra; cần khớp phép biến đổi trên phần huấn luyện rồi áp dụng sang phần còn lại.

### Câu 6
Một mô hình có điểm trên huấn luyện rất tốt nhưng kém rõ rệt trên validation. Nhận định nào phù hợp nhất?

A. Chắc chắn mô hình đã tìm được quy luật tổng quát  
B. Có thể mô hình đang overfit hoặc có khác biệt giữa hai phần dữ liệu  
C. Validation không cần thiết nếu training loss thấp  
D. Chỉ cần công bố training score để tránh nhiễu  

**Đáp án:** B. **Giải thích:** Khoảng cách lớn gợi ý overfitting hoặc phân phối khác nhau; cần kiểm tra mô hình, cách chia và dữ liệu.

### Câu 7
Nêu ngắn gọn những gì cần lưu để người khác tái lập một thực nghiệm học máy, và giải thích vai trò của tập validation. **Đáp án:** Cần lưu dữ liệu hoặc định danh phiên bản dữ liệu, cách chia, tiền xử lý, mô hình, siêu tham số, chỉ số và hạt giống. Validation hỗ trợ chọn cấu hình; test được giữ riêng để đánh giá cuối sau khi lựa chọn đã chốt.

## 12. Tóm tắt kiến thức
- Xác định đơn vị quan sát, biến đích và thời điểm dự đoán trước khi chọn mô hình.
- Tách vai trò train, validation và test; giữ các bước tiền xử lý bên trong quy trình chia để tránh rò rỉ.
- So sánh mô hình với baseline và chọn chỉ số theo loại bài toán cùng chi phí sai lầm.
- Lưu cấu hình và seed; báo cáo biến động, mất cân bằng, sai lệch và giới hạn dữ liệu.
- Điều chỉnh bằng dữ liệu phát triển; chỉ dùng test sau khi đã chốt quy trình.

## 13. Tài liệu tham khảo
- Toán cho học máy II: bốn bài toán trung tâm
- Mathematics for Machine Learning
- Statistical Learning Theory
- The Elements of Statistical Learning

## 14. Bài học tiếp theo
[Ôn tập: Khi mô hình gặp dữ liệu](./05-on-tap-khi-mo-hinh-gap-du-lieu.md) giúp củng cố khái niệm về dữ liệu, mô hình, huấn luyện, đánh giá và lựa chọn trước khi chuyển sang hồi quy tuyến tính.
