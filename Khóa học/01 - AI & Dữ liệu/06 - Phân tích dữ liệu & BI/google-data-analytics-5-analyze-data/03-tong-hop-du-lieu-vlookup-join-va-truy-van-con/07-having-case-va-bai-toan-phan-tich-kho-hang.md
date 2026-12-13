---
id: "gda-analyze--24"
title: "HAVING, CASE và bài toán phân tích kho hàng"
description: "Sau bài này, bạn có thể phân biệt WHERE với HAVING, phân loại dữ liệu bằng CASE và đọc truy vấn tính tỷ trọng đơn hàng theo kho."
order: 7
duration: 28
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "having", "case"]
objectives:
  - "Giải thích sự khác nhau giữa WHERE và HAVING trong một truy vấn có GROUP BY."
  - "Mô tả cách CASE phân loại dữ liệu theo điều kiện."
  - "Phân tích từng khối của truy vấn tính tỷ trọng đơn hàng theo kho."
  - "Vận dụng COUNT, subquery và IN đúng ngữ cảnh."
prerequisites:
  - "Truy vấn con (subquery): đặt trong SELECT, FROM và WHERE"
assessment: true
---

# HAVING, CASE và bài toán phân tích kho hàng

> [!SUMMARY] Tóm tắt nhanh
> WHERE lọc từng dòng trước khi nhóm; HAVING lọc các nhóm sau khi tổng hợp. CASE gán nhãn theo điều kiện, giúp biến số liệu đơn hàng thành các nhóm dễ diễn giải.

## 1. Tổng quan

Khi phân tích dữ liệu, có lúc ta cần lọc bản ghi riêng lẻ, có lúc cần lọc nhóm sau khi đã đếm hoặc tính tổng. Hai việc này thường bị nhầm lẫn khi mới viết SQL. Bài này nối tiếp nội dung về truy vấn con, rồi kết hợp `HAVING`, `CASE`, `COUNT` và `JOIN` trong một bài toán kho hàng. Qua ví dụ, bạn sẽ thấy cách tính số đơn từng kho, tỷ trọng trên tổng đơn và mô tả mức độ xử lý bằng nhãn.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa WHERE và HAVING trong một truy vấn có GROUP BY.
- [ ] Mô tả cách CASE phân loại dữ liệu theo điều kiện.
- [ ] Phân tích từng khối của truy vấn tính tỷ trọng đơn hàng theo kho.
- [ ] Vận dụng COUNT, subquery và IN đúng ngữ cảnh.

## 3. Kiến thức cần chuẩn bị

Nên đọc [Truy vấn con (subquery): đặt trong SELECT, FROM và WHERE](./06-truy-van-con-trong-select-from-va-where.md). Bạn cần nhớ `GROUP BY` gom các dòng theo giá trị chung, còn hàm tổng hợp như `COUNT` tính một kết quả cho mỗi nhóm. Truy vấn con là truy vấn đặt bên trong truy vấn khác, thường được đặt trong ngoặc đơn.

## 4. Thử đoán trước

1. Nếu muốn chỉ giữ phòng ban có hơn 10 nhân viên sau khi đếm, nên dùng WHERE hay HAVING?
2. Một nhân viên có lương đúng 3.000 sẽ nhận nhãn nào trong ví dụ CASE bên dưới?
3. Nếu tỷ trọng đơn của một kho là 20%, nhãn nào được gán?

## 5. Kiến thức cốt lõi

### 5.1. WHERE và HAVING lọc ở hai thời điểm

`WHERE` lọc các dòng đầu vào trước khi `GROUP BY` gom nhóm. Vì vậy nó không thể dùng để lọc kết quả vừa được tạo ra bởi hàm tổng hợp trong truy vấn đó. `HAVING` lọc kết quả của nhóm sau khi việc nhóm và tính tổng hợp đã diễn ra.

```mermaid
flowchart LR
A["Dữ liệu đầu vào"] --> B["WHERE lọc dòng"] --> C["GROUP BY gom nhóm"] --> D["Hàm tổng hợp"] --> E["HAVING lọc nhóm"]
```

Ví dụ, `WHERE department = 'Sales'` có thể giữ lại các dòng thuộc phòng Sales trước khi đếm. Nhưng điều kiện `COUNT(employee_id) > 10` chỉ có nghĩa sau khi đếm từng phòng, nên dùng với HAVING.

### 5.2. HAVING lọc kết quả tổng hợp

**HAVING** (mệnh đề lọc nhóm) áp điều kiện lên nhóm đã tổng hợp. Ví dụ sau đếm nhân viên theo phòng ban rồi chỉ trả về phòng có hơn 10 nhân viên:

```sql
SELECT department, COUNT(employee_id) AS employee_count
FROM employees
GROUP BY department
HAVING COUNT(employee_id) > 10;
```

Kết quả chỉ gồm những phòng ban đáp ứng điều kiện. Số 10 là ngưỡng của ví dụ minh họa, không phải ngưỡng mặc định của SQL.

### 5.3. CASE phân loại theo điều kiện

**CASE** (biểu thức điều kiện) tạo logic kiểu if/then ngay trong truy vấn. SQL kiểm tra các nhánh `WHEN` theo thứ tự; điều kiện đúng đầu tiên quyết định kết quả. Nếu không nhánh nào đúng, `ELSE` cung cấp kết quả còn lại. `END` đóng biểu thức và bí danh sau đó đặt tên cho cột kết quả.

```sql
SELECT
  employee_id,
  salary,
  CASE
    WHEN salary < 3000 THEN 'Low'
    WHEN salary BETWEEN 3000 AND 7000 THEN 'Medium'
    ELSE 'High'
  END AS salary_category
FROM employees;
```

Với các ngưỡng này, dưới 3.000 là `Low`, từ 3.000 đến 7.000 bao gồm cả hai đầu mút là `Medium`, trên 7.000 là `High`. CASE phân loại từng dòng ở đây; nó không tự đếm hay tổng hợp.

### 5.4. Các thành phần trong bài toán kho

Bài toán yêu cầu tính phần trăm đơn hàng được thực hiện bởi mỗi kho và xác định kho xử lý nhiều đơn nhất. Truy vấn dùng bảng kho và bảng đơn hàng, nối theo `warehouse_id`, đếm mã đơn, lấy tổng đơn bằng subquery, rồi dùng CASE phân khoảng tỷ trọng.

| Thành phần | Vai trò trong truy vấn |
|---|---|
| `LEFT JOIN` | Giữ các kho ở bảng Warehouse, kể cả kho chưa có đơn |
| `COUNT(Orders.order_id)` | Đếm mã đơn có giá trị trong từng kho |
| `GROUP BY` | Tạo một nhóm cho mỗi kho |
| Subquery tổng đơn | Cung cấp mẫu số chung để tính tỷ trọng |
| `CASE` | Gán nhãn mức tỷ trọng cho mỗi kho |
| `HAVING` | Chỉ giữ kho có ít nhất một đơn |

### 5.5. Subquery và COUNT cần nhớ

**Subquery** (truy vấn con) là truy vấn lồng trong truy vấn khác và phải đặt trong ngoặc đơn. Nó có thể trả về một giá trị, nhiều hàng hoặc nhiều cột tùy vị trí và cách sử dụng. Nếu subquery trả nhiều hàng để đối chiếu một giá trị, dùng `IN` thay vì phép so sánh chỉ nhận một giá trị.

`COUNT` đếm số giá trị không rỗng của biểu thức được truyền vào; `COUNT(*)` đếm các dòng. Trong phép nối kho với đơn, `COUNT(Orders.order_id)` không đếm dòng kho không có đơn vì mã đơn ở phía Orders là `NULL`.

## 6. Giải thích chi tiết

### Tại sao WHERE không thay được HAVING?

Hãy hình dung truy vấn cần thống kê nhân viên theo phòng. Trước tiên SQL có thể bỏ các dòng không thuộc một khu vực bằng WHERE. Sau đó SQL gom các dòng còn lại theo phòng và tính số nhân viên. Chỉ lúc đã có số đếm của từng phòng, điều kiện “hơn 10 người” mới có thể được đánh giá. Bởi thế điều kiện dựa trên `COUNT` thuộc HAVING.

Quy tắc thực hành: điều kiện trên cột của từng dòng thường đặt ở WHERE; điều kiện trên kết quả tổng hợp như `COUNT`, `SUM` hoặc `AVG` đặt ở HAVING. Một truy vấn có thể dùng cả hai: WHERE giảm tập dòng đầu vào, HAVING chọn nhóm cuối cùng.

> [!TIP] Chọn đúng mệnh đề
> Hãy hỏi điều kiện đang xét từng bản ghi hay đang xét kết quả của một nhóm. Câu trả lời thường cho biết nên đặt điều kiện ở WHERE hay HAVING.

### CASE là logic có thứ tự

Các nhánh `WHEN` được xét theo trình tự viết. Nếu nhiều điều kiện có thể cùng đúng, nhánh đầu tiên sẽ thắng. Vì vậy nên thiết kế các khoảng sao cho ranh giới rõ ràng, không chồng lấn ngoài chủ ý. Trong ví dụ lương, `BETWEEN 3000 AND 7000` bao gồm 3.000 và 7.000.

`IF` cũng diễn tả kiểm tra điều kiện và trả kết quả đúng/sai, nhưng cú pháp cụ thể tùy hệ quản trị cơ sở dữ liệu. CASE là biểu thức SQL phổ biến để xử lý nhiều nhánh và trả về một giá trị cho mỗi dòng hoặc nhóm. CASE không phải từ đồng nghĩa với hàm tổng hợp.

### Đọc tỷ trọng kho hàng

Tỷ trọng đơn của một kho được tính bằng số đơn của kho chia cho tổng số đơn toàn hệ thống. Dạng phần trăm là tỷ lệ đó nhân 100. Truy vấn dưới đây so sánh tỷ lệ dạng thập phân với các ngưỡng 0,20 và 0,60, tương ứng 20% và 60%.

Cách chia nhãn là: tỷ lệ nhỏ hơn hoặc bằng 0,20 nhận `Fulfilled 0-20% of Orders`; tỷ lệ lớn hơn 0,20 và nhỏ hơn hoặc bằng 0,60 nhận `Fulfilled 21-60% of Orders`; các trường hợp còn lại nhận `Fulfilled more than 60% of Orders`. Nhãn ở giữa dùng cách diễn đạt phần trăm nguyên, nhưng điều kiện thực tế bao gồm mọi giá trị lớn hơn 20% đến 60%, kể cả phần thập phân.

> [!WARNING] Kiểm tra mẫu số
> Nếu tổng đơn bằng 0, phép chia tỷ lệ không xác định. Nên xác nhận tổng đơn có lớn hơn 0 hoặc dùng cách xử lý an toàn phù hợp với hệ quản trị SQL trước khi diễn giải kết quả.

### Subquery: khả năng và giới hạn

Subquery có thể đặt trong `SELECT`, `FROM` hoặc `WHERE` và phải nằm trong ngoặc đơn. Nó có thể trả một hoặc nhiều cột, nhưng vị trí sử dụng quyết định dạng kết quả hợp lệ: chẳng hạn, một biểu thức so sánh vô hướng cần một giá trị, trong khi `IN` có thể nhận danh sách giá trị từ nhiều hàng. Không dùng subquery với lệnh `SET` theo quy tắc nêu trong phần học này; cú pháp cập nhật biến hoặc cấu hình phụ thuộc hệ quản trị và không phải cách dùng subquery để lọc dữ liệu.

Một ứng dụng khác là tìm người có lương cao hơn mức trung bình:

```sql
SELECT employee_id, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);
```

Truy vấn trong ngoặc tính một mức lương trung bình. Truy vấn ngoài chọn những nhân viên có lương lớn hơn mức đó.

## 7. Ví dụ minh họa

Giả sử đội vận hành muốn biết mỗi kho xử lý bao nhiêu đơn, tỷ lệ so với toàn bộ đơn là bao nhiêu và kho nào có nhiều đơn nhất. Ta dùng truy vấn dưới đây. Thay `your-project-id` bằng mã dự án BigQuery của bạn trước khi chạy.

```sql
WITH order_total AS (
  SELECT COUNT(*) AS total_orders
  FROM `your-project-id.warehouse_orders.Orders`
)
SELECT
  w.warehouse_id,
  CONCAT(w.state, ': ', w.warehouse_alias) AS warehouse_name,
  COUNT(o.order_id) AS number_of_orders,
  t.total_orders,
  SAFE_DIVIDE(COUNT(o.order_id), t.total_orders) AS order_share,
  CASE
    WHEN SAFE_DIVIDE(COUNT(o.order_id), t.total_orders) <= 0.20
      THEN 'Fulfilled 0-20% of Orders'
    WHEN SAFE_DIVIDE(COUNT(o.order_id), t.total_orders) > 0.20
      AND SAFE_DIVIDE(COUNT(o.order_id), t.total_orders) <= 0.60
      THEN 'Fulfilled 21-60% of Orders'
    ELSE 'Fulfilled more than 60% of Orders'
  END AS fulfillment_summary
FROM `your-project-id.warehouse_orders.Warehouse` AS w
LEFT JOIN `your-project-id.warehouse_orders.Orders` AS o
  ON o.warehouse_id = w.warehouse_id
CROSS JOIN order_total AS t
GROUP BY w.warehouse_id, warehouse_name, t.total_orders
HAVING COUNT(o.order_id) > 0
ORDER BY number_of_orders DESC;
```

Đọc từng khối:

1. `order_total` tính tổng số đơn một lần. Cách này tránh lặp cùng một truy vấn con ba lần như trong dạng dài ban đầu.
2. `FROM` chọn bảng kho; `LEFT JOIN` ghép các đơn có cùng `warehouse_id`. Nhờ vậy kho không có đơn vẫn có mặt ở tập ghép ban đầu.
3. `COUNT(o.order_id)` đếm đơn cho từng kho. `GROUP BY` tạo nhóm theo mã và tên kho; tổng đơn được đưa vào nhóm để hiển thị cùng kết quả.
4. `SAFE_DIVIDE` tính tỷ lệ và trả về giá trị an toàn khi phép chia không hợp lệ theo BigQuery. CASE chuyển tỷ lệ thành một trong ba nhãn.
5. `HAVING COUNT(o.order_id) > 0` loại nhóm kho không có đơn. `ORDER BY number_of_orders DESC` đặt kho có nhiều đơn nhất lên đầu.

Truy vấn yêu cầu tỷ lệ phần trăm; `order_share` ở đây lưu tỷ lệ thập phân (chẳng hạn 0,25 tương đương 25%). Có thể nhân kết quả với 100 để hiển thị theo thang phần trăm. Nhãn chỉ cho biết khoảng, còn thứ tự giảm dần mới giúp thấy kho đứng đầu. Đây là dạng rút gọn dùng CTE để tính mẫu số một lần; truy vấn gốc dùng subquery trong SELECT để lấy tổng đơn.

> [!NOTE] LEFT JOIN và HAVING
> LEFT JOIN giữ kho chưa có đơn ở bước nối. Điều kiện HAVING sau đó loại kho có số đơn bằng 0, đúng với mục tiêu chỉ báo cáo kho đã xử lý đơn.

## 8. Thực hành

Dùng hai bảng `Warehouse` và `Orders`, nối bằng `warehouse_id`. Viết truy vấn BigQuery để hiển thị mã kho, tên ghép từ bang và bí danh kho, số đơn mỗi kho, tổng số đơn, tỷ lệ đơn dạng thập phân và nhãn CASE theo ba khoảng 0,20; 0,60. Chỉ giữ kho có đơn và sắp xếp từ nhiều đơn đến ít.

- [ ] Tính tổng đơn bằng một CTE hoặc subquery.
- [ ] Đếm mã đơn theo từng kho và nhóm đúng các cột cần thiết.
- [ ] Dùng CASE với ranh giới: `<= 0.20`, `> 0.20 AND <= 0.60`, còn lại.
- [ ] Dùng HAVING cho điều kiện số đơn của nhóm lớn hơn 0.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```sql
WITH order_total AS (
  SELECT COUNT(*) AS total_orders
  FROM `your-project-id.warehouse_orders.Orders`
)
SELECT
  w.warehouse_id,
  CONCAT(w.state, ': ', w.warehouse_alias) AS warehouse_name,
  COUNT(o.order_id) AS number_of_orders,
  t.total_orders,
  SAFE_DIVIDE(COUNT(o.order_id), t.total_orders) AS order_share,
  CASE
    WHEN SAFE_DIVIDE(COUNT(o.order_id), t.total_orders) <= 0.20
      THEN 'Fulfilled 0-20% of Orders'
    WHEN SAFE_DIVIDE(COUNT(o.order_id), t.total_orders) > 0.20
      AND SAFE_DIVIDE(COUNT(o.order_id), t.total_orders) <= 0.60
      THEN 'Fulfilled 21-60% of Orders'
    ELSE 'Fulfilled more than 60% of Orders'
  END AS fulfillment_summary
FROM `your-project-id.warehouse_orders.Warehouse` AS w
LEFT JOIN `your-project-id.warehouse_orders.Orders` AS o
  ON o.warehouse_id = w.warehouse_id
CROSS JOIN order_total AS t
GROUP BY w.warehouse_id, warehouse_name, t.total_orders
HAVING COUNT(o.order_id) > 0
ORDER BY number_of_orders DESC;
```

CTE tạo một giá trị tổng đơn để dùng lại. HAVING đặt sau GROUP BY vì nó xét số đếm của từng kho.

</details>

## 9. Những lỗi thường gặp

- **Nhầm WHERE với HAVING** — WHERE lọc dòng trước khi nhóm; HAVING lọc nhóm sau khi tổng hợp.
- **Nhầm CASE với COUNT** — CASE gán nhãn theo điều kiện; COUNT đếm giá trị hoặc dòng.
- **Nhầm tỷ lệ với phần trăm hiển thị** — 0,25 là tỷ lệ thập phân tương đương 25%; muốn hiển thị số phần trăm thì nhân 100 hoặc định dạng phù hợp.
- **Nhầm LEFT JOIN là luôn giữ kho không đơn trong kết quả cuối** — HAVING có thể loại nhóm không đơn sau khi nối.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích bằng lời vì sao điều kiện `COUNT(employee_id) > 10` thuộc HAVING.
2. Hãy mô tả thứ tự SQL xét các nhánh WHEN trong CASE.
3. Hãy giải thích tử số và mẫu số khi tính tỷ lệ đơn của một kho.
4. Hãy nêu khi nào subquery nhiều hàng cần kết hợp với IN.

## 11. Câu hỏi ôn tập

### Câu 1

Mệnh đề nào lọc các phòng ban sau khi đã đếm nhân viên theo từng phòng?

A. WHERE  
B. HAVING  
C. ORDER BY  
D. JOIN  

**Đáp án:** B. **Giải thích:** HAVING lọc nhóm sau tổng hợp. WHERE lọc dòng đầu vào; ORDER BY sắp xếp kết quả; JOIN kết hợp bảng.

### Câu 2

Trong truy vấn có GROUP BY, điều kiện nào phù hợp đặt trong WHERE?

A. `COUNT(order_id) > 5`  
B. `AVG(salary) > 3000`  
C. `state = 'CA'`  
D. `SUM(amount) < 1000`  

**Đáp án:** C. **Giải thích:** `state = 'CA'` kiểm tra giá trị của từng dòng trước khi nhóm. Ba điều kiện còn lại dựa trên kết quả hàm tổng hợp nên dùng HAVING.

### Câu 3

Trong biểu thức lương, nhân viên có lương đúng 3.000 nhận nhãn nào?

A. Low  
B. Medium  
C. High  
D. Không có nhãn  

**Đáp án:** B. **Giải thích:** Điều kiện `salary < 3000` không nhận 3.000; `BETWEEN 3000 AND 7000` bao gồm điểm đầu và gán Medium.

### Câu 4

Trong truy vấn kho, tỷ lệ đơn bằng đúng 0,20 được gán nhãn nào?

A. `Fulfilled 0-20% of Orders`  
B. `Fulfilled 21-60% of Orders`  
C. `Fulfilled more than 60% of Orders`  
D. Không được trả về vì bằng ngưỡng  

**Đáp án:** A. **Giải thích:** Nhánh đầu dùng điều kiện nhỏ hơn hoặc bằng 0,20. Nhánh giữa chỉ áp dụng khi tỷ lệ lớn hơn 0,20.

### Câu 5

Cần chọn nhân viên có lương cao hơn mức lương trung bình; subquery trả về một mức trung bình cho phép so sánh. Chọn nhiều đáp án phù hợp.

A. Đặt subquery trong ngoặc đơn.  
B. Dùng kết quả subquery trong điều kiện WHERE.  
C. Bắt buộc dùng IN dù subquery chỉ trả một giá trị.  
D. Dùng `salary > (SELECT AVG(salary) FROM employees)`.  

**Đáp án:** A, B, D. **Giải thích:** Subquery phải đặt trong ngoặc đơn và có thể làm giá trị so sánh trong WHERE. IN hữu ích khi subquery trả nhiều giá trị; không bắt buộc cho kết quả vô hướng.

### Câu 6

Đúng hay sai: WHERE có thể lọc trực tiếp một nhóm theo giá trị `COUNT(*)` được tính trong cùng truy vấn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** WHERE được áp dụng trước khi nhóm và không lọc kết quả tổng hợp. Dùng HAVING để điều kiện hóa số đếm của nhóm.

### Câu 7

Trình bày ngắn sự khác nhau giữa WHERE và HAVING, đồng thời nêu cách CASE hỗ trợ báo cáo kho hàng.

**Đáp án:** WHERE lọc các dòng trước khi GROUP BY, còn HAVING lọc các nhóm dựa trên kết quả tổng hợp. CASE kiểm tra tỷ lệ đơn của từng kho và gán nhãn khoảng, giúp người đọc nhận biết mức độ xử lý.

## 12. Tóm tắt kiến thức

- WHERE lọc dòng trước khi nhóm; HAVING lọc nhóm sau khi tính hàm tổng hợp.
- CASE triển khai logic điều kiện nhiều nhánh; các WHEN được xét theo thứ tự và ELSE xử lý trường hợp còn lại.
- Tỷ trọng đơn mỗi kho bằng số đơn của kho chia tổng số đơn; CASE chuyển tỷ lệ thành nhãn.
- COUNT cột bỏ qua giá trị NULL; COUNT(*) đếm dòng. LEFT JOIN có thể giữ kho chưa có đơn trước khi HAVING lọc chúng.
- Subquery đặt trong ngoặc đơn; dùng IN khi cần đối chiếu với tập nhiều giá trị, còn so sánh vô hướng cần một giá trị.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 3: thuật ngữ và đề kiểm tra](./08-on-tap-module-3.md) để củng cố các kỹ thuật kết hợp và truy vấn dữ liệu trong module.
