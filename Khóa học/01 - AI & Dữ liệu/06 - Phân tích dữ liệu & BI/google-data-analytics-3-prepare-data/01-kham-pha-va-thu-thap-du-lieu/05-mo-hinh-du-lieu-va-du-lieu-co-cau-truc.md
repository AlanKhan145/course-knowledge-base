---
id: "gda-prepare--05"
title: "Mô hình dữ liệu: các cấp độ, kỹ thuật và vai trò của dữ liệu có cấu trúc"
description: "Giải thích các mô hình, ba cấp độ thiết kế và cách dữ liệu có cấu trúc hỗ trợ lưu trữ, truy vấn, phân tích và trực quan hóa."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "mo-hinh-du-lieu", "du-lieu-co-cau-truc"]
objectives:
  - "Giải thích mô hình dữ liệu và phân biệt bốn loại mô hình phổ biến."
  - "So sánh mô hình dữ liệu khái niệm, logic và vật lý."
  - "Mô tả vai trò của ERD và UML trong thiết kế hệ thống."
  - "Vận dụng lợi ích của dữ liệu có cấu trúc vào tình huống phân tích."
prerequisites:
  - "Các loại và định dạng dữ liệu: định tính, định lượng, rời rạc, liên tục, có cấu trúc"
assessment: true
---

# Mô hình dữ liệu: các cấp độ, kỹ thuật và vai trò của dữ liệu có cấu trúc

> [!SUMMARY] Tóm tắt nhanh
> Mô hình dữ liệu là bản thiết kế cho cách dữ liệu được tổ chức, lưu trữ và liên kết. Nắm được các cấp độ và kỹ thuật mô hình hóa giúp nhóm thống nhất yêu cầu trước khi xây dựng cơ sở dữ liệu và phân tích dữ liệu.

## 1. Tổng quan

Ở bài trước, ta phân biệt dữ liệu theo bản chất và định dạng, trong đó có dữ liệu có cấu trúc. Bài này chuyển từ câu hỏi “dữ liệu thuộc loại nào?” sang “dữ liệu được sắp xếp và liên kết ra sao trong một hệ thống?”. Mô hình dữ liệu giúp nhóm hình dung cấu trúc ấy trước khi triển khai. Bạn sẽ học bốn loại mô hình, ba cấp độ mô hình hóa, hai kỹ thuật biểu diễn và lý do dữ liệu có cấu trúc thường thuận tiện cho phân tích.

## 2. Mục tiêu học tập

- [ ] Giải thích mô hình dữ liệu và phân biệt bốn loại mô hình phổ biến.
- [ ] So sánh mô hình dữ liệu khái niệm, logic và vật lý.
- [ ] Mô tả vai trò của ERD và UML trong thiết kế hệ thống.
- [ ] Vận dụng lợi ích của dữ liệu có cấu trúc vào tình huống phân tích.

## 3. Kiến thức cần chuẩn bị

Đọc [Các loại và định dạng dữ liệu: định tính, định lượng, rời rạc, liên tục, có cấu trúc](./04-cac-loai-du-lieu-va-dinh-dang.md). Hãy nhớ rằng dữ liệu có cấu trúc tuân theo một cách sắp xếp đã định, thường thể hiện trong bảng; các hàng mô tả từng trường hợp và các cột chứa những thuộc tính nhất định. Bài này tập trung vào thiết kế cấu trúc và quan hệ giữa các phần tử.

## 4. Thử đoán trước

1. Nếu nhóm kinh doanh và nhóm kỹ thuật cần cùng hiểu một cơ sở dữ liệu mới, một bản thiết kế sẽ giúp ích thế nào?
2. Trong một bản mô tả có tên bảng cụ thể và kiểu dữ liệu từng cột, đó có thể là cấp độ mô hình nào?
3. Khi dữ liệu biểu diễn bạn bè và mối liên hệ nhiều chiều, cách tổ chức nào có thể phù hợp hơn dạng cây?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình dữ liệu là gì?

**Data model** (mô hình dữ liệu) là cấu trúc lý thuyết mô tả cách dữ liệu được tổ chức, lưu trữ và quản lý trong một hệ thống. Có thể hình dung nó như bản vẽ ngôi nhà: chủ nhà, thợ điện, thợ mộc và thợ ống nước quan tâm đến những phần khác nhau, nhưng đều cần hiểu cách các phần kết nối trong tổng thể. Tương tự, nhà phân tích, người phụ trách nghiệp vụ và kỹ sư dữ liệu cần một mô tả chung để thống nhất yêu cầu.

Một mô hình giúp khám phá dữ liệu trong tổ chức và cách các phần tử liên kết trong hệ thống thông tin. Việc phân tích dữ liệu hiện có cũng giúp nhóm hiểu cách tổ chức dữ liệu trước khi lập bản đồ hoặc thiết kế cấu trúc mới.

### 5.2. Bốn loại mô hình dữ liệu

| Loại mô hình | Cách tổ chức | Thường phù hợp để hình dung |
|---|---|---|
| **Relational model** (mô hình quan hệ) | Bảng gồm hàng và cột; các bảng có thể liên hệ với nhau | Dữ liệu có thuộc tính rõ và quan hệ dạng bảng |
| **Object-oriented model** (mô hình hướng đối tượng) | Đối tượng mang thuộc tính và phương thức | Các thực thể có dữ liệu và hành vi đi cùng nhau |
| **Tree model** (mô hình cây) | Nút gốc phân nhánh thành các nút con | Quan hệ phân cấp, chẳng hạn danh mục nhiều tầng |
| **Graph model** (mô hình đồ thị) | Đỉnh biểu diễn đối tượng, cạnh biểu diễn quan hệ | Mạng lưới quan hệ phức tạp giữa các đối tượng |

Ví dụ minh họa: sơ đồ tổ chức với một giám đốc và các phòng ban trực thuộc có thể được mô tả như cây. Mạng lưới kết bạn, trong đó mỗi người có nhiều kết nối ngang, tự nhiên hơn khi nhìn như đồ thị.

### 5.3. Ba cấp độ mô hình hóa

Các cấp độ đi từ bức tranh nghiệp vụ đến chi tiết triển khai. Chúng không phải ba loại cơ sở dữ liệu khác nhau, mà là ba mức mô tả phục vụ các câu hỏi khác nhau.

| Cấp độ | Câu hỏi chính | Có những gì? |
|---|---|---|
| **Conceptual data model** (mô hình dữ liệu khái niệm) | Tổ chức cần quản lý những khái niệm dữ liệu nào? | Bức tranh tổng quan, tương tác dữ liệu trong toàn tổ chức và yêu cầu kinh doanh; không có chi tiết kỹ thuật |
| **Logical data model** (mô hình dữ liệu logic) | Các thực thể, thuộc tính và quan hệ được sắp xếp ra sao? | Mối quan hệ, thuộc tính, thực thể và cách nhận diện duy nhất bản ghi; chưa chốt tên bảng thực tế |
| **Physical data model** (mô hình dữ liệu vật lý) | Cơ sở dữ liệu sẽ được hiện thực cụ thể thế nào? | Các thực thể và thuộc tính được dùng, tên bảng, tên cột và kiểu dữ liệu |

### 5.4. Kỹ thuật biểu diễn: ERD và UML

**Entity-relationship diagram (ERD)** (biểu đồ quan hệ thực thể) là cách biểu diễn trực quan các thực thể và mối quan hệ giữa chúng. Chẳng hạn, trong hệ thống bán hàng, thực thể “Khách hàng” có thể liên hệ với thực thể “Đơn hàng”. ERD làm nổi bật các thực thể tương tác ra sao trong mô hình dữ liệu.

**Unified Modeling Language (UML)** (Ngôn ngữ Mô hình Hợp nhất) dùng các biểu đồ chi tiết để mô tả cấu trúc hệ thống. Tùy loại biểu đồ, UML có thể thể hiện thực thể hoặc lớp, thuộc tính, hoạt động và quan hệ. Vì vậy UML thường mô tả hệ thống rộng hơn riêng cấu trúc dữ liệu.

### 5.5. Vì sao dữ liệu có cấu trúc hữu ích?

Dữ liệu có cấu trúc hoạt động tốt trong nhiều mô hình vì từng phần tử được đặt vào vị trí và định dạng nhất quán. Điều đó giúp con người hiểu dữ liệu, nhập liệu và truy cập thuận tiện hơn. Khi cấu trúc được xác định, truy vấn có thể tìm đúng trường hợp hoặc thuộc tính cần thiết; **Structured Query Language (SQL)** (ngôn ngữ truy vấn có cấu trúc) là ngôn ngữ phổ biến để truy vấn và phân tích dữ liệu dạng quan hệ.

Dữ liệu có cấu trúc cũng hỗ trợ phân tích theo nhiều cách để đáp ứng nhu cầu kinh doanh và có thể cấp trực tiếp cho nhiều hình thức trực quan hóa: biểu đồ cho thấy quan hệ giữa biến, đồ thị hỗ trợ xem quan hệ phức tạp, bản đồ nhiệt thể hiện tần suất hoặc cường độ, bảng điều khiển tóm lược chỉ số quan trọng. Bảng, biểu đồ tròn và hình thức trực quan khác có thể giúp người dùng tiếp nhận thông tin rõ hơn.

## 6. Giải thích chi tiết

Mô hình hóa không chỉ là vẽ sơ đồ đẹp. Nó buộc nhóm làm rõ phần nào là thực thể, phần nào là thuộc tính, các đối tượng liên quan ra sao và yêu cầu nghiệp vụ nào cần được đáp ứng. Khi nhóm đồng thuận từ sớm, nhà phân tích hiểu dữ liệu cần có, còn nhóm kỹ thuật có cơ sở để thiết kế lưu trữ. Điều này hỗ trợ hợp tác giữa các nhóm và nâng hiệu quả làm việc nhóm, qua đó góp phần vào thành công dự án.

Dữ liệu có cấu trúc thường dễ nhập vào hệ thống hiệu quả và giảm lỗi định dạng. Định dạng được quy định cũng giúp duy trì tính nhất quán và độ chính xác trong lưu trữ, xử lý. Cấu trúc có thể được mở rộng hoặc cập nhật mà ít làm ảnh hưởng đến phần tử khác khi thiết kế tốt. Tuy nhiên, “dễ mở rộng” không tự động đúng với mọi hệ thống: thay đổi cấu trúc vẫn cần đánh giá tác động, tương thích và chất lượng dữ liệu.

> [!TIP] Chọn cấp độ
> Khi trao đổi với người cần quyết định nghiệp vụ, bắt đầu từ mô hình khái niệm. Khi chốt thực thể và quan hệ, dùng mô hình logic. Khi triển khai cơ sở dữ liệu, xác định tên bảng, cột và kiểu dữ liệu ở mô hình vật lý.

> [!WARNING] Tránh đồng nhất
> Dữ liệu có cấu trúc không đồng nghĩa với mô hình dữ liệu. Dữ liệu là nội dung được lưu; mô hình là cách mô tả tổ chức và quan hệ của nội dung ấy. Cấu trúc rõ ràng cũng không đảm bảo dữ liệu đúng nếu khâu nhập liệu hoặc thu thập có lỗi.

> [!NOTE] Phối hợp nhóm
> Các bên liên quan có thể đọc cùng một mô hình nhưng cần mức chi tiết khác nhau. Một bản tổng quan hữu ích cho nhiều nhóm; chi tiết vật lý thường dành cho những người xây dựng hoặc vận hành cơ sở dữ liệu.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn phân tích đơn hàng và khách hàng. Ta cần thống nhất thiết kế trước khi nhập dữ liệu.

1. **Xác định nhu cầu:** nhóm muốn biết khách hàng nào đặt đơn và mỗi đơn có ngày đặt, trạng thái, tổng tiền hay không. Đây là yêu cầu nghiệp vụ, chưa cần nói cột lưu dưới dạng nào.
2. **Vẽ bức tranh khái niệm:** xác định có hai khái niệm chính là Khách hàng và Đơn hàng, cùng quan hệ giữa chúng. Nhóm kinh doanh có thể xác nhận bức tranh này mà không phải biết kỹ thuật.
3. **Bổ sung logic:** liệt kê thuộc tính như mã khách hàng, tên khách hàng, mã đơn, ngày đặt và trạng thái. Xác định mã nào nhận diện duy nhất từng bản ghi và cách đơn hàng gắn với khách hàng. Chưa cần tên bảng thực tế.
4. **Chốt vật lý:** chọn tên bảng và cột cụ thể, ví dụ `customers`, `orders`, `customer_id`, `order_date`; chọn kiểu dữ liệu phù hợp cho mã, ngày và trạng thái.
5. **Khai thác dữ liệu:** dữ liệu được tổ chức nhất quán giúp truy vấn số đơn theo khách hàng hoặc trạng thái. Kết quả có thể đưa vào bảng điều khiển hay biểu đồ để hỗ trợ quyết định.

Lý do đi theo trình tự này là mỗi bước giải quyết một mức câu hỏi. Nếu bắt đầu bằng kiểu cột trước khi hiểu nhu cầu, nhóm có thể tạo cấu trúc kỹ thuật nhưng bỏ sót thông tin kinh doanh cần thiết.

## 8. Thực hành

Một thư viện muốn quản lý độc giả, sách và lượt mượn. Hãy tự phác thảo câu trả lời trước khi xem lời giải.

- [ ] Nêu ba thực thể có thể xuất hiện trong mô hình.
- [ ] Nêu một mối quan hệ giữa các thực thể.
- [ ] Viết một yêu cầu ở cấp khái niệm và hai thuộc tính ở cấp logic.
- [ ] Nêu một chi tiết thuộc cấp vật lý.
- [ ] Chọn ERD hoặc UML để trình bày quan hệ dữ liệu và giải thích ngắn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể chọn Độc giả, Sách và Lượt mượn làm thực thể. Một độc giả có thể có nhiều lượt mượn; mỗi lượt mượn gắn với một sách. Ở cấp khái niệm, thư viện cần theo dõi ai mượn sách nào. Ở cấp logic có thể có thuộc tính mã độc giả và ngày mượn; cấp vật lý có thể xác định bảng `loans`, cột `borrow_date` và kiểu dữ liệu ngày. ERD phù hợp để tập trung thể hiện thực thể và quan hệ. Đây là một phương án; thiết kế cụ thể phụ thuộc yêu cầu thư viện.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mô hình dữ liệu với dữ liệu có cấu trúc** — mô hình mô tả cách tổ chức; dữ liệu có cấu trúc là nội dung tuân theo định dạng đã định.
- **Nhầm khái niệm với logic** — khái niệm tập trung vào yêu cầu và bức tranh tổ chức; logic nêu thực thể, thuộc tính, quan hệ và nhận diện bản ghi.
- **Nhầm logic với vật lý** — logic chưa chốt tên bảng thực tế; vật lý có tên bảng, tên cột và kiểu dữ liệu.
- **Nhầm ERD với UML** — ERD tập trung vào thực thể và quan hệ dữ liệu; UML có nhiều biểu đồ mô tả cấu trúc và hoạt động hệ thống.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích mô hình dữ liệu bằng phép so sánh với một bản vẽ hoặc kế hoạch quen thuộc.
2. Mô tả khác nhau giữa mô hình khái niệm, logic và vật lý bằng một ví dụ.
3. Khi nào bạn chọn mô hình cây, khi nào chọn mô hình đồ thị?
4. Dữ liệu có cấu trúc giúp nhà phân tích nhập, truy vấn và trình bày thông tin như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Điền vào chỗ trống: Mô hình dữ liệu được dùng để tổ chức _____ và cách chúng liên quan với nhau.

A. Hình ảnh dữ liệu  
B. Cấu trúc cơ sở dữ liệu  
C. Phần tử dữ liệu  
D. Trường bảng tính  

**Đáp án:** C. **Giải thích:** Mô hình dữ liệu mô tả cách tổ chức các phần tử dữ liệu và quan hệ giữa chúng. Hình ảnh, cấu trúc cơ sở dữ liệu và trường bảng tính không hoàn thành định nghĩa khái quát này.

### Câu 2

Một mô hình nào tổ chức dữ liệu thành bảng gồm hàng và cột?

A. Mô hình quan hệ  
B. Mô hình đồ thị  
C. Mô hình cây  
D. Mô hình hướng đối tượng  

**Đáp án:** A. **Giải thích:** Mô hình quan hệ tổ chức dữ liệu thành bảng. Đồ thị dùng đỉnh và cạnh; cây dùng nút phân cấp; hướng đối tượng dùng đối tượng có thuộc tính và phương thức.

### Câu 3

Cấp độ nào thường bao gồm tên bảng, tên cột và kiểu dữ liệu?

A. Khái niệm  
B. Logic  
C. Nghiệp vụ  
D. Vật lý  

**Đáp án:** D. **Giải thích:** Mô hình vật lý mô tả triển khai cụ thể, gồm tên bảng, cột và kiểu dữ liệu. Khái niệm tập trung tổng quan; logic mô tả thực thể và quan hệ nhưng chưa chốt tên bảng thực tế; nghiệp vụ không phải một trong ba cấp độ nêu trên.

### Câu 4

(chọn nhiều) Những đặc điểm nào thuộc mô hình dữ liệu logic?

A. Mô tả thực thể, thuộc tính và quan hệ  
B. Luôn phải chỉ rõ kiểu dữ liệu của từng cột triển khai  
C. Xác định cách nhận diện duy nhất bản ghi  
D. Không bao gồm tên thực tế của các bảng  

**Đáp án:** A, C, D. **Giải thích:** Mô hình logic làm rõ thực thể, thuộc tính, quan hệ và cách phân biệt bản ghi, nhưng chưa chốt tên bảng thực tế. Kiểu dữ liệu từng cột cụ thể thuộc mô hình vật lý.

### Câu 5

Đúng hay sai: Mô hình dữ liệu khái niệm tập trung vào yêu cầu kinh doanh và không bao gồm chi tiết kỹ thuật.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mô hình khái niệm cung cấp cái nhìn tổng quan về dữ liệu và yêu cầu kinh doanh, không đi vào thông tin kỹ thuật. Vì vậy phát biểu đúng.

### Câu 6

Kỹ thuật nào trực quan hóa các thực thể và mối quan hệ giữa chúng?

A. Bản đồ nhiệt  
B. ERD  
C. Bảng điều khiển  
D. Biểu đồ tròn  

**Đáp án:** B. **Giải thích:** ERD thể hiện các thực thể và mối quan hệ. Các lựa chọn còn lại là hình thức trực quan hóa kết quả, không phải kỹ thuật mô hình hóa quan hệ thực thể.

### Câu 7

Vì sao dữ liệu có cấu trúc thường thuận tiện cho truy vấn và trực quan hóa? Trả lời ngắn trong 1–3 câu.

**Đáp án:** Vì các phần tử được tổ chức theo định dạng nhất quán và trường dữ liệu rõ ràng, hệ thống có thể truy cập và truy vấn chúng thuận lợi. Kết quả có thể dùng trong biểu đồ, đồ thị, bản đồ nhiệt hoặc bảng điều khiển.

## 12. Tóm tắt kiến thức

- Mô hình dữ liệu mô tả cách dữ liệu được tổ chức, lưu trữ, quản lý và liên kết.
- Bốn loại mô hình gồm quan hệ, hướng đối tượng, cây và đồ thị; mỗi loại biểu diễn dữ liệu theo cấu trúc khác nhau.
- Cấp khái niệm làm rõ bức tranh nghiệp vụ; logic làm rõ thực thể và quan hệ; vật lý nêu cách triển khai bằng bảng, cột và kiểu dữ liệu.
- ERD tập trung vào quan hệ thực thể; UML có các biểu đồ mô tả cấu trúc và hoạt động hệ thống.
- Dữ liệu có cấu trúc hỗ trợ nhập, truy vấn, phân tích và trực quan hóa nhất quán; chất lượng vẫn phụ thuộc cách thu thập và quản lý.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics).

## 14. Bài học tiếp theo

Tiếp tục với [Kiểu dữ liệu trong bảng tính và toán tử Boolean](./06-kieu-du-lieu-trong-bang-tinh-va-toan-tu-boolean.md) để xem bảng tính biểu diễn giá trị dữ liệu ra sao và cách dùng logic Boolean khi phân tích.
