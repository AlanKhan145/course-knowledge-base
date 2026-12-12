---
id: "gda-foundations--19"
title: "Bắt đầu với SQL"
description: "Giải thích SQL, cấu trúc truy vấn cơ bản và cách viết câu lệnh dễ đọc để lấy dữ liệu từ cơ sở dữ liệu."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "co-so-du-lieu"]
objectives:
  - "Giải thích vai trò của SQL và truy vấn trong việc làm việc với cơ sở dữ liệu."
  - "Phân biệt chức năng của SELECT, FROM và WHERE trong một truy vấn."
  - "Vận dụng cú pháp cơ bản, điều kiện lọc, bí danh và chú thích SQL."
  - "Nhận biết cách viết SQL rõ ràng và các khác biệt nhỏ giữa hệ quản trị cơ sở dữ liệu."
prerequisites:
  - "Cơ bản về bảng tính"
assessment: true
---

# Bắt đầu với SQL

> [!SUMMARY] Tóm tắt nhanh
> SQL giúp nhà phân tích yêu cầu cơ sở dữ liệu trả về đúng cột và đúng hàng cần xem. Nắm cấu trúc SELECT, FROM và WHERE là bước đầu để khai thác dữ liệu có tổ chức ở quy mô lớn.

## 1. Tổng quan

Bảng tính phù hợp để xem và xử lý những tập dữ liệu vừa phải, nhưng dữ liệu của tổ chức có thể nằm trong các cơ sở dữ liệu lớn với nhiều bảng. **SQL** (Structured Query Language — ngôn ngữ truy vấn có cấu trúc) cho phép bạn giao tiếp với cơ sở dữ liệu để lấy và phân tích dữ liệu. Trong bài này, bạn sẽ học cách đọc và viết truy vấn cơ bản bằng ba mệnh đề SELECT, FROM và WHERE. Đây là phần tiếp nối kiến thức về bảng tính, đồng thời chuẩn bị cho bài về trực quan hóa dữ liệu và cách chọn bộ công cụ.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của SQL và truy vấn trong việc làm việc với cơ sở dữ liệu.
- [ ] Phân biệt chức năng của SELECT, FROM và WHERE trong một truy vấn.
- [ ] Vận dụng cú pháp cơ bản, điều kiện lọc, bí danh và chú thích SQL.
- [ ] Nhận biết cách viết SQL rõ ràng và các khác biệt nhỏ giữa hệ quản trị cơ sở dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Cơ bản về bảng tính](./01-co-ban-ve-bang-tinh.md). Hãy nhớ rằng bảng tính sắp xếp dữ liệu thành hàng và cột; mỗi cột thường chứa một loại thông tin, còn mỗi hàng thường mô tả một đối tượng hoặc sự kiện. SQL cũng làm việc với dữ liệu dạng bảng, nhưng truy vấn được thực thi bên trong một cơ sở dữ liệu.

## 4. Thử đoán trước

1. Nếu chỉ cần tên và tác giả của sách, bạn sẽ chỉ định điều đó ở phần nào của truy vấn?
2. Câu lệnh nào giúp lấy những đơn hàng trong một ngày cụ thể?
3. Viết hoa từ khóa SQL có làm thay đổi kết quả truy vấn không?

## 5. Kiến thức cốt lõi

### 5.1. SQL và cơ sở dữ liệu

SQL là ngôn ngữ dùng để yêu cầu cơ sở dữ liệu thực hiện các thao tác với dữ liệu. Cơ sở dữ liệu là nơi lưu trữ, tổ chức các bảng và thực thi câu lệnh SQL. SQL có thể giúp tìm kiếm văn bản hoặc số liệu, lọc loại dữ liệu cụ thể và thực hiện tính toán. Nó thường phù hợp khi dữ liệu lớn hoặc phức tạp đến mức bảng tính trở nên khó quản lý.

Có thể hình dung SQL như một cách làm việc với các bảng ở quy mô lớn hơn bảng tính. Đây chỉ là phép so sánh để hình dung: cơ sở dữ liệu có thể chứa nhiều bảng liên kết, nhiều người dùng và quy tắc quản lý mà một bảng tính đơn lẻ không có.

### 5.2. Truy vấn và cú pháp

**Query** (truy vấn) là yêu cầu lấy dữ liệu hoặc thông tin từ cơ sở dữ liệu. Mỗi ngôn ngữ lập trình có **syntax** (cú pháp): tập quy tắc quy định từ khóa, ký hiệu, dấu câu và thứ tự sắp xếp. Một truy vấn hợp lệ cần tuân thủ cú pháp mà hệ quản trị cơ sở dữ liệu hiểu được.

Cấu trúc nền tảng thường gặp gồm:

| Mệnh đề | Vai trò | Câu hỏi cần tự đặt |
|---|---|---|
| SELECT | Chọn cột muốn lấy ra | Muốn xem những thông tin nào? |
| FROM | Chọn bảng chứa dữ liệu | Các thông tin đó nằm ở bảng nào? |
| WHERE | Lọc các hàng theo điều kiện | Chỉ cần những hàng nào? |

### 5.3. Ba mệnh đề thường dùng

**SELECT** cho biết cột nào cần hiển thị. Ví dụ, nếu bảng books có cột title và author, truy vấn sau chỉ yêu cầu hai cột đó:

```sql
SELECT title, author
FROM books;
```

**FROM** chỉ định bảng để lấy dữ liệu. Dấu sao trong SELECT * có nghĩa là lấy tất cả cột của bảng được chỉ định:

```sql
SELECT *
FROM products;
```

SELECT * hữu ích khi khám phá cấu trúc bảng, nhưng với truy vấn dùng thường xuyên, nêu rõ các cột cần thiết thường giúp kết quả gọn và dễ kiểm soát hơn.

**WHERE** đặt điều kiện để chỉ trả về những hàng phù hợp. Ví dụ, truy vấn dưới đây lấy tên học viên có tuổi lớn hơn 18:

```sql
SELECT name
FROM students
WHERE age > 18;
```

### 5.4. Điều kiện lọc

Điều kiện có thể kiểm tra bằng nhau hoặc tìm mẫu văn bản. Chuỗi ký tự thường được đặt trong dấu nháy đơn:

```sql
SELECT *
FROM orders
WHERE order_date = '2024-09-25';
```

Điều kiện LIKE dùng mẫu văn bản. Ký tự % thường đại diện cho không hoặc nhiều ký tự trong mẫu; vì vậy 'Ch%' khớp với giá trị bắt đầu bằng Ch:

```sql
WHERE field1 LIKE 'Ch%'
```

### 5.5. Trình bày câu lệnh dễ đọc

Từ khóa SQL thường được viết hoa để người đọc dễ phân biệt chúng với tên bảng và tên cột. Việc xuống dòng, thụt lề hợp lý giúp truy vấn dài dễ xem và sửa hơn. Dấu chấm phẩy kết thúc câu lệnh trong nhiều môi trường; một số hệ quản trị hoặc công cụ có thể không bắt buộc khi chỉ chạy một câu lệnh, nên hãy làm theo quy ước của môi trường đang dùng.

```sql
SELECT column1, column2
FROM table_name
WHERE condition;
```

### 5.6. Chú thích và bí danh

**Comment** (chú thích) giải thích mục đích truy vấn cho chính bạn hoặc người cùng làm. Chú thích một dòng bắt đầu bằng --; phần giữa /* và */ là chú thích dạng khối:

```sql
-- Truy vấn quan trọng kết hợp với bảng accounts
SELECT account_id
FROM accounts;

/* Đây là cột lưu trữ họ của khách hàng */
```

**Alias** (bí danh) là tên tạm đặt cho cột hoặc bảng, thường dùng AS. Bí danh giúp câu lệnh dễ đọc khi tên thật dài hoặc khó hiểu:

```sql
SELECT actual_column_name AS my_column_alias
FROM actual_table_name AS my_table_alias;
```

### 5.7. SQL trên các hệ quản trị khác nhau

Các hệ quản trị cơ sở dữ liệu chia sẻ nhiều cấu trúc và nguyên tắc SQL cơ bản, nên SELECT, FROM và WHERE thường quen thuộc ở nhiều nơi. Tuy vậy, cú pháp chi tiết hoặc tính năng riêng có thể khác nhau. Khi chuyển truy vấn giữa các hệ thống, hãy kiểm tra tài liệu của hệ quản trị đang sử dụng thay vì giả định mọi câu lệnh đều giống hệt nhau.

## 6. Giải thích chi tiết

Một truy vấn cơ bản có thể được đọc theo trình tự ý nghĩa: chọn cột muốn xem, xác định bảng chứa chúng, rồi đặt điều kiện để giới hạn hàng. Cách nghĩ này giúp phân tích yêu cầu kinh doanh thành câu lệnh. Chẳng hạn, yêu cầu “xem tên của học viên trên 18 tuổi” tương ứng với cột name, bảng students và điều kiện age > 18.

SQL vận hành trong một cơ sở dữ liệu có khả năng hiểu và thực thi câu lệnh. Điều này khác với việc mở một tệp bảng tính độc lập: bạn cần truy cập đúng cơ sở dữ liệu và bảng. Cơ sở dữ liệu có thể lưu trữ lượng dữ liệu lớn hơn và cấu trúc phức tạp hơn, nhưng điều đó không khiến mọi tác vụ đều cần SQL. Với tập dữ liệu nhỏ, bảng tính vẫn có thể thuận tiện.

> [!TIP] Mẹo  
> Trước khi viết truy vấn, diễn đạt yêu cầu bằng ba câu: cần cột nào, bảng nào chứa chúng, và cần giữ lại hàng nào.

Viết hoa từ khóa và thụt lề là quy ước trình bày, thường không làm thay đổi ý nghĩa truy vấn. Dấu chấm phẩy có vai trò kết thúc câu lệnh trong nhiều công cụ, nhưng tính bắt buộc phụ thuộc môi trường. Thói quen viết rõ ràng giúp người khác hiểu truy vấn, tìm lỗi và sửa lại sau này.

> [!WARNING] Cảnh báo  
> SELECT * trả về tất cả cột. Trên bảng lớn hoặc chứa trường không cần thiết, việc lấy toàn bộ dữ liệu có thể làm kết quả khó xem và tốn tài nguyên hơn. Hãy chọn cột cụ thể khi đã biết mình cần gì.

Dấu nháy đơn trong điều kiện văn bản phân biệt giá trị văn bản với tên cột hoặc từ khóa. Điều kiện LIKE cũng không có nghĩa là so khớp chính xác; nó tìm theo mẫu. Ví dụ, 'Ch%' nhắm đến các giá trị bắt đầu bằng Ch. Cách diễn giải ký tự đại diện và một số chi tiết cú pháp có thể phụ thuộc hệ thống.

> [!NOTE] Ghi chú  
> Alias là tên dùng trong kết quả hoặc trong phạm vi truy vấn; nó không đổi tên vĩnh viễn cột hay bảng trong cơ sở dữ liệu.

Chú thích không phải là điều kiện lọc và không làm thay đổi dữ liệu được truy vấn. Chúng là văn bản dành cho người đọc mã. Dùng chú thích để ghi mục đích hoặc một điểm cần nhớ, đồng thời giữ chúng ngắn gọn và cập nhật.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn xem tên sản phẩm và giá của các mặt hàng có giá trên 100. Bảng products có các cột product_name, price và category. Ta chỉ cần hai cột đầu, nên không cần trả về toàn bộ cột.

Bước 1: Xác định cột cần xem: product_name và price. Đưa chúng vào SELECT.

Bước 2: Xác định bảng chứa các cột: products. Đặt sau FROM.

Bước 3: Giới hạn hàng theo yêu cầu price > 100. Đặt điều kiện sau WHERE.

Bước 4: Đặt bí danh cho cột giá để kết quả dễ đọc và định dạng câu lệnh nhiều dòng.

```sql
SELECT
  product_name,
  price AS product_price
FROM products
WHERE price > 100;
```

SELECT chỉ lấy tên sản phẩm và giá; FROM xác định bảng; WHERE loại bỏ các hàng có giá bằng hoặc thấp hơn 100. Bí danh product_price giúp nhãn cột trong kết quả rõ ràng hơn. Nếu muốn kiểm tra nhanh mọi cột của bảng, có thể dùng SELECT *, nhưng cách đó không cần thiết cho yêu cầu này.

## 8. Thực hành

Một thư viện lưu sách trong bảng books, có các cột title, author, publication_year và category. Hãy viết truy vấn lấy tên sách và tác giả của các hàng có category bắt đầu bằng chữ “Tr” (theo mẫu không phân biệt nội dung sau đó). Đặt bí danh author_name cho cột tác giả. Thêm một chú thích một dòng nêu mục đích truy vấn.

- [ ] Chọn đúng hai cột trong SELECT.
- [ ] Nêu đúng bảng trong FROM.
- [ ] Dùng WHERE với LIKE và mẫu 'Tr%'.
- [ ] Dùng AS để đặt bí danh.
- [ ] Thêm chú thích bằng --.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```sql
-- Lấy tên và tác giả sách thuộc nhóm có tên bắt đầu bằng Tr
SELECT
  title,
  author AS author_name
FROM books
WHERE category LIKE 'Tr%';
```

Truy vấn chọn hai cột cần thiết, đọc từ bảng books, rồi lọc các hàng có category khớp mẫu. Alias chỉ đổi tên cột trong kết quả truy vấn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm SELECT với FROM** — SELECT chọn cột cần hiển thị; FROM xác định bảng chứa chúng.
- **Nhầm WHERE với việc chọn cột** — WHERE lọc hàng theo điều kiện; nó không quyết định cột nào xuất hiện.
- **Nhầm bí danh với đổi tên vĩnh viễn** — AS tạo tên dùng trong truy vấn hoặc kết quả, không sửa cấu trúc cơ sở dữ liệu.
- **Nhầm viết hoa, thụt lề với yêu cầu cú pháp bắt buộc** — đây chủ yếu là quy ước giúp dễ đọc; thứ tự và cấu trúc mệnh đề mới cần tuân cú pháp, còn dấu chấm phẩy tùy môi trường.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. SQL là gì và cần có thành phần nào để thực thi một truy vấn?
2. SELECT, FROM và WHERE trả lời ba câu hỏi nào?
3. Vì sao cần cân nhắc trước khi dùng SELECT *?
4. Chú thích và bí danh giúp ích gì, và chúng không làm thay đổi điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Trong SQL, một truy vấn thường là gì?

A. Yêu cầu lấy dữ liệu hoặc thông tin từ cơ sở dữ liệu  
B. Tên của một bảng dữ liệu  
C. Quy tắc đặt màu cho biểu đồ  
D. Một bản sao của bảng tính  

**Đáp án:** A. **Giải thích:** Truy vấn là yêu cầu gửi đến cơ sở dữ liệu. B là một đối tượng có thể được truy vấn; C là thiết kế trực quan; D không mô tả truy vấn.

### Câu 2

Mệnh đề nào xác định bảng chứa dữ liệu cần lấy?

A. WHERE  
B. FROM  
C. SELECT  
D. LIKE  

**Đáp án:** B. **Giải thích:** FROM nêu bảng cần đọc. WHERE lọc hàng; SELECT chọn cột; LIKE là toán tử so khớp mẫu.

### Câu 3

Bạn muốn lấy hai cột title và author từ bảng books. Câu lệnh nào phù hợp?

A. SELECT books FROM title, author;  
B. FROM title, author WHERE books;  
C. SELECT title, author FROM books;  
D. WHERE title, author FROM books;  

**Đáp án:** C. **Giải thích:** SELECT nêu hai cột và FROM nêu bảng. A đảo vai trò bảng và cột; B và D không tạo cấu trúc truy vấn cơ bản hợp lệ.

### Câu 4

Điều kiện nào chọn hàng có field1 bắt đầu bằng “Ch”?

A. WHERE field1 = 'Ch%'  
B. WHERE field1 LIKE '%Ch'  
C. WHERE field1 > 'Ch%'  
D. WHERE field1 LIKE 'Ch%'  

**Đáp án:** D. **Giải thích:** LIKE 'Ch%' tìm giá trị bắt đầu bằng Ch. A dùng phép bằng để so khớp chính xác; B tìm mẫu kết thúc bằng Ch; C không biểu đạt việc tìm mẫu.

### Câu 5

Bạn muốn lấy toàn bộ các cột của bảng products. Câu lệnh nào đúng?

A. SELECT * FROM products;  
B. SELECT products FROM *;  
C. SELECT all FROM products;  
D. FROM products SELECT *;  

**Đáp án:** A. **Giải thích:** SELECT * FROM products là câu lệnh hợp lệ để lấy mọi cột. B đặt bảng ở vị trí cột và dấu sao ở vị trí bảng; C coi all là tên cột chứ không phải ký hiệu lấy mọi cột; D đảo thứ tự mệnh đề.

### Câu 6

Đúng hay sai: Viết hoa từ khóa SQL thường giúp dễ đọc, nhưng bản thân cách viết hoa thường không đổi ý nghĩa truy vấn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Viết hoa thường là quy ước trình bày để phân biệt từ khóa với tên cột, bảng. Nó thường không quyết định kết quả truy vấn.

### Câu 7

Dấu -- trong SQL thường dùng để làm gì?

A. Đặt bí danh cho một cột  
B. Bắt đầu chú thích một dòng  
C. Lọc dữ liệu có giá trị âm  
D. Kết thúc mọi câu truy vấn  

**Đáp án:** B. **Giải thích:** Hai dấu gạch ngang bắt đầu chú thích một dòng. AS dùng cho bí danh; điều kiện lọc được viết trong WHERE; dấu chấm phẩy thường kết thúc câu lệnh.

### Câu 8

Nêu ngắn gọn vai trò của SELECT, FROM và WHERE, rồi giải thích vì sao các hệ quản trị cơ sở dữ liệu có thể dùng SQL cơ bản tương tự nhưng vẫn có khác biệt.

**Đáp án:** SELECT chọn cột, FROM chọn bảng, WHERE lọc hàng theo điều kiện. Các hệ thống chia sẻ cấu trúc cơ bản nhưng có thể khác về cú pháp chi tiết hoặc tính năng riêng.

### Câu 9

Những phát biểu nào đúng về truy vấn SQL cơ bản? (chọn nhiều)

A. `SELECT` cho biết cột nào được lấy ra  
B. `FROM` cho biết dữ liệu được lấy từ bảng nào  
C. `WHERE` dùng để đặt tên bí danh cho cột  
D. `WHERE` dùng để giữ lại các hàng thỏa điều kiện  

**Đáp án:** A, B, D. **Giải thích:** `SELECT` chọn cột, `FROM` chọn bảng, `WHERE` lọc hàng theo điều kiện. C sai vì bí danh được đặt bằng `AS`, không phải `WHERE`.

## 12. Tóm tắt kiến thức

- SQL là ngôn ngữ giao tiếp với cơ sở dữ liệu và hữu ích khi làm việc với dữ liệu lớn hoặc có cấu trúc phức tạp.
- Truy vấn là yêu cầu lấy thông tin; cú pháp quy định cách viết yêu cầu đó.
- SELECT chọn cột, FROM xác định bảng, WHERE lọc hàng.
- SELECT * lấy mọi cột; LIKE có thể so khớp mẫu như 'Ch%'.
- Viết hoa, thụt lề, chú thích và bí danh giúp câu lệnh dễ đọc; chi tiết cú pháp có thể khác giữa các hệ quản trị.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 1: Foundations: Data, Data, Everywhere.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Trực quan hóa dữ liệu và cách chọn bộ công cụ](./03-truc-quan-hoa-du-lieu-va-bo-cong-cu.md) để tìm hiểu cách trình bày dữ liệu và lựa chọn công cụ phù hợp với nhiệm vụ phân tích.
