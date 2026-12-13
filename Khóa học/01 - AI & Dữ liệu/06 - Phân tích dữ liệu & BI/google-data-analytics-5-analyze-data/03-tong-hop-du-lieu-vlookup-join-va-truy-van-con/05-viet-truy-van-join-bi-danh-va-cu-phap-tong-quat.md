---
id: "gda-analyze--22"
title: "Viết truy vấn JOIN: các bước, đặt bí danh và cú pháp tổng quát"
description: "Viết truy vấn JOIN theo trình tự, dùng bí danh rõ ràng và chọn kiểu JOIN phù hợp với dữ liệu cần giữ lại."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "join"]
objectives:
  - "Liệt kê các bước viết một truy vấn JOIN cơ bản."
  - "Phân biệt bí danh bảng với bí danh cột và vận dụng AS."
  - "So sánh kết quả của INNER JOIN, LEFT JOIN, RIGHT JOIN và FULL OUTER JOIN."
  - "Viết truy vấn kết hợp bảng với điều kiện ON phù hợp."
prerequisites:
  - "JOIN trong SQL: khóa chính, khóa ngoại và bốn loại JOIN"
assessment: true
---

# Viết truy vấn JOIN: các bước, đặt bí danh và cú pháp tổng quát
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn dựng truy vấn JOIN theo từng bước, đặt bí danh để câu lệnh dễ đọc và chọn đúng kiểu kết hợp. Các lựa chọn ấy quyết định bảng nào được giữ lại và dữ liệu nào có thể vắng mặt trong kết quả.

## 1. Tổng quan
Một truy vấn JOIN kết hợp các cột từ nhiều bảng dựa trên những giá trị có liên hệ, thường là mã định danh. Sau khi hiểu khóa và kết quả của các kiểu JOIN, bước tiếp theo là viết câu lệnh có cấu trúc rõ ràng. Ta chọn cột trong `SELECT`, chỉ định bảng trong `FROM`, rồi mô tả phép ghép bằng `JOIN` và điều kiện `ON`. Bí danh giúp truy vấn ngắn hơn và tránh nhầm cột khi các bảng có tên trường giống nhau.

## 2. Mục tiêu học tập
- [ ] Liệt kê các bước viết một truy vấn JOIN cơ bản.
- [ ] Phân biệt bí danh bảng với bí danh cột và vận dụng `AS`.
- [ ] So sánh bốn kiểu JOIN theo bảng được giữ lại.
- [ ] Viết truy vấn JOIN có bí danh và điều kiện ghép phù hợp.

## 3. Kiến thức cần chuẩn bị
Ôn lại [JOIN trong SQL: khóa chính, khóa ngoại và bốn loại JOIN](./04-join-trong-sql-khoa-chinh-khoa-ngoai-va-cac-loai-join.md). Hãy nhớ khóa chung là cột dùng để nhận diện các bản ghi liên quan, còn `ON` nêu điều kiện để đối chiếu các cột khóa. `NULL` biểu thị giá trị không có hoặc không xác định; nó có thể xuất hiện ở phía bảng không có bản ghi ghép trong một số kiểu JOIN.

## 4. Thử đoán trước
1. Nếu cần giữ mọi khách hàng, kể cả người chưa có đơn hàng, nên chọn kiểu JOIN nào?
2. `employees.name AS employee_name` đổi dữ liệu hay chỉ đổi nhãn cột trong kết quả?
3. `ON` có vai trò gì trong truy vấn kết hợp hai bảng?

## 5. Kiến thức cốt lõi

### 5.1. Trình tự viết truy vấn
Hãy bắt đầu từ câu hỏi phân tích: muốn xem trường nào, từ bảng nào, và bản ghi giữa các bảng liên hệ ra sao? Sau đó viết truy vấn theo ba bước:

1. `SELECT` các cột cần xem; dùng `AS` để đặt nhãn dễ hiểu cho cột kết quả.
2. `FROM` xác định bảng đầu tiên.
3. Dùng `JOIN` cùng kiểu phù hợp, nêu bảng tiếp theo và dùng `ON` để chỉ cặp cột ghép.

`JOIN` nằm trong phần `FROM` của câu lệnh. Ví dụ tổng quát:

```sql
SELECT
  table_name1.column_name,
  table_name2.column_name
FROM table_name1
JOIN table_name2
  ON table_name1.column_name = table_name2.column_name;
```

Trong cú pháp này, `JOIN` nêu bảng được kết hợp; `ON` xác định điều kiện tương ứng giữa hai bảng. Nếu không ghi rõ kiểu, `JOIN` thường được hiểu là `INNER JOIN` trong các hệ quản trị phổ biến.

### 5.2. Bí danh cho bảng và cột
**Aliasing** (đặt bí danh) là gán tên thay thế cho bảng hoặc cột trong phạm vi truy vấn. Bí danh bảng khai báo sau tên bảng ở `FROM` hoặc `JOIN`, rồi dùng bí danh đó để tham chiếu cột. Bí danh cột đặt sau biểu thức cột ở `SELECT` và làm tên hiển thị trong kết quả.

```sql
SELECT employees.name AS employee_name
FROM work_day.employees AS employees;
```

Ở đây `employees` là bí danh bảng, còn `employee_name` là bí danh cột. Khi đã đặt bí danh bảng, có thể viết `employees.name` thay cho tên bảng đầy đủ như `work_day.employees.name`. Tên ngắn giúp câu lệnh gọn hơn; tên cột mới giúp người đọc hiểu trường kết quả.

Có thể bỏ từ khóa `AS` trong nhiều hệ quản trị, nhưng giữ `AS` thường khiến ý định dễ nhận ra hơn:

```sql
SELECT column_name alias_name
FROM table_name alias_name;
```

### 5.3. So sánh các kiểu JOIN
| Kiểu | Bản ghi được giữ | Khi không có bản ghi khớp |
|---|---|---|
| `INNER JOIN` | Chỉ những cặp có khóa khớp ở cả hai phía | Bản ghi không ghép được bị loại |
| `LEFT JOIN` | Mọi bản ghi bên trái và phần khớp bên phải | Cột bên phải là `NULL` |
| `RIGHT JOIN` | Mọi bản ghi bên phải và phần khớp bên trái | Cột bên trái là `NULL` |
| `FULL OUTER JOIN` | Mọi bản ghi của cả hai phía | Phía không có cặp ghép nhận `NULL` |

`RIGHT JOIN` ít phổ biến hơn; thường có thể đổi thứ tự hai bảng và dùng `LEFT JOIN` để diễn đạt cùng mục tiêu. `FULL OUTER JOIN` gộp ý tưởng giữ tất cả từ trái và phải. Cú pháp chuẩn ở đây là `FULL OUTER JOIN`; không viết `OUTER JOIN` trơn.

## 6. Giải thích chi tiết

### Đọc truy vấn từ bảng gốc
Bảng sau `FROM` được gọi là bảng bên trái; bảng sau `JOIN` là bên phải. Cách gọi này dựa trên vị trí trong câu truy vấn. Với `LEFT JOIN`, kết quả giữ mọi dòng trái. Nếu bên phải có nhiều dòng cùng khóa, một dòng bên trái có thể xuất hiện nhiều lần tương ứng. Vì vậy, JOIN không đảm bảo số dòng luôn giữ nguyên.

Điều kiện `ON` thường so sánh khóa ngoại ở một bảng với khóa chính ở bảng kia. Cần kiểm tra rằng hai cột biểu diễn cùng loại mã và cùng kiểu dữ liệu. Nếu ghép nhầm cột, kết quả có thể rỗng hoặc ghép sai, dù câu lệnh vẫn chạy.

> [!TIP] Mẹo đọc
> Đọc `FROM` và `JOIN` để xác định trái, phải; đọc từ khóa JOIN để biết phía nào được giữ; đọc `ON` để kiểm tra khóa đang đối chiếu.

Bí danh có tác dụng rõ khi hai bảng cùng có trường `name`, `department_id` hoặc `customer_id`. Viết `employees.name` chỉ rõ cột thuộc bảng nào. Bí danh cột không thay đổi dữ liệu gốc và không dùng để định danh bảng trong `ON`; nó chỉ đổi tên biểu thức trong đầu ra.

> [!WARNING] Cảnh báo
> Đừng suy ra rằng `INNER JOIN` đòi một giá trị khóa phải có trong mọi bảng của toàn bộ cơ sở dữ liệu. Truy vấn chỉ trả các cặp bản ghi khớp giữa hai bảng đang ghép; bản ghi không có đối tác ở một bên bị loại khỏi kết quả.

Nếu phân tích cần toàn bộ nhân viên, kể cả nhân viên chưa được gán phòng ban, dùng `employees LEFT JOIN departments`. Nếu cần toàn bộ phòng ban, kể cả phòng chưa có nhân viên, đổi hướng giữ bảng bằng `RIGHT JOIN` hoặc hoán đổi thứ tự bảng để dùng `LEFT JOIN`. Chỉ dùng `FULL OUTER JOIN` khi cần giữ cả bản ghi không ghép được ở hai phía. Hệ quản trị cơ sở dữ liệu có thể khác nhau về hỗ trợ cú pháp, vì vậy cần dùng dạng phù hợp môi trường.

### Mẫu BigQuery với tên bảng đầy đủ
Trong BigQuery, tên bảng có thể bao gồm dự án, bộ dữ liệu và bảng. Placeholder `[your-project-id]` đại diện mã dự án do người dùng thay bằng giá trị thật trong môi trường của họ; không phải tên có thể chạy nguyên trạng.

```sql
SELECT
  employees.name AS employee_name,
  employees.role AS employee_role,
  departments.name AS department_name
FROM `[your-project-id].employee_data.employees` AS employees
INNER JOIN `[your-project-id].employee_data.departments` AS departments
  ON employees.department_id = departments.department_id;
```

Đổi `INNER JOIN` thành `LEFT JOIN` thì giữ tất cả nhân viên; đổi thành `RIGHT JOIN` thì giữ tất cả phòng ban; dùng `FULL OUTER JOIN` thì giữ tất cả bản ghi hai bảng. Các trường được chọn vẫn có bí danh cột nhất quán.

### Các ví dụ theo kiểu JOIN
Với khách hàng và đơn hàng, truy vấn INNER JOIN có thể chọn tên khách hàng, mã sản phẩm và ngày giao:

```sql
SELECT
  customers.customer_name,
  orders.product_id,
  orders.ship_date
FROM customers
INNER JOIN orders
  ON customers.customer_id = orders.customer_id;
```

Chỉ khách hàng có đơn khớp xuất hiện. Nếu cần toàn bộ khách hàng và thông tin nhân viên bán hàng khi có, `LEFT JOIN` là phù hợp:

```sql
SELECT customers.customer_name, sales.sales_rep
FROM customers
LEFT JOIN sales
  ON customers.customer_id = sales.customer_id;
```

Khách chưa có dòng bán hàng vẫn xuất hiện, còn `sales_rep` là `NULL`. Đảo phía giữ lại bằng RIGHT JOIN:

```sql
SELECT sales.sales_rep, customers.customer_name
FROM sales
RIGHT JOIN customers
  ON sales.customer_id = customers.customer_id;
```

Câu lệnh trên giữ mọi khách hàng vì `customers` nằm bên phải. Để giữ mọi khách hàng và mọi đơn hàng, kể cả các dòng không đối ứng, viết `FULL OUTER JOIN`:

```sql
SELECT customers.customer_name, orders.ship_date
FROM customers
FULL OUTER JOIN orders
  ON customers.customer_id = orders.customer_id;
```

Các giá trị ở phía thiếu bản ghi ghép nhận `NULL`.

## 7. Ví dụ minh họa
Giả sử bảng `employees` có `name`, `role`, `department_id`; bảng `departments` có `department_id`, `name`. Cần lập danh sách nhân viên kèm tên phòng ban, nhưng vẫn giữ nhân viên chưa được gán phòng.

**Bước 1:** Chọn các trường cần xem, đặt bí danh cột để phân biệt hai cột tên: `employees.name AS employee_name` và `departments.name AS department_name`.

**Bước 2:** Đặt bảng nhân viên sau `FROM`, vì đây là tập bản ghi cần giữ đầy đủ. Đặt bí danh `employees` cho bảng, và `departments` cho bảng phòng ban.

**Bước 3:** Dùng `LEFT JOIN`, không phải `INNER JOIN`, vì nhân viên chưa có phòng ban vẫn cần xuất hiện. Ghép hai cột `department_id` trong `ON`.

```sql
SELECT
  employees.name AS employee_name,
  employees.role AS employee_role,
  departments.name AS department_name
FROM employees AS employees
LEFT JOIN departments AS departments
  ON employees.department_id = departments.department_id;
```

Nếu không tìm được phòng ban khớp, nhân viên vẫn nằm trong kết quả và `department_name` là `NULL`. Bí danh ở ví dụ trùng tên bảng để minh họa cú pháp; trong thực tế có thể chọn bí danh ngắn như `e` và `d`, miễn dùng nhất quán.

## 8. Thực hành
**Đề bài:** Có bảng `customers(customer_id, customer_name)` và `orders(customer_id, product_id, ship_date)`. Viết truy vấn lấy tên khách và ngày giao, chỉ gồm khách có đơn hàng ghép được. Đặt bí danh cột `customer_name` thành `customer`.

- [ ] Chọn hai cột cần trả về.
- [ ] Đặt bảng khách hàng ở `FROM`.
- [ ] Chọn kiểu JOIN chỉ giữ cặp có khóa khớp.
- [ ] Ghép `customer_id` bằng `ON`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```sql
SELECT
  customers.customer_name AS customer,
  orders.ship_date
FROM customers
INNER JOIN orders
  ON customers.customer_id = orders.customer_id;
```

`INNER JOIN` phù hợp vì đề bài chỉ yêu cầu khách có đơn khớp. `AS customer` đổi nhãn cột trong kết quả; nó không đổi tên cột nguồn.

</details>

## 9. Những lỗi thường gặp
- **Nhầm bí danh bảng với bí danh cột** — bí danh bảng rút gọn cách tham chiếu trong `FROM`/`JOIN`; bí danh cột đổi tên trường trong kết quả `SELECT`.
- **Nhầm `INNER JOIN` với `LEFT JOIN`** — INNER chỉ giữ cặp khớp; LEFT còn giữ mọi dòng bên trái và điền `NULL` cho phần phải thiếu.
- **Nhầm bảng trái với bảng phải** — trái là bảng sau `FROM`, phải là bảng sau `JOIN`; xác định theo câu lệnh, không theo ý nghĩa tên bảng.
- **Dùng `OUTER JOIN` trơn** — khi muốn giữ cả hai phía, viết rõ `FULL OUTER JOIN`.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả ba bước chính để dựng truy vấn JOIN.
2. Giải thích bằng ví dụ ngắn bí danh bảng khác bí danh cột như thế nào.
3. Khi nào bạn chọn `LEFT JOIN` thay cho `INNER JOIN`?
4. Nếu điều kiện `ON` so sánh sai cột, kết quả có thể gặp vấn đề gì?

## 11. Câu hỏi ôn tập

### Câu 1
Trong truy vấn SQL, bảng nào được chỉ định bởi `FROM`?

A. Bảng đầu tiên được dùng làm phía trái của phép JOIN  
B. Bảng luôn có khóa chính  
C. Bảng chỉ chứa các cột được tổng hợp  
D. Bảng được hệ thống chọn ngẫu nhiên  

**Đáp án:** A. **Giải thích:** Bảng sau `FROM` là bảng trái. Không có quy tắc rằng nó luôn có khóa chính hay chỉ chứa cột tổng hợp.

### Câu 2
Từ khóa nào nêu điều kiện ghép giữa hai bảng?

A. `ORDER BY`  
B. `ON`  
C. `AS`  
D. `SELECT`  

**Đáp án:** B. **Giải thích:** `ON` chỉ rõ điều kiện đối chiếu, thường là sự bằng nhau giữa hai cột khóa. `AS` đặt bí danh; `SELECT` chọn cột.

### Câu 3
Bạn cần giữ mọi bản ghi từ bảng `employees` và thêm dữ liệu phòng ban khi có khớp. Nên dùng gì?

A. `INNER JOIN`  
B. `RIGHT JOIN` với `employees` bên trái  
C. `LEFT JOIN` với `employees` bên trái  
D. `FULL OUTER JOIN` trong mọi trường hợp  

**Đáp án:** C. **Giải thích:** LEFT JOIN giữ mọi dòng của bảng trái là `employees`. INNER loại nhân viên không khớp; RIGHT giữ mọi dòng phía phải.

### Câu 4
Câu nào đặt bí danh cho bảng `work_day.employees` là `employees`?

A. `SELECT work_day.employees AS employees`  
B. `FROM work_day.employees AS employees`  
C. `ON work_day.employees AS employees`  
D. `WHERE work_day.employees AS employees`  

**Đáp án:** B. **Giải thích:** Bí danh bảng đặt sau tên bảng trong `FROM` hoặc `JOIN`. Các mệnh đề còn lại không có vai trò khai báo bí danh bảng.

### Câu 5
Những phát biểu nào đúng về bí danh (chọn nhiều)?

A. Bí danh cột có thể làm nhãn cột đầu ra dễ đọc hơn.  
B. Bí danh bảng có thể rút gọn cách tham chiếu tên bảng dài.  
C. Bí danh làm thay đổi dữ liệu gốc trong bảng.  
D. Có thể bỏ `AS` trong nhiều hệ quản trị, nhưng giữ lại thường dễ đọc hơn.  

**Đáp án:** A, B, D. **Giải thích:** Bí danh chỉ là tên thay thế trong phạm vi câu truy vấn hoặc kết quả; nó không sửa dữ liệu gốc.

### Câu 6
Phát biểu sau đúng hay sai: `FULL OUTER JOIN` có thể giữ các bản ghi không khớp ở cả hai bảng, và phía không ghép được có thể nhận `NULL`.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** FULL OUTER JOIN giữ mọi dòng của hai phía; các cột thuộc phía không có dòng đối ứng được trả về `NULL`.

### Câu 7
Nếu `customers` nằm sau `FROM` và `orders` nằm sau `LEFT JOIN`, bảng nào được giữ đầy đủ? Điều gì xảy ra với cột đơn hàng của khách không có đơn?

**Đáp án:** Bảng `customers` được giữ đầy đủ. Với khách không có đơn hàng khớp, các cột lấy từ `orders` là `NULL`.

### Câu 8
Viết truy vấn kết hợp `employees` và `departments`, chọn tên nhân viên và tên phòng ban có bí danh `department_name`, chỉ lấy nhân viên có phòng ban khớp.

**Đáp án:** Dùng `INNER JOIN` nối hai bảng theo `department_id`, với truy vấn mẫu sau.

```sql
SELECT
  employees.name,
  departments.name AS department_name
FROM employees
INNER JOIN departments
  ON employees.department_id = departments.department_id;
```

Trước hết, `SELECT` lấy tên từ hai bảng. Bí danh `department_name` đặt nhãn rõ ràng cho cột tên phòng ban, giúp phân biệt với `employees.name` trong kết quả. Tiếp theo, `FROM employees` xác định bảng nhân viên là phía trái; `INNER JOIN departments` yêu cầu chỉ giữ các cặp bản ghi có đối tác tương ứng. Điều kiện `ON` so sánh `department_id` ở hai bảng để tìm những cặp đó. Vì vậy, nhân viên có mã phòng ban không khớp với bất kỳ dòng nào trong `departments`, hoặc không có mã phòng ban phù hợp, sẽ không xuất hiện; truy vấn cũng không trả về phòng ban không có nhân viên ghép được. Nếu một mã phòng ban xuất hiện nhiều lần trong `departments`, JOIN có thể tạo nhiều dòng cho cùng một nhân viên. `INNER JOIN` phù hợp ở đây vì đề bài chỉ yêu cầu nhân viên có phòng ban khớp.

## 12. Tóm tắt kiến thức
- Viết truy vấn bằng `SELECT`, `FROM`, rồi `JOIN` với điều kiện `ON`.
- `AS` đặt bí danh bảng hoặc cột; bí danh giúp câu lệnh gọn và kết quả dễ hiểu.
- `INNER JOIN` chỉ giữ các cặp khớp; LEFT, RIGHT và FULL OUTER giữ thêm các phía tương ứng.
- Bảng trái là bảng ở `FROM`; bảng phải là bảng đi sau `JOIN`.
- Kiểm tra cột khóa và mục tiêu giữ dòng trước khi chọn kiểu JOIN.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics).

## 14. Bài học tiếp theo
Học tiếp [Truy vấn con (subquery): đặt trong SELECT, FROM và WHERE](./06-truy-van-con-trong-select-from-va-where.md) để biết cách dùng truy vấn lồng nhau khi cần tạo hoặc lọc dữ liệu trung gian.

> [!NOTE] Hiệu chỉnh
> `INNER JOIN` loại bản ghi không có đối tác khớp ở một trong hai bảng đang ghép; không cần khóa phải hiện diện ở mọi bảng của cơ sở dữ liệu. Bí danh bảng và bí danh cột được phân biệt theo vị trí khai báo. Dạng đầy đủ dùng để giữ cả hai phía là `FULL OUTER JOIN`.
