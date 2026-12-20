---
id: "gda-case--11"
title: "Quản lý bảng, ràng buộc và sửa dữ liệu"
description: "Bạn sẽ biết cách tạo và thay đổi bảng, áp dụng ràng buộc, thêm sửa xóa dữ liệu an toàn bằng SQL."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "quan-ly-du-lieu"]
objectives:
  - "Giải thích vai trò của các lệnh tạo và thay đổi cấu trúc bảng."
  - "So sánh và vận dụng các ràng buộc toàn vẹn dữ liệu thường gặp."
  - "Viết lệnh INSERT, UPDATE và DELETE phù hợp với tình huống."
  - "Phân biệt DELETE, TRUNCATE và DROP, đồng thời kiểm tra phạm vi trước khi sửa dữ liệu."
prerequisites:
  - "Truy vấn nhiều bảng: các loại JOIN và toán tử tập hợp"
assessment: true
---

# Quản lý bảng, ràng buộc và sửa dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn thay đổi cấu trúc bảng, đặt quy tắc bảo vệ dữ liệu và thực hiện thêm, sửa, xóa có kiểm soát. Những thao tác này có thể ảnh hưởng nhiều dòng hoặc làm mất cả bảng, vì vậy cần kiểm tra phạm vi trước khi chạy.

## 1. Tổng quan
Truy vấn thường đọc dữ liệu để trả lời câu hỏi; quản lý bảng và sửa dữ liệu còn thay đổi nơi lưu trữ hoặc chính dữ liệu đó. SQL cung cấp lệnh tạo, xóa, đổi tên và điều chỉnh bảng, cùng các ràng buộc để ngăn dữ liệu không hợp lệ. Khi thêm, sửa hoặc xóa bản ghi, điều kiện và thứ tự thao tác quyết định kết quả. Bài này tiếp nối phần truy vấn nhiều bảng và chuẩn bị cho bài về view, chỉ mục và trigger.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của các lệnh tạo và thay đổi cấu trúc bảng.
- [ ] So sánh và vận dụng các ràng buộc toàn vẹn dữ liệu thường gặp.
- [ ] Viết lệnh INSERT, UPDATE và DELETE phù hợp với tình huống.
- [ ] Phân biệt DELETE, TRUNCATE và DROP, đồng thời kiểm tra phạm vi trước khi sửa dữ liệu.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Truy vấn nhiều bảng: các loại JOIN và toán tử tập hợp](./02-truy-van-nhieu-bang-join-va-toan-tu-tap-hop.md). Hãy nhớ rằng bảng gồm các cột và dòng; truy vấn `SELECT` đọc dữ liệu theo điều kiện. `NULL` biểu thị giá trị chưa biết hoặc không có, không phải số 0 hay chuỗi rỗng.

## 4. Thử đoán trước
1. Nếu bỏ `WHERE` khỏi một lệnh `UPDATE`, những dòng nào bị tác động?
2. `DROP TABLE` khác `DELETE FROM` ở điểm nào?
3. Ràng buộc nào giúp đảm bảo mỗi khách hàng có một mã duy nhất?

## 5. Kiến thức cốt lõi

### 5.1. Tạo và quản lý cấu trúc bảng
**CREATE TABLE** (tạo bảng) khai báo tên bảng, cột, kiểu dữ liệu và có thể kèm ràng buộc. `DROP TABLE` xóa bảng; `ALTER TABLE` sửa cấu trúc như thêm hoặc bỏ cột, thêm hoặc bỏ ràng buộc, đổi tên bảng hay cột. `TRUNCATE TABLE` giữ cấu trúc nhưng xóa toàn bộ dòng.

Giả sử ta khởi tạo bảng khách hàng nhỏ:

| customer_id | name | city |
|---:|---|---|
| 1 | An | Hà Nội |
| 2 | Bình | Huế |

```sql
CREATE TABLE customers (
  customer_id INT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  city VARCHAR(100),
  status VARCHAR(20) DEFAULT 'new'
);
```

Trạng thái sau lệnh: bảng `customers` mới rỗng, có bốn cột. `customer_id` là khóa chính; `name` bắt buộc có giá trị; nếu bỏ `status` khi chèn, giá trị mặc định là `new`. Bảng trên chỉ minh họa dữ liệu dự kiến ở bước sau, chưa phải kết quả của lệnh tạo.

| Thao tác | Tác động | Dùng khi |
|---|---|---|
| `DELETE FROM t` | Xóa dòng, bảng còn cấu trúc | Xóa toàn bộ hoặc một phần dòng |
| `TRUNCATE TABLE t` | Xóa toàn bộ dòng, bảng còn cấu trúc | Làm rỗng bảng |
| `DROP TABLE t` | Xóa cả bảng và cấu trúc | Không còn cần bảng |

`DELETE` có thể dùng `WHERE`; `TRUNCATE` và `DROP` trong các mẫu này không có điều kiện dòng. Khả năng hoàn tác phụ thuộc hệ quản trị và cách giao dịch được thực hiện, không thể khẳng định chung.

### 5.2. Ràng buộc bảo vệ dữ liệu
**Constraint** (ràng buộc) là quy tắc kiểm tra dữ liệu khi ghi vào bảng. `PRIMARY KEY` định danh duy nhất từng dòng và không nhận `NULL`. Khóa chính có thể gồm nhiều cột. `FOREIGN KEY` (khóa ngoại) yêu cầu giá trị tham chiếu khớp một khóa trong bảng liên quan. `UNIQUE` cấm trùng giá trị hoặc tổ hợp giá trị; `CHECK` áp điều kiện; `NOT NULL` bắt buộc có giá trị; `DEFAULT` điền giá trị mặc định khi không được chỉ định.

Ví dụ bảng đơn hàng với khóa chính ghép và tham chiếu khách hàng:

| order_id | customer_id | amount |
|---:|---:|---:|
| 101 | 1 | 250 |

```sql
CREATE TABLE orders (
  order_id INT,
  customer_id INT,
  amount INT CHECK (amount > 0),
  PRIMARY KEY (order_id, customer_id),
  FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);
```

Trạng thái sau lệnh: `orders` rỗng; cấu trúc yêu cầu cặp `order_id`, `customer_id` không trùng, khách hàng phải tồn tại và `amount` phải lớn hơn 0. Bảng minh họa dòng 101 là dữ liệu hợp lệ nếu khách hàng 1 đã có trong `customers`.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Ví dụ `UNIQUE` bị gõ lặp tên cột và tham chiếu các cột chưa khai báo. Mẫu đúng cần khai báo đủ cột, chẳng hạn `UNIQUE (email)` hoặc `UNIQUE (city, name)`; ràng buộc tổ hợp yêu cầu các cột đó tồn tại.

### 5.3. Thêm và sửa dữ liệu
**INSERT** thêm một hay nhiều dòng, hoặc lấy dòng từ truy vấn `SELECT` khác. **UPDATE** thay đổi giá trị trên các dòng phù hợp. **DELETE** xóa dòng phù hợp. `WHERE` xác định phạm vi của UPDATE và DELETE; thiếu điều kiện nghĩa là mọi dòng đều chịu tác động.

### 5.4. Thứ tự thao tác và kiểm tra phạm vi
Trước khi sửa thật, chạy `SELECT` với cùng điều kiện để xem chính xác các dòng sẽ bị đổi hoặc xóa. Đối chiếu số dòng và giá trị, sao lưu trước khi sửa dữ liệu thật. Ràng buộc có thể khiến thao tác thất bại nếu vi phạm quan hệ giữa bảng, điều kiện kiểm tra hoặc tính duy nhất.

## 6. Giải thích chi tiết

### Tạo, đổi và bỏ cấu trúc
`ALTER TABLE ... ADD COLUMN` thêm cột; `DROP COLUMN` loại bỏ cột cùng dữ liệu trong cột đó. Có thể thêm hoặc bỏ ràng buộc bằng `ADD CONSTRAINT` và `DROP CONSTRAINT`. Đổi tên bảng bằng `RENAME TO`. Khi đổi tên cột, mẫu `RENAME COLUMN c1 TO c2` rõ ràng hơn và dễ nhận diện. Cú pháp cụ thể có thể khác nhau giữa hệ quản trị.

Giả sử bảng khách hàng chưa có email:

| customer_id | name | city | status |
|---:|---|---|---|
| 1 | An | Hà Nội | new |

```sql
ALTER TABLE customers ADD COLUMN email VARCHAR(200);
```

Trạng thái: thêm `email`; dòng hiện có vẫn có customer_id 1, còn email chưa có giá trị. Mẫu bỏ cột là `ALTER TABLE customers DROP COLUMN email;`; trạng thái sau lệnh là cột và dữ liệu email bị loại bỏ. Mẫu thêm ràng buộc là `ALTER TABLE customers ADD CONSTRAINT customers_name_unique UNIQUE (name);`; trạng thái cấu trúc có thêm quy tắc duy nhất. Mẫu bỏ ràng buộc là `ALTER TABLE customers DROP CONSTRAINT customers_name_unique;`; quy tắc đó không còn áp dụng. Hãy kiểm tra dữ liệu hiện có trước khi thêm quy tắc, vì dữ liệu trùng có thể làm thao tác không thành công.

Đổi tên bảng từ `customers` thành `clients` có dạng `ALTER TABLE customers RENAME TO clients;`; sau đó bảng mang tên `clients` với các dòng và cột hiện có. Đổi tên cột từ `name` thành `full_name` có dạng `ALTER TABLE customers RENAME COLUMN name TO full_name;`; dữ liệu trong cột giữ nguyên nhưng các truy vấn dùng tên cũ cần được cập nhật. Cú pháp này có khác biệt hệ quản trị; SQL Server dùng thủ tục `sp_rename` để đổi tên cột.

### Các ràng buộc trong thực tế
Khóa chính nhiều cột hữu ích khi một giá trị riêng lẻ không đủ để định danh dòng. Chẳng hạn, một mã mặt hàng có thể xuất hiện trong nhiều đơn hàng, nhưng cặp mã đơn và mã hàng cần duy nhất. Khóa ngoại giữ tính nhất quán tham chiếu: không thể gán đơn cho khách hàng không tồn tại nếu ràng buộc được thực thi. `CHECK (c1 > 0 AND c1 >= c2)` vừa yêu cầu c1 dương vừa yêu cầu c1 không nhỏ hơn c2.

`UNIQUE` trên một cột đảm bảo giá trị không lặp; `UNIQUE (city, name)` đảm bảo tổ hợp thành phố và tên không lặp. `NOT NULL` không tự đảm bảo chuỗi có nội dung hữu ích, chỉ ngăn giá trị NULL. `DEFAULT` chỉ được dùng khi lúc thêm dòng không cung cấp cột đó; nó không thay thế mọi giá trị đã nhập.

> [!TIP] Kiểm tra trước
> Với UPDATE hoặc DELETE, chạy một lệnh SELECT có cùng điều kiện WHERE trước. Đếm và đọc các dòng trả về để xác nhận đúng phạm vi.

> [!WARNING] Dễ mất dữ liệu
> UPDATE hoặc DELETE không có WHERE tác động lên mọi dòng. Trên dữ liệu thật, hãy kiểm tra bằng SELECT, xác nhận điều kiện, và sao lưu trước khi thay đổi. Cẩn trọng tương tự với DROP TABLE và TRUNCATE TABLE vì chúng không chọn từng dòng bằng WHERE.

### Thêm và xóa dữ liệu theo cách có chủ đích
Khi dùng `INSERT`, liệt kê tên cột để tránh phụ thuộc thứ tự cột trong bảng. Với `INSERT ... SELECT`, số lượng và kiểu cột nguồn cần tương thích với danh sách đích. Khi cập nhật nhiều cột, một lệnh `UPDATE` có thể gán từng cột; nếu chỉ một phần dòng cần đổi, điều kiện phải biểu đạt chính xác phần đó.

`DELETE FROM t` xóa mọi dòng nhưng để lại bảng. `TRUNCATE TABLE t` cũng làm bảng rỗng nhưng là lệnh riêng để xóa toàn bộ dữ liệu. `DROP TABLE t` xóa bảng. Chi tiết về hoàn tác, khóa và xử lý phụ thuộc hệ quản trị; không nên suy diễn rằng một thao tác luôn khôi phục được.

## 7. Ví dụ minh họa
Giả sử một cửa hàng có bảng khách hàng và muốn ghi nhận đơn hàng. Sau khi tạo bảng, ta thêm khách hàng:

| customer_id | name | city | status |
|---:|---|---|---|
| *(chưa có dòng)* | | | |

```sql
INSERT INTO customers (customer_id, name, city)
VALUES (1, 'An', 'Hà Nội');
```

Trạng thái: một dòng được thêm; `status` nhận `new` do DEFAULT, email chưa được thêm vào cấu trúc ở ví dụ này.

| customer_id | name | city | status |
|---:|---|---|---|
| 1 | An | Hà Nội | new |

Thêm hai khách hàng cùng lúc:

| customer_id | name | city | status |
|---:|---|---|---|
| 1 | An | Hà Nội | new |

```sql
INSERT INTO customers (customer_id, name, city, status)
VALUES (2, 'Bình', 'Huế', 'active'),
       (3, 'Chi', 'Đà Nẵng', 'active');
```

Trạng thái: hai dòng được thêm; tổng cộng ba dòng, mã lần lượt 1, 2, 3.

| customer_id | name | city | status |
|---:|---|---|---|
| 1 | An | Hà Nội | new |
| 2 | Bình | Huế | active |
| 3 | Chi | Đà Nẵng | active |

Có thể chép các dòng phù hợp từ bảng khác. Giả sử `new_customers` chứa đúng các cột đích và một dòng mới:

| customer_id | name | city | status |
|---:|---|---|---|
| 4 | Dũng | Cần Thơ | active |

```sql
INSERT INTO customers (customer_id, name, city, status)
SELECT customer_id, name, city, status
FROM new_customers;
```

Trạng thái: thêm dòng mã 4; tổng cộng bốn dòng. Lệnh chỉ hợp lệ nếu bảng nguồn có các cột được chọn với kiểu tương thích và mã 4 chưa tồn tại.

Giờ chỉ cập nhật thành phố của khách hàng 2. Trước tiên xem phạm vi:

| customer_id | name | city | status |
|---:|---|---|---|
| 2 | Bình | Huế | active |

```sql
SELECT customer_id, name, city
FROM customers
WHERE customer_id = 2;
```

Kết quả kiểm tra là đúng một dòng. Sau đó:

| customer_id | name | city | status |
|---:|---|---|---|
| 2 | Bình | Huế | active |

```sql
UPDATE customers
SET city = 'Đà Nẵng', status = 'active'
WHERE customer_id = 2;
```

Trạng thái: đúng một dòng đổi thành phố; bốn dòng vẫn còn.

| customer_id | name | city | status |
|---:|---|---|---|
| 1 | An | Hà Nội | new |
| 2 | Bình | Đà Nẵng | active |
| 3 | Chi | Đà Nẵng | active |
| 4 | Dũng | Cần Thơ | active |

Nếu chạy `UPDATE customers SET status = 'active';`, trạng thái sẽ là cả bốn dòng đều active. Đây là cập nhật mọi dòng, không phải chỉ những khách đang có trạng thái new.

Xóa khách hàng 4 sau khi xác nhận:

| customer_id | name | city | status |
|---:|---|---|---|
| 4 | Dũng | Cần Thơ | active |

```sql
DELETE FROM customers
WHERE customer_id = 4;
```

Trạng thái: dòng mã 4 bị xóa; còn ba dòng. Nếu thay bằng `DELETE FROM customers;`, cả ba dòng sẽ bị xóa nhưng cấu trúc bảng còn nguyên.

## 8. Thực hành
Giả sử bạn có bảng `inventory` với cột `item_id`, `item_name`, `quantity` và `price`. Hãy hoàn thành năm yêu cầu. Trước khi chạy UPDATE hoặc DELETE, nêu dòng nào sẽ chịu tác động.

- [ ] 1. Tạo bảng với `item_id` làm khóa chính, `item_name` bắt buộc có giá trị, `quantity` mặc định bằng 0.
- [ ] 2. Thêm hai mặt hàng: mã 10, “Bút”, số lượng 8, giá 5; mã 11, “Vở”, số lượng 4, giá 12.
- [ ] 3. Tăng giá mặt hàng mã 10 lên 6.
- [ ] 4. Xóa mặt hàng có mã 11.
- [ ] 5. Nêu lệnh làm rỗng bảng nhưng giữ cấu trúc, và lệnh xóa cả bảng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Bảng mới rỗng, có bốn cột; quantity mặc định 0.

```sql
CREATE TABLE inventory (
  item_id INT PRIMARY KEY,
  item_name VARCHAR(100) NOT NULL,
  quantity INT DEFAULT 0,
  price INT
);
```

2. Hai dòng sau được chèn, tổng cộng hai dòng.

| item_id | item_name | quantity | price |
|---:|---|---:|---:|
| 10 | Bút | 8 | 5 |
| 11 | Vở | 4 | 12 |

```sql
INSERT INTO inventory (item_id, item_name, quantity, price)
VALUES (10, 'Bút', 8, 5), (11, 'Vở', 4, 12);
```

3. Trước khi sửa, SELECT với điều kiện mã 10 phải trả về đúng một dòng. Sau UPDATE, dòng 10 có giá 6; dòng 11 không đổi.

| item_id | item_name | quantity | price |
|---:|---|---:|---:|
| 10 | Bút | 8 | 5 |

```sql
UPDATE inventory SET price = 6 WHERE item_id = 10;
```

4. SELECT trước đó cần cho thấy đúng dòng 11. Sau khi xóa, chỉ còn mã 10.

| item_id | item_name | quantity | price |
|---:|---|---:|---:|
| 11 | Vở | 4 | 12 |

```sql
DELETE FROM inventory WHERE item_id = 11;
```

5. `TRUNCATE TABLE inventory;` xóa mọi dòng và giữ cấu trúc. `DROP TABLE inventory;` xóa cả bảng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm DELETE với DROP** — DELETE xóa dòng, còn DROP xóa cả bảng và cấu trúc.
- **Nhầm TRUNCATE với DELETE có WHERE** — TRUNCATE làm rỗng toàn bộ bảng trong mẫu này; DELETE có thể giới hạn dòng bằng WHERE.
- **Nhầm DEFAULT với NOT NULL** — DEFAULT cung cấp giá trị khi bỏ qua cột; NOT NULL cấm giá trị NULL.
- **Nhầm UNIQUE với PRIMARY KEY** — UNIQUE đảm bảo không trùng theo quy tắc khai báo; PRIMARY KEY định danh dòng và không nhận NULL.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích vì sao cần ràng buộc khi nhiều người cùng thêm dữ liệu.
2. Mô tả cách kiểm tra một UPDATE để tránh sửa nhầm dòng.
3. Nêu khác biệt giữa khóa chính và khóa ngoại bằng ví dụ đơn giản.
4. Giải thích khi nào bạn chọn DELETE, TRUNCATE hoặc DROP.

## 11. Câu hỏi ôn tập

### Câu 1
Ràng buộc nào định danh mỗi dòng và không cho phép giá trị NULL?

A. CHECK trên cột số lượng  
B. PRIMARY KEY trên mã dòng  
C. DEFAULT trên trạng thái  
D. FOREIGN KEY tới bảng khác  

**Đáp án:** B. **Giải thích:** PRIMARY KEY định danh duy nhất dòng và không nhận NULL; CHECK kiểm tra điều kiện, DEFAULT điền giá trị mặc định, còn FOREIGN KEY kiểm soát tham chiếu.

### Câu 2
Lệnh nào thêm nhiều dòng bằng cách đọc từ một bảng khác?

A. UPDATE t SET c = (SELECT c FROM s)  
B. DELETE FROM t WHERE id IN (SELECT id FROM s)  
C. CREATE TABLE t AS SELECT * FROM s  
D. INSERT INTO t (c) SELECT c FROM s  

**Đáp án:** D. **Giải thích:** INSERT ... SELECT chèn kết quả truy vấn vào bảng đích; các lựa chọn khác lần lượt cập nhật, xóa dòng hoặc tạo bảng.

### Câu 3
Giả sử nhân viên muốn chỉ đổi trạng thái đơn hàng mã 25. Cách nào giới hạn cập nhật đúng dòng đó?

A. UPDATE orders SET status = 'done' WHERE order_id = 25  
B. UPDATE orders SET status = 'done'  
C. DELETE FROM orders WHERE order_id = 25  
D. ALTER TABLE orders ADD status VARCHAR(20)  

**Đáp án:** A. **Giải thích:** Điều kiện WHERE chọn mã 25; B sửa mọi dòng, C xóa đơn, D thay đổi cấu trúc bảng.

### Câu 4
Cần làm rỗng bảng nhưng giữ cấu trúc trong mẫu lệnh quản lý bảng. Chọn một đáp án.

A. DROP TABLE t  
B. ALTER TABLE t DROP COLUMN c  
C. TRUNCATE TABLE t  
D. CREATE TABLE t  

**Đáp án:** C. **Giải thích:** TRUNCATE xóa toàn bộ dòng nhưng giữ bảng; DROP xóa cả bảng, ALTER bỏ cột, CREATE tạo bảng.

### Câu 5
Đúng hay sai: `DELETE FROM customers;` không có WHERE chỉ xóa dòng đầu tiên trong bảng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Không có WHERE, DELETE tác động lên mọi dòng trong bảng, không chỉ dòng đầu.

### Câu 6
Những nhận định nào đúng về ràng buộc (chọn nhiều)?

A. NOT NULL yêu cầu cột có giá trị khác NULL.  
B. FOREIGN KEY có thể kiểm soát tham chiếu tới bảng khác.  
C. CHECK có thể yêu cầu giá trị lớn hơn 0.  
D. DEFAULT cấm hai dòng có cùng giá trị.  

**Đáp án:** A, B, C. **Giải thích:** NOT NULL, FOREIGN KEY và CHECK có các vai trò như mô tả; DEFAULT đặt giá trị mặc định chứ không cấm trùng.

### Câu 7
Giải thích ngắn cách phân biệt DELETE, TRUNCATE và DROP, đồng thời nêu một bước an toàn trước khi xóa có điều kiện.

**Đáp án:** DELETE xóa dòng và có thể giới hạn bằng WHERE; TRUNCATE xóa toàn bộ dòng nhưng giữ cấu trúc; DROP xóa cả bảng. Trước DELETE có điều kiện, chạy SELECT với cùng WHERE để xác nhận các dòng sẽ bị xóa.

## 12. Tóm tắt kiến thức
- CREATE TABLE tạo cấu trúc; ALTER TABLE điều chỉnh; DROP TABLE loại bỏ cả bảng.
- PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, NOT NULL và DEFAULT bảo vệ các quy tắc dữ liệu khác nhau.
- INSERT thêm dòng; UPDATE sửa giá trị; DELETE xóa dòng. INSERT cũng có thể lấy dòng từ SELECT.
- UPDATE hoặc DELETE không có WHERE tác động lên mọi dòng.
- DELETE, TRUNCATE và DROP có phạm vi khác nhau; kiểm tra bằng SELECT và sao lưu trước khi sửa dữ liệu thật.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 8: Complete a Case Study.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [View, chỉ mục và trigger](./04-view-chi-muc-va-trigger.md) để tìm hiểu các đối tượng hỗ trợ tổ chức, truy cập và phản ứng với dữ liệu trong cơ sở dữ liệu.
