---
id: "gda-process--09"
title: "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
description: "Ôn lại chất lượng dữ liệu, lấy mẫu và kiểm định để nhận diện khái niệm, đánh giá tình huống và chọn cách diễn giải phù hợp."
order: 9
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "lay-mau", "kiem-dinh"]
objectives:
  - "Giải thích các thuật ngữ cốt lõi về chất lượng và tính toàn vẹn dữ liệu."
  - "So sánh quần thể, mẫu, mức tin cậy, khoảng tin cậy và biên độ sai số."
  - "Nhận diện rủi ro từ dữ liệu thiếu, không nhất quán hoặc bị thao tác sai."
  - "Vận dụng kiến thức module để trả lời câu hỏi và tình huống lấy mẫu."
prerequisites:
  - "Kích thước mẫu, tỷ lệ phản hồi và công thức biên độ sai số"
assessment: true
---

# Ôn tập Module 1: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống hóa cách đánh giá chất lượng dữ liệu, chọn mẫu và hiểu kết quả kiểm định. Nắm rõ các khái niệm giúp tránh kết luận sai khi mẫu hoặc dữ liệu đầu vào không đại diện, thiếu thành phần hay không đáng tin cậy.

## 1. Tổng quan

Module 1 đi từ tính toàn vẹn dữ liệu đến cách xử lý dữ liệu không đủ, chọn mẫu, đọc mức tin cậy và biên độ sai số. Phần cuối giới thiệu kiểm định giả thuyết, năng lực thống kê, dữ liệu mở và một số định dạng phổ biến. Các ý này liên kết với nhau: kết luận chỉ đáng tin khi dữ liệu phù hợp, quy trình không làm sai lệch dữ liệu và mẫu được chọn có chủ đích.

Bài ôn tập giúp bạn nhớ chính xác thuật ngữ, phân biệt những cặp dễ nhầm và tự kiểm tra qua câu hỏi. Khi gặp một con số từ mẫu, hãy luôn hỏi: mẫu đại diện cho ai, dữ liệu có đầy đủ và nhất quán không, và độ không chắc chắn được biểu diễn ra sao?

## 2. Mục tiêu học tập

- [ ] Giải thích các thành phần của tính toàn vẹn dữ liệu và những rủi ro có thể làm suy giảm nó.
- [ ] Phân biệt quần thể, mẫu, lấy mẫu ngẫu nhiên, mức tin cậy, khoảng tin cậy và biên độ sai số.
- [ ] Chọn hướng xử lý phù hợp khi dữ liệu thiếu, không hợp lệ hoặc không nhất quán.
- [ ] Diễn giải vai trò của kiểm định giả thuyết và năng lực thống kê trong một thử nghiệm.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Làm sạch dữ liệu và tính toàn vẹn của dữ liệu](./01-lam-sach-du-lieu-va-tinh-toan-ven.md), [Quần thể, mẫu và lấy mẫu ngẫu nhiên](./04-quan-the-mau-va-lay-mau-ngau-nhien.md), [Năng lực thống kê và kiểm định giả thuyết](./06-nang-luc-thong-ke-va-kiem-dinh-gia-thuyet.md), cùng [Kích thước mẫu, tỷ lệ phản hồi và công thức biên độ sai số](./08-kich-thuoc-mau-va-cong-thuc-bien-do-sai-so.md). Những bài này lần lượt cung cấp nền tảng về chất lượng dữ liệu, cách chọn nhóm khảo sát, cách đánh giá thử nghiệm và cách xác định nhu cầu mẫu.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Mục tiêu phân tích"] --> B["Kiểm tra dữ liệu"]
B --> C["Tính toàn vẹn"]
C --> D["Xử lý dữ liệu thiếu"]
D --> E["Quần thể và mẫu"]
E --> F["Lấy mẫu phù hợp"]
F --> G["Kích thước mẫu"]
G --> H["Mức tin cậy và sai số"]
H --> I["Kiểm định giả thuyết"]
I --> J["Kết luận có căn cứ"]
```

Mục tiêu phân tích xác định dữ liệu nào cần có và liệu dữ liệu sẵn có có đáp ứng được hay không. Kiểm tra tính toàn vẹn trước khi phân tích giúp phát hiện thiếu sót, khác biệt định dạng hoặc thay đổi ngoài dự kiến. Nếu không thể thu thập toàn bộ quần thể, mẫu cần được chọn để phản ánh nhóm cần nghiên cứu. Kích thước mẫu, mức tin cậy và biên độ sai số mô tả các khía cạnh khác nhau của độ chắc chắn. Cuối cùng, kiểm định giả thuyết giúp đánh giá liệu kết quả thử nghiệm có ý nghĩa hay có thể chỉ xuất hiện do ngẫu nhiên.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Accuracy** (độ chính xác) | *“The degree to which the data conforms to the actual entity being measured or described”* — mức dữ liệu khớp với đối tượng thực tế được đo lường hoặc mô tả. | Tuổi ghi trong hồ sơ khớp với tuổi khách hàng cung cấp. |
| **Completeness** (tính đầy đủ) | *“The degree to which the data contains all desired components or measures”* — mức dữ liệu có đủ các thành phần hoặc phép đo mong muốn. | Bảng khảo sát có đủ các trường cần cho phân tích. |
| **Confidence interval** (khoảng tin cậy) | *“A range of values that conveys how likely a statistical estimate reflects the population”* — một khoảng giá trị thể hiện mức độ ước lượng thống kê có thể phản ánh quần thể. | Ước lượng từ mẫu được trình bày cùng một khoảng giá trị hợp lý. |
| **Confidence level** (mức tin cậy) | *“The probability that a sample size accurately reflects the greater population”* — xác suất được gắn với quy trình lấy mẫu để biểu thị mức độ tin cậy khi suy rộng kết quả từ mẫu ra quần thể. | Mức tin cậy là một thông số đặt trước khi tính mẫu. |
| **Consistency** (tính nhất quán) | *“The degree to which data is repeatable from different points of entry or collection”* — mức dữ liệu có thể lặp lại đồng nhất qua các điểm nhập hoặc thu thập khác nhau. | Cùng một mã khách hàng không có hai cách ghi khác nhau. |
| **Cross-field validation** (kiểm tra chéo các trường) | *“A process that ensures certain conditions for multiple data fields are satisfied”* — quy trình bảo đảm các điều kiện nhất định giữa nhiều trường dữ liệu được thỏa mãn. | Ngày kết thúc phải bằng hoặc sau ngày bắt đầu. |
| **Data constraints** (ràng buộc dữ liệu) | *“The criteria that determine whether a piece of a data is clean and valid”* — tiêu chí xác định một giá trị dữ liệu có sạch và hợp lệ hay không. | Trường số lượng chỉ nhận giá trị theo quy tắc đã định. |
| **Data integrity** (tính toàn vẹn dữ liệu) | *“The accuracy, completeness, consistency, and trustworthiness of data throughout its life cycle”* — độ chính xác, đầy đủ, nhất quán và đáng tin cậy của dữ liệu trong suốt vòng đời. | Dữ liệu vẫn đáng tin sau khi sao chép và chuyển hệ thống. |
| **Data manipulation** (thao tác dữ liệu) | *“The process of changing data to make it more organized and easier to read”* — quá trình thay đổi dữ liệu để tổ chức tốt hơn và dễ đọc hơn. | Chuẩn hóa cách viết ngày trước khi phân tích. |
| **Data range** (khoảng giá trị) | *“Numerical values that fall between predefined maximum and minimum values”* — các giá trị số nằm giữa giới hạn tối thiểu và tối đa đã xác định trước. | Tuổi phải nằm trong khoảng hợp lệ được quy định. |
| **Data replication** (sao chép dữ liệu) | *“The process of storing data in multiple locations”* — quá trình lưu trữ dữ liệu ở nhiều vị trí. | Một tập dữ liệu được lưu ở hệ thống chính và bản sao dự phòng. |
| **DATEDIF** (hàm tính chênh lệch ngày tháng) | *“A spreadsheet function that calculates the number of days, months, or years between two dates”* — hàm bảng tính tính số ngày, tháng hoặc năm giữa hai ngày. | Dùng để tính thời gian từ ngày bắt đầu đến ngày kết thúc. |
| **Estimated response rate** (tỷ lệ phản hồi ước tính) | *“The average number of people who typically complete a survey”* — theo định nghĩa tài liệu khóa học, số người trung bình thường hoàn tất một khảo sát; khi lập kế hoạch khảo sát, tỷ lệ phản hồi thường được biểu diễn dưới dạng tỷ lệ/phần trăm người hoàn tất trên số người được mời. | Dùng để ước tính số lời mời cần gửi để đạt số phản hồi mong muốn. |
| **Hypothesis testing** (kiểm định giả thuyết) | *“A process to determine if a survey or experiment has meaningful results”* — quy trình xác định khảo sát hoặc thử nghiệm có kết quả đáng kể hay không. | So sánh kết quả nhóm dùng và không dùng một tính năng. |
| **Mandatory** (bắt buộc) | *“A data value that cannot be left blank or empty”* — giá trị dữ liệu không được để trống. | Mã giao dịch là trường bắt buộc. |
| **Margin of error** (biên độ sai số) | *“The maximum amount that the sample results are expected to differ from those of the actual population”* — mức chênh lệch tối đa mà kết quả mẫu được kỳ vọng có thể khác kết quả của quần thể thực tế. | Biên độ nhỏ hơn thường đòi hỏi mẫu lớn hơn. |
| **Random sampling** (lấy mẫu ngẫu nhiên) | *“A way of selecting a sample from a population so that every possible type of the sample has an equal chance of being chosen”* — cách chọn mẫu sao cho mỗi thành viên trong quần thể có cơ hội như nhau được chọn; cách chọn cần thực hiện ngẫu nhiên, không ưu tiên nhóm cụ thể. | Chọn người từ danh sách bằng quy trình ngẫu nhiên. |
| **Regular expression (RegEx)** (biểu thức chính quy) | *“A rule that says the values in a table must match a prescribed pattern”* — quy tắc yêu cầu giá trị trong bảng khớp một mẫu đã định. | Mã bưu chính phải theo mẫu định dạng đã quy ước. |

> [!NOTE] Hiệu chỉnh
> Confidence level mô tả mức tin cậy của phương pháp suy luận lặp lại, không phải xác suất một mẫu đơn lẻ phản ánh chính xác quần thể. Random sampling chuẩn thường cho mỗi thành viên cơ hội được chọn như nhau; “mọi loại mẫu” có xác suất ngang nhau không phải mô tả chính xác trong mọi thiết kế.

## 6. Ví dụ minh họa

**Chuẩn hóa ngày tháng.** Giả sử dữ liệu bán hàng đến từ các quốc gia dùng định dạng ngày khác nhau. Trước tiên, xác định định dạng chuẩn và quy tắc chuyển đổi, sau đó kiểm tra các ngày có thể bị hiểu nhầm trước khi gộp bảng. Giữ nguyên định dạng (A) duy trì sự không nhất quán; xóa ngày lạ (B) làm mất dữ liệu; sắp xếp theo quốc gia (C) không giải quyết vấn đề định dạng. Chuyển mọi ngày về cùng một định dạng (D) là lựa chọn phù hợp, miễn việc chuyển đổi được xác minh.

**Phân biệt quần thể và mẫu.** Giả sử cần ước lượng tỷ lệ học sinh sở hữu máy tính xách tay trong một thành phố, nhưng không thể khảo sát từng học sinh. Nhóm học sinh được chọn để khảo sát là mẫu; tất cả học sinh thuộc phạm vi nghiên cứu là quần thể. Phương án nói về ý nghĩa thống kê, biên độ sai số hoặc mức tin cậy mô tả đặc tính khác của phân tích, không gọi tên việc dùng một nhóm đại diện.

**Nhận diện trùng lặp.** Trong bảng khách hàng, hai dòng cùng tên Ronnie Mazlan và cùng CustID 10351 xuất hiện ở dòng 2 và dòng 7. So sánh nhiều trường cho thấy đây nhiều khả năng là một bản ghi trùng, không phải dữ liệu thiếu, lỗi hệ thống hay virus. Trước khi xóa, nhà phân tích nên xác minh quy tắc định danh và giữ lại một bản ghi đúng.

## 7. Những lỗi thường gặp

- **Accuracy** và **completeness**: giá trị có thể chính xác nhưng bảng vẫn thiếu nhiều trường; ngược lại, bảng đủ trường nhưng chứa giá trị sai.
- **Consistency** và **accuracy**: các bản ghi có thể nhất quán với nhau nhưng cùng sai so với thực tế.
- **Confidence level** và **confidence interval**: một bên là mức tin cậy của phương pháp; bên kia là khoảng giá trị được tính từ dữ liệu.
- **Margin of error** và **confidence interval**: biên độ sai số là độ rộng sai lệch cho phép quanh ước lượng; khoảng tin cậy là khoảng giá trị tạo bởi ước lượng và biên độ đó.
- **Population** và **sample**: quần thể là nhóm mục tiêu đầy đủ; mẫu là phần được quan sát để rút ra kết luận về nhóm ấy.
- **Random sampling** và mẫu đại diện: chọn ngẫu nhiên giúp giảm thiên lệch, nhưng không tự bảo đảm mẫu luôn đại diện hoàn hảo.
- **Data replication** và **data transfer**: sao chép lưu dữ liệu ở nhiều vị trí; chuyển dữ liệu đưa dữ liệu từ thiết bị hoặc bộ nhớ này sang nơi khác. Cả hai có thể gây thiếu hoặc không đồng bộ nếu xảy ra lỗi.
- **Hypothesis testing** và **statistical power**: kiểm định là quy trình đánh giá giả thuyết; năng lực thống kê là khả năng phát hiện hiệu ứng thực sự khi hiệu ứng tồn tại.

## 8. Câu hỏi ôn tập

### Câu 1

Điền vào chỗ trống: _____ bao gồm độ chính xác, tính đầy đủ, nhất quán và độ tin cậy của dữ liệu trong suốt vòng đời.

A. Chuyển dữ liệu  
B. Tính toàn vẹn dữ liệu  
C. Thao tác dữ liệu  
D. Sao chép dữ liệu  

**Đáp án:** B. **Giải thích:** Tính toàn vẹn dữ liệu bao gồm các thuộc tính nêu trong câu. A là đưa dữ liệu sang nơi khác, C là thay đổi dữ liệu, D là lưu ở nhiều vị trí.

### Câu 2

Quy trình nào được dùng để sắp xếp dữ liệu có tổ chức và dễ đọc hơn?

A. Đồng nhất dữ liệu  
B. Chuyển dữ liệu  
C. Thao tác dữ liệu  
D. Sao chép dữ liệu  

**Đáp án:** C. **Giải thích:** Thao tác dữ liệu bao gồm thay đổi dữ liệu để dễ tổ chức và đọc. A có thể là một thao tác cụ thể nhưng không phải thuật ngữ tổng quát ở đây; B chuyển nơi lưu; D tạo bản lưu ở nhiều nơi.

### Câu 3

Trước khi phân tích dữ liệu thu thập từ các quốc gia có định dạng ngày tháng khác nhau, hành động nào cải thiện tính toàn vẹn dữ liệu?

A. Giữ nguyên mọi định dạng  
B. Loại bỏ ngày tháng không quen thuộc  
C. Sắp xếp dữ liệu theo quốc gia  
D. Chuyển tất cả ngày tháng về cùng một định dạng  

**Đáp án:** D. **Giải thích:** Chuẩn hóa định dạng giúp so sánh và diễn giải nhất quán. A giữ nguyên khác biệt, B làm mất dữ liệu, C chỉ sắp xếp mà không chuẩn hóa.

### Câu 4

Trong bảng sau, vấn đề dữ liệu phổ biến nào xuất hiện ở dòng 2 và dòng 7?

| First | Last | CustID |
|---|---|---|
| Douglas | Pool | 10794 |
| Ronnie | Mazlan | 10351 |
| Tonya | Butcher | 10990 |
| Yanni | Morningside | 10184 |
| Eliza | Fe | 10212 |
| Travis | Tatien | 10746 |
| Ronnie | Mazlan | 10351 |

A. Thiếu dữ liệu  
B. Lỗi hệ thống  
C. Virus dữ liệu  
D. Dữ liệu trùng lặp  

**Đáp án:** D. **Giải thích:** Tên và mã khách hàng ở dòng 2 và 7 trùng nhau. Bảng không thể hiện trường bị bỏ trống, lỗi hệ thống hay virus.

### Câu 5

Một nhóm nghiên cứu không thể khảo sát tất cả học sinh trung học cơ sở trong thành phố nên chọn một nhóm đủ đại diện để khảo sát. Đây là khái niệm nào?

A. Ý nghĩa thống kê  
B. Biên độ sai số  
C. Mức tin cậy  
D. Sử dụng mẫu  

**Đáp án:** D. **Giải thích:** Nhóm được chọn là mẫu, còn toàn bộ học sinh trong phạm vi nghiên cứu là quần thể. Các phương án A, B, C là những khái niệm khác về đánh giá kết quả.

### Câu 6

Điền vào chỗ trống: Lấy mẫu _____ xảy ra khi một số thành viên trong quần thể bị đại diện quá mức hoặc thiếu đại diện.

A. Ngẫu nhiên  
B. Trùng lặp  
C. Thiên lệch  
D. Toàn vẹn  

**Đáp án:** C. **Giải thích:** Đây là mô tả của thiên lệch mẫu. A là phương pháp chọn mẫu; B là dữ liệu lặp; D là chất lượng dữ liệu trong vòng đời.

### Câu 7

Khi chưa có thông tin về tỷ lệ của đặc điểm cần đo để tính biên độ sai số, giá trị p thường được giả định là bao nhiêu?

A. 0  
B. 0,5  
C. 1  
D. Giá trị bất kỳ tùy ý  

**Đáp án:** B. **Giải thích:** Trong công thức được nêu ở module, p thường đặt bằng 0,5 khi chưa biết tỷ lệ để có ước lượng thận trọng. A và C là hai đầu mút; D không tuân theo quy ước này.

### Câu 8

Đúng hay sai: Tăng kích thước mẫu thường làm tăng chi phí, nhưng có thể giúp giảm biên độ sai số.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với các yếu tố khác giữ nguyên, mẫu lớn hơn thường giảm sai số lấy mẫu nhưng cần nhiều nguồn lực hơn. B sai vì phủ nhận cả hai xu hướng thường gặp.

### Câu 9

Một thử nghiệm về món mới bị ảnh hưởng bởi khuyến mãi khác và công trình xây dựng gần một số địa điểm. Nhà phân tích nên làm gì để kết quả phản ánh tốt hơn tác động của món mới?

A. Bỏ qua các khác biệt giữa địa điểm  
B. Ghi nhận và kiểm soát các yếu tố gây nhiễu trong thiết kế hoặc phân tích  
C. Chỉ chọn địa điểm có doanh số cao  
D. Thay kết quả thử nghiệm bằng dự đoán  

**Đáp án:** B. **Giải thích:** Cần xem xét các yếu tố ngoài món mới có thể ảnh hưởng kết quả. A bỏ qua nhiễu; C tạo thiên lệch chọn mẫu; D không đánh giá dữ liệu thực nghiệm.

### Câu 10

Thuật ngữ nào chỉ một quy trình dùng thống kê để đánh giá giả thuyết về quần thể dựa trên mẫu thử nghiệm?

A. Kiểm định giả thuyết  
B. Sao chép dữ liệu  
C. Ràng buộc dữ liệu  
D. Tính đầy đủ  

**Đáp án:** A. **Giải thích:** Kiểm định giả thuyết đánh giá kết quả khảo sát hoặc thử nghiệm bằng thống kê. B liên quan vị trí lưu trữ; C là tiêu chí hợp lệ; D là mức có đủ thành phần dữ liệu.

### Câu 11

Đúng hay sai: Chọn mẫu ngẫu nhiên bảo đảm chắc chắn mọi mẫu thu được sẽ đại diện hoàn hảo cho quần thể.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lấy mẫu ngẫu nhiên giúp giảm thiên lệch chọn mẫu, nhưng kết quả vẫn có biến thiên và không bảo đảm đại diện hoàn hảo trong mọi lần chọn.

### Câu 12

Một bảng có đủ mọi trường cần thiết, nhưng một số giá trị không khớp với đối tượng thực tế được mô tả. Thuộc tính nào cần cải thiện trực tiếp nhất?

A. Tính đầy đủ  
B. Tính nhất quán  
C. Độ chính xác  
D. Sao chép dữ liệu  

**Đáp án:** C. **Giải thích:** Độ chính xác đo mức dữ liệu khớp với thực tế. A nói về thành phần mong muốn đã có đủ chưa; B nói về tính lặp lại đồng nhất; D là cách lưu dữ liệu.

### Câu 13

Nêu ngắn gọn khác biệt giữa khoảng tin cậy và mức tin cậy.

**Đáp án:** Mức tin cậy mô tả mức độ tin cậy của phương pháp suy luận khi áp dụng lặp lại. Khoảng tin cậy là khoảng giá trị được tính để biểu diễn phạm vi hợp lý của ước lượng quần thể.

### Câu 14

Một tập dữ liệu được sao chép ở hai thời điểm khác nhau và hai bản không đồng bộ. Nêu một rủi ro đối với phân tích.

**Đáp án:** Những người dùng hai bản khác nhau có thể tính toán trên dữ liệu không nhất quán, dẫn đến kết luận không giống nhau hoặc sai lệch.

### Câu 15

Nêu một lý do cần kiểm tra tính toàn vẹn trước khi phân tích.

**Đáp án:** Dữ liệu ban đầu sai hoặc thiếu có thể làm kết quả phân tích sai lệch dù các phép tính sau đó được thực hiện chính xác.

## 9. Tóm tắt kiến thức

- Tính toàn vẹn bao gồm độ chính xác, đầy đủ, nhất quán và đáng tin cậy trong suốt vòng đời dữ liệu.
- Sao chép, chuyển và thao tác dữ liệu có thể tạo ra mất mát, lỗi hoặc khác biệt giữa các bản.
- Quần thể là nhóm mục tiêu đầy đủ; mẫu là phần được chọn để tìm hiểu nhóm đó.
- Lấy mẫu ngẫu nhiên giúp giảm thiên lệch, nhưng chất lượng mẫu vẫn cần được đánh giá theo mục tiêu.
- Mức tin cậy, khoảng tin cậy và biên độ sai số liên quan nhưng không đồng nghĩa.
- Kiểm định giả thuyết đánh giá kết quả khảo sát hoặc thử nghiệm; các yếu tố gây nhiễu cần được nhận diện.
- Khi dữ liệu không đủ hoặc không hợp lệ, cần giới hạn kết luận, tìm dữ liệu phù hợp hơn hoặc điều chỉnh mục tiêu với các bên liên quan.

## 10. Bài học tiếp theo

Tiếp tục với [Vì sao phải làm sạch dữ liệu: dữ liệu bẩn, dữ liệu sạch và ai làm sạch](../02-lam-sach-du-lieu-trong-bang-tinh/01-vi-sao-phai-lam-sach-du-lieu.md), nơi khóa học chuyển trọng tâm sang công việc làm sạch dữ liệu trong bảng tính.
