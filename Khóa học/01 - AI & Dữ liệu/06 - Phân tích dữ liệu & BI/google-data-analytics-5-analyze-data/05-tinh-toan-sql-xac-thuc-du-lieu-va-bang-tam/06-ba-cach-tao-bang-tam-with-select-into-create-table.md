---
id: "gda-analyze--37"
title: "Các cách tạo bảng tạm: WITH, SELECT INTO, CREATE TABLE và CREATE TEMPORARY TABLE"
description: "Giải thích và so sánh bốn cách tạo kết quả trung gian trong SQL để chọn cách phù hợp với phạm vi sử dụng và nhu cầu lưu trữ."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "bang-tam"]
objectives:
  - "Giải thích cách WITH, SELECT INTO, CREATE TABLE và CREATE TEMPORARY TABLE tạo kết quả trung gian."
  - "So sánh phạm vi tồn tại và mục đích sử dụng của từng cách."
  - "Chọn cách tạo bảng phù hợp với một tình huống phân tích cụ thể."
  - "Vận dụng CREATE TEMPORARY TABLE để tổng hợp dữ liệu và nối với bảng khác."
prerequisites:
  - "Bảng tạm thời (temporary table) trong SQL: khái niệm, công dụng và ví dụ"
assessment: true
---

# Các cách tạo bảng tạm: WITH, SELECT INTO, CREATE TABLE và CREATE TEMPORARY TABLE

> [!SUMMARY] Tóm tắt nhanh
> SQL có nhiều cách lưu kết quả trung gian, từ một biểu thức chỉ dùng trong truy vấn đến bảng có thể được lưu và chia sẻ. Chọn đúng cách giúp truy vấn dễ đọc, tái sử dụng an toàn và phù hợp với hệ quản trị cơ sở dữ liệu.

## 1. Tổng quan

Ở bài [Bảng tạm thời (temporary table) trong SQL: khái niệm, công dụng và ví dụ](./05-bang-tam-thoi-la-gi.md), bạn đã thấy vì sao kết quả trung gian hữu ích khi phân tích dữ liệu. Bài này tập trung vào cách tạo kết quả đó bằng `WITH`, `SELECT INTO`, `CREATE TABLE` và `CREATE TEMPORARY TABLE`. Các lệnh có vẻ tương tự nhưng khác nhau về cách khai báo cấu trúc, nơi lưu và thời gian tồn tại. Cú pháp cũng thay đổi theo hệ cơ sở dữ liệu, vì vậy cần kiểm tra hệ đang dùng trước khi chạy truy vấn.

## 2. Mục tiêu học tập

- [ ] Giải thích cách `WITH`, `SELECT INTO`, `CREATE TABLE` và `CREATE TEMPORARY TABLE` tạo kết quả trung gian.
- [ ] So sánh phạm vi tồn tại và mục đích sử dụng của từng cách.
- [ ] Chọn cách tạo bảng phù hợp với tình huống phân tích.
- [ ] Dùng bảng tạm để tổng hợp dữ liệu rồi nối với bảng khác.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Bảng tạm thời (temporary table) trong SQL: khái niệm, công dụng và ví dụ](./05-bang-tam-thoi-la-gi.md). Hai ý cần nhớ:

- Kết quả trung gian giúp chia một phân tích thành các bước dễ kiểm tra và dễ đọc.
- Bảng tạm thời không đồng nghĩa với mọi dạng kết quả trung gian: một CTE trong `WITH` thường chỉ có phạm vi trong một câu truy vấn, còn bảng được tạo bằng `CREATE TABLE` có thể tồn tại lâu hơn.

## 4. Thử đoán trước

1. Nếu chỉ cần đặt tên cho một kết quả tổng hợp để dùng trong cùng câu truy vấn, bạn chọn `WITH` hay `CREATE TABLE`?
2. `SELECT INTO` có thể tự suy ra các cột từ truy vấn nguồn; cách nào cho phép khai báo kiểu dữ liệu và ràng buộc trước?
3. Nếu hệ SQL không hỗ trợ cú pháp `SELECT INTO`, bạn nên làm gì trước khi sửa truy vấn?

## 5. Kiến thức cốt lõi

### 5.1. `WITH`: đặt tên cho kết quả trong một truy vấn

**Common table expression (CTE)** (biểu thức bảng chung) là kết quả được đặt tên trong phần `WITH` của một câu SQL. CTE giúp truy vấn gọn và có cấu trúc hơn. CTE thông thường không tạo một bảng lâu dài trong cơ sở dữ liệu; nó chỉ có phạm vi trong câu truy vấn chứa nó.

```sql
WITH cte_name AS (
  SELECT columns
  FROM table_name
  WHERE conditions
)
SELECT *
FROM cte_name;
```

Phần trong ngoặc tạo kết quả, còn truy vấn sau `WITH` đọc kết quả qua tên `cte_name`. Có thể dùng tên CTE như một nguồn dữ liệu trong truy vấn chính. Đây là lựa chọn phù hợp cho bước trung gian đơn giản được dùng ngay trong cùng một truy vấn.

### 5.2. `SELECT INTO`: tạo bảng mới từ kết quả truy vấn

`SELECT INTO` sao chép các hàng được truy vấn sang một bảng mới. Một dạng cú pháp thường gặp là:

```sql
SELECT columns
INTO new_table
FROM existing_table
WHERE conditions;
```

Bảng mới thường nhận cấu trúc cột từ danh sách kết quả truy vấn; chi tiết kiểu dữ liệu và hành vi phụ thuộc hệ quản trị. Điều kiện `WHERE` có thể giới hạn các hàng được đưa vào bảng. Cách này hữu ích khi muốn tạo bảng từ một tập con dữ liệu mà không cần bảng tồn tại lâu dài.

### 5.3. `CREATE TABLE` rồi `INSERT INTO`: định nghĩa trước, nạp sau

Với `CREATE TABLE`, bạn khai báo tên cột, kiểu dữ liệu và ràng buộc trước. Sau đó dùng `INSERT INTO ... SELECT` để nạp các hàng phù hợp:

```sql
CREATE TABLE temp_table (
  column_name datatype constraints
);

INSERT INTO temp_table
SELECT columns
FROM existing_table
WHERE conditions;
```

Tách bước tạo cấu trúc khỏi bước nạp dữ liệu giúp kiểm soát bảng rõ hơn. Bạn có thể thêm siêu dữ liệu mô tả bảng để người khác hiểu mục đích và cách dùng. Dạng `CREATE TABLE` thông thường có thể tạo bảng tồn tại lâu dài; cần chọn đúng loại bảng hoặc phạm vi lưu trữ theo hệ SQL.

### 5.4. `CREATE TEMPORARY TABLE`: bảng tạm cho nhiều bước

Một số hệ hỗ trợ tạo bảng tạm rồi lấy dữ liệu từ một truy vấn. Ví dụ dưới đây tổng hợp số lượng theo sản phẩm:

```sql
CREATE TEMPORARY TABLE temp_sales AS
SELECT
  product_id,
  SUM(quantity) AS total_quantity
FROM sales_table
GROUP BY product_id;
```

Sau khi tạo, có thể dùng bảng tạm để nối với thông tin sản phẩm:

```sql
SELECT
  temp.product_id,
  temp.total_quantity,
  p.product_name
FROM temp_sales AS temp
JOIN product_table AS p
  ON temp.product_id = p.product_id;
```

Bảng `temp_sales` giữ kết quả tổng hợp để bước tiếp theo dùng lại. Thời gian tồn tại của bảng tạm phụ thuộc hệ quản trị và phạm vi phiên hoặc giao dịch; đừng mặc định mọi hệ xử lý giống nhau.

### 5.5. So sánh nhanh

| Cách | Kết quả được tạo thế nào | Phạm vi điển hình | Khi phù hợp |
|---|---|---|---|
| `WITH` | Đặt tên cho truy vấn con trong câu lệnh | Một câu truy vấn | Bước trung gian đơn giản, dùng ngay |
| `SELECT INTO` | Truy vấn và tạo bảng mới cùng lúc | Tùy hệ; thường không phải lựa chọn lưu lâu dài | Tạo nhanh bảng từ các hàng được lọc |
| `CREATE TABLE` + `INSERT INTO` | Khai báo cấu trúc trước, nạp hàng sau | Có thể lâu dài và chia sẻ | Cần kiểm soát cấu trúc, lưu hoặc chia sẻ |
| `CREATE TEMPORARY TABLE` | Tạo bảng tạm từ truy vấn hoặc theo cú pháp của hệ | Thường giới hạn theo phiên hoặc phạm vi hệ quy định | Nhiều bước phân tích cần tái sử dụng kết quả |

## 6. Giải thích chi tiết

### Chọn theo phạm vi sử dụng

Hãy bắt đầu bằng câu hỏi: kết quả có cần dùng ở đâu và trong bao lâu? Nếu chỉ phục vụ một câu truy vấn, `WITH` thường đủ và tránh tạo thêm đối tượng bảng. Nếu cần tách một truy vấn thành bảng riêng nhanh chóng, `SELECT INTO` có thể tiện khi hệ hỗ trợ. Nếu cần một bảng với cấu trúc rõ ràng, có thể dùng lại hoặc chia sẻ, `CREATE TABLE` cho phép định nghĩa cột và ràng buộc trước. Nếu kết quả chỉ phục vụ nhiều bước trong một phiên phân tích, `CREATE TEMPORARY TABLE` là lựa chọn đáng cân nhắc.

Tên “bảng tạm” không bảo đảm bảng tự xóa vào cùng một thời điểm trên mọi nền tảng. Một bảng được tạo bằng `SELECT INTO` có thể tồn tại như bảng thông thường, trong khi bảng tạo bằng lệnh tạm có phạm vi ngắn hơn. Hãy xem tài liệu của hệ đang dùng, đặc biệt nếu làm việc trong môi trường dùng chung hoặc có chi phí lưu trữ.

> [!TIP] Chọn theo nhu cầu
> Một câu truy vấn: thử `WITH`. Nhiều bước trong phiên: cân nhắc bảng tạm. Cần cấu trúc ổn định hoặc chia sẻ: khai báo bảng rồi nạp dữ liệu.

### Cú pháp không giống nhau giữa các hệ

SQL là ngôn ngữ có nhiều hệ triển khai. Cùng mục tiêu tạo bảng nhưng cú pháp cụ thể khác nhau. Ví dụ BigQuery không dùng cú pháp `SELECT ... INTO new_table` phổ biến ở một số hệ SQL khác; nền tảng có cú pháp riêng để tạo bảng từ truy vấn. Tên lệnh, cách chỉ định bảng tạm, vị trí lưu và thời hạn tồn tại cũng khác nhau. Vì vậy, hãy xác nhận sản phẩm và môi trường truy vấn trước khi sao chép ví dụ.

> [!WARNING] Kiểm tra nền tảng
> Đừng giả định một truy vấn chạy ở một hệ quản trị cơ sở dữ liệu khác sẽ chạy nguyên văn trong BigQuery hoặc hệ khác. Kiểm tra tài liệu chính thức của đúng nền tảng, rồi thử trên dữ liệu phù hợp.

### Lợi ích và giới hạn

Bảng tạm giúp tổ chức và tái sử dụng mã. Thay vì lặp lại một phép lọc hoặc tổng hợp dài, bạn tạo kết quả một lần rồi dùng ở bước kế tiếp. Việc chia truy vấn thành các phần có tên cũng giúp người đọc lần theo logic và giảm lỗi cú pháp do sao chép công thức phức tạp nhiều lần.

Có lúc tạo bảng riêng lại làm gián đoạn luồng công việc: phải tạo, nạp, kiểm tra và quản lý đối tượng mới. Nếu truy vấn đơn giản chỉ dùng một lần, CTE có thể ít thao tác hơn. Ngược lại, lặp lại nguyên đoạn mã ở nhiều nơi có thể tạo sai khác hoặc lỗi khi một bản sao được sửa mà bản khác không được cập nhật. Lựa chọn phù hợp cân bằng giữa độ rõ ràng, tái sử dụng và chi phí quản lý.

> [!NOTE] Siêu dữ liệu
> Khi tạo bảng có thể lưu lâu hoặc nhiều người cùng dùng, mô tả bảng và cột giúp người khác hiểu nội dung. Chỉ thêm mô tả mà hệ thống thực sự hỗ trợ; cách khai báo siêu dữ liệu thay đổi theo nền tảng.

## 7. Ví dụ minh họa

Giả sử bạn có `sales_table` với mã sản phẩm và số lượng bán, cùng `product_table` chứa tên sản phẩm. Bạn muốn tính tổng số lượng theo sản phẩm rồi xem tên tương ứng.

**Bước 1: Tạo kết quả tổng hợp.** Mỗi dòng trong `temp_sales` đại diện cho một mã sản phẩm; `SUM(quantity)` cộng số lượng và `GROUP BY product_id` gom các dòng theo mã.

```sql
CREATE TEMPORARY TABLE temp_sales AS
SELECT
  product_id,
  SUM(quantity) AS total_quantity
FROM sales_table
GROUP BY product_id;
```

**Bước 2: Nối với bảng sản phẩm.** Dùng mã sản phẩm làm khóa nối để thêm tên vào kết quả tổng hợp.

```sql
SELECT
  temp.product_id,
  temp.total_quantity,
  p.product_name
FROM temp_sales AS temp
JOIN product_table AS p
  ON temp.product_id = p.product_id;
```

**Bước 3: Chọn cách khác nếu nhu cầu khác.** Nếu chỉ cần phép tổng hợp trong một câu truy vấn, có thể đặt phép tổng hợp trong CTE `WITH` rồi nối ngay. Nếu cần bảng có cấu trúc định trước và được dùng lại hoặc chia sẻ, tạo bảng bằng `CREATE TABLE`, rồi nạp kết quả bằng `INSERT INTO ... SELECT`. Không thay `CREATE TEMPORARY TABLE` bằng `SELECT INTO` trước khi xác nhận hệ SQL hỗ trợ cú pháp đó và bảng có đúng phạm vi tồn tại mong muốn.

## 8. Thực hành

Bạn cần lọc các đơn hàng có trạng thái `completed`, sau đó dùng kết quả trong một truy vấn duy nhất để tính tổng giá trị theo khách hàng. Hãy tự viết một truy vấn dùng `WITH` với tên CTE `completed_orders`, rồi truy vấn CTE để nhóm theo `customer_id`. Giả sử bảng có các cột `status`, `customer_id` và `order_total`.

- [ ] CTE có tên `completed_orders`.
- [ ] Phần CTE lọc `status = 'completed'`.
- [ ] Truy vấn chính tính `SUM(order_total)` và nhóm theo `customer_id`.
- [ ] Bạn giải thích được vì sao không nhất thiết phải tạo bảng lâu dài cho kết quả chỉ dùng một lần.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```sql
WITH completed_orders AS (
  SELECT customer_id, order_total
  FROM orders
  WHERE status = 'completed'
)
SELECT
  customer_id,
  SUM(order_total) AS total_order_value
FROM completed_orders
GROUP BY customer_id;
```

CTE chỉ cần thiết cho câu truy vấn đang chạy, nên `WITH` giúp nêu rõ bước lọc trước khi tổng hợp mà không cần tạo bảng riêng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm CTE với bảng lưu lâu dài** — CTE thông thường chỉ có phạm vi trong câu truy vấn; bảng tạo bằng `CREATE TABLE` có thể tồn tại lâu hơn.
- **Nhầm `SELECT INTO` với `INSERT INTO`** — `SELECT INTO` thường tạo bảng mới từ kết quả; `INSERT INTO ... SELECT` nạp hàng vào bảng đã được tạo.
- **Nhầm mọi bảng tạm có cùng thời hạn** — phạm vi tồn tại phụ thuộc hệ SQL và cách tạo bảng; kiểm tra hành vi nền tảng.
- **Nhầm cú pháp SQL có thể dùng ở mọi nơi** — BigQuery không dùng `SELECT ... INTO new_table`; cần xem cú pháp phù hợp với hệ đang truy vấn.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân bằng lời của mình:

1. `WITH` tạo ra kết quả trung gian như thế nào và nó thường tồn tại trong phạm vi nào?
2. `SELECT INTO` và `CREATE TABLE` rồi `INSERT INTO` khác nhau ở bước nào?
3. Trong tình huống nào bạn chọn `CREATE TEMPORARY TABLE` thay cho CTE?
4. Vì sao cần kiểm tra hệ quản trị trước khi dùng một cú pháp tạo bảng?

## 11. Câu hỏi ôn tập

### Câu 1

Bạn cần đặt tên cho kết quả lọc để dùng trong cùng một câu truy vấn. Lựa chọn nào thường phù hợp nhất?

A. `WITH`  
B. `CREATE TABLE`  
C. `DROP TABLE`  
D. `ALTER TABLE`  

**Đáp án:** A. **Giải thích:** `WITH` khai báo CTE dùng trong câu truy vấn. `CREATE TABLE` tạo bảng, còn `DROP TABLE` xóa bảng và `ALTER TABLE` sửa cấu trúc bảng.

### Câu 2

Lệnh nào thường tạo một bảng mới từ kết quả truy vấn trong các hệ hỗ trợ cú pháp này?

A. `GROUP BY`  
B. `SELECT INTO`  
C. `ORDER BY`  
D. `WHERE`  

**Đáp án:** B. **Giải thích:** `SELECT INTO` có thể lấy các hàng truy vấn và tạo bảng mới. Các lựa chọn khác lần lượt dùng để gom nhóm, sắp xếp hoặc lọc hàng.

### Câu 3

Bạn muốn khai báo tên cột, kiểu dữ liệu và ràng buộc trước khi nạp kết quả. Chọn cách nào?

A. Chỉ viết `WITH`  
B. Chỉ viết `WHERE`  
C. `CREATE TABLE` rồi `INSERT INTO ... SELECT`  
D. Chỉ viết `GROUP BY`  

**Đáp án:** C. **Giải thích:** `CREATE TABLE` xác định cấu trúc trước; sau đó `INSERT INTO ... SELECT` nạp hàng. Các mệnh đề còn lại không định nghĩa bảng theo cách này.

### Câu 4

Bạn cần tổng hợp dữ liệu theo sản phẩm rồi nối kết quả với bảng tên sản phẩm trong bước tiếp theo của phiên phân tích. Câu nào mô tả phù hợp nhất? (chọn nhiều)

A. `CREATE TEMPORARY TABLE` có thể giữ kết quả trung gian để dùng ở bước nối.  
B. `GROUP BY` tự tạo bảng tạm có thể truy vấn ở bước sau.  
C. Phạm vi tồn tại của bảng tạm cần được xác nhận theo hệ SQL.  
D. `ORDER BY` khai báo kiểu dữ liệu và ràng buộc cho bảng.  

**Đáp án:** A, C. **Giải thích:** Bảng tạm có thể lưu kết quả giữa các bước, nhưng phạm vi tồn tại tùy hệ. `GROUP BY` chỉ gom nhóm trong kết quả truy vấn; `ORDER BY` sắp xếp.

### Câu 5

Đúng hay sai: Có thể mặc định cú pháp `SELECT ... INTO new_table` chạy được nguyên văn trên BigQuery.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** BigQuery không dùng cú pháp `SELECT ... INTO new_table` này. Cần dùng cú pháp tạo bảng phù hợp với BigQuery.

### Câu 6

Nêu một lý do dùng `CREATE TABLE` thay vì lặp lại cùng một truy vấn phức tạp ở nhiều nơi.

**Đáp án:** `CREATE TABLE` cho phép lưu kết quả với cấu trúc rõ ràng để dùng lại hoặc chia sẻ. Tái sử dụng một kết quả có thể giảm lỗi do sao chép mã rồi sửa không đồng nhất.

### Câu 7

Bạn chỉ cần kết quả tổng hợp trong một câu truy vấn. Vì sao `WITH` có thể phù hợp hơn việc tạo bảng riêng?

A. `WITH` luôn lưu kết quả vĩnh viễn.  
B. `WITH` tránh phải quản lý một bảng riêng cho kết quả chỉ dùng trong truy vấn đó.  
C. `WITH` tự thêm ràng buộc khóa chính.  
D. `WITH` luôn nhanh hơn mọi cách tạo bảng.  

**Đáp án:** B. **Giải thích:** CTE đặt tên cho bước trung gian trong cùng truy vấn nên không cần tạo và quản lý bảng riêng. Nó không mặc nhiên lưu vĩnh viễn, thêm khóa chính hay bảo đảm nhanh hơn mọi phương án.

## 12. Tóm tắt kiến thức

- `WITH` đặt tên cho kết quả trung gian có phạm vi trong câu truy vấn.
- `SELECT INTO` thường tạo bảng mới trực tiếp từ kết quả truy vấn, nhưng không được mọi hệ SQL hỗ trợ cùng cú pháp.
- `CREATE TABLE` cho phép định nghĩa cấu trúc trước; `INSERT INTO ... SELECT` nạp dữ liệu sau.
- `CREATE TEMPORARY TABLE` hữu ích khi cần dùng kết quả qua nhiều bước trong phạm vi tạm thời.
- Bảng trung gian giúp mã dễ đọc và tái sử dụng; tạo bảng không cần thiết hoặc lặp mã có thể làm quy trình rối và dễ lỗi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Connected Sheets: phân tích dữ liệu BigQuery ngay trong bảng tính](./07-connected-sheets-bigquery-trong-google-sheets.md) để xem cách đưa dữ liệu BigQuery vào môi trường bảng tính và tiếp tục phân tích.
