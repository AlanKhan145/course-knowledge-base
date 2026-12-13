---
id: "gda-share--07"
title: "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa thuật ngữ và vận dụng cách chọn, đọc biểu đồ cũng như phân biệt tương quan với nhân quả."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "truc-quan-hoa", "on-tap"]
objectives:
  - "Giải thích các thuật ngữ trực quan hóa cốt lõi của Module 1."
  - "So sánh các dạng biểu đồ và chọn dạng phù hợp với câu hỏi dữ liệu."
  - "Phân biệt tương quan với quan hệ nhân quả và nhận diện nguy cơ diễn giải sai."
  - "Vận dụng quy tắc 5 giây, bốn yếu tố McCandless và Trifecta để rà soát biểu đồ."
prerequisites:
  - "Chọn biểu đồ theo kiểu dữ liệu: năm mối quan hệ dữ liệu và cây quyết định"
assessment: true
---

# Ôn tập Module 1: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối các khái niệm về trực quan hóa, loại biểu đồ và cách đọc mối quan hệ dữ liệu. Bạn sẽ dùng chúng để chọn biểu đồ có mục đích, truyền đạt trung thực và tránh kết luận quá mức.

## 1. Tổng quan

Module 1 đi từ câu hỏi “trực quan hóa giúp ích gì?” đến quyết định “dùng dạng biểu đồ nào?”. Trực quan hóa chuyển dữ liệu thành biểu đồ, đồ thị hoặc bản đồ để người xem nhận ra xu hướng, điểm khác biệt và mối liên hệ nhanh hơn khi nhìn từng con số riêng lẻ.

Một biểu đồ tốt bắt đầu bằng câu hỏi thực tế và dữ liệu phù hợp. Sau đó, hình thức trình bày phải làm nổi bật điều dữ liệu thực sự cho thấy. Trong bài ôn này, bạn sẽ hệ thống lại các dạng biểu đồ cơ bản, năm kiểu quan hệ thường gặp, các câu hỏi kiểm tra chất lượng và giới hạn của kết luận. Hãy nhớ rằng biểu đồ hỗ trợ suy nghĩ và giao tiếp; nó không thay thế việc kiểm tra dữ liệu hay bối cảnh.

## 2. Mục tiêu học tập

- [ ] Giải thích được các thuật ngữ trực quan hóa trong Module 1.
- [ ] Chọn được biểu đồ phù hợp cho phân phối, thay đổi, xếp hạng, tỷ lệ và tương quan.
- [ ] Phân biệt tương quan và nhân quả trong một ví dụ cụ thể.
- [ ] Rà soát biểu đồ bằng quy tắc 5 giây, bốn yếu tố McCandless và Trifecta.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Truyền đạt insight bằng dữ liệu: trực quan hóa dữ liệu là gì và vì sao quan trọng](./01-truc-quan-hoa-du-lieu-la-gi-va-vi-sao-quan-trong.md) để nắm mục đích truyền đạt, và [Dấu hiệu (marks), kênh (channels) và thuộc tính tiền chú ý](./03-dau-hieu-kenh-va-thuoc-tinh-tien-chu-y.md) để hiểu cách hình ảnh mã hóa dữ liệu. Bạn cũng có thể xem lại [Bốn dạng biểu đồ nền tảng và những trực quan hóa gây hiểu nhầm](./04-bon-dang-bieu-do-nen-tang-va-hinh-anh-gay-hieu-nham.md), rồi đọc [Chọn biểu đồ theo kiểu dữ liệu: năm mối quan hệ dữ liệu và cây quyết định](./06-chon-bieu-do-theo-kieu-du-lieu-va-cay-quyet-dinh.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Câu hỏi và mục tiêu"] --> B["Dữ liệu và câu chuyện"]
 B --> C["Chọn biểu đồ"]
 C --> D["Dấu hiệu và kênh"]
 D --> E["Đọc xu hướng và quan hệ"]
 E --> F["Kiểm tra độ trung thực"]
 F --> G["Truyền đạt insight"]
```

Bắt đầu bằng mục tiêu: bạn muốn khán giả so sánh, theo dõi thay đổi hay hiểu phân phối? Kiểu dữ liệu và câu hỏi dẫn đến lựa chọn biểu đồ. Dấu hiệu như điểm, đường và hình cùng kênh như vị trí, màu sắc giúp thể hiện dữ liệu. Cuối cùng, kiểm tra biểu đồ có kể đúng điều dữ liệu hỗ trợ hay không.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Bar graph** (biểu đồ thanh/cột) | *"A data visualization that uses size to contrast and compare two or more values"* — hình ảnh dùng chiều dài hoặc chiều cao thanh để đối chiếu từ hai giá trị trở lên. | So sánh số đơn hàng giữa các cửa hàng. |
| **Channel** (kênh thị giác) | *"A visual aspect or variable that represents characteristics of the data in a visualization"* — thuộc tính thị giác mã hóa đặc điểm dữ liệu. | Vị trí biểu diễn thời gian; màu biểu diễn nhóm. |
| **Chart** (biểu đồ) | *"A graphical representation of data from a worksheet"* — cách biểu diễn dữ liệu từ bảng tính bằng hình ảnh. | Biểu đồ đường được tạo từ bảng doanh thu tháng. |
| **Cluster** (cụm) | *"A collection of data points on a data visualization with similar values"* — nhóm điểm dữ liệu có giá trị tương tự trên hình. | Một nhóm điểm tập trung ở vùng nhiệt độ và doanh số cao. |
| **Correlation** (tương quan) | *"The measure of the degree to which two variables change in relationship to each other"* — mức độ hai biến thay đổi có liên hệ với nhau. | Nhiệt độ và lượng kem bán ra cùng tăng có thể là tương quan. |
| **Causation** (quan hệ nhân quả) | *"When an action directly leads to an outcome, such as a cause-effect relationship"* — một tác động trực tiếp dẫn đến kết quả. | Sấm sét gây ra tiếng sét. |
| **Decision tree** (cây quyết định) | *"A tool that helps analysts make decisions about critical features of a visualization"* — công cụ dẫn dắt lựa chọn biểu đồ dựa trên các câu hỏi then chốt. | Hỏi dữ liệu có thay đổi theo thời gian để cân nhắc biểu đồ đường. |
| **Distribution graph** (biểu đồ phân bố) | *"A data visualization that displays the frequency of various outcomes in a sample"* — biểu đồ cho thấy tần suất các kết quả trong mẫu. | Xem số lần các khoảng điểm xuất hiện. |
| **Heat map** (bản đồ nhiệt) | *"A data visualization that uses color contrast to compare categories in a dataset"* — dùng sắc độ màu để so sánh danh mục hoặc giá trị. | Ma trận màu thể hiện mức hoạt động theo ngày và khung giờ. |
| **Histogram** (biểu đồ tần suất) | *"A data visualization that shows how often data values fall into certain ranges"* — cho biết giá trị rơi vào từng khoảng thường xuyên đến mức nào. | Phân bố chiều cao theo các khoảng chiều cao. |
| **Line graph** (biểu đồ đường) | *"A data visualization that uses one or more lines to display shifts or changes in data over time"* — dùng một hay nhiều đường để thể hiện thay đổi theo thời gian. | Theo dõi lượng truy cập qua các tuần. |
| **Map** (bản đồ) | *"A data visualization that organizes data geographically"* — tổ chức và hiển thị dữ liệu theo vị trí địa lý. | Tô màu các khu vực theo mức độ hạnh phúc khảo sát. |
| **Mark** (dấu hiệu) | *"A visual object in a data visualization such as a point, line, or shape"* — đối tượng hình ảnh cơ bản như điểm, đường hoặc hình. | Mỗi điểm trong biểu đồ phân tán đại diện một quan sát. |
| **Pie chart** (biểu đồ tròn) | *"A data visualization that uses segments of a circle to represent the proportions of each data category compared to the whole"* — chia hình tròn thành phần để thể hiện tỷ trọng từng nhóm trong tổng thể. | Tỷ lệ ngân sách dành cho từng hạng mục. |
| **Pre-attentive attributes** (thuộc tính tiền chú ý) | *"The elements of a data visualization that an audience recognizes automatically without conscious effort"* — đặc điểm thị giác người xem nhận ra nhanh, gần như tự động. | Một điểm màu nổi bật dễ được chú ý giữa các điểm xám. |
| **Ranking** (xếp hạng) | *"A system to position values of a dataset within a scale of achievement or status"* — đặt giá trị vào thứ tự trên một thang thành tích hoặc trạng thái. | Sắp các sản phẩm từ doanh thu cao xuống thấp. |
| **Relativity** (tính tương đối) | *"The process of considering observations in relation or proportion to something else"* — xem xét một quan sát trong quan hệ hoặc tỷ lệ với đối tượng khác. | Phần trăm từng khoản so với tổng chi tiêu. |
| **Scatterplot** (biểu đồ phân tán) | *"A data visualization that represents relationships between different variables with individual data points without a connecting line"* — dùng các điểm rời để thể hiện quan hệ giữa các biến. | Mỗi điểm thể hiện nhiệt độ và lượng kem bán trong một ngày. |
| **Story / Narrative** (câu chuyện / tường thuật) | *"The narrative of a data presentation that makes it meaningful and interesting"* — mạch diễn giải giúp phần trình bày dữ liệu có ý nghĩa và thu hút. | Nêu phát hiện, bằng chứng và điều người xem cần hiểu. |
| **Visual form** (hình thức trực quan) | *"The appearance of a data visualization that gives it structure and aesthetic appeal"* — diện mạo tạo cấu trúc và sức hấp dẫn thẩm mỹ cho hình ảnh dữ liệu. | Bố cục, cách dùng màu và kiểu biểu đồ. |
| **X-axis** (trục X) | *"The horizontal line of a graph usually placed at the bottom, which is often used to represent time scales and discrete categories"* — trục ngang, thường ở dưới, hay biểu diễn thời gian hoặc nhóm rời rạc. | Các tháng được đặt trên trục ngang. |
| **Y-axis** (trục Y) | *"The vertical line of a graph usually placed to the left, which is often used to represent frequencies and other numerical variables"* — trục dọc, thường ở bên trái, hay biểu diễn tần suất hoặc giá trị số. | Số đơn hàng được đặt trên trục dọc. |
| **Quy tắc 5 giây** | Một cách rà soát: trong khoảng 5 giây đầu người xem nhận ra họ đang xem gì; 5 giây tiếp theo họ hiểu kết luận chính. | Tiêu đề và nhãn rõ giúp nhận diện biểu đồ nhanh. |
| **Bốn yếu tố McCandless** | Thông tin, câu chuyện, mục tiêu và hình thức trực quan cần phối hợp để hình ảnh hữu ích, có ý nghĩa và dễ hiểu. | Biểu đồ chính xác nhưng thiếu mục tiêu có thể không giúp ra quyết định. |
| **Trifecta của Kaiser Fung** | Ba câu hỏi rà soát: câu hỏi thực tế là gì, dữ liệu nói lên điều gì, và hình ảnh đang nói gì. | Kiểm tra biểu đồ có trả lời đúng nhu cầu và phản ánh dữ liệu không. |

## 6. Ví dụ minh họa

**Tình huống 1: nhiệt độ và doanh số kem.** Giả sử hai biến cùng tăng trong những ngày nóng. Biểu đồ phân tán có thể cho thấy tương quan, vì mỗi điểm biểu diễn một cặp giá trị. Nhưng riêng hình dạng đám điểm không chứng minh nhiệt độ là nguyên nhân trực tiếp của doanh số. Có thể có yếu tố khác như mùa hoặc khuyến mãi; cần thêm thiết kế phân tích và bối cảnh. Loại đáp án “tương quan chứng minh nhân quả” vì nó khẳng định vượt quá điều biểu đồ thể hiện.

**Tình huống 2: chọn giữa histogram và biểu đồ cột.** Giả sử bạn muốn xem điểm kiểm tra tập trung ở khoảng nào. Histogram gom giá trị số liên tục vào các khoảng và biểu diễn tần suất; các cột thường liền nhau vì khoảng giá trị liên tục. Nếu câu hỏi là so sánh điểm trung bình giữa các lớp, biểu đồ cột theo danh mục lớp phù hợp hơn. Đừng chọn histogram chỉ vì dữ liệu đều có cột: mục tiêu phân tích mới quyết định.

**Tình huống 3: kiểm tra chất lượng biểu đồ bằng ba lớp câu hỏi.** Giả sử một biểu đồ màu cho thấy doanh thu theo khu vực. Trước hết hỏi mục tiêu thực tế là gì: so sánh khu vực hay phát hiện nơi cần hỗ trợ? Tiếp theo, xác minh dữ liệu nói gì và đơn vị đo nào được dùng. Cuối cùng, xem màu sắc và nhãn có khiến người xem hiểu đúng không. Không thể kết luận hình ảnh tốt chỉ vì bắt mắt; cả mục tiêu, dữ liệu và cách truyền tải phải ăn khớp.

## 7. Những lỗi thường gặp

- **Tương quan và nhân quả:** hai biến biến động cùng nhau không tự chứng minh biến này gây ra biến kia.
- **Histogram và biểu đồ cột:** histogram cho phân bố của giá trị số theo khoảng; biểu đồ cột thường so sánh các danh mục riêng biệt.
- **Biểu đồ tròn và biểu đồ thanh:** biểu đồ tròn hợp với tỷ trọng của các phần trong một tổng thể; thanh thường giúp so sánh chính xác nhiều giá trị hơn.
- **Biểu đồ đường và biểu đồ phân tán:** đường nhấn mạnh sự thay đổi theo thứ tự thời gian; phân tán thể hiện quan hệ giữa các biến bằng điểm rời, không nối đường.
- **Tương quan và cụm:** tương quan mô tả mối liên hệ giữa biến; cụm là tập hợp quan sát có giá trị gần nhau.
- **Dấu hiệu và kênh:** dấu hiệu là đối tượng được vẽ; kênh là thuộc tính dùng để mã hóa dữ liệu lên đối tượng đó.
- **Trục X và trục Y:** trục X thường ngang, trục Y thường dọc; luôn đọc nhãn và đơn vị thay vì đoán.
- **Biểu đồ rõ và biểu đồ gây hiểu nhầm:** trục bị cắt, tỷ lệ không nhất quán hoặc thiếu nhãn có thể phóng đại khác biệt. Biểu đồ cột thường cần đường nền phù hợp, thường là 0 khi so sánh độ dài cột.
- **Nhiều dữ liệu và nhiều thông tin hữu ích:** đưa quá nhiều chi tiết làm loãng thông điệp; giản lược quá mức lại khiến biểu đồ mơ hồ.

## 8. Câu hỏi ôn tập

### Câu 1

Bạn cần theo dõi lượng truy cập mỗi tuần để nhận ra xu hướng tăng giảm. Dạng biểu đồ nào phù hợp nhất?

A. Biểu đồ đường  
B. Biểu đồ tròn  
C. Histogram  
D. Bản đồ nhiệt  

**Đáp án:** A. **Giải thích:** Biểu đồ đường thể hiện thay đổi theo thời gian. Biểu đồ tròn biểu diễn tỷ trọng, histogram phân bố theo khoảng, còn bản đồ nhiệt dùng màu để so sánh nhiều ô hoặc danh mục.

### Câu 2

Bạn muốn xem tần suất điểm số rơi vào từng khoảng. Chọn dạng nào?

A. Biểu đồ đường  
B. Histogram  
C. Biểu đồ tròn  
D. Bản đồ  

**Đáp án:** B. **Giải thích:** Histogram cho biết giá trị xuất hiện trong từng khoảng với tần suất nào. Các dạng còn lại không được thiết kế chủ yếu để biểu diễn phân phối số theo khoảng.

### Câu 3

Một biểu đồ phân tán cho thấy số giờ quảng cáo và số lượt mua thường tăng cùng nhau. Kết luận nào hợp lý nhất?

A. Quảng cáo chắc chắn gây ra mọi lượt mua.  
B. Hai biến không có liên hệ vì chúng đều là số.  
C. Có thể có tương quan, nhưng cần thêm bằng chứng để kết luận nhân quả.  
D. Biểu đồ phân tán chỉ dùng để xếp hạng.  

**Đáp án:** C. **Giải thích:** Phân tán giúp quan sát mối liên hệ giữa biến, nhưng không tự chứng minh nguyên nhân. A khẳng định quá mức; B sai vì hai biến số có thể liên hệ; D nhầm mục đích biểu đồ.

### Câu 4

(Chọn nhiều) Những lựa chọn nào phù hợp khi biểu diễn tỷ trọng từng danh mục trong một tổng thể?

A. Biểu đồ tròn khi số phần dễ đọc và tổng thể có ý nghĩa  
B. Biểu đồ phân tán với điểm rời  
C. Biểu đồ thanh để so sánh các giá trị thành phần  
D. Histogram với khoảng số liên tục  

**Đáp án:** A, C. **Giải thích:** Biểu đồ tròn thể hiện phần so với tổng; biểu đồ thanh cũng có thể so sánh các thành phần. Biểu đồ phân tán thể hiện quan hệ biến và histogram thể hiện phân phối.

### Câu 5

Đúng hay sai: Hai biến cùng tăng theo thời gian đủ để chứng minh biến này gây ra biến kia.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cùng biến động chỉ cho thấy khả năng tương quan. Muốn kết luận nhân quả cần bằng chứng và xem xét yếu tố khác.

### Câu 6

Trong biểu đồ phân tán, mỗi điểm thường biểu diễn điều gì?

A. Một tiêu đề của biểu đồ  
B. Một cặp giá trị quan sát của các biến  
C. Một khoảng tần suất luôn liền nhau  
D. Một tỷ lệ so với tổng thể  

**Đáp án:** B. **Giải thích:** Mỗi điểm thường định vị một quan sát theo giá trị của hai biến. Khoảng tần suất thuộc histogram; tỷ trọng tổng thể thường là biểu đồ tròn.

### Câu 7

Câu nào mô tả đúng vai trò của dấu hiệu và kênh?

A. Dấu hiệu là dữ liệu thô; kênh là tiêu đề.  
B. Dấu hiệu chỉ có thể là hình tròn; kênh chỉ là màu.  
C. Dấu hiệu là đối tượng như điểm hoặc đường; kênh là thuộc tính thị giác mã hóa dữ liệu.  
D. Hai từ này cùng chỉ trục biểu đồ.  

**Đáp án:** C. **Giải thích:** Điểm, đường và hình là dấu hiệu; vị trí, kích thước hoặc màu là những kênh có thể biểu diễn thuộc tính dữ liệu. Các lựa chọn khác giới hạn hoặc nhầm khái niệm.

### Câu 8

Đúng hay sai: Bản đồ hữu ích khi dữ liệu cần được tổ chức theo vị trí địa lý.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bản đồ đặt dữ liệu vào ngữ cảnh không gian địa lý, giúp so sánh khu vực hoặc địa điểm.

### Câu 9

Bạn muốn so sánh doanh thu của nhiều cửa hàng và tên cửa hàng dài. Cách nào thường dễ đọc?

A. Biểu đồ tròn với một lát cho từng cửa hàng  
B. Biểu đồ thanh ngang, sắp theo giá trị nếu mục tiêu là xếp hạng  
C. Histogram theo khoảng tên cửa hàng  
D. Biểu đồ đường nối các cửa hàng theo thứ tự chữ cái  

**Đáp án:** B. **Giải thích:** Thanh ngang dành chỗ cho nhãn dài và hỗ trợ xếp hạng. Các lựa chọn khác không phù hợp với danh mục cần so sánh.

### Câu 10

Trong cách rà soát Trifecta của Kaiser Fung, bộ ba câu hỏi nào cần đặt ra?

A. Biểu đồ có đẹp không, có nhiều màu không, có nhiều nhãn không?  
B. Dữ liệu lấy từ đâu, ai nhập, nhập lúc nào?  
C. Câu hỏi thực tế là gì, dữ liệu nói gì, hình ảnh nói gì?  
D. Có thể chuyển mọi biểu đồ thành bản đồ không?  

**Đáp án:** C. **Giải thích:** Trifecta xem xét câu hỏi thực tế, thông tin dữ liệu cung cấp và thông điệp hình ảnh truyền tải. Các lựa chọn khác không phải bộ ba này.

### Câu 11

Một biểu đồ cột bắt đầu trục Y ở một giá trị lớn hơn 0 và khiến chênh lệch nhỏ trông rất lớn. Vấn đề chính là gì?

A. Biểu đồ đang dùng sai kênh thời gian.  
B. Cách đặt trục có thể gây hiểu nhầm về độ lớn chênh lệch.  
C. Biểu đồ cột không bao giờ được dùng cho danh mục.  
D. Dữ liệu đã trở thành dữ liệu thứ bậc.  

**Đáp án:** B. **Giải thích:** Cắt trục có thể phóng đại khác biệt thị giác trong biểu đồ dùng độ dài cột. Các lựa chọn còn lại không mô tả vấn đề này.

### Câu 12

Quy tắc 5 giây kỳ vọng người xem hiểu điều gì trong hai khoảng đầu?

A. Đầu tiên nhận ra mình đang xem gì, sau đó nắm kết luận chính.  
B. Đọc hết từng điểm dữ liệu, rồi kiểm tra mã nguồn.  
C. Nhớ toàn bộ số liệu, rồi tự tính lại trung bình.  
D. Đầu tiên chọn màu, sau đó thay đổi dữ liệu.  

**Đáp án:** A. **Giải thích:** Quy tắc nhấn mạnh nhận diện nội dung trong khoảng 5 giây đầu và hiểu kết luận trong khoảng tiếp theo. Những việc còn lại không phải mục tiêu của quy tắc.

### Câu 13

Nêu năm kiểu quan hệ dữ liệu thường dùng trong lựa chọn trực quan hóa.

**Đáp án:** Năm kiểu là thay đổi, phân cụm, tính tương đối, xếp hạng và tương quan. Mỗi kiểu gợi ý câu hỏi và dạng biểu đồ khác nhau.

### Câu 14

Một nhóm cần giải thích vì sao doanh số và nhiệt độ cùng tăng. Nêu một giới hạn của kết luận từ biểu đồ và một điều cần kiểm tra thêm.

**Đáp án:** Biểu đồ có thể cho thấy tương quan nhưng chưa chứng minh nhiệt độ gây tăng doanh số. Cần kiểm tra bối cảnh như mùa vụ, khuyến mãi hoặc yếu tố khác có thể ảnh hưởng cả hai.

### Câu 15

Kể tên bốn yếu tố McCandless và nêu ngắn gọn vai trò của chúng.

**Đáp án:** Bốn yếu tố là thông tin, câu chuyện, mục tiêu và hình thức trực quan. Chúng lần lượt bảo đảm dữ liệu phù hợp, có ý nghĩa, phục vụ chức năng rõ ràng và được trình bày dễ hiểu.

### Câu 16

Đúng hay sai: Nếu dữ liệu có nhiều điểm, bản đồ nhiệt đôi khi giúp thể hiện mức độ quan hệ mà không để các điểm chồng lấp quá nhiều.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Màu sắc trong bản đồ nhiệt có thể tóm lược giá trị trên các ô hoặc kết hợp biến, giúp giảm che khuất khi nhiều điểm dày đặc. Cần chọn thang màu và nhãn rõ để tránh diễn giải sai.

## 9. Tóm tắt kiến thức

- Trực quan hóa biến dữ liệu thành hình ảnh để giúp nhận ra mẫu, xu hướng và mối quan hệ.
- Chọn biểu đồ từ mục tiêu và kiểu dữ liệu: đường cho thay đổi theo thời gian, histogram cho phân phối, thanh cho so sánh, tròn cho tỷ trọng và phân tán cho quan hệ biến.
- Bản đồ tổ chức dữ liệu địa lý; bản đồ nhiệt dùng màu để so sánh nhiều giá trị hoặc danh mục.
- Dấu hiệu là đối tượng được vẽ; kênh là thuộc tính thị giác mã hóa dữ liệu.
- Tương quan mô tả mức độ hai biến thay đổi cùng liên hệ; nhân quả đòi hỏi bằng chứng rằng tác động dẫn đến kết quả.
- Quy tắc 5 giây, bốn yếu tố McCandless và Trifecta giúp kiểm tra độ rõ, mục tiêu và sự ăn khớp giữa dữ liệu với hình ảnh.
- Nhãn, tỷ lệ và trục phải trung thực; biểu đồ không rõ hoặc cắt trục thiếu cẩn trọng có thể làm người xem hiểu sai.

## 10. Bài học tiếp theo

Tiếp tục với [Yếu tố nghệ thuật trong trực quan hóa: đường nét, hình dạng, màu sắc, không gian và chuyển động](../02-thiet-ke-truc-quan-hoa-du-lieu/01-yeu-to-nghe-thuat-duong-net-hinh-dang-mau-sac-khong-gian-chuyen-dong.md) để tìm hiểu cách các yếu tố thị giác định hình cấu trúc và trải nghiệm đọc biểu đồ.
