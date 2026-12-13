---
id: "gda-process--20"
title: "Truy vấn SQL cơ bản: SELECT, INSERT, UPDATE, CREATE TABLE, DROP TABLE"
description: "Bạn sẽ đọc dữ liệu, thêm và cập nhật bản ghi, tạo bảng, và nhận diện rủi ro khi xóa bảng bằng SQL."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql-co-ban", "truy-van-sql"]
objectives:
  - "Giải thích truy vấn SQL và phân biệt mục đích của SELECT, INSERT, UPDATE, CREATE TABLE, DROP TABLE."
  - "Đọc và viết truy vấn SELECT có chọn cột và điều kiện lọc."
  - "Vận dụng INSERT và UPDATE để thay đổi dữ liệu có chủ đích."
  - "So sánh việc tải dữ liệu CSV với lưu kết quả vào bảng và nêu cách dùng DROP TABLE an toàn."
prerequisites:
  - "SQL so với bảng tính và các phương ngữ SQL"
assessment: true
---

# Truy vấn SQL cơ bản: SELECT, INSERT, UPDATE, CREATE TABLE, DROP TABLE

> [!SUMMARY] Tóm tắt nhanh
> Truy vấn SQL là chỉ dẫn gửi tới cơ sở dữ liệu để đọc hoặc thay đổi dữ liệu. Nắm vững năm câu lệnh trong bài giúp bạn lấy đúng thông tin, lưu kết quả phù hợp và tránh làm mất dữ liệu ngoài ý muốn.

## 1. Tổng quan

Trong công việc phân tích, bạn thường cần lấy một phần dữ liệu từ bảng, thêm bản ghi mới hoặc chuẩn bị bảng để dùng lại. SQL cung cấp các câu lệnh cho từng việc đó. Bài này nối tiếp phần so sánh SQL với bảng tính và các phương ngữ SQL trong [SQL so với bảng tính và các phương ngữ SQL](./02-sql-so-voi-bang-tinh-va-cac-phuong-ngu-sql.md). Trọng tâm là đọc và thay đổi dữ liệu ở mức cơ bản; các hàm làm sạch chuỗi như DISTINCT, LENGTH, TRIM và SUBSTRING sẽ được học tiếp sau.

## 2. Mục tiêu học tập

- [ ] Giải thích truy vấn SQL và phân biệt mục đích của SELECT, INSERT, UPDATE, CREATE TABLE, DROP TABLE.
- [ ] Đọc và viết truy vấn SELECT có chọn cột và điều kiện lọc.
- [ ] Vận dụng INSERT và UPDATE để thay đổi dữ liệu có chủ đích.
- [ ] So sánh việc tải dữ liệu CSV với lưu kết quả vào bảng và nêu cách dùng DROP TABLE an toàn.

## 3. Kiến thức cần chuẩn bị

Bạn nên đã học [SQL so với bảng tính và các phương ngữ SQL](./02-sql-so-voi-bang-tinh-va-cac-phuong-ngu-sql.md). Một bảng lưu dữ liệu theo hàng và cột; tên bảng giúp xác định nơi lưu, còn tên cột chỉ ra loại thông tin như tên khách hàng hoặc thành phố. SQL có các phương ngữ khác nhau, nên một số chi tiết có thể thay đổi giữa các hệ quản trị cơ sở dữ liệu.

## 4. Thử đoán trước

1. Nếu chỉ cần xem tên và thành phố của khách hàng, câu lệnh nào phù hợp?
2. Điều gì có thể xảy ra nếu chạy UPDATE mà không có WHERE?
3. Kết quả truy vấn có tự động được lưu thành bảng lâu dài không?

## 5. Kiến thức cốt lõi

### 5.1. Truy vấn là chỉ dẫn gửi tới cơ sở dữ liệu

**Query** (truy vấn) là yêu cầu gửi tới cơ sở dữ liệu để yêu cầu nó thực hiện một công việc nhất định. Có truy vấn chỉ đọc dữ liệu, có truy vấn thêm hoặc thay đổi dữ liệu, và có truy vấn tạo hay xóa cấu trúc bảng. Vì vậy, trước khi chạy, hãy nhận diện câu lệnh sẽ chỉ đọc hay sẽ làm thay đổi dữ liệu.

### 5.2. SELECT đọc các cột cần thiết

**SELECT** (chọn dữ liệu) chỉ định những cột muốn lấy từ một bảng. Mẫu cơ bản:

```sql
SELECT column1, column2
FROM table_name
WHERE condition;
```

`FROM` nêu bảng cần đọc. `WHERE` đặt điều kiện lọc; nếu không có WHERE, truy vấn trả về các hàng phù hợp từ bảng theo các cột đã chọn. Dấu `...` trong tài liệu cú pháp thường chỉ rằng có thể liệt kê thêm cột, không phải ký tự cần gõ trong câu lệnh.

### 5.3. INSERT thêm hàng mới

**INSERT INTO** (chèn vào) chỉ định bảng, các cột nhận giá trị và các giá trị mới tương ứng:

```sql
INSERT INTO table_name (column1, column2)
VALUES (value1, value2);
```

Thứ tự giá trị trong VALUES phải khớp với thứ tự cột được nêu. Văn bản được đặt trong nháy đơn, chẳng hạn `'New York'`.

### 5.4. UPDATE sửa giá trị của hàng

**UPDATE** (cập nhật) chỉ định bảng, cột cần thay đổi và điều kiện chọn hàng:

```sql
UPDATE table_name
SET column1 = value1, column2 = value2
WHERE condition;
```

Mệnh đề WHERE rất quan trọng: thiếu nó có thể cập nhật mọi hàng trong bảng. Trước khi chạy, hãy kiểm tra điều kiện bằng một SELECT tương ứng để biết chính xác các hàng bị tác động.

### 5.5. CREATE TABLE tạo bảng

**CREATE TABLE** (tạo bảng) lập một bảng mới với tên cột và kiểu dữ liệu. `IF NOT EXISTS` yêu cầu chỉ tạo nếu bảng chưa tồn tại:

```sql
CREATE TABLE IF NOT EXISTS table_name (
  column1 datatype,
  column2 datatype
);
```

Kiểu dữ liệu (datatype) mô tả dạng giá trị cột có thể lưu, ví dụ số hoặc văn bản. Cú pháp kiểu dữ liệu và các quy tắc bổ sung có thể khác nhau theo phương ngữ SQL.

### 5.6. DROP TABLE xóa cấu trúc bảng

**DROP TABLE** (xóa bảng) loại bỏ bảng không còn cần thiết. `IF EXISTS` tránh lỗi nếu bảng không tồn tại:

```sql
DROP TABLE IF EXISTS table_name;
```

Đây là thao tác có thể làm mất bảng và dữ liệu trong đó. Việc xóa bảng hiện có thường không diễn ra thường xuyên; có thể dọn bảng tạm để cơ sở dữ liệu gọn hơn, nhưng cần xác nhận đúng bảng và quyền hạn trước khi chạy.

### 5.7. Chọn cách lưu kết quả

Kết quả của một truy vấn đọc thường chỉ hiện trong phiên làm việc hoặc bộ nhớ cục bộ của công cụ, không tự động trở thành bảng lâu dài. Nếu chỉ cần phân tích một lần, bạn có thể tải kết quả xuống dạng CSV. Nếu dữ liệu cần cập nhật thường xuyên và được sử dụng liên tục, có thể lưu vào bảng mới; một số môi trường hỗ trợ quy trình làm mới bảng tự động.

| Nhu cầu | Cách phù hợp | Điểm cần cân nhắc |
|---|---|---|
| Phân tích một lần | Tải xuống CSV | Tệp là bản xuất tại thời điểm tải; dữ liệu mới không tự chảy vào tệp |
| Dùng thường xuyên, cần cập nhật | Lưu vào bảng mới và thiết lập làm mới khi môi trường hỗ trợ | Cần quản lý bảng, quyền truy cập và lịch cập nhật |
| Kết quả truy vấn thông thường | Xem trong công cụ hoặc phiên làm việc | Không mặc định được lưu lâu dài |

## 6. Giải thích chi tiết

### Đọc dữ liệu không đồng nghĩa với lọc dữ liệu

SELECT chọn các cột muốn xem. Điều kiện WHERE mới chọn những hàng đáp ứng tiêu chí. Ví dụ, `SELECT name, city FROM customer_address;` chỉ liệt kê hai cột của các hàng trong bảng; câu này chưa giới hạn thành phố. Nếu mục đích là lấy khách hàng ở một số thành phố, hãy thêm WHERE.

Trình tự dễ nhớ là: nêu cột sau SELECT, nêu bảng sau FROM, rồi nêu điều kiện sau WHERE. Điều kiện văn bản thường đặt giá trị trong nháy đơn. Nếu tên bảng có cấu trúc tên dự án hoặc lược đồ, dấu chấm có thể phân tách các phần tên, như `customer_data.customer_address`.

### Câu lệnh thay đổi dữ liệu cần kiểm soát

INSERT thêm hàng, UPDATE sửa giá trị đã có. Trước INSERT, kiểm tra dữ liệu mới có đúng cột và đúng kiểu không; việc thêm trùng một khách hàng cũng có thể gây vấn đề tùy quy tắc bảng. Trước UPDATE, chạy SELECT với cùng điều kiện WHERE để xem phạm vi. Nếu kết quả SELECT rộng hơn dự kiến, chưa nên cập nhật.

> [!TIP] Kiểm tra phạm vi
> Với UPDATE, chạy SELECT các hàng dự kiến tác động cùng điều kiện WHERE trước. So sánh số hàng và giá trị hiện tại với mục tiêu của bạn.

> [!WARNING] Cẩn trọng khi xóa
> UPDATE không có WHERE có thể sửa mọi hàng. DROP TABLE xóa cả bảng và dữ liệu liên quan; đừng chạy chỉ để dọn giao diện khi chưa xác nhận bảng là tạm thời và không còn được sử dụng.

### Bảng truy vấn và bản lưu lâu dài

Việc nhìn thấy kết quả trong cửa sổ truy vấn không có nghĩa là đã lưu một bản dữ liệu lâu dài. Khi cần gửi hoặc phân tích một lần, CSV thường tiện. Khi cần tái sử dụng kết quả được cập nhật, lưu vào bảng mới phù hợp hơn nếu hệ thống hỗ trợ. Hai lựa chọn phục vụ mục đích khác nhau, và cần cân nhắc tần suất cập nhật cũng như cách người khác sẽ dùng dữ liệu.

> [!NOTE] Khác biệt phương ngữ
> Câu lệnh trong bài là mẫu SQL phổ biến. Tên kiểu dữ liệu, cách tham chiếu bảng và một số tùy chọn có thể cần điều chỉnh theo hệ quản trị cơ sở dữ liệu bạn đang dùng.

## 7. Ví dụ minh họa

Giả sử cửa hàng tặng quà cho khách hàng ở New York và Los Angeles. Bảng `customer_data.customer_address` có các cột `name` và `city`. Mục tiêu là lấy danh sách khách đủ điều kiện, chỉ thêm khách mới khi có bản ghi hợp lệ, và sửa thành phố của một khách khi địa chỉ được xác nhận.

**Bước 1: Lọc danh sách khách hàng.**

```sql
SELECT name, city
FROM customer_data.customer_address
WHERE city IN ('New York', 'Los Angeles');
```

SELECT chỉ lấy hai cột cần dùng. WHERE với IN giữ lại hàng có thành phố thuộc một trong hai giá trị. Nếu bỏ WHERE, câu lệnh chỉ liệt kê tên và thành phố của mọi khách hàng, không thực hiện lọc như yêu cầu.

**Bước 2: Thêm khách hàng mới.** Nếu xác nhận khách mới tên John Doe ở New York chưa có bản ghi cần thiết, có thể dùng:

```sql
INSERT INTO customer_address (name, city)
VALUES ('John Doe', 'New York');
```

Tên cột được nêu rõ nên thứ tự hai giá trị dễ đối chiếu. Trước khi chèn, cần kiểm tra quy tắc nhận diện khách hàng để tránh thêm trùng.

**Bước 3: Cập nhật khi có thông tin đã xác minh.** Nếu bản ghi John Doe hiện có nhưng thành phố cần sửa thành Los Angeles, hãy xác định hàng cụ thể:

```sql
UPDATE customer_address
SET city = 'Los Angeles'
WHERE name = 'John Doe';
```

Tên có thể không duy nhất trong dữ liệu thật. Khi đó nên dùng mã khách hàng duy nhất trong WHERE thay cho tên, sau khi xác nhận mã đó.

**Bước 4: Chọn cách giữ kết quả.** Nếu danh sách quà chỉ dùng một lần, tải kết quả truy vấn xuống CSV. Nếu danh sách cần dùng liên tục và cập nhật theo dữ liệu khách hàng, lưu kết quả vào bảng mới và thiết lập làm mới phù hợp với hệ thống.

## 8. Thực hành

Bạn quản lý bảng `customer_address` gồm `name`, `city`, và `customer_id`. Hãy viết truy vấn: lấy tên và thành phố của khách ở Chicago hoặc Seattle; thêm khách Maya Tran ở Chicago với mã `C104`; và đổi thành phố của khách có mã `C104` thành Seattle. Cuối cùng, nêu cách xử lý nếu danh sách kết quả chỉ dùng một lần.

- [ ] Viết SELECT chọn đúng hai cột và lọc hai thành phố.
- [ ] Viết INSERT nêu đủ ba cột và giá trị tương ứng.
- [ ] Viết UPDATE dùng mã khách hàng trong WHERE.
- [ ] Chọn CSV nếu chỉ dùng một lần, hoặc bảng lưu lâu dài nếu cần dùng thường xuyên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```sql
SELECT name, city
FROM customer_address
WHERE city IN ('Chicago', 'Seattle');
```

```sql
INSERT INTO customer_address (name, city, customer_id)
VALUES ('Maya Tran', 'Chicago', 'C104');
```

```sql
UPDATE customer_address
SET city = 'Seattle'
WHERE customer_id = 'C104';
```

Mã khách hàng giúp xác định bản ghi cụ thể hơn tên. Nếu danh sách chỉ cần phân tích một lần, tải xuống CSV; nếu cần cập nhật và tái sử dụng, cân nhắc lưu kết quả vào bảng mới.

</details>

## 9. Những lỗi thường gặp

- **Nhầm SELECT với WHERE** — SELECT chọn cột; WHERE lọc hàng theo điều kiện.
- **Nhầm xem kết quả với lưu kết quả** — kết quả hiển thị không mặc định được lưu lâu dài; dùng CSV cho nhu cầu một lần hoặc lưu bảng khi cần tái sử dụng.
- **Nhầm UPDATE có WHERE với UPDATE không WHERE** — điều kiện giới hạn hàng bị sửa; thiếu điều kiện có thể ảnh hưởng mọi hàng.
- **Nhầm DROP TABLE với xóa một hàng** — DROP TABLE loại bỏ cả bảng; cần xác nhận mục tiêu trước khi chạy.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích truy vấn SQL là gì bằng một tình huống bạn có thể gặp khi phân tích dữ liệu.
2. Hãy mô tả vai trò riêng của SELECT, FROM và WHERE.
3. Hãy giải thích vì sao UPDATE cần điều kiện rõ ràng và cách kiểm tra điều kiện đó.
4. Hãy nêu khi nào bạn chọn tải CSV và khi nào bạn lưu kết quả vào bảng.

## 11. Câu hỏi ôn tập

### Câu 1

Bạn cần xem tên và thành phố của khách hàng trong bảng `customer_address`. Câu lệnh nào chỉ định đúng hai cột cần đọc?

A. `SELECT name, city FROM customer_address;`  
B. `INSERT INTO customer_address (name, city);`  
C. `UPDATE customer_address SET name, city;`  
D. `DROP TABLE customer_address;`  

**Đáp án:** A. **Giải thích:** SELECT đọc các cột được nêu; INSERT thêm dữ liệu, UPDATE thay đổi giá trị và DROP TABLE xóa bảng.

### Câu 2

Bạn muốn lấy tên khách hàng ở New York. Từ khóa nào đặt điều kiện lọc hàng?

A. `VALUES`  
B. `WHERE`  
C. `SET`  
D. `DROP`  

**Đáp án:** B. **Giải thích:** WHERE giới hạn hàng theo điều kiện. VALUES cung cấp giá trị cho INSERT, SET nêu giá trị cập nhật, còn DROP dùng để xóa bảng.

### Câu 3

Bạn cần thêm Maya Tran ở Chicago vào bảng `customer_address`. Câu lệnh nào phù hợp?

A. `SELECT name, city FROM customer_address;`  
B. `UPDATE customer_address SET city = 'Chicago' WHERE name = 'Maya Tran';`  
C. `INSERT INTO customer_address (name, city) VALUES ('Maya Tran', 'Chicago');`  
D. `DROP TABLE IF EXISTS customer_address;`  

**Đáp án:** C. **Giải thích:** INSERT INTO thêm hàng mới và VALUES cung cấp tên, thành phố. SELECT chỉ đọc, UPDATE sửa hàng hiện có, DROP TABLE xóa bảng.

### Câu 4

Bạn muốn cập nhật thành phố cho khách có mã `C104`, đồng thời cần kiểm tra an toàn trước khi chạy (chọn nhiều).

A. Dùng UPDATE với điều kiện `WHERE customer_id = 'C104'`.  
B. Bỏ WHERE để chắc chắn mọi bản ghi được cập nhật.  
C. Chạy SELECT với điều kiện `customer_id = 'C104'` để xem hàng mục tiêu trước.  
D. Dùng DROP TABLE để thay đổi thành phố.  

**Đáp án:** A, C. **Giải thích:** WHERE giới hạn hàng được cập nhật, còn SELECT với cùng điều kiện giúp kiểm tra phạm vi. B có thể sửa mọi hàng; D xóa bảng thay vì sửa giá trị.

### Câu 5

Đúng hay sai: `CREATE TABLE IF NOT EXISTS` tạo bảng mới nếu bảng cùng tên chưa tồn tại.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** IF NOT EXISTS là điều kiện để chỉ tạo bảng khi bảng đó chưa có; cú pháp chi tiết có thể tùy hệ quản trị.

### Câu 6

Bạn chỉ cần phân tích danh sách kết quả một lần rồi chia sẻ tệp. Lựa chọn nào phù hợp nhất?

A. Xóa bảng nguồn sau khi truy vấn.  
B. Tải kết quả xuống dạng CSV.  
C. Dùng UPDATE để lưu kết quả truy vấn.  
D. Tạo nhiều bản sao của bảng nguồn.  

**Đáp án:** B. **Giải thích:** CSV phù hợp cho kết quả chỉ dùng một lần. Xóa bảng nguồn là không cần thiết và nguy hiểm; UPDATE không phải cách lưu kết quả truy vấn, còn tạo nhiều bản sao làm dữ liệu rối hơn.

### Câu 7

Giải thích ngắn vì sao cần thận trọng với `DROP TABLE` và nêu một tình huống có thể cân nhắc dùng lệnh này.

**Đáp án:** DROP TABLE có thể xóa bảng cùng dữ liệu, nên cần xác nhận đúng bảng và chắc rằng không còn được dùng. Có thể cân nhắc xóa bảng tạm không còn cần thiết sau khi xác minh.

## 12. Tóm tắt kiến thức

- Truy vấn SQL là chỉ dẫn yêu cầu cơ sở dữ liệu thực hiện công việc.
- SELECT chọn cột cần đọc; WHERE lọc các hàng theo điều kiện.
- INSERT INTO thêm hàng; UPDATE sửa giá trị và cần WHERE để giới hạn phạm vi.
- CREATE TABLE tạo bảng mới; IF NOT EXISTS giúp tránh tạo lại bảng đã có.
- Kết quả truy vấn không mặc định được lưu lâu dài: dùng CSV cho nhu cầu một lần, hoặc lưu bảng cho nhu cầu thường xuyên.
- DROP TABLE xóa cả bảng; chỉ dùng sau khi xác nhận bảng có thể loại bỏ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Làm sạch bằng SQL: DISTINCT, LENGTH, TRIM và SUBSTRING](./04-distinct-length-trim-va-substring.md) để học cách nhận diện giá trị khác nhau và chuẩn hóa chuỗi văn bản.
