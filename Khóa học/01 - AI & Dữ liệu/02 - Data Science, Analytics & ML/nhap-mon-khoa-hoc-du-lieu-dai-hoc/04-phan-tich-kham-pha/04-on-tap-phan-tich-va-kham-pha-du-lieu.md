---
id: "nmkhdl--18"
title: "Ôn tập: Phân tích và khám phá dữ liệu"
description: "Ôn tập cách khám phá dữ liệu, đọc thống kê và biểu đồ, nhận diện cụm, ngoại lệ và mục đích giảm chiều."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "phan-tich-du-lieu", "eda", "gom-cum"]
objectives:
  - "Giải thích vai trò và quy trình lặp của phân tích khám phá dữ liệu."
  - "Phân biệt các số đo mô tả và chọn biểu đồ phù hợp với câu hỏi."
  - "So sánh các cách gom cụm và ý nghĩa của khoảng cách."
  - "Nêu lý do và lợi ích của giảm chiều dữ liệu."
prerequisites:
  - "Gom cụm và giảm chiều dữ liệu"
assessment: true
---

# Ôn tập: Phân tích và khám phá dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập kết nối thống kê mô tả, biểu đồ, gom cụm và giảm chiều thành một quy trình khám phá dữ liệu có câu hỏi rõ ràng. Hiểu dữ liệu trước khi mô hình hóa giúp phát hiện vấn đề và tránh kết luận lệch.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Phân tích khám phá dữ liệu, hay **exploratory data analysis** (phân tích khám phá dữ liệu, EDA), giúp ta hiểu dữ liệu trước khi lựa chọn cách tiền xử lý hoặc xây dựng mô hình. EDA được xem như một triết lý làm việc: đặt câu hỏi, kiểm tra bằng biểu đồ và thống kê, xem kết quả rồi đặt câu hỏi tiếp. Nó không chỉ là một danh sách kỹ thuật cố định.

Ta cần hiểu dữ liệu để phát hiện giá trị thiếu, lỗi hoặc không hợp lệ; nhận ra xu hướng, quy luật và mối liên hệ; kiểm tra giả định thống kê; và hình thành giả thiết phù hợp hơn. Nếu bỏ qua bước này, một mô hình có thể được xây trên dữ liệu có vấn đề hoặc giả định không đúng. Trong quản lý rủi ro, chẳng hạn, EDA trên giao dịch tài chính có thể giúp nhận ra những nhóm hành vi đáng xem xét để đề xuất biện pháp giảm thiểu rủi ro. Với hồ sơ sức khỏe, việc khảo sát dữ liệu có thể gợi ý yếu tố nguy cơ cần nghiên cứu thêm.

Module đi từ việc xem xét từng biến đến quan hệ giữa các biến, rồi đến cấu trúc nhóm và cách biểu diễn ít chiều hơn. Bài này hệ thống lại các ý đó và kiểm tra khả năng chọn công cụ theo câu hỏi.

## 2. Mục tiêu học tập

- [ ] Giải thích được vì sao EDA diễn ra theo vòng lặp và cần kiểm tra dữ liệu trước khi mô hình hóa.
- [ ] Phân biệt mean, median, mode, variance, standard deviation, skewness và kurtosis.
- [ ] Chọn được biểu đồ phù hợp để xem phân bố, biến thiên theo thứ tự hoặc quan hệ giữa hai biến.
- [ ] Mô tả được ý tưởng gom cụm, khoảng cách và giảm chiều.

## 3. Kiến thức cần chuẩn bị

- [EDA và các số đo thống kê mô tả](./01-eda-va-cac-so-do-thong-ke-mo-ta.md) giới thiệu cách đặt câu hỏi về dữ liệu và các số đo trung tâm, độ phân tán.
- [Biểu đồ khám phá: histogram, box, độ lệch, scatter](./02-bieu-do-kham-pha-histogram-box-do-lech-scatter.md) giúp ôn cách đọc phân bố và mối quan hệ.
- [Gom cụm và giảm chiều dữ liệu](./03-gom-cum-va-giam-chieu-du-lieu.md) trình bày các ý về phân cụm và biểu diễn dữ liệu ít chiều.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Câu hỏi về dữ liệu"] --> B["Kiểm tra từng biến"]
B --> C["Thống kê mô tả"]
B --> D["Biểu đồ phân bố"]
C --> E["Quan hệ giữa biến"]
D --> E
E --> F["Cấu trúc và ngoại lệ"]
F --> G["Gom cụm"]
G --> H["Giảm chiều"]
H --> A
```

Bắt đầu bằng câu hỏi quan trọng, rồi xem từng biến riêng lẻ trước khi phân tích quan hệ giữa các biến. Kiểu dữ liệu cũng quyết định cách khảo sát: dữ liệu số và dữ liệu phân loại không nên được xử lý như nhau. Thống kê và đồ thị bổ sung cho nhau; đồ thị giúp nhìn mẫu hình, còn số đo tóm tắt một khía cạnh cụ thể. Kết quả khám phá có thể dẫn đến câu hỏi mới, nên quy trình quay lại từ đầu. Phân cụm và giảm chiều giúp nhìn cấu trúc phức tạp, nhưng kết quả cần được diễn giải trong bối cảnh bài toán.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Exploratory data analysis (EDA)** (phân tích khám phá dữ liệu) | Cách tiếp cận có tính lặp để hiểu cấu trúc, ngoại lệ, mẫu hình và đặc trưng của dữ liệu bằng câu hỏi, đồ thị, thống kê. | Xem phân bố tuổi, rồi kiểm tra nhóm có dữ liệu thiếu. |
| **Observation** (quan sát) và **variable** (biến) | Dữ liệu là tập hợp quan sát; một biến là tập giá trị mô tả một khía cạnh trên toàn bộ quan sát. | Một hồ sơ là một quan sát; số lần giao dịch là một biến. |
| **Univariate, bivariate, multivariate** (đơn biến, hai biến, đa biến) | Lần lượt xét một, hai, hoặc nhiều biến trong mỗi quan sát. | Histogram đơn biến; scatter plot hai biến. |
| **Central tendency** (xu hướng trung tâm) | Các giá trị đại diện cho vị trí trung tâm hoặc xu hướng của quan sát. | Mean, median, mode. |
| **Mean** (số bình quân) | Tổng giá trị chia cho số quan sát. | Với 2, 4, 6, mean là 4. |
| **Median** (trung vị) | Giá trị ở giữa sau khi sắp xếp; nếu số lượng chẵn thì lấy trung bình hai giá trị giữa. | Với 1, 3, 9, median là 3. |
| **Mode** (yếu vị) | Giá trị xuất hiện nhiều nhất. | Trong nhóm nhãn A, A, B thì mode là A. |
| **Variance** (phương sai) và **standard deviation** (độ lệch chuẩn) | Đo độ phân tán; phương sai dựa trên bình phương độ lệch so với mean, còn độ lệch chuẩn là căn bậc hai phương sai. | Hai nhóm cùng mean nhưng nhóm có độ lệch chuẩn lớn phân tán hơn. |
| **Measures of location** (đo vị trí) | Số đo vị trí của phân bố, thường gồm mean, median và mode. | Dùng median để mô tả trung tâm dữ liệu lệch. |
| **Measures of scale** (đo quy mô) | Số đo độ phân tán hoặc biến thiên. | Variance và standard deviation. |
| **Skewness** (độ lệch) và **kurtosis** (độ nhọn) | Skewness mô tả bất đối xứng; kurtosis mô tả độ nhọn hay phẳng tương đối của phân bố. | Đuôi phải dài gợi ý skewness dương. |
| **Outlier** (ngoại lệ) | Quan sát nằm xa đáng kể so với phần lớn dữ liệu; cần điều tra trước khi quyết định xử lý. | Một điểm tách xa đám điểm chính trên scatter plot. |
| **Histogram** (biểu đồ tần suất) | Tóm tắt phân bố của một biến số bằng các khoảng giá trị và tần suất. | Quan sát độ tập trung và độ lệch của điểm số. |
| **Box plot** (biểu đồ hộp) | Hiển thị tứ phân vị cùng phạm vi dữ liệu, giúp so sánh vị trí, biến thiên và điểm xa. | So sánh trung vị giữa các nhóm. |
| **Run sequence plot** (đồ thị theo thứ tự) | Vẽ quan sát theo thứ tự, thường là thời gian, để kiểm tra dịch chuyển vị trí, phương sai và ngoại lệ. | Theo dõi giá trị theo ngày ghi nhận. |
| **Scatter plot** (biểu đồ phân tán) | Mỗi điểm biểu diễn một quan sát trên hai trục, dùng xem quan hệ giữa hai biến, dạng tuyến tính hoặc phi tuyến và biến thiên. | Đám điểm cong cho thấy quan hệ phi tuyến. |
| **Scatterplot matrix** (ma trận biểu đồ phân tán) | Lưới scatter plot, mỗi ô biểu diễn quan hệ của một cặp biến. | Khảo sát nhanh nhiều cặp biến số. |
| **Contour plot** (biểu đồ đường đồng mức) | Thể hiện bề mặt giá trị đa chiều trên mặt phẳng; mỗi đường nối các vị trí có cùng mức Z. | Xem Z thay đổi theo X và Y. |
| **Clustering** (gom cụm) | Nhóm các điểm tương tự theo tiêu chí nhất định để làm rõ cấu trúc và điểm khác biệt. | Nhóm quan sát theo kiểu hành vi tương đồng. |
| **Hierarchical clustering** (gom cụm phân cấp) | Cách tiếp cận kết tụ gộp điểm hoặc cụm gần nhau dần; kết quả thường thể hiện bằng dendrogram. | Bắt đầu từ điểm riêng rồi lần lượt ghép nhóm. |
| **Flat clustering** (gom cụm phẳng) | Tạo một phân hoạch các điểm thành các cụm, thường không biểu diễn thứ bậc lồng nhau. | K-means tạo số cụm định trước. |
| **Euclidean distance** (khoảng cách Euclidean) | Độ dài đường thẳng ngắn nhất giữa hai điểm. | Đo khoảng cách hình học trong không gian số. |
| **Manhattan distance** (khoảng cách Manhattan) | Tổng độ dịch chuyển theo từng trục, như đi trên các đường vuông góc của lưới. | Cộng độ lệch tuyệt đối theo từng chiều. |
| **Cosine distance** (khoảng cách cosine) | Đánh giá khác biệt về hướng giữa hai vector, hữu ích khi hướng quan trọng hơn độ lớn. | So sánh hướng vector biểu diễn văn bản. |
| **Agglomerative hierarchical clustering** (phân cụm phân cấp kết tụ) | Thuật toán bắt đầu từ các cụm nhỏ rồi liên tục gộp theo luật ghép và khoảng cách. | Gộp cặp gần nhất ở mỗi bước. |
| **K-means** (phân cụm K-means) | Phương pháp phân tách với số cụm cố định: gán điểm vào centroid gần nhất rồi cập nhật centroid. | Chia dữ liệu số thành K nhóm theo tâm cụm. |
| **Dimensionality reduction** (giảm chiều) | Biểu diễn dữ liệu bằng ít chiều hơn nhằm hỗ trợ trực quan hóa, nén hoặc giảm ảnh hưởng của đặc trưng dư thừa. | Chiếu dữ liệu nhiều chiều xuống hai chiều để quan sát. |

## 6. Ví dụ minh họa

**Câu khó 1 — chọn số đo trung tâm:** Giả sử thời gian xử lý phần lớn hồ sơ gần nhau nhưng có một hồ sơ lâu bất thường. Mean sẽ bị kéo theo giá trị cực đoan, còn median ít nhạy hơn nên thường mô tả trung tâm phù hợp hơn. Mode trả lời giá trị xuất hiện thường xuyên nhất, không nhất thiết là trung tâm theo nghĩa vị trí.

**Câu khó 2 — chọn biểu đồ:** Giả sử cần kiểm tra xem quan hệ giữa lượng hoạt động X và kết quả Y có tuyến tính không, scatter plot là lựa chọn trực tiếp vì mỗi quan sát được đặt trên hai trục. Histogram chỉ mô tả phân bố một biến; box plot hữu ích để so sánh phân bố nhóm nhưng không thể hiện cặp giá trị X-Y như scatter plot.

**Câu khó 3 — phân cụm:** Giả sử dữ liệu chưa có nhãn và muốn khám phá nhóm tự nhiên. K-means cần đặt trước số cụm, khởi tạo centroid, gán điểm gần nhất rồi cập nhật centroid. Không nên nhầm việc yêu cầu số cụm với học có giám sát: thuật toán vẫn không dựa vào nhãn đáp án. Kết quả phụ thuộc cách đo gần nhau và cần diễn giải.

## 7. Những lỗi thường gặp

- **Mean và median:** mean dùng mọi giá trị và nhạy với cực trị; median là vị trí giữa sau sắp xếp và bền vững hơn trước ngoại lệ.
- **Variance và standard deviation:** variance ở đơn vị bình phương của biến; standard deviation trở về đơn vị ban đầu.
- **Skewness và kurtosis:** skewness nói về bất đối xứng và phía đuôi dài; kurtosis liên quan độ nhọn/phẳng, không cho biết hướng lệch.
- **Histogram và bar chart:** histogram khảo sát phân bố biến số theo khoảng; bar chart so sánh các nhóm hoặc danh mục. Các cột histogram thể hiện khoảng liên tục.
- **Tương quan và quan hệ nhân quả:** scatter plot có thể gợi ý quan hệ, không tự chứng minh nguyên nhân.
- **Hierarchical clustering và K-means:** phân cấp tạo cấu trúc cây qua các lần gộp; K-means cần số cụm cố định và dựa trên centroid.
- **Khoảng cách và luật ghép:** khoảng cách định nghĩa độ gần giữa quan sát; luật ghép quyết định khoảng cách giữa các cụm được tính/so sánh thế nào.
- **Giảm chiều và xóa tùy tiện biến:** giảm chiều nhằm giữ thông tin hữu ích trong biểu diễn gọn hơn; có thể mất thông tin và không bảo đảm mô hình chính xác hơn.

## 8. Câu hỏi ôn tập

### Câu 1

EDA có vai trò nào trước khi xây dựng mô hình?

A. Giúp hiểu dữ liệu, nhận diện vấn đề và kiểm tra giả định  
B. Tự động chứng minh mọi quan hệ quan sát được là nhân quả  
C. Thay thế hoàn toàn bước tiền xử lý dữ liệu  
D. Bảo đảm mô hình luôn đạt kết quả tốt  

**Đáp án:** A. **Giải thích:** EDA giúp hiểu dữ liệu và định hướng tiền xử lý, phân tích; các lựa chọn còn lại gán cho EDA những bảo đảm hoặc chức năng không có.

### Câu 2

Đúng hay sai: EDA là một triết lý tiếp cận dữ liệu, không chỉ là một tập kỹ thuật cố định.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** EDA tổ chức cách đặt câu hỏi, kiểm tra và diễn giải dữ liệu; đồ thị và thống kê là các công cụ phục vụ cách tiếp cận đó.

### Câu 3

Giả sử một nhóm quan sát có phân bố lệch và chứa một giá trị cực đoan. Số đo nào thường phù hợp hơn để mô tả trung tâm?

A. Variance  
B. Median  
C. Kurtosis  
D. Standard deviation  

**Đáp án:** B. **Giải thích:** Median ít bị kéo bởi giá trị cực đoan. Variance và standard deviation đo độ phân tán, còn kurtosis mô tả độ nhọn/phẳng.

### Câu 4

Với các giá trị 2, 4, 6, 8, median bằng bao nhiêu?

A. 4  
B. 6  
C. 5  
D. 20  

**Đáp án:** C. **Giải thích:** Có bốn giá trị đã sắp xếp; hai giá trị giữa là 4 và 6, trung bình của chúng bằng 5.

### Câu 5

(chọn nhiều) Những việc nào thuộc trọng tâm EDA?

A. Kiểm tra cấu trúc và ngoại lệ  
B. Khảo sát thống kê và trực quan hóa  
C. Phân cụm hoặc tìm điểm bất thường  
D. Bỏ qua toàn bộ điểm dữ liệu để chỉ xem một con số  

**Đáp án:** A, B, C. **Giải thích:** EDA xem cấu trúc, thống kê, đồ thị, phân cụm và bất thường. Chỉ nhìn một con số không đủ để hiểu dữ liệu.

### Câu 6

Đúng hay sai: Histogram thường dùng để xem phân bố của một biến số và có thể giúp nhận ra độ tập trung, độ phân tán hoặc độ lệch.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Histogram tóm tắt phân bố đơn biến; nó không biểu diễn trực tiếp quan hệ của hai biến.

### Câu 7

Giả sử một nhà phân tích muốn xem điểm số có xu hướng dịch chuyển theo thứ tự thời gian hay xuất hiện ngoại lệ. Biểu đồ nào phù hợp nhất?

A. Scatterplot matrix  
B. Contour plot  
C. Run sequence plot  
D. Histogram  

**Đáp án:** C. **Giải thích:** Run sequence plot đặt quan sát theo chuỗi thời gian hoặc thứ tự, giúp xem dịch chuyển vị trí, phương sai và ngoại lệ. Histogram bỏ mất thứ tự.

### Câu 8

Đúng hay sai: Trên scatter plot, các điểm tạo thành dạng sóng có thể biểu thị quan hệ phi tuyến.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Scatter plot cho thấy dạng quan hệ; một mẫu hình dạng sóng là phi tuyến, không phải đường thẳng.

### Câu 9

Điều gì làm cho gom cụm được xem là học không giám sát?

A. Luôn cần biến mục tiêu đã gán nhãn  
B. Không cần nhãn để xác định cách nhóm điểm  
C. Chỉ xử lý dữ liệu phân loại  
D. Không cần định nghĩa độ tương tự  

**Đáp án:** B. **Giải thích:** Gom cụm tìm cấu trúc nhóm mà không dựa trên nhãn đáp án. Tuy vậy, vẫn cần tiêu chí tương tự hoặc khoảng cách để xác định gần nhau.

### Câu 10

Kết quả điển hình của gom cụm phân cấp là gì?

A. Một histogram cho từng biến  
B. Một ma trận tương quan có nhãn mục tiêu  
C. Một đường hồi quy duy nhất  
D. Một dendrogram biểu diễn quan hệ phân cấp giữa các cụm  

**Đáp án:** D. **Giải thích:** Cách gộp từ nhỏ đến lớn tạo cấu trúc cây gọi là dendrogram. Các lựa chọn kia là dạng kết quả của công cụ khác.

### Câu 11

(chọn nhiều) Quy trình K-means thường gồm những việc nào?

A. Chọn số cụm và cách khởi tạo centroid  
B. Gán điểm vào centroid gần nhất  
C. Cập nhật centroid theo các điểm được gán  
D. Dùng nhãn đúng có sẵn làm điều kiện bắt buộc  

**Đáp án:** A, B, C. **Giải thích:** K-means cần số cụm, khởi tạo, gán điểm và cập nhật tâm. Nhãn có sẵn không phải điều kiện bắt buộc của phương pháp.

### Câu 12

Đúng hay sai: Khoảng cách Euclidean đo độ dài đường thẳng giữa hai điểm, còn Manhattan cộng độ dịch chuyển theo từng trục.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là khác biệt trực giác giữa hai độ đo: đường thẳng ngắn nhất so với đường đi theo trục vuông góc.

### Câu 13

Vì sao giảm chiều có thể hữu ích khi dữ liệu có nhiều đặc trưng?

A. Luôn làm mọi đặc trưng trở nên quan trọng ngang nhau  
B. Bảo đảm không mất thông tin và không còn nhiễu  
C. Có thể hỗ trợ trực quan hóa, nén và giảm đặc trưng dư thừa  
D. Thay thế việc hiểu dữ liệu và chọn mô hình  

**Đáp án:** C. **Giải thích:** Giảm chiều có thể đưa dữ liệu về 2 hoặc 3 chiều để quan sát, tiết kiệm biểu diễn và giảm nhiễu; nó không bảo đảm giữ nguyên mọi thông tin.

### Câu 14

Nêu hai lý do cần xem từng biến trước khi khảo sát mối liên hệ giữa các biến.

**Đáp án:** Kiểm tra từng biến giúp phát hiện giá trị thiếu, lỗi, ngoại lệ và hiểu phân bố riêng của biến. Sau đó ta có nền tảng để diễn giải quan hệ giữa các biến chính xác hơn.

### Câu 15

So sánh ngắn gọn vai trò của scatterplot matrix và contour plot.

**Đáp án:** Scatterplot matrix đặt nhiều scatter plot thành lưới để khảo sát từng cặp biến. Contour plot biểu diễn giá trị Z theo X và Y bằng các đường đồng mức trên mặt phẳng.

## 9. Tóm tắt kiến thức

- EDA là quy trình lặp đặt câu hỏi, khảo sát bằng thống kê và biểu đồ, rồi xem xét câu hỏi mới.
- Xem từng biến trước, sau đó mới nghiên cứu quan hệ; chú ý kiểu số và kiểu phân loại.
- Mean, median, mode mô tả trung tâm; variance và standard deviation mô tả độ phân tán.
- Histogram, box plot, run sequence plot và scatter plot trả lời những câu hỏi khác nhau về phân bố, nhóm, thứ tự và quan hệ.
- Gom cụm khám phá nhóm không cần nhãn; kết quả phụ thuộc khoảng cách, quy tắc ghép hoặc centroid.
- Giảm chiều có thể hỗ trợ trực quan hóa, nén và giảm nhiễu, nhưng cần cân nhắc thông tin bị mất.

## 10. Bài học tiếp theo

Tiếp tục với [Chọn biểu đồ theo mục tiêu](../05-truc-quan-hoa/01-chon-bieu-do-theo-muc-tieu.md) để luyện chọn cách trình bày phù hợp với câu hỏi phân tích.
