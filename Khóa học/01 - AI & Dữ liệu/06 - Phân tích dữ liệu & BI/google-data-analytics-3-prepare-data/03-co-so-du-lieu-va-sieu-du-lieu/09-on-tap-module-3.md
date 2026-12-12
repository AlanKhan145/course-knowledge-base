---
id: "gda-prepare--27"
title: "Ôn tập Module 3: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa cơ sở dữ liệu, siêu dữ liệu và nguồn dữ liệu để phân biệt thuật ngữ và vận dụng chúng trong câu hỏi ôn tập."
order: 9
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "co-so-du-lieu", "sieu-du-lieu"]
objectives:
  - "Giải thích các thuật ngữ cốt lõi về cơ sở dữ liệu, siêu dữ liệu và nguồn dữ liệu."
  - "Phân biệt khóa chính, khóa ngoại và các loại siêu dữ liệu."
  - "Vận dụng kiến thức về CSV, SQL, quản trị dữ liệu và lọc dữ liệu vào tình huống."
  - "Tự đánh giá mức độ nắm vững nội dung Module 3 qua câu hỏi trắc nghiệm và tự luận."
prerequisites:
  - "Sắp xếp và lọc dữ liệu"
assessment: true
---

# Ôn tập Module 3: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối kiến thức về cơ sở dữ liệu, siêu dữ liệu, nguồn dữ liệu và thao tác truy vấn. Nắm được các mối liên hệ ấy giúp bạn chọn đúng dữ liệu, hiểu giới hạn của nó và giải thích kết quả phân tích có căn cứ.

## 1. Tổng quan

Module 3 đi từ cách dữ liệu được lưu trong các bảng có quan hệ, đến cách siêu dữ liệu mô tả và quản lý dữ liệu, rồi mở rộng sang nguồn nội bộ, bên ngoài và dữ liệu công khai. Bạn cũng đã gặp CSV, các hàm nhập dữ liệu, câu truy vấn SQL, cùng thao tác sắp xếp và lọc.

Bài ôn tập này giúp bạn kiểm tra cả thuật ngữ lẫn cách áp dụng. Khi làm, hãy chú ý chức năng của mỗi khái niệm: khóa dùng để nhận diện hoặc liên kết hàng; siêu dữ liệu cung cấp ngữ cảnh; còn câu truy vấn xác định dữ liệu cần lấy.

## 2. Mục tiêu học tập

- [ ] Giải thích được các thuật ngữ về cơ sở dữ liệu và câu truy vấn.
- [ ] So sánh được siêu dữ liệu mô tả, cấu trúc và quản trị.
- [ ] Phân biệt dữ liệu nội bộ, bên ngoài, CSV và các nguồn công khai.
- [ ] Vận dụng kiến thức module để chọn cách tổ chức, truy xuất và kiểm tra dữ liệu.

## 3. Kiến thức cần chuẩn bị

Nếu cần ôn lại bảng và khóa, đọc [Cơ sở dữ liệu quan hệ, khóa chính và khóa ngoại](./01-co-so-du-lieu-quan-he-khoa-chinh-va-khoa-ngoai.md) và [Chuẩn hóa dữ liệu, SQL và các loại khóa](./02-chuan-hoa-sql-va-cac-loai-khoa.md). Phần siêu dữ liệu được trình bày trong [Siêu dữ liệu và ba loại siêu dữ liệu](./03-sieu-du-lieu-va-ba-loai-sieu-du-lieu.md). Bạn cũng có thể xem lại [Sắp xếp và lọc dữ liệu](./08-sap-xep-va-loc-du-lieu.md), bài ngay trước bài này.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Cơ sở dữ liệu"] --> B["Bảng và khóa"]
B --> C["Quan hệ và chuẩn hóa"]
C --> D["SQL: SELECT FROM WHERE"]
A --> E["Siêu dữ liệu"]
E --> F["Mô tả, cấu trúc, quản trị"]
F --> G["Quản trị dữ liệu và kho siêu dữ liệu"]
A --> H["Nguồn nội bộ, bên ngoài, dữ liệu mở"]
H --> I["CSV và hàm nhập"]
I --> J["Sắp xếp và lọc"]
```

Cơ sở dữ liệu tổ chức dữ liệu thành các bảng, và khóa tạo liên kết có thể truy vấn được. Chuẩn hóa giúp hạn chế việc lưu lặp lại cùng thông tin ở nhiều nơi. SQL cho phép chỉ định cột, bảng và tiêu chí cần lấy.

Siêu dữ liệu cho biết dữ liệu nói về điều gì, được tổ chức ra sao và có nguồn kỹ thuật nào. Khi được quản lý nhất quán, nó giúp người phân tích tìm và đánh giá tập dữ liệu.

Dữ liệu có thể đến từ bên trong tổ chức, từ bên ngoài hoặc từ nguồn mở. Sau khi nhập, sắp xếp và lọc giúp tập trung vào phần phù hợp với câu hỏi phân tích.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Administrative metadata** (siêu dữ liệu quản trị) | *“Metadata that indicates the technical source of a digital asset”* — thông tin về nguồn kỹ thuật của tài sản số. | Loại tệp và thiết bị tạo ảnh. |
| **CSV (comma-separated values) file** (tệp giá trị phân tách bằng dấu phẩy) | *“A delimited text file that uses a comma to separate values”* — tệp văn bản có các giá trị thường được ngăn bằng dấu phẩy. | Một dòng dữ liệu gồm mã, tên, ngày. |
| **Data governance** (quản trị dữ liệu) | *“A process for ensuring the formal management of a company’s data assets”* — quy trình bảo đảm tài sản dữ liệu được quản lý chính thức. | Quy định ai chịu trách nhiệm và cách xử lý dữ liệu. |
| **Descriptive metadata** (siêu dữ liệu mô tả) | *“Metadata that describes a piece of data and can be used to identify it at a later point in time”* — mô tả dữ liệu để nhận diện lại về sau. | Tên, tác giả và tiêu đề sách. |
| **Foreign key** (khóa ngoại) | *“A field within a database table that is a primary key in another table”* — trường tham chiếu đến khóa chính ở bảng khác. | `customer_id` trong bảng đơn hàng trỏ đến khách hàng. |
| **FROM** (mệnh đề FROM) | *“The section of a query that indicates where the selected data comes from”* — phần truy vấn nêu bảng hoặc nguồn lấy dữ liệu. | `FROM orders` chọn bảng đơn hàng làm nguồn. |
| **Geolocation** (định vị địa lý) | *“The geographical location of a person or device by means of digital information”* — vị trí địa lý của người hoặc thiết bị được xác định bằng thông tin số. | Vị trí gắn với ảnh chụp. |
| **Metadata** (siêu dữ liệu) | *“Data about data”* — dữ liệu mô tả dữ liệu khác, cung cấp ngữ cảnh. | Thời điểm và thiết bị tạo tệp. |
| **Metadata repository** (kho lưu trữ siêu dữ liệu) | *“A database created to store metadata”* — cơ sở dữ liệu chuyên để lưu siêu dữ liệu. | Nơi tra cứu vị trí và cấu trúc các bảng. |
| **Naming conventions** (quy tắc đặt tên) | *“Consistent guidelines that describe the content, creation date, and version of a file in its name”* — hướng dẫn nhất quán đưa nội dung, ngày tạo và phiên bản vào tên tệp. | `don-hang_2026-12_v02.csv`. |
| **Normalized database** (cơ sở dữ liệu chuẩn hóa) | *“A database in which only related data is stored in each table”* — cơ sở dữ liệu tổ chức mỗi bảng quanh một nhóm dữ liệu liên quan, giảm lặp. | Bảng khách hàng riêng, bảng đơn hàng riêng. |
| **Notebook** (sổ tay lập trình) | *“An interactive, editable programming environment for creating data reports and showcasing data skills”* — môi trường lập trình tương tác, có thể chỉnh sửa để tạo báo cáo và thể hiện kỹ năng dữ liệu. | Notebook ghi mã, kết quả và giải thích. |
| **Primary key** (khóa chính) | *“An identifier in a database that references a column in which each value is unique”* — định danh dựa trên cột có giá trị duy nhất cho mỗi hàng. | `customer_id` duy nhất trong bảng khách hàng. |
| **Redundancy** (dư thừa dữ liệu) | *“When the same piece of data is stored in two or more places”* — cùng một thông tin được lưu ở từ hai nơi trở lên. | Địa chỉ khách hàng lặp trong nhiều hàng đơn hàng. |
| **Schema** (lược đồ) | *“A way of describing how something, such as data, is organized”* — cách mô tả tổ chức của dữ liệu. | Lược đồ nêu bảng, cột và kiểu dữ liệu. |
| **SELECT** (mệnh đề SELECT) | *“The section of a query that indicates the subset of a dataset”* — phần truy vấn chỉ định tập con dữ liệu cần lấy, thường là các cột. | `SELECT customer_id, total`. |
| **Structural metadata** (siêu dữ liệu cấu trúc) | *“Metadata that indicates how a piece of data is organized and whether it is part of one or more than one data collection”* — cho biết cách dữ liệu được sắp xếp và thuộc một hay nhiều bộ sưu tập. | Mô tả thứ tự chương và trang trong sách. |
| **WHERE** (mệnh đề WHERE) | *“The section of a query that specifies criteria that the requested data must meet”* — phần truy vấn đặt điều kiện cho dữ liệu được yêu cầu. | `WHERE status = 'paid'`. |
| **World Health Organization** (Tổ chức Y tế Thế giới, WHO) | *“An organization whose primary role is to direct and coordinate international health within the United Nations system”* — tổ chức có vai trò chính là định hướng và điều phối y tế quốc tế trong hệ thống Liên Hợp Quốc. | Có Global Health Observatory để khám phá dữ liệu sức khỏe. |

## 6. Ví dụ minh họa

**Tình huống 1: Nhận diện loại siêu dữ liệu.** Một tổ chức có dữ liệu nằm ở nhiều hệ thống và cần biết một trường dữ liệu xuất hiện tại những vị trí nào. Hãy hỏi thông tin đó đang mô tả điều gì. Nếu nó cho biết cách các phần dữ liệu được sắp xếp hoặc liên kết, đó là siêu dữ liệu cấu trúc. Siêu dữ liệu mô tả giúp tìm và nhận diện một mục; siêu dữ liệu quản trị tập trung vào nguồn kỹ thuật. Vì vậy, câu hỏi về vị trí và tổ chức dữ liệu phù hợp nhất với loại cấu trúc.

**Tình huống 2: Đánh giá dữ liệu bên ngoài.** Một tổ chức muốn kết hợp dữ liệu bên thứ ba với dữ liệu nội bộ. Trước hết, dùng siêu dữ liệu để kiểm tra nguồn gốc, định nghĩa, thời điểm cập nhật và cấu trúc. Sau đó đối chiếu định nghĩa và chuẩn hóa cách biểu diễn để hai tập có thể kết hợp. Không nên xóa siêu dữ liệu đến: làm vậy có thể mất thông tin cần thiết để đánh giá độ tin cậy. Cũng không nên thay siêu dữ liệu nội bộ một cách máy móc; cần thống nhất có kiểm soát.

**Tình huống 3: Đọc truy vấn.** Giả sử cần lấy mã khách hàng và tổng đơn từ bảng đơn hàng, chỉ với đơn đã thanh toán. `SELECT` nêu các cột cần lấy, `FROM` nêu bảng nguồn, còn `WHERE` đặt điều kiện. Phương án gọi `FROM` là điều kiện sai vì đó là vai trò của `WHERE`; gọi `SELECT` là bảng nguồn cũng sai vì bảng được nêu sau `FROM`.

## 7. Những lỗi thường gặp

- **Khóa chính và khóa ngoại:** khóa chính nhận diện duy nhất hàng trong bảng của nó; khóa ngoại liên kết sang khóa chính ở bảng khác. Một bảng có thể có nhiều khóa ngoại.
- **Ba loại siêu dữ liệu:** mô tả giúp nhận diện; cấu trúc cho biết tổ chức và quan hệ; quản trị ghi nhận thông tin kỹ thuật phục vụ quản lý tài sản số.
- **Siêu dữ liệu và dữ liệu thực tế:** siêu dữ liệu mô tả dữ liệu, không thay thế nội dung dữ liệu cần phân tích.
- **Chuẩn hóa và lược đồ:** chuẩn hóa là cách tổ chức để giảm lặp và duy trì tính toàn vẹn; lược đồ mô tả cấu trúc dữ liệu.
- **SELECT, FROM, WHERE:** lần lượt là phần dữ liệu cần lấy, nơi lấy và tiêu chí phải thỏa mãn.
- **Dữ liệu bên ngoài và dữ liệu mở:** dữ liệu bên ngoài được tạo hoặc lưu ngoài tổ chức; dữ liệu mở là dữ liệu được phép truy cập, sử dụng và chia sẻ theo điều kiện mở.
- **Sắp xếp và lọc:** sắp xếp đổi thứ tự hiển thị; lọc chỉ hiển thị các hàng đáp ứng tiêu chí.

## 8. Câu hỏi ôn tập

### Câu 1

Một cơ sở dữ liệu quan hệ chứa một loạt các _____ có thể được kết nối để hình thành mối quan hệ.

A. Bảng  
B. Trường  
C. Ô  
D. Bảng tính  

**Đáp án:** A. **Giải thích:** Cơ sở dữ liệu quan hệ gồm các bảng liên kết qua trường chung. Trường là thành phần trong bảng; ô là một giá trị; bảng tính không phải đáp án khái quát cho cấu trúc cơ sở dữ liệu quan hệ.

### Câu 2

Thuật ngữ nào chỉ định danh tham chiếu đến một cột mà mỗi giá trị là duy nhất trong bảng?

A. Quan hệ  
B. Trường  
C. Khóa ngoại  
D. Khóa chính  

**Đáp án:** D. **Giải thích:** Khóa chính nhận diện duy nhất mỗi hàng. Quan hệ là liên kết giữa dữ liệu; trường là cột; khóa ngoại tham chiếu khóa chính của bảng khác.

### Câu 3

Quá trình nào giúp giảm dữ liệu dư thừa, tăng tính toàn vẹn và giảm độ phức tạp trong cơ sở dữ liệu?

A. Xử lý  
B. Tổ hợp  
C. Chuẩn hóa  
D. Lặp lại  

**Đáp án:** C. **Giải thích:** Chuẩn hóa tổ chức dữ liệu và phân chia thông tin liên quan vào các bảng thích hợp. Các lựa chọn còn lại không mô tả quy trình này.

### Câu 4

Khi làm việc với cơ sở dữ liệu quan hệ, nhà phân tích viết _____ để yêu cầu dữ liệu từ các bảng.

A. Truy vấn  
B. Khóa  
C. Chương trình  
D. Mối quan hệ  

**Đáp án:** A. **Giải thích:** Truy vấn, thường viết bằng SQL, yêu cầu dữ liệu cụ thể. Khóa và quan hệ hỗ trợ tổ chức hoặc liên kết; chương trình là khái niệm rộng hơn.

### Câu 5

Một doanh nghiệp cần biết một cột dữ liệu được tổ chức và liên kết với những bảng nào. Loại siêu dữ liệu nào phù hợp nhất?

A. Quản trị  
B. Mô tả  
C. Cấu trúc  
D. Định vị  

**Đáp án:** C. **Giải thích:** Siêu dữ liệu cấu trúc mô tả cách dữ liệu được tổ chức và quan hệ giữa các phần. Mô tả hỗ trợ nhận diện; quản trị nói về nguồn kỹ thuật; định vị không phải loại trong ba loại chính của module.

### Câu 6

Một trường học gán mỗi học sinh một mã ID duy nhất trong bảng học sinh. Mã này đóng vai trò gì?

A. Khóa ngoại  
B. Khóa chính  
C. Lược đồ  
D. Kho siêu dữ liệu  

**Đáp án:** B. **Giải thích:** Mã duy nhất nhận diện mỗi hàng nên làm khóa chính. Khóa ngoại tham chiếu sang bảng khác; lược đồ mô tả cấu trúc; kho siêu dữ liệu lưu thông tin mô tả dữ liệu.

### Câu 7

Một tổ chức muốn kết hợp tập dữ liệu bên thứ ba với dữ liệu nội bộ. Chọn tất cả hành động phù hợp.

A. Dùng siêu dữ liệu để đánh giá chất lượng và độ tin cậy của dữ liệu đến  
B. Xóa siêu dữ liệu của tập dữ liệu đến trước khi kiểm tra  
C. Dùng siêu dữ liệu để chuẩn hóa các tập dữ liệu  
D. Giữ nguyên mọi định nghĩa khác nhau mà không đối chiếu  

**Đáp án:** A, C. **Giải thích:** Siêu dữ liệu hỗ trợ đánh giá và thống nhất cấu trúc. Xóa siêu dữ liệu làm mất ngữ cảnh; bỏ qua khác biệt định nghĩa có thể khiến việc kết hợp sai lệch.

### Câu 8

Điền vào chỗ trống: Data _____ là quy trình bảo đảm tài sản dữ liệu của tổ chức được quản lý chính thức.

A. Thu thập  
B. Tổ chức  
C. Lưu trữ  
D. Quản trị  

**Đáp án:** D. **Giải thích:** Data governance là quản trị dữ liệu, bao gồm trách nhiệm và quy trình quản lý tài sản dữ liệu. Thu thập, tổ chức và lưu trữ chỉ là các hoạt động riêng lẻ.

### Câu 9

Trong truy vấn SQL, phần nào chỉ định bảng hoặc nguồn dữ liệu được lấy?

A. SELECT  
B. FROM  
C. WHERE  
D. ORDER BY  

**Đáp án:** B. **Giải thích:** `FROM` chỉ nguồn. `SELECT` chỉ các cột hoặc tập con cần lấy; `WHERE` đặt điều kiện; `ORDER BY` sắp xếp kết quả.

### Câu 10

Một truy vấn chỉ lấy các hàng có trạng thái là “đã thanh toán”. Phần nào xác định điều kiện này?

A. WHERE  
B. FROM  
C. SELECT  
D. Schema  

**Đáp án:** A. **Giải thích:** `WHERE` lọc hàng theo tiêu chí. `FROM` chọn bảng, `SELECT` chọn phần dữ liệu cần lấy, còn schema mô tả cấu trúc.

### Câu 11

Tệp CSV là loại tệp nào?

A. Tệp ảnh có thông tin vị trí  
B. Cơ sở dữ liệu chỉ lưu khóa  
C. Tệp văn bản có giá trị phân tách, thường bằng dấu phẩy  
D. Báo cáo chỉ đọc từ notebook  

**Đáp án:** C. **Giải thích:** CSV là văn bản thuần với các trường phân tách bằng dấu phẩy theo quy ước phổ biến. Các phương án còn lại mô tả loại tài nguyên khác.

### Câu 12

Đúng hay sai: Siêu dữ liệu cấu trúc có thể cho biết một mục dữ liệu thuộc một hay nhiều bộ sưu tập.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Siêu dữ liệu cấu trúc cho biết cách dữ liệu được tổ chức và liệu nó thuộc một hay nhiều tập hợp.

### Câu 13

Đúng hay sai: Khóa ngoại trong một bảng thường tham chiếu đến khóa chính ở bảng khác.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khóa ngoại tạo liên kết giữa bảng chứa nó và bảng có khóa chính được tham chiếu.

### Câu 14

Nêu ngắn gọn vai trò của kho lưu trữ siêu dữ liệu đối với nhà phân tích.

**Đáp án:** Kho lưu trữ siêu dữ liệu tập trung thông tin mô tả dữ liệu như nguồn gốc, vị trí và cấu trúc. Nhờ đó nhà phân tích dễ tìm, hiểu và đánh giá dữ liệu trước khi sử dụng.

### Câu 15

Phân biệt sắp xếp dữ liệu với lọc dữ liệu bằng một câu cho mỗi thao tác.

**Đáp án:** Sắp xếp thay đổi thứ tự các hàng theo tiêu chí như tên hoặc ngày. Lọc chỉ hiển thị các hàng thỏa mãn điều kiện đã chọn.

### Câu 16

Nêu một lý do nhà phân tích có thể bổ sung dữ liệu bên ngoài cho phân tích dùng dữ liệu nội bộ.

**Đáp án:** Dữ liệu nội bộ có thể chưa cung cấp bức tranh toàn cảnh. Dữ liệu bên ngoài có thể bổ sung ngữ cảnh hoặc thông tin cần thiết để trả lời câu hỏi phân tích.

## 9. Tóm tắt kiến thức

- Cơ sở dữ liệu quan hệ gồm các bảng liên kết qua trường chung; khóa chính nhận diện hàng, khóa ngoại tham chiếu sang bảng khác.
- Chuẩn hóa giúp giảm lưu trữ lặp và hỗ trợ tính toàn vẹn.
- Siêu dữ liệu là dữ liệu về dữ liệu; ba loại chính là mô tả, cấu trúc và quản trị.
- Kho lưu trữ siêu dữ liệu giúp tập trung thông tin để tìm và hiểu dữ liệu; quản trị dữ liệu xác định cách quản lý tài sản dữ liệu.
- CSV lưu dữ liệu dạng văn bản với giá trị phân tách; dữ liệu cũng có thể được nhập từ bảng tính hoặc nguồn công khai.
- Trong SQL, `SELECT` chỉ phần cần lấy, `FROM` chỉ nguồn, `WHERE` đặt tiêu chí.
- Sắp xếp đổi thứ tự; lọc giới hạn các hàng được hiển thị.

## 10. Bài học tiếp theo

Tiếp theo, bạn sẽ học [Tổ chức dữ liệu gọn gàng: quy tắc đặt tên, thư mục và lưu trữ](../04-to-chuc-va-bao-ve-du-lieu/01-to-chuc-du-lieu-quy-tac-dat-ten-thu-muc-luu-tru.md), mở đầu Module 4 về tổ chức và bảo vệ dữ liệu.
