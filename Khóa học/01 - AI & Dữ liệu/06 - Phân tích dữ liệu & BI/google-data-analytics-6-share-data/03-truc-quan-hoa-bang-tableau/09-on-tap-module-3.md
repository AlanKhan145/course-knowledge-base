---
id: "gda-share--23"
title: "Ôn tập Module 3: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa thuật ngữ Tableau và vận dụng các công cụ, biểu đồ cùng nguyên tắc thiết kế qua câu hỏi ôn tập."
order: 9
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "tableau", "truc-quan-hoa"]
objectives:
  - "Giải thích các thuật ngữ biểu đồ và bảng màu thường gặp trong Tableau."
  - "Phân biệt trực quan tĩnh với trực quan tương tác và nhận diện công cụ thao tác trên biểu đồ."
  - "Vận dụng nguyên tắc thiết kế để chọn biểu đồ và cải thiện khả năng tiếp cận."
  - "Trả lời câu hỏi tình huống về lọc, chọn điểm dữ liệu và chia sẻ trực quan hóa."
prerequisites:
  - "Kết nối nhiều nguồn dữ liệu trong Tableau (tùy chọn)"
assessment: true
---

# Ôn tập Module 3: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại các kiểu biểu đồ, công cụ thao tác và nguyên tắc thiết kế đã gặp khi làm việc với Tableau. Bạn sẽ dùng chúng để chọn cách thể hiện phù hợp, tránh lỗi trình bày và tự kiểm tra mức độ hiểu bài.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module 3 đưa bạn từ việc nhận diện các dạng biểu đồ đến tạo trực quan hóa trong Tableau Public. Bạn đã kết nối dữ liệu, đưa trường vào các kệ như Rows, Columns, Marks và Filters, rồi tùy chỉnh màu, nhãn, kích thước và tiêu đề. Các bài thực hành dùng bản đồ điểm hạnh phúc, dữ liệu phát thải CO₂, biểu đồ phân tán, đường xu hướng và bảng điều khiển.

Phần thiết kế nhấn mạnh thông điệp cần rõ trong khoảng năm giây, màu sắc có ý nghĩa, lượng chi tiết vừa đủ và biểu đồ không gây hiểu lầm. Bài ôn này giúp bạn nối các thao tác trong Tableau với mục đích phân tích: ví dụ, khi nào dùng biểu đồ đường, vì sao cần bộ lọc, hoặc cách chọn một nhóm điểm trên bản đồ. Hãy thử tự trả lời câu hỏi trước khi xem đáp án.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích và minh họa các thuật ngữ biểu đồ trong bảng thuật ngữ.
- [ ] Phân biệt công cụ Lasso, Pan và bộ lọc trong Tableau.
- [ ] Chọn kiểu biểu đồ và cách mã hóa màu phù hợp với câu hỏi dữ liệu.
- [ ] Đánh giá trực quan hóa theo tính rõ ràng, nhất quán, khả năng tiếp cận và độ trung thực.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Bạn có thể xem lại [Các loại biểu đồ trong bảng tính và trong Tableau](./02-cac-loai-bieu-do-trong-bang-tinh-va-tableau.md) để ôn mục đích từng kiểu biểu đồ. [Quy tắc 5 giây và bảng màu phân kỳ trong Tableau](./05-quy-tac-5-giay-va-bang-mau-phan-ky-trong-tableau.md) giúp củng cố lựa chọn màu, còn [Nguyên tắc thiết kế và các lỗi cần tránh khi trực quan hóa dữ liệu](./06-nguyen-tac-thiet-ke-va-loi-can-tranh-khi-truc-quan-hoa.md) nhắc lại cách giảm yếu tố gây nhiễu và tránh gây hiểu lầm. Nếu cần xem lại thao tác kết nối dữ liệu, mở [Kết nối nhiều nguồn dữ liệu trong Tableau (tùy chọn)](./08-ket-noi-nhieu-nguon-du-lieu-trong-tableau.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Câu hỏi phân tích"] --> B["Chọn kiểu biểu đồ"]
B --> C["Đưa trường vào kệ Tableau"]
C --> D["Màu nhãn kích thước"]
C --> E["Bộ lọc và chọn điểm"]
D --> F["Kiểm tra rõ ràng và tiếp cận"]
E --> G["Trực quan tương tác"]
F --> H["Chia sẻ và bảng điều khiển"]
G --> H
```

Bắt đầu bằng câu hỏi cần trả lời, chẳng hạn xu hướng thay đổi theo thời gian hay khác biệt giữa các địa điểm. Chọn biểu đồ tương ứng rồi ánh xạ dữ liệu vào các kệ và thuộc tính trực quan trong Tableau. Bộ lọc thu hẹp dữ liệu đang xem; các công cụ chọn điểm và Pan giúp thao tác với vùng hiển thị. Cuối cùng, kiểm tra màu, nhãn và độ rõ trước khi chia sẻ.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Area chart** (biểu đồ diện tích) | *"A data visualization that uses individual data points for a changing variable connected by a continuous line with a filled in area underneath"* — Các điểm của biến thay đổi nối bằng đường liên tục, phần bên dưới được tô. | Theo dõi lưu lượng qua thời gian với vùng tô bên dưới đường. |
| **Box plot** (biểu đồ hộp) | *"A data visualization that displays the distribution of values along an x-axis"* — Hiển thị phân phối các giá trị dọc theo trục x. | So sánh phân phối điểm số giữa các nhóm. |
| **Bubble chart** (biểu đồ bong bóng) | *"A data visualization that displays individual data points as bubbles, comparing numeric values by their relative size"* — Dùng bong bóng làm điểm dữ liệu, so sánh số qua kích thước tương đối. | Các bong bóng lớn nhỏ biểu thị quy mô từng danh mục. |
| **Bullet graph** (biểu đồ bullet) | *"A data visualization that displays data as a horizontal bar chart moving toward a desired value"* — Dùng thanh ngang thể hiện tiến độ hướng tới giá trị mong muốn. | Đặt kết quả hiện tại cạnh mục tiêu. |
| **Circle view** (trực quan dạng vòng tròn) | *"A data visualization that shows comparative strength in data"* — Dùng để thể hiện mức độ tương đối giữa các dữ liệu. | So sánh độ mạnh của các nhóm qua dấu tròn. |
| **Column chart** (biểu đồ cột đứng) | *"A data visualization that uses individual data points for a changing variable, represented as vertical columns"* — Biểu diễn các điểm của biến thay đổi bằng cột đứng. | So sánh doanh số giữa các cửa hàng. |
| **Combo chart** (biểu đồ kết hợp) | *"A data visualization that combines more than one visualization type"* — Kết hợp nhiều kiểu trực quan trong một biểu đồ. | Kết hợp cột doanh số với đường xu hướng. |
| **Density map** (bản đồ mật độ) | *"A data visualization that represents concentrations, with color representing the number or frequency of data points in a given area on a map"* — Thể hiện nơi dữ liệu tập trung; màu biểu thị số lượng hoặc tần suất điểm trong vùng bản đồ. | Màu đậm hơn cho khu vực có nhiều lượt truy cập hơn. |
| **Distribution graph** (biểu đồ phân phối) | *"A data visualization that displays the frequency of various outcomes in a sample"* — Hiển thị tần suất của các kết quả khác nhau trong một mẫu. | Xem số lần xuất hiện của từng khoảng điểm. |
| **Diverging color palette** (bảng màu phân kỳ) | *"A color theme that displays two ranges of data values using two different hues, with color intensity representing the magnitude of the values"* — Dùng hai sắc thái cho hai dải giá trị; cường độ màu biểu thị độ lớn. | Hai màu tách biệt biểu thị thấp và cao quanh điểm giữa. |
| **Donut chart** (biểu đồ vành khuyên) | *"A data visualization where segments of a ring represent data values adding up to a whole"* — Các phần của vòng biểu thị giá trị cấu thành một tổng thể. | Các phần doanh thu cộng thành tổng doanh thu. |
| **Filled map** (bản đồ tô vùng) | *"A data visualization that colors areas in a map based on measurements or dimensions"* — Tô màu các khu vực bản đồ theo số đo hoặc chiều dữ liệu. | Tô bang theo một chỉ số kinh doanh. |
| **Gantt chart** (biểu đồ Gantt) | *"A data visualization that displays the duration of events or activities on a timeline"* — Hiển thị thời lượng sự kiện hoặc hoạt động trên dòng thời gian. | Thể hiện khoảng thời gian của các hoạt động. |
| **Gauge chart** (biểu đồ đồng hồ đo) | *"A data visualization that shows a single result within a progressive range of values"* — Cho thấy một kết quả trong một dải giá trị tăng dần. | Đặt một chỉ số hiện tại trên thang mức. |
| **Highlight table** (bảng tô nổi bật) | *"A data visualization that uses conditional formatting and color on a table"* — Dùng định dạng có điều kiện và màu trên bảng. | Tô màu ô theo giá trị để phát hiện vùng cao thấp. |
| **Packed bubble chart** (biểu đồ bong bóng đóng cụm) | *"A data visualization that displays data in clustered circles"* — Hiển thị dữ liệu thành các hình tròn được nhóm sát nhau. | Các vòng tròn trong cụm biểu diễn các danh mục. |
| **Symbol map** (bản đồ ký hiệu) | *"A data visualization that displays a mark over a given longitude and latitude"* — Đặt một dấu tại kinh độ và vĩ độ xác định. | Mỗi cửa hàng được đánh dấu tại vị trí địa lý. |
| **Static visualization** (trực quan tĩnh) | Trực quan không cung cấp thao tác để người xem thay đổi nội dung hiển thị. | Một biểu đồ ảnh chụp được chia sẻ mà không có bộ lọc tương tác. |
| **Dynamic visualization** (trực quan tương tác) | Trực quan cho phép người xem thao tác, chẳng hạn lọc hoặc khám phá các phần dữ liệu. | Bản đồ có thể lọc theo thời gian và khu vực. |
| **Filter** (bộ lọc) | Thành phần giới hạn dữ liệu đang hiển thị theo điều kiện hoặc giá trị được chọn. | Chỉ giữ lại loài chim Robin Mỹ. |
| **Pan** (di chuyển khung nhìn) | Công cụ dịch chuyển vùng nhìn ngang hoặc dọc trên biểu đồ. | Kéo khung để xem phần khác của biểu đồ đường. |
| **Lasso** (chọn tự do) | Công cụ khoanh vùng tự do để chọn các điểm dữ liệu trên trực quan. | Khoanh các điểm thuộc những bang Bờ Tây trên bản đồ. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Tình huống 1: Biểu đồ nhiệt có bộ lọc.** Trước hết, nhận diện điều người dùng làm: họ lọc theo kênh truy cập, thời điểm và trang. Sau đó phân biệt tính năng với hình thức. “Biểu đồ nhiệt” nói về cách trình bày cường độ, còn “tương tác” mô tả khả năng người xem thay đổi dữ liệu đang xem. Vì vậy đáp án là trực quan tương tác; biểu đồ tĩnh và công khai không diễn tả thao tác lọc.

**Tình huống 2: Chọn điểm trên bản đồ.** Mục tiêu là chọn các bang ở một vùng địa lý. Lasso cho phép khoanh tự do một vùng có hình dạng bất kỳ, phù hợp với ranh giới không đều. Rectangular chỉ chọn vùng hình chữ nhật; Pan dịch chuyển khung nhìn, còn Radial khoanh theo vùng tròn.

**Tình huống 3: Chọn bảng màu.** Nếu dữ liệu chia thành hai dải có một điểm giữa có ý nghĩa, bảng màu phân kỳ dùng hai sắc thái và điều chỉnh cường độ theo độ lớn. Không nên nhầm nó với bảng màu chỉ nhằm tạo tương phản thẩm mỹ. Trong mọi trường hợp, không dựa vào màu sắc đơn độc để truyền đạt khác biệt; hãy bổ sung nhãn, hình dạng hoặc vị trí và kiểm tra khả năng phân biệt.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Tĩnh và tương tác:** biểu đồ có bộ lọc mà người xem điều khiển là tương tác. Một ảnh chụp biểu đồ vẫn là tĩnh dù nó từng được tạo bằng Tableau.
- **Lọc và chọn điểm:** bộ lọc giới hạn những bản ghi đang được đưa vào góc nhìn; Lasso chọn trực tiếp một nhóm điểm trên hình. Pan chỉ đổi vùng đang nhìn, không lọc dữ liệu.
- **Bản đồ mật độ, bản đồ tô vùng và bản đồ ký hiệu:** density map nhấn vào mức tập trung; filled map tô từng khu vực; symbol map đặt dấu tại tọa độ.
- **Biểu đồ diện tích và cột:** diện tích nhấn vào biến đổi liên tục qua đường và vùng tô; cột thường thuận tiện để so sánh các danh mục riêng.
- **Bảng màu phân kỳ và màu tương phản:** phân kỳ mã hóa hai dải giá trị bằng hai sắc thái; tương phản là mức độ khác biệt nhìn thấy giữa các màu. Tương phản tốt hỗ trợ phân biệt, nhưng không thay thế nhãn hoặc dấu hiệu khác.
- **Dữ liệu-mực và số lượng yếu tố:** giảm hộp, bóng và trang trí thừa giúp tập trung vào dữ liệu; giới hạn số đường, nhãn và phần giúp tránh quá tải. Cả hai cùng hướng đến biểu đồ dễ đọc.
- **Định hướng và lựa chọn màu:** định hướng liên quan đến cách văn bản hoặc biểu đồ được đặt để dễ đọc; màu cần có ý nghĩa, nhất quán và dễ tiếp cận.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Theo mặc định, biểu đồ đã xuất bản trên Tableau Public có thể được người khác xem. Bạn chưa muốn một trực quan hóa xuất hiện trên hồ sơ của mình. Nên làm gì?

A. Khóa biểu đồ bằng công cụ Pan  
B. Tắt công tắc “Show Viz on Profile”  
C. Chọn nguồn dữ liệu và đặt thành riêng tư  
D. Dùng Lasso để chọn biểu đồ  

**Đáp án:** B. **Giải thích:** Tắt “Show Viz on Profile” để ẩn trực quan hóa khỏi hồ sơ. Pan và Lasso là công cụ thao tác trên hình; chọn nguồn dữ liệu không phải cài đặt hiển thị hồ sơ.

### Câu 2

Một nhóm quản lý trang web xem biểu đồ nhiệt lượt truy cập và có thể lọc theo kênh truy cập, giờ trong ngày và trang đã xem. Đặc điểm nào mô tả đúng cách người xem sử dụng biểu đồ?

A. Tĩnh  
B. Chỉ là bản đồ ký hiệu  
C. Tương tác  
D. Bảng dữ liệu không thể thay đổi  

**Đáp án:** C. **Giải thích:** Người xem điều khiển bộ lọc để khám phá các phần dữ liệu nên đây là trực quan tương tác. Tĩnh và bảng không thể thay đổi không phản ánh khả năng lọc; bản đồ ký hiệu là một kiểu bản đồ, không phải mô tả tương tác.

### Câu 3

Điền vào chỗ trống: Bảng màu thể hiện hai dải giá trị bằng hai sắc thái khác nhau, trong đó cường độ màu biểu thị độ lớn, được gọi là bảng màu _____.

A. Phân kỳ  
B. Đơn sắc  
C. Phủ chồng  
D. Ngẫu nhiên  

**Đáp án:** A. **Giải thích:** Bảng màu phân kỳ dùng hai sắc thái cho hai dải giá trị và cường độ thể hiện độ lớn. Đơn sắc thường dùng một họ màu; hai lựa chọn còn lại không mô tả quy tắc này.

### Câu 4

Một biểu đồ dùng màu để phân biệt các nhóm. Để người có khiếm khuyết về thị giác màu vẫn hiểu được thông tin, cách làm nào phù hợp nhất?

A. Tăng số màu gần giống nhau  
B. Chỉ chọn màu có độ bão hòa cao  
C. Bỏ hết nhãn để biểu đồ thoáng hơn  
D. Kết hợp màu với nhãn, hình dạng hoặc vị trí dễ nhận biết  

**Đáp án:** D. **Giải thích:** Mã hóa kép giúp thông tin không phụ thuộc riêng vào màu sắc. Nhiều màu gần nhau hoặc chỉ tăng độ bão hòa không bảo đảm phân biệt; bỏ nhãn còn làm mất ngữ cảnh.

### Câu 5

Trên bản đồ các cửa hàng Hoa Kỳ, nhà phân tích muốn chọn các điểm thuộc một vùng Bờ Tây có đường biên không đều. Công cụ nào phù hợp nhất?

A. Pan  
B. Rectangular  
C. Lasso  
D. Radial  

**Đáp án:** C. **Giải thích:** Lasso cho phép khoanh tự do quanh nhóm điểm. Rectangular chỉ chọn theo hình chữ nhật, Radial theo vùng tròn; Pan dịch khung nhìn mà không chọn điểm.

### Câu 6

Bạn kéo trường “Loài chim” vào kệ Filters rồi chọn “Robin Mỹ”. Thành phần nào đang được dùng để giới hạn dữ liệu?

A. Kích thước  
B. Bộ lọc  
C. Thuộc tính  
D. Định dạng  

**Đáp án:** B. **Giải thích:** Filters giới hạn dữ liệu theo giá trị loài được chọn. Kích thước điều khiển độ lớn dấu; thuộc tính và định dạng không thực hiện việc lọc này.

### Câu 7

Bạn muốn dịch chuyển vùng nhìn ngang và dọc trên biểu đồ đường để quan sát một khu vực khác. Công cụ nào nên dùng?

A. Lasso  
B. Radial  
C. Rectangular  
D. Pan  

**Đáp án:** D. **Giải thích:** Pan dịch khung nhìn theo chiều ngang hoặc dọc. Các lựa chọn còn lại dùng để khoanh hoặc chọn điểm theo vùng.

### Câu 8

Những phát biểu nào mô tả đúng nguyên tắc thiết kế trực quan hóa? (Chọn nhiều.)

A. Dùng màu nhất quán giữa các biểu đồ liên quan  
B. Giảm trang trí thừa như hộp quanh chú giải và bóng để dữ liệu nổi bật  
C. Định hướng hiệu quả có nghĩa là chọn bảng màu bao hàm  
D. Thêm càng nhiều hiệu ứng càng làm thông điệp rõ hơn  

**Đáp án:** A, B. **Giải thích:** Nhất quán màu giúp người xem diễn giải ổn định; giảm chi tiết trang trí cải thiện tỷ lệ dữ liệu-mực. Định hướng liên quan cách đặt và hướng trình bày, không đồng nghĩa với bảng màu. Nhiều hiệu ứng có thể gây nhiễu.

### Câu 9

Những tình huống nào phù hợp nhất để dùng biểu đồ đường? (Chọn nhiều.)

A. Điểm hài lòng giữa các danh mục sản phẩm riêng biệt  
B. Lưu lượng truy cập trang web biến động trong ngày  
C. Tỷ lệ các nhóm tuổi cấu thành dân số  
D. Doanh số theo từng tháng trong năm qua  

**Đáp án:** B, D. **Giải thích:** Biểu đồ đường thể hiện xu hướng theo một trật tự liên tục như thời gian. A thường phù hợp biểu đồ cột để so sánh danh mục; C là quan hệ phần-tới-tổng, thường hợp biểu đồ phần-tới-tổng nếu số nhóm vừa phải.

### Câu 10

Đúng hay sai: Bản đồ tô vùng dùng dấu tại kinh độ và vĩ độ để biểu diễn từng địa điểm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mô tả này thuộc bản đồ ký hiệu (symbol map). Bản đồ tô vùng (filled map) tô màu các khu vực theo số đo hoặc chiều dữ liệu.

### Câu 11

Một nhóm muốn so sánh thời lượng của các hoạt động theo lịch. Kiểu biểu đồ nào trong bảng thuật ngữ phù hợp?

A. Donut chart  
B. Gantt chart  
C. Circle view  
D. Gauge chart  

**Đáp án:** B. **Giải thích:** Gantt chart biểu diễn thời lượng sự kiện hoặc hoạt động trên dòng thời gian. Donut thể hiện phần của tổng; gauge đặt kết quả trong một dải; circle view dùng để so sánh độ mạnh dữ liệu.

### Câu 12

Đúng hay sai: Biểu đồ diện tích dùng các điểm dữ liệu nối bằng đường liên tục và tô vùng bên dưới đường.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đó là đặc trưng của area chart. Vùng tô giúp nhấn mạnh mức độ biến đổi theo đường liên tục.

### Câu 13

Nêu một khác biệt giữa density map và symbol map, đồng thời cho biết mỗi loại hữu ích khi nào.

**Đáp án:** Density map dùng màu để biểu thị mức tập trung hoặc tần suất điểm trong khu vực, phù hợp khi muốn thấy vùng đông dữ liệu. Symbol map đặt dấu tại tọa độ, phù hợp khi muốn xem vị trí từng địa điểm.

### Câu 14

Bạn tạo bảng điều khiển với nhiều nhãn, màu sắc và hiệu ứng. Nêu hai điều cần rà soát trước khi chia sẻ để người xem hiểu thông điệp nhanh và không bị dẫn dắt sai.

**Đáp án:** Loại bỏ nhãn và trang trí không cần thiết, giữ màu nhất quán và dễ phân biệt, đồng thời kiểm tra tiêu đề, thang đo và dữ liệu có phản ánh trung thực điều muốn nói hay không. Người xem cần nhận ra thông điệp chính nhanh chóng.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Chọn kiểu biểu đồ theo câu hỏi: đường cho xu hướng theo thời gian, cột cho so sánh danh mục, bản đồ cho dữ liệu địa lý.
- Area chart, box plot, bubble chart, bullet graph, circle view, column chart và combo chart có cách biểu diễn và mục đích khác nhau.
- Density map nhấn mạnh mật độ; filled map tô vùng; symbol map đặt dấu theo tọa độ.
- Bảng màu phân kỳ thể hiện hai dải giá trị bằng hai sắc thái và cường độ màu thể hiện độ lớn.
- Filter giới hạn dữ liệu; Lasso chọn điểm theo vùng tự do; Pan dịch chuyển khung nhìn.
- Màu cần nhất quán và dễ tiếp cận; nên kết hợp màu với nhãn hoặc dấu hiệu khác.
- Giảm trang trí thừa, giới hạn yếu tố và kiểm tra độ trung thực để biểu đồ dễ hiểu.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói khóa tiếp theo là Khóa 7 "Data Analysis with R Programming").

Tiếp theo, bạn sẽ tìm hiểu cách kết hợp dữ liệu thành thông điệp và thiết kế bảng điều khiển trong [Kể chuyện: từ tranh hang động đến trực quan hóa dữ liệu và bảng điều khiển](../04-ke-chuyen-bang-du-lieu-va-bang-dieu-khien/01-suc-manh-cua-ke-chuyen-va-bang-dieu-khien.md).
