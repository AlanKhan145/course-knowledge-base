---
id: "gda-case--13"
title: "Ôn tập Module 3 và tổng kết khóa"
description: "Ôn lại truy vấn SQL, quản lý dữ liệu và danh mục công việc để hoàn thành một case study có thể trình bày chuyên nghiệp."
order: 5
duration: 32
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "case-study"]
objectives:
  - "Giải thích và phân biệt các thuật ngữ SQL trọng tâm của Module 3."
  - "Vận dụng truy vấn, JOIN, ràng buộc, view, index và trigger trong tình huống phù hợp."
  - "Đánh giá cách xây dựng case study trung thực, có trách nhiệm thành một mục portfolio."
  - "Lập lộ trình từ đề bài phân tích đến sản phẩm công khai có liên kết trong CV."
prerequisites:
  - "View, chỉ mục và trigger"
assessment: true
---

# Ôn tập Module 3 và tổng kết khóa

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống lại SQL từ truy vấn đến quản lý cấu trúc, đồng thời kết nối kỹ năng đó với case study và portfolio.
> Bạn sẽ luyện đọc kết quả truy vấn, chọn cách trình bày dự án có trách nhiệm và lập bước tiếp theo sau khóa học.

## 1. Tổng quan

Module 3 là bảng tra cứu những thao tác SQL thường gặp: lấy và lọc dữ liệu, nhóm và tổng hợp, kết hợp bảng, áp dụng toán tử tập hợp, quản lý cấu trúc và sửa dữ liệu. Bài này giúp bạn nối các thao tác ấy thành một quy trình có thể dùng khi phân tích: xác định câu hỏi, truy vấn dữ liệu, kiểm tra kết quả rồi diễn giải phát hiện.

Khóa 8 cũng khép lại hành trình của chứng chỉ. Case study cho thấy cách xử lý một vấn đề phân tích; portfolio lưu lại dự án và cách bạn làm việc để người khác có thể đánh giá. Một truy vấn đúng vẫn cần được đặt trong câu chuyện có mục tiêu, dữ liệu được phép sử dụng và lời giải thích dễ kiểm chứng.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của SELECT, WHERE, GROUP BY, HAVING và các hàm tổng hợp.
- [ ] So sánh các kiểu JOIN, toán tử tập hợp và các cấu trúc PRIMARY KEY, FOREIGN KEY, view, index, trigger.
- [ ] Vận dụng truy vấn SQL để xác định kết quả trên dữ liệu mẫu và kiểm tra kết quả bằng tay.
- [ ] Mô tả cách chuyển một case study thành mục portfolio trung thực, có trách nhiệm và dễ xem xét.

## 3. Kiến thức cần chuẩn bị

Ôn cách lọc, sắp xếp, nhóm và tính tổng hợp trong [Truy vấn một bảng: lọc, sắp xếp, nhóm và hàm tổng hợp](./01-truy-van-mot-bang-loc-sap-xep-nhom-va-ham-tong-hop.md). Tiếp đó xem lại [Truy vấn nhiều bảng: các loại JOIN và toán tử tập hợp](./02-truy-van-nhieu-bang-join-va-toan-tu-tap-hop.md) để phân biệt cách ghép hàng. Phần quản lý dữ liệu được nhắc trong [Quản lý bảng, ràng buộc và sửa dữ liệu](./03-quan-ly-bang-rang-buoc-va-sua-du-lieu.md).

Bài liền trước là [View, chỉ mục và trigger](./04-view-chi-muc-va-trigger.md). Bài đó giúp bạn nhớ cách tạo lớp truy vấn tái sử dụng, hỗ trợ tìm kiếm bằng chỉ mục và phản ứng với sự kiện dữ liệu.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Case study trong tuyển dụng"] --> B["Giải theo sáu bước"]
B --> C["Danh mục công việc"]
C --> D["SQL: truy vấn và lọc"]
D --> E["JOIN và toán tử tập hợp"]
E --> F["Bảng, ràng buộc và sửa dữ liệu"]
F --> G["View, index và trigger"]
G --> H["Kiểm tra quyền và ẩn danh"]
H --> I["Đăng lên nền tảng công khai"]
I --> J["Đặt liên kết vào CV"]
```

Case study bắt đầu bằng một câu hỏi cần giải quyết; quy trình sáu bước giúp biến câu hỏi thành phân tích có thể giải thích. SQL hỗ trợ lấy, kết hợp và kiểm soát dữ liệu trong quá trình đó. Portfolio lưu lại quy trình và kết quả theo cách người xem có thể hiểu, còn quyền sử dụng và ẩn danh cần được kiểm tra trước khi công khai. Sau cùng, liên kết dự án có thể được đưa vào CV để nhà tuyển dụng tìm thấy sản phẩm.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **case study** (tình huống nghiên cứu) | Bài toán thực tế hoặc giả định được phân tích có cấu trúc để đưa ra kết luận, khuyến nghị. | Phân tích nguyên nhân đơn hàng giao trễ. |
| **portfolio** (danh mục công việc) | Tập hợp dự án thể hiện kỹ năng, quy trình và kết quả làm việc. | Một dự án phân tích có câu hỏi, truy vấn và kết luận. |
| **SELECT** (chọn dữ liệu) | Chỉ định cột cần lấy từ bảng; dấu * thường yêu cầu mọi cột. | Lấy tên và giá từ bảng sản phẩm. |
| **WHERE** (lọc dòng) | Chỉ giữ các dòng thỏa điều kiện. | Chỉ lấy đơn có trạng thái đã giao. |
| **GROUP BY** (nhóm dòng) | Gom dòng theo một hay nhiều cột để tính tổng hợp theo nhóm. | Tổng doanh thu theo phòng ban. |
| **HAVING** (lọc nhóm) | Lọc kết quả nhóm, thường sau GROUP BY và phép tổng hợp. | Chỉ giữ phòng ban có tổng doanh thu vượt ngưỡng. |
| **JOIN** (kết nối bảng) | Ghép các dòng từ bảng theo điều kiện liên quan giữa chúng. | Nối nhân viên với phòng ban qua mã phòng. |
| **UNION** (hợp kết quả) | Nối các dòng từ hai truy vấn tương thích; UNION loại dòng trùng, UNION ALL giữ cả dòng trùng. | Gộp danh sách mã từ hai khu vực. |
| **PRIMARY KEY** (khóa chính) | Cột hoặc nhóm cột xác định duy nhất mỗi dòng; không được NULL. | Mã đơn hàng. |
| **FOREIGN KEY** (khóa ngoại) | Cột tham chiếu khóa ở bảng khác để duy trì quan hệ hợp lệ. | Mã phòng ban trong bảng nhân viên. |
| **view** (khung nhìn) | Truy vấn được lưu tên để dùng như một bảng logic. | View chỉ hiện tên và phòng ban nhân viên. |
| **index** (chỉ mục) | Cấu trúc hỗ trợ tìm kiếm hoặc truy xuất theo cột; có thể làm tăng chi phí ghi và lưu trữ. | Chỉ mục trên mã đơn thường dùng lọc. |
| **trigger** (kích hoạt) | Tác vụ tự chạy khi sự kiện INSERT, UPDATE hoặc DELETE xảy ra. | Ghi nhận thay đổi trước khi cập nhật dòng. |
| **AVG, COUNT, SUM, MAX, MIN** (hàm tổng hợp) | Lần lượt tính trung bình, số lượng, tổng, lớn nhất và nhỏ nhất. COUNT(*) đếm mọi dòng; COUNT(cột) bỏ qua NULL. | Tổng giá trị đơn hàng dùng SUM. |
| **NULL** (giá trị chưa có) | Biểu thị dữ liệu vắng mặt hoặc chưa biết; kiểm tra bằng IS NULL/IS NOT NULL. | Tìm nhân viên chưa có ngày nghỉ việc. |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> LEFT JOIN kết hợp bảng bên trái với bảng bên phải; ví dụ đúng là t1 với t2. UNIQUE phải tham chiếu những cột đã khai báo, chẳng hạn UNIQUE(c2, c3) khi bảng có c2 và c3. NULL cần kiểm tra bằng IS NULL, không dùng = NULL. COUNT(*) đếm tất cả dòng còn COUNT(cột) bỏ qua giá trị NULL. UPDATE hoặc DELETE thiếu WHERE tác động lên mọi dòng; hãy chạy SELECT với điều kiện dự kiến trước khi sửa.

> [!NOTE] Khác biệt giữa các hệ quản trị
> MINUS là cách gọi của Oracle; PostgreSQL, SQL Server, SQLite và BigQuery dùng EXCEPT cho ý nghĩa tương ứng. LIMIT … OFFSET được dùng trong PostgreSQL, MySQL, SQLite và BigQuery; SQL Server dùng TOP hoặc OFFSET … FETCH. MySQL không có FULL OUTER JOIN. Đổi tên cột nên dùng RENAME COLUMN c1 TO c2 để diễn đạt rõ; SQL Server dùng thủ tục sp_rename. CREATE TEMPORARY VIEW, CREATE RECURSIVE VIEW và CREATE OR MODIFY TRIGGER là mẫu khái quát, cú pháp thực tế khác giữa các hệ. DROP INDEX ở MySQL và SQL Server cần thêm ON tên_bảng. Kiểm tra tài liệu của hệ quản trị đang dùng trước khi chạy câu lệnh.

## 6. Ví dụ minh họa

Giả sử bảng orders có dữ liệu sau. Ta muốn tính tổng tiền theo trạng thái, chỉ giữ nhóm có tổng ít nhất 50.

| status | amount |
|---|---:|
| shipped | 30 |
| shipped | 25 |
| pending | 40 |
| pending | 5 |

```sql
SELECT status, SUM(amount) AS total
FROM orders
GROUP BY status
HAVING SUM(amount) >= 50;
```

Tính tay: nhóm shipped có 30 + 25 = 55; nhóm pending có 40 + 5 = 45. HAVING giữ shipped vì 55 đạt điều kiện, loại pending vì 45 nhỏ hơn 50. WHERE không thay thế HAVING ở đây: WHERE lọc từng dòng trước khi nhóm, còn điều kiện này áp dụng lên tổng của nhóm.

Giả sử bảng employees có mã phòng ban và bảng departments có tên phòng ban.

| employees.emp_name | employees.dept_id |
|---|---:|
| An | 1 |
| Bình | 2 |
| Chi | 3 |

| departments.dept_id | departments.dept_name |
|---:|---|
| 1 | Sales |
| 2 | Data |

Muốn giữ mọi nhân viên, kể cả người chưa có phòng tương ứng, dùng LEFT JOIN. Kết quả mong đợi là An—Sales, Bình—Data, Chi—NULL: hai mã 1 và 2 khớp; mã 3 không có dòng bên phải nên vẫn giữ nhân viên Chi và các cột departments là NULL.

```sql
SELECT e.emp_name, d.dept_name
FROM employees AS e
LEFT JOIN departments AS d
  ON e.dept_id = d.dept_id;
```

Giả sử bảng items có ba giá trị 10, 10 và NULL. COUNT(*) cho 3 vì có ba dòng; COUNT(price) cho 2 vì giá trị NULL bị bỏ qua. Đây là lý do phải chọn đúng biểu thức đếm thay vì suy ra số dòng từ COUNT(cột).

```sql
SELECT COUNT(*) AS rows_all, COUNT(price) AS prices_present
FROM items;
```

## 7. Những lỗi thường gặp

- WHERE và HAVING: WHERE lọc dòng trước khi nhóm; HAVING lọc nhóm sau phép tổng hợp.
- INNER JOIN và LEFT JOIN: INNER chỉ giữ cặp khớp; LEFT vẫn giữ mọi dòng phía trái.
- UNION và UNION ALL: UNION loại dòng trùng; UNION ALL giữ dòng trùng.
- PRIMARY KEY và FOREIGN KEY: khóa chính định danh dòng trong bảng; khóa ngoại liên kết đến khóa ở bảng khác.
- View và bảng: view lưu truy vấn logic; không mặc định là bản sao độc lập của dữ liệu.
- Index và ràng buộc: index hỗ trợ truy xuất; UNIQUE hoặc PRIMARY KEY quy định tính hợp lệ, dù một số định nghĩa có thể được triển khai bằng chỉ mục.
- DELETE và TRUNCATE: DELETE có thể lọc dòng bằng WHERE; TRUNCATE xóa dữ liệu toàn bảng. Cú pháp và hành vi chi tiết tùy hệ quản trị.
- UPDATE/DELETE không có WHERE: câu lệnh có thể ảnh hưởng mọi dòng. Kiểm tra tập dòng bằng SELECT trước.
- NULL và giá trị rỗng: NULL không đồng nghĩa với số 0 hay chuỗi rỗng; dùng IS NULL.

## 8. Câu hỏi ôn tập

### Câu 1

Bảng orders có các dòng sau. Kết quả của truy vấn là gì?

| status | amount |
|---|---:|
| shipped | 30 |
| shipped | 25 |
| pending | 40 |
| pending | 5 |

```sql
SELECT status, SUM(amount) AS total
FROM orders
GROUP BY status
HAVING SUM(amount) >= 50;
```

A. shipped, 55  
B. pending, 45  
C. shipped, 30  
D. Không có dòng nào  

**Đáp án:** A. **Giải thích:** shipped có tổng 55 nên được giữ; pending có tổng 45 nên bị lọc. 30 là một dòng riêng lẻ, không phải tổng nhóm.

### Câu 2

Bảng employees và departments có dữ liệu sau. Truy vấn LEFT JOIN trả về điều gì?

| employees.emp_name | employees.dept_id |
|---|---:|
| An | 1 |
| Bình | 2 |
| Chi | 3 |

| departments.dept_id | departments.dept_name |
|---:|---|
| 1 | Sales |
| 2 | Data |

```sql
SELECT e.emp_name, d.dept_name
FROM employees AS e
LEFT JOIN departments AS d
  ON e.dept_id = d.dept_id;
```

A. Chỉ Chi với NULL  
B. An—Sales, Bình—Data, Chi—NULL  
C. An—Sales và Bình—Data  
D. An—Data, Bình—Sales, Chi—NULL  

**Đáp án:** B. **Giải thích:** LEFT JOIN giữ cả ba dòng phía employees. Mã 1 và 2 khớp; mã 3 không khớp nên dept_name là NULL. C là kết quả gần với INNER JOIN.

### Câu 3

Bảng items có giá trị price là 10, 10 và NULL. Cặp kết quả COUNT(*) và COUNT(price) là gì?

A. 2 và 3  
B. 2 và 2  
C. 3 và 2  
D. 3 và 3  

**Đáp án:** C. **Giải thích:** COUNT(*) đếm cả ba dòng. COUNT(price) đếm hai giá trị không NULL. A đảo thứ tự; D tính cả NULL trong COUNT(price).

### Câu 4

Một bảng products có cột category và price. Muốn tính giá trung bình cho từng category, câu truy vấn nào phù hợp?

A. SELECT category, AVG(price) FROM products GROUP BY category;  
B. SELECT category, AVG(price) FROM products WHERE AVG(price) GROUP BY category;  
C. SELECT category, price FROM products HAVING category;  
D. SELECT AVG(category), price FROM products;  

**Đáp án:** A. **Giải thích:** GROUP BY tạo nhóm theo category và AVG tính trung bình trong từng nhóm. WHERE không dùng để lọc kết quả tổng hợp theo cách ở B; HAVING mới là mệnh đề lọc nhóm.

### Câu 5

Hai truy vấn trả về danh sách mã sản phẩm tương thích. Cần gộp chúng và giữ cả các mã trùng xuất hiện ở cả hai tập. Dùng toán tử nào?

A. INTERSECT  
B. UNION  
C. EXCEPT  
D. UNION ALL  

**Đáp án:** D. **Giải thích:** UNION ALL nối các dòng và giữ trùng. UNION loại trùng; INTERSECT chỉ lấy phần giao; EXCEPT lấy phần có ở truy vấn đầu nhưng không ở truy vấn sau.

### Câu 6

Giả sử bảng customers có cột email. Muốn tìm các dòng chưa có email, điều kiện nào đúng?

A. email = NULL  
B. email IS NULL  
C. email == NULL  
D. email BETWEEN NULL AND NULL  

**Đáp án:** B. **Giải thích:** NULL được kiểm tra bằng IS NULL. Các phép so sánh bằng thông thường không xác định sự vắng mặt của giá trị.

### Câu 7

Giả sử nhân viên phân tích muốn sửa department_id của các nhân viên trong một phòng cụ thể. Bước an toàn nào nên làm trước UPDATE?

A. Chạy UPDATE không có WHERE để xác nhận kết nối.  
B. Xóa bảng rồi tạo lại bằng CREATE TABLE.  
C. Chạy SELECT với đúng điều kiện WHERE để xem các dòng sẽ bị ảnh hưởng.  
D. Tạo trigger để sửa mọi dòng trước khi xem dữ liệu.  

**Đáp án:** C. **Giải thích:** SELECT cùng điều kiện cho biết tập dòng dự kiến. UPDATE thiếu WHERE có thể đổi toàn bộ bảng; các lựa chọn còn lại không xác nhận phạm vi thay đổi.

### Câu 8

Đúng hay sai: PRIMARY KEY có thể gồm nhiều cột kết hợp để định danh duy nhất một dòng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khóa chính có thể là một cột hoặc tổ hợp nhiều cột. Giá trị tổ hợp phải định danh duy nhất mỗi dòng và không được NULL.

### Câu 9

Giả sử một nhóm phân tích muốn giữ mọi phòng ban trong bảng departments, kể cả phòng chưa có nhân viên. Bảng nào nên đứng bên trái của LEFT JOIN?

A. Bảng employees, vì mọi nhân viên đều cần xuất hiện.  
B. Bảng departments, vì LEFT JOIN giữ mọi dòng của bảng trái.  
C. Bảng bất kỳ, vì LEFT JOIN luôn giữ mọi dòng của cả hai bảng.  
D. Không thể dùng JOIN nếu có phòng chưa có nhân viên.  

**Đáp án:** B. **Giải thích:** Đặt departments bên trái để giữ toàn bộ phòng ban. LEFT JOIN không đảm bảo giữ mọi dòng cả hai phía; đó là mục tiêu của FULL OUTER JOIN ở hệ quản trị hỗ trợ.

### Câu 10

Một bảng có cột id, name và price. Câu lệnh nào tạo bảng với khóa chính, tên bắt buộc có dữ liệu và giá mặc định bằng 0?

A. CREATE TABLE items (id INT, name VARCHAR, price INT);  
B. CREATE TABLE items (id INT PRIMARY KEY, name VARCHAR NOT NULL, price INT DEFAULT 0);  
C. ALTER TABLE items DROP COLUMN price;  
D. INSERT INTO items (id, name, price) VALUES (1, 'Bút', 0);  

**Đáp án:** B. **Giải thích:** CREATE TABLE khai báo ba cột cùng các ràng buộc yêu cầu. A thiếu ràng buộc; C xóa cột; D thêm một dòng chứ không tạo cấu trúc bảng.

### Câu 11

Đúng hay sai: Một view có thể đặt tên cho truy vấn để người dùng tái sử dụng như một bảng logic.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** View là truy vấn được lưu dưới tên và có thể được truy vấn như một bảng logic. Cách tạo và tùy chọn cụ thể phụ thuộc hệ quản trị.

### Câu 12

Giả sử một nhóm muốn tự động thực hiện một tác vụ sau khi có dòng mới được INSERT vào bảng person. Thành phần nào phù hợp nhất?

A. Index  
B. View  
C. Trigger  
D. FOREIGN KEY  

**Đáp án:** C. **Giải thích:** Trigger được kích hoạt theo sự kiện như INSERT, UPDATE hoặc DELETE và có thể chạy trước hoặc sau sự kiện. Index hỗ trợ truy xuất; view lưu truy vấn; khóa ngoại kiểm soát quan hệ.

### Câu 13

Giả sử một ứng viên dùng dữ liệu công khai để làm case study trong portfolio. Việc nào thể hiện tính trung thực và trách nhiệm?

A. Nêu câu hỏi, quy trình, giới hạn dữ liệu và phân biệt rõ kết quả tự làm với phần tham khảo.  
B. Bỏ qua giới hạn dữ liệu để kết luận có vẻ chắc chắn hơn.  
C. Đưa dữ liệu cá nhân nhận diện được lên trang công khai để làm dự án sinh động.  
D. Ghi tên mình là tác giả của mọi tài liệu được sao chép.  

**Đáp án:** A. **Giải thích:** Portfolio cần trình bày trung thực quy trình và quyền sử dụng dữ liệu. Không nên phóng đại kết luận, công khai thông tin nhận diện không được phép hoặc nhận công của người khác.

### Câu 14

Giả sử một ứng viên có dự án phân tích tốt nhưng người xem khó tìm thấy. Bước phù hợp để kết nối portfolio với hồ sơ ứng tuyển là gì?

A. Xóa phần mô tả quy trình để CV ngắn hơn.  
B. Chỉ ghi tên nền tảng mà không dẫn tới dự án.  
C. Đưa liên kết dự án vào CV và mô tả ngắn câu hỏi cùng kết quả.  
D. Thay toàn bộ dự án bằng danh sách công cụ đã cài.  

**Đáp án:** C. **Giải thích:** Liên kết giúp nhà tuyển dụng mở dự án; mô tả ngắn nêu giá trị và bối cảnh. Công cụ đơn lẻ không thay thế bằng chứng về quy trình phân tích.

### Câu 15

Nêu các bước chính để chuyển một case study thành dự án có thể đưa vào portfolio một cách có trách nhiệm.

**Đáp án:** Làm rõ câu hỏi và giải case theo sáu bước, ghi lại quy trình và kết quả, kiểm tra quyền sử dụng dữ liệu cùng việc ẩn danh, rồi công khai dự án phù hợp và thêm liên kết vào CV.

### Câu 16

Nêu sự khác nhau giữa một view và một index, và cho biết mỗi loại giải quyết vấn đề gì.

**Đáp án:** View lưu một truy vấn dưới tên để tái sử dụng như bảng logic. Index hỗ trợ tìm hoặc truy xuất dữ liệu theo cột; nó không thay thế nội dung truy vấn hay ràng buộc dữ liệu.

### Câu 17

Một dự án SQL đưa ra kết luận từ dữ liệu thiếu nhiều giá trị. Nêu hai điều cần kiểm tra hoặc trình bày trước khi đăng dự án công khai.

**Đáp án:** Kiểm tra cách xử lý NULL và ảnh hưởng của dữ liệu thiếu đến phép đếm hoặc kết luận; trình bày giới hạn đó rõ ràng. Đồng thời rà soát quyền sử dụng dữ liệu và ẩn danh thông tin cá nhân trước khi công khai.

## 9. Tóm tắt kiến thức

- SELECT lấy cột; WHERE lọc dòng; GROUP BY tạo nhóm; hàm tổng hợp tính chỉ số; HAVING lọc nhóm.
- JOIN kết hợp bảng theo quan hệ; chọn loại JOIN theo việc cần giữ dòng không khớp ở phía nào.
- UNION loại trùng, UNION ALL giữ trùng; INTERSECT lấy phần giao; EXCEPT hoặc MINUS lấy phần chênh lệch tùy hệ.
- PRIMARY KEY định danh dòng, FOREIGN KEY liên kết bảng; view lưu truy vấn logic, index hỗ trợ truy xuất, trigger phản ứng với sự kiện.
- NULL cần được kiểm tra riêng; COUNT(*) và COUNT(cột) có cách đếm khác nhau; xác định phạm vi SELECT trước khi cập nhật hoặc xóa.
- Một portfolio tốt cho thấy câu hỏi, quy trình, kết luận có căn cứ và cách xử lý dữ liệu có trách nhiệm.
- Chứng chỉ khép lại ở đây; bước tiếp theo là tự làm case study hoàn chỉnh, viết thành mục portfolio công khai phù hợp và đưa liên kết vào CV.

## 10. Bài học tiếp theo

Đây là bài cuối khóa, không có bài tiếp theo. Hãy bắt tay vào một case study hoàn chỉnh theo sáu bước Ask–Act với dữ liệu bạn được phép sử dụng. Ghi lại câu hỏi, cách chuẩn bị và phân tích, kết quả cùng giới hạn; kiểm tra quyền sử dụng và ẩn danh trước khi công khai. Sau đó viết dự án thành một mục trong portfolio và đưa liên kết vào CV.
