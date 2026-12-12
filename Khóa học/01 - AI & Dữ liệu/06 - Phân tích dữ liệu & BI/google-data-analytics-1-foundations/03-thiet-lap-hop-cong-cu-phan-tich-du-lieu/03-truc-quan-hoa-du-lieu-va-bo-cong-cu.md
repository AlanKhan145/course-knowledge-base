---
id: "gda-foundations--20"
title: "Trực quan hóa dữ liệu và cách chọn bộ công cụ"
description: "Giải thích cách chọn biểu đồ và công cụ phù hợp để khám phá, phân tích và truyền đạt dữ liệu."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "truc-quan-hoa", "cong-cu-du-lieu"]
objectives:
  - "Giải thích vai trò, lợi ích và giới hạn của trực quan hóa dữ liệu so với bảng dữ liệu."
  - "So sánh các loại biểu đồ phổ biến theo câu hỏi phân tích mà chúng trả lời."
  - "Mô tả ba bước lập kế hoạch trực quan hóa dữ liệu."
  - "Chọn bộ công cụ dựa trên kích thước dữ liệu và quy trình phân tích."
prerequisites:
  - "Bắt đầu với SQL"
assessment: true
---

# Trực quan hóa dữ liệu và cách chọn bộ công cụ

> [!SUMMARY] Tóm tắt nhanh
> Trực quan hóa biến các giá trị thành hình ảnh để con người nhận ra xu hướng, mẫu và mối quan hệ nhanh hơn. Biết chọn biểu đồ và công cụ phù hợp giúp nhà phân tích trình bày bằng chứng rõ ràng, đồng thời tránh làm người xem hiểu sai.

## 1. Tổng quan

Bảng tính, cơ sở dữ liệu và SQL giúp lưu trữ, sắp xếp, truy vấn dữ liệu; trực quan hóa giúp chúng ta nhìn kết quả theo cách dễ tiếp nhận. Một bảng có thể chứa mọi giá trị cần kiểm tra, nhưng khi số dòng tăng lên, xu hướng thường khó nhận ra. Bài này nối tiếp phần làm quen với SQL và mở rộng hộp công cụ sang biểu đồ, phần mềm trực quan hóa và ngôn ngữ lập trình. Trọng tâm là chọn cách thể hiện và công cụ dựa trên mục tiêu, dữ liệu và người xem.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò, lợi ích và giới hạn của trực quan hóa dữ liệu so với bảng dữ liệu.
- [ ] So sánh các loại biểu đồ phổ biến theo câu hỏi phân tích mà chúng trả lời.
- [ ] Mô tả ba bước lập kế hoạch trực quan hóa dữ liệu.
- [ ] Chọn bộ công cụ dựa trên kích thước dữ liệu và quy trình phân tích.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Bắt đầu với SQL](./02-bat-dau-voi-sql.md). Hãy nhớ rằng SQL dùng để yêu cầu dữ liệu từ một bảng; sau khi truy vấn, kết quả có thể được kiểm tra trong bảng hoặc chuyển thành biểu đồ. Bảng tính cũng có thể lưu và sắp xếp các giá trị, đồng thời cung cấp chức năng tạo biểu đồ.

## 4. Thử đoán trước

1. Nếu muốn xem doanh số thay đổi qua các tháng, bạn sẽ chọn bảng hay biểu đồ nào?
2. Khi dữ liệu lớn hoặc cần bảng điều khiển tương tác, bảng tính có luôn là lựa chọn tốt nhất không?
3. Một biểu đồ dễ nhìn có tự chứng minh được nguyên nhân khiến doanh số tăng không?

## 5. Kiến thức cốt lõi

### 5.1. Trực quan hóa giúp nhìn thấy điều gì?

**Data visualization** (trực quan hóa dữ liệu) là quá trình biểu diễn dữ liệu bằng biểu đồ và đồ họa để người xem dễ hiểu và phân tích thông tin. Nó chuyển các giá trị số hoặc kết quả phân tích thành hình ảnh. Nhờ vậy, người xem có thể nhận ra xu hướng, mẫu và mối quan hệ mà phải đọc nhiều dòng số mới phát hiện được.

Một số dạng thường gặp:

- **Bar chart** (biểu đồ cột): so sánh các nhóm, chẳng hạn doanh số giữa các cửa hàng.
- **Line chart** (biểu đồ đường): theo dõi sự thay đổi theo thời gian, chẳng hạn lương theo năm.
- **Pie chart** (biểu đồ tròn): thể hiện các phần của một tổng thể, chẳng hạn tỷ trọng doanh số của các cửa hàng.
- **Scatter plot** (biểu đồ phân tán): xem mối liên hệ giữa hai biến số, chẳng hạn chế độ ăn và huyết áp.
- **Heatmap** (biểu đồ nhiệt): dùng màu sắc để thể hiện mức độ hoặc mật độ, giúp nhanh chóng nhận ra vùng giá trị cao và thấp.

Không có một biểu đồ tốt nhất cho mọi câu hỏi. Trước khi chọn, hãy hỏi dữ liệu có những loại biến nào và người xem cần so sánh, theo dõi, xem tỷ trọng hay tìm mối liên hệ.

### 5.2. Bảng dữ liệu và biểu đồ có thế mạnh khác nhau

| Cách trình bày | Thế mạnh | Giới hạn thường gặp |
|---|---|---|
| Bảng dữ liệu | Tra cứu, đối chiếu và kiểm tra giá trị cụ thể | Khó thấy xu hướng tức thì; bảng lớn khó rà soát nhanh |
| Trực quan hóa | Nhận ra xu hướng, mẫu và mối quan hệ chính nhanh; truyền đạt kết quả phức tạp dễ hơn | Có thể che mất giá trị chi tiết hoặc gây hiểu nhầm nếu chọn cách biểu diễn không phù hợp |

Trực quan hóa làm kết quả phân tích sinh động và trực quan hơn, tiết kiệm thời gian tìm mẫu thay vì xem thủ công từng dòng. Tuy vậy, khi cần xác minh một giao dịch cụ thể, bảng vẫn hữu ích. Hai cách bổ trợ cho nhau: biểu đồ cho cái nhìn tổng quan, bảng cung cấp chi tiết cần kiểm tra.

### 5.3. Ba bước lập kế hoạch trực quan hóa

1. **Khám phá dữ liệu để tìm mẫu.** Tìm hiểu dữ liệu có gì, kiểm tra các nhóm, thời điểm và giá trị đáng chú ý.
2. **Lên kế hoạch cho biểu đồ.** Xác định mục tiêu trình bày, người xem và câu hỏi cần trả lời; từ đó chọn các biểu đồ.
3. **Tạo biểu đồ.** Thử định dạng phù hợp, điều chỉnh để khớp nhu cầu trình bày và kiểm tra xem hình ảnh có truyền đạt đúng điều dữ liệu cho thấy không.

Quy trình này giúp biểu đồ bắt đầu từ câu hỏi phân tích, thay vì bắt đầu từ một loại biểu đồ yêu thích.

### 5.4. Chọn công cụ theo dữ liệu và quy trình

Hai yếu tố quan trọng là kích thước dữ liệu và quy trình phân tích. Quy trình có thể bắt đầu ở bảng tính, đi qua cơ sở dữ liệu và truy vấn, hoặc dùng ngôn ngữ lập trình. Công cụ trực quan hóa cần khớp với cách dữ liệu được tạo, làm sạch và phân tích.

| Công cụ | Phù hợp khi | Khả năng và giới hạn |
|---|---|---|
| Bảng tính như Microsoft Excel hoặc Google Sheets | Cần biểu đồ đơn giản hoặc đang làm việc với bảng tính | Tạo biểu đồ cột, đường, tròn; một số khả năng nâng cao gồm bản đồ, biểu đồ thác nước và biểu đồ phễu. Với trực quan hóa phức tạp, có thể cần công cụ mạnh hơn |
| Phần mềm như Tableau | Cần kết nối nhiều loại dữ liệu và chia sẻ kết quả tương tác | Hỗ trợ thực hành trực quan hóa tốt; bảng điều khiển tương tác giúp phân tích và chia sẻ dữ liệu dễ dàng |
| R với RStudio | Cần phân tích hoặc trực quan hóa nâng cao bằng mã | Có thể tạo biểu đồ nâng cao và bảng điều khiển tương tác tương tự Tableau; cần viết mã và hiểu quy trình lập trình |

Bảng tính thường là điểm bắt đầu thuận tiện. Tableau nhấn mạnh cách khám phá và trình bày tương tác. R/RStudio phù hợp khi cần tùy biến phân tích bằng lập trình. Tên công cụ không quyết định chất lượng: biểu đồ vẫn phải đúng với câu hỏi và dữ liệu.

### 5.5. Từ câu hỏi đến biểu đồ và công cụ

```mermaid
flowchart LR
A["Khám phá dữ liệu"] --> B["Xác định câu hỏi"]
B --> C["Chọn dạng biểu đồ"]
C --> D["Chọn công cụ phù hợp"]
D --> E["Tạo và kiểm tra biểu đồ"]
```

Có thể diễn đạt lựa chọn như sau: hỏi mình muốn biết điều gì, chọn hình thức giúp trả lời điều đó, rồi chọn công cụ có thể xử lý dữ liệu và đưa kết quả đến người xem.

## 6. Giải thích chi tiết

Biểu đồ tiết kiệm thời gian vì thị giác con người dễ nhận ra sự khác biệt, xu hướng và cụm giá trị. Nhưng hình ảnh chỉ là cách trình bày dữ liệu, không thay thế việc kiểm tra dữ liệu. Ví dụ, một đường tăng theo thời gian cho thấy hai việc cùng thay đổi theo thời gian; riêng điều đó chưa đủ để kết luận việc này gây ra việc kia.

> [!TIP] Mẹo
> Viết câu hỏi phân tích thành một câu trước khi vẽ. “Doanh số thay đổi thế nào theo tháng?” gợi ý biểu đồ đường; “cửa hàng nào bán nhiều hơn?” gợi ý biểu đồ cột.

> [!WARNING] Cảnh báo
> Biểu đồ tròn chỉ hữu ích khi các phần đại diện cho những phần của cùng một tổng thể và người xem có thể so sánh chúng. Nếu có quá nhiều nhóm hoặc cần đọc giá trị chính xác, bảng hay biểu đồ cột có thể rõ hơn.

Quy mô dữ liệu ảnh hưởng đến tốc độ xử lý, khả năng xem toàn bộ và cách chia sẻ. Quy trình cũng ảnh hưởng đến lựa chọn: nếu kết quả đang ở bảng tính, có thể tạo biểu đồ ngay trong đó; nếu truy vấn cơ sở dữ liệu tạo ra kết quả lớn, phần mềm trực quan hóa hoặc quy trình lập trình có thể phù hợp hơn. Không cần dùng công cụ phức tạp chỉ vì nó có nhiều tính năng.

> [!NOTE] Ghi chú
> Tableau và RStudio đều có thể hỗ trợ tạo bảng điều khiển tương tác. Tuy nhiên, chúng khác nhau về cách làm: Tableau thiên về làm việc trực quan với dữ liệu, còn RStudio là môi trường để viết và chạy mã R.

Khi trình bày cho ban quản lý hay nhóm tiếp thị, hãy chọn thông tin phục vụ quyết định của họ. Biểu đồ có thể cho cái nhìn tổng quan và chi tiết hơn so với bảng số liệu khô khan, nhưng thường không nên nhồi nhiều câu hỏi vào một hình. Nếu cần thể hiện nhiều khía cạnh, hãy dùng một nhóm biểu đồ nhất quán và nêu rõ mỗi biểu đồ trả lời câu hỏi nào.

## 7. Ví dụ minh họa

Giả sử bạn là nhà phân tích tại một nhà phân phối quần áo. Nhóm muốn quyết định có nên cập nhật trang web và cần hiểu doanh số hiện tại.

**Bước 1 — Khám phá dữ liệu:** Bạn xem hồ sơ bán hàng hiện tại, báo cáo phân tích trang web, thông tin về khách truy cập và người mua. Khi đối chiếu, bạn nhận thấy khách hàng ở vùng Đông Bắc thường mua số lượng lớn; điều này có thể liên quan đến việc doanh số vùng này tăng mạnh. Đây là phát hiện cần kiểm tra và giải thích thêm, chưa phải kết luận về nguyên nhân.

**Bước 2 — Lên kế hoạch:** Bạn xác định người xem là ban quản lý và nhóm tiếp thị. Họ cần biết doanh số theo thời gian, mối quan hệ giữa doanh số và vị trí địa lý, doanh số liên hệ ra sao với việc sử dụng trang web, và nhóm khách hàng nào đóng góp vào tăng trưởng. Từ đó, bạn chọn biểu đồ đường cho doanh số theo thời gian, biểu đồ cột hoặc bản đồ cho so sánh địa lý, và biểu đồ phù hợp để xem mối liên hệ giữa hành vi truy cập với doanh số. Với nhóm khách hàng, bạn chọn cách so sánh các nhóm rõ ràng.

**Bước 3 — Tạo và rà soát:** Bạn thử các định dạng biểu đồ khác nhau, điều chỉnh theo nhu cầu trình bày và dùng khả năng tạo biểu đồ trong bảng tính. Sau đó kiểm tra nhãn, đơn vị và nhóm dữ liệu để người xem hiểu chính xác. Nếu cần kết nối nhiều loại dữ liệu và bảng điều khiển tương tác, bạn có thể cân nhắc Tableau; nếu cần phân tích nâng cao bằng mã, R với RStudio là một lựa chọn.

## 8. Thực hành

Bạn có dữ liệu doanh số theo tháng của các cửa hàng, số đơn hàng và khu vực địa lý. Hãy lập kế hoạch trình bày kết quả cho nhóm tiếp thị.

- [ ] Viết một câu hỏi cần trả lời bằng dữ liệu.
- [ ] Chọn biểu đồ để theo dõi thay đổi doanh số qua các tháng.
- [ ] Chọn cách thể hiện để so sánh khu vực.
- [ ] Nêu công cụ bạn sẽ bắt đầu dùng và lý do.
- [ ] Ghi một giới hạn cần kiểm tra trước khi kết luận.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể hỏi: “Doanh số thay đổi thế nào theo tháng và khu vực nào đóng góp nhiều nhất?” Dùng biểu đồ đường để theo dõi xu hướng theo tháng, biểu đồ cột để so sánh khu vực. Nếu dữ liệu đang ở bảng tính và biểu đồ cần thiết tương đối đơn giản, hãy bắt đầu với Excel hoặc Google Sheets. Kiểm tra số đơn hàng, đơn vị doanh số và phạm vi thời gian; doanh số cao ở một khu vực tự nó chưa chứng minh vị trí là nguyên nhân.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bảng với biểu đồ** — Bảng thuận tiện để tra giá trị cụ thể; biểu đồ giúp nhìn xu hướng và mẫu nhanh.
- **Nhầm mối liên hệ với nguyên nhân** — Hai biến cùng thay đổi không đủ chứng minh biến này gây ra biến kia.
- **Nhầm công cụ nâng cao với lựa chọn luôn tốt hơn** — Hãy cân nhắc quy mô dữ liệu, quy trình, mức độ phức tạp và người xem.
- **Nhầm biểu đồ tròn với lựa chọn cho mọi phép so sánh** — Dùng nó cho các phần của một tổng thể; cân nhắc biểu đồ cột khi cần so sánh nhiều nhóm.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Trực quan hóa dữ liệu là gì và giúp người xem làm việc gì?
2. Trong trường hợp nào bảng dữ liệu hữu ích hơn biểu đồ?
3. Ba bước lập kế hoạch trực quan hóa diễn ra theo thứ tự nào?
4. Bạn sẽ chọn giữa bảng tính, Tableau và R/RStudio dựa trên những yếu tố nào?

## 11. Câu hỏi ôn tập

### Câu 1

Trong truy vấn sau, phần nào yêu cầu chọn tất cả các cột từ bảng?

```sql
SELECT *
FROM customers
WHERE country = 'France'
```

A. WHERE  
B. 'France'  
C. Dấu hoa thị (*)  
D. Dấu bằng (=)  

**Đáp án:** C. **Giải thích:** Dấu hoa thị sau SELECT yêu cầu lấy tất cả cột. WHERE lọc hàng, 'France' là giá trị điều kiện, còn dấu bằng là toán tử so sánh.

### Câu 2

Trong truy vấn sau, từ khóa nào cho biết tên bảng cần lấy dữ liệu?

```sql
SELECT *
FROM jobs
WHERE specialty = 'operations'
```

A. FROM  
B. SELECT  
C. WHERE  
D. 'operations'  

**Đáp án:** A. **Giải thích:** FROM đứng trước tên bảng jobs. SELECT nêu dữ liệu cần chọn, WHERE đặt điều kiện lọc, còn 'operations' là giá trị điều kiện.

### Câu 3

Truy vấn sau lấy dữ liệu từ bảng nào?

```sql
SELECT *
FROM inventory
WHERE product = 'vacuum'
```

A. product  
B. SELECT  
C. inventory  
D. vacuum  

**Đáp án:** C. **Giải thích:** Tên bảng theo sau FROM là inventory. product là trường dùng trong điều kiện, SELECT là từ khóa và vacuum là giá trị được lọc.

### Câu 4

Trong tình huống nào biểu đồ đường phù hợp nhất?

A. Cho thấy tỷ lệ doanh số năm của từng cửa hàng trong tổng doanh số  
B. Cho thấy phân bố người sống trong một khu vực  
C. Cho thấy tiền lương của một người thay đổi theo thời gian  
D. Cho thấy mối liên hệ giữa chế độ ăn và huyết áp  

**Đáp án:** C. **Giải thích:** Biểu đồ đường phù hợp để theo dõi thay đổi theo thời gian. Tỷ trọng tổng thể thường có thể dùng biểu đồ tròn, phân bố địa lý cần hình thức thể hiện phù hợp với địa điểm, còn mối liên hệ giữa hai biến số có thể dùng biểu đồ phân tán.

### Câu 5

Bạn muốn so sánh doanh số giữa nhiều cửa hàng tại cùng một thời điểm. Loại biểu đồ nào thường phù hợp nhất?

A. Biểu đồ cột  
B. Biểu đồ đường  
C. Biểu đồ nhiệt  
D. Biểu đồ tròn  

**Đáp án:** A. **Giải thích:** Biểu đồ cột giúp so sánh các nhóm như cửa hàng. Biểu đồ đường thường nhấn mạnh diễn biến theo thời gian; biểu đồ nhiệt thể hiện mức độ bằng màu; biểu đồ tròn dành cho các phần của một tổng thể.

### Câu 6

Một nhà phân tích cần kết nối nhiều loại dữ liệu và chia sẻ bảng điều khiển tương tác. Những công cụ nào có thể đáp ứng? (chọn nhiều)

A. Tableau  
B. R với RStudio  
C. Một bảng dữ liệu tĩnh không có biểu đồ  
D. Chỉ một câu lệnh WHERE  

**Đáp án:** A, B. **Giải thích:** Tableau hỗ trợ bảng điều khiển tương tác; R với RStudio cũng có thể tạo bảng điều khiển tương tác. Bảng tĩnh và một điều kiện truy vấn không tự cung cấp các khả năng đó.

### Câu 7

Đúng hay sai: Một biểu đồ dễ nhìn tự nó chứng minh rằng một yếu tố là nguyên nhân khiến doanh số tăng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Biểu đồ có thể cho thấy xu hướng hoặc mối liên hệ, nhưng cần phân tích thêm mới xác định được nguyên nhân.

### Câu 8

Nêu ba bước lập kế hoạch trực quan hóa dữ liệu.

**Đáp án:** Khám phá dữ liệu để tìm mẫu; lên kế hoạch biểu đồ theo mục tiêu và người xem; tạo, điều chỉnh và kiểm tra biểu đồ. **Giải thích:** Trình tự này giúp lựa chọn biểu đồ dựa trên dữ liệu và câu hỏi thay vì chọn hình thức trước.

## 12. Tóm tắt kiến thức

- Trực quan hóa biểu diễn dữ liệu bằng đồ họa để nhận ra xu hướng, mẫu và mối quan hệ nhanh hơn.
- Bảng phù hợp để kiểm tra giá trị cụ thể; biểu đồ phù hợp để truyền đạt mẫu và cái nhìn tổng quan.
- Ba bước gồm khám phá dữ liệu, lập kế hoạch biểu đồ và tạo biểu đồ.
- Chọn biểu đồ theo câu hỏi: so sánh nhóm, theo dõi thời gian, xem tỷ trọng hay mối liên hệ.
- Kích thước dữ liệu và quy trình phân tích giúp quyết định dùng bảng tính, Tableau hay R/RStudio.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 1: Foundations: Data, Data, Everywhere.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 3: bảng tính, SQL và trực quan hóa](./04-on-tap-module-3.md) để củng cố cách phối hợp các công cụ vừa học.
