---
id: "gda-case--09"
title: "Truy vấn một bảng: lọc, sắp xếp, nhóm và hàm tổng hợp"
description: "Viết và đọc truy vấn SQL một bảng để lọc, sắp xếp, phân trang, nhóm dữ liệu và tính các chỉ số tổng hợp."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "truy-van"]
objectives:
  - "Giải thích vai trò của SELECT, WHERE, ORDER BY và LIMIT trong truy vấn một bảng."
  - "So sánh WHERE với HAVING và vận dụng GROUP BY để tổng hợp theo nhóm."
  - "Chọn đúng toán tử LIKE, IN, BETWEEN, IS NULL và IS NOT NULL để lọc dữ liệu."
  - "Tính và diễn giải kết quả của AVG, COUNT, SUM, MAX và MIN."
prerequisites:
  - "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
assessment: true
---

# Truy vấn một bảng: lọc, sắp xếp, nhóm và hàm tổng hợp

> [!SUMMARY] Tóm tắt nhanh
> Bài này là bảng tra cứu để bạn lấy đúng dòng, đúng cột, sắp xếp và tóm tắt dữ liệu từ một bảng. Nắm chắc các thao tác này giúp bạn kiểm tra dữ liệu trước khi kết hợp bảng ở phần tiếp theo.

## 1. Tổng quan

Trong phân tích dữ liệu, một bảng thường chứa nhiều dòng nhưng câu hỏi chỉ cần một phần trong đó. SQL cho phép chọn cột cần xem, lọc dòng theo điều kiện, sắp xếp kết quả và tính các chỉ số. Bài này thuộc Module 3, sau phần xây dựng danh mục công việc và trước các truy vấn nhiều bảng. Ta dùng một bảng nhân viên nhỏ để minh họa xuyên suốt; mọi tên và số trong ví dụ là dữ liệu giả định.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của SELECT, WHERE, ORDER BY và LIMIT trong truy vấn một bảng.
- [ ] So sánh WHERE với HAVING và vận dụng GROUP BY để tổng hợp theo nhóm.
- [ ] Chọn đúng toán tử LIKE, IN, BETWEEN, IS NULL và IS NOT NULL để lọc dữ liệu.
- [ ] Tính và diễn giải kết quả của AVG, COUNT, SUM, MAX và MIN.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập Module 2: thuật ngữ và đề kiểm tra](../02-xay-dung-danh-muc-cong-viec/05-on-tap-module-2.md). Hãy nhớ rằng bảng gồm các cột và dòng; truy vấn là yêu cầu gửi tới cơ sở dữ liệu để lấy hoặc tóm tắt dữ liệu. Tên bảng, tên cột và điều kiện phải khớp với cấu trúc dữ liệu đang làm việc.

## 4. Thử đoán trước

1. Nếu chỉ cần tên và phòng ban, vì sao không nên lấy mọi cột?
2. Muốn biết lương cao nhất theo từng phòng ban, cần nhóm theo cột nào?
3. Một ô lương chưa có giá trị nên được kiểm tra bằng `= NULL` hay `IS NULL`?

## 5. Kiến thức cốt lõi

### 5.1. Chọn cột và lọc dòng

**SELECT** (chọn dữ liệu) chỉ định cột muốn trả về; **FROM** (từ bảng) chỉ định nơi lấy dữ liệu. `SELECT *` lấy mọi cột. **WHERE** (điều kiện lọc) giữ lại những dòng thỏa điều kiện. Dấu `*` tiện khi khám phá bảng, nhưng chọn cột cụ thể thường làm kết quả gọn và dễ kiểm tra hơn.

Giả sử bảng `employees` có dữ liệu sau. `NULL` nghĩa là chưa có giá trị được ghi nhận, không phải số 0 hay chuỗi rỗng.

| id | name | department | salary | city |
|---:|---|---|---:|---|
| 1 | An | sales | 3000 | hanoi |
| 2 | Binh | sales | 4000 | danang |
| 3 | Chi | data | 5000 | hanoi |
| 4 | Dung | data | 5000 | hanoi |
| 5 | Giang | hr | 3500 | NULL |
| 6 | Huy | hr | NULL | danang |
| 7 | Lan | sales | 4500 | NULL |
| 8 | Minh | data | 4000 | danang |

```sql
SELECT name, department
FROM employees;
```

Kết quả có 8 dòng và hai cột: An/sales, Binh/sales, Chi/data, Dung/data, Giang/hr, Huy/hr, Lan/sales, Minh/data. Truy vấn không tự sắp xếp kết quả.

### 5.2. Các cách lọc phổ biến

**DISTINCT** (không trùng lặp) loại các giá trị lặp trong kết quả. **LIKE** (khớp mẫu) dùng `%` cho không hoặc nhiều ký tự và `_` cho đúng một ký tự. **IN** kiểm tra một giá trị có thuộc danh sách không; **BETWEEN** lọc trong khoảng, kể cả hai biên. Để kiểm tra giá trị thiếu, dùng **IS NULL** hoặc **IS NOT NULL**.

| Mục đích | Mẫu điều kiện | Nghĩa |
|---|---|---|
| Khớp mẫu | `name LIKE 'A%'` | Tên bắt đầu bằng A |
| Không khớp mẫu | `name NOT LIKE '_i%'` | Tên không có ký tự thứ hai là i |
| Thuộc danh sách | `department IN ('sales', 'hr')` | Chỉ sales hoặc hr |
| Không thuộc danh sách | `department NOT IN ('sales', 'hr')` | Loại sales và hr |
| Trong khoảng | `salary BETWEEN 3500 AND 4500` | Lương từ 3500 đến 4500, gồm hai đầu |
| Giá trị thiếu/có | `city IS NULL` / `city IS NOT NULL` | Thành phố chưa có/có giá trị |

### 5.3. Sắp xếp và lấy một phần kết quả

**ORDER BY** sắp xếp theo cột; `ASC` là tăng dần, `DESC` là giảm dần. **LIMIT** giới hạn số dòng trả về; **OFFSET** bỏ qua số dòng đầu tiên trong thứ tự đã sắp xếp. Khi giá trị sắp xếp bị trùng, nên thêm cột phụ như `id` để thứ tự ổn định.

### 5.4. Nhóm và hàm tổng hợp

**GROUP BY** (gom nhóm) tạo một nhóm cho mỗi giá trị của cột nhóm. **Aggregate functions** (hàm tổng hợp) tính một giá trị từ nhiều dòng: `AVG` trung bình, `COUNT` đếm, `SUM` tính tổng, `MAX` lớn nhất, `MIN` nhỏ nhất. **HAVING** lọc các nhóm sau khi đã tổng hợp.

| Hàm | Tác dụng | Ví dụ câu hỏi |
|---|---|---|
| `AVG(salary)` | Trung bình các giá trị salary có dữ liệu | Lương trung bình là bao nhiêu? |
| `COUNT(*)` | Đếm mọi dòng | Có bao nhiêu nhân viên? |
| `COUNT(salary)` | Đếm salary không NULL | Có bao nhiêu nhân viên có lương? |
| `SUM(salary)` | Cộng các salary có dữ liệu | Tổng lương được ghi nhận? |
| `MAX(salary)` / `MIN(salary)` | Tìm giá trị lớn nhất/nhỏ nhất | Mức lương cao nhất/thấp nhất? |

### 5.5. Thứ tự xử lý logic

SQL được viết với `SELECT` trước, nhưng về logic các bước lọc và nhóm diễn ra trước khi tạo kết quả cuối.

```mermaid
flowchart LR
A["FROM"] --> B["WHERE"] --> C["GROUP BY"] --> D["HAVING"] --> E["SELECT"] --> F["ORDER BY"] --> G["LIMIT"]
```

| Thứ tự logic | Vai trò |
|---|---|
| FROM | Xác định bảng |
| WHERE | Lọc từng dòng |
| GROUP BY | Gom dòng thành nhóm |
| HAVING | Lọc nhóm theo kết quả tổng hợp |
| SELECT | Chọn cột hoặc biểu thức hiển thị |
| ORDER BY | Sắp xếp kết quả |
| LIMIT | Giới hạn số dòng cuối |

## 6. Giải thích chi tiết

`WHERE` áp dụng trước khi nhóm. Ví dụ, nếu chỉ muốn tính lương của nhân viên ở thành phố Hanoi thì lọc các dòng đó trước, rồi mới tính. `HAVING` dùng điều kiện trên kết quả nhóm, chẳng hạn chỉ giữ phòng ban có ít nhất ba người. Không thể dùng `WHERE COUNT(*) ...` như cách lọc nhóm thông thường vì khi WHERE chạy, số đếm nhóm chưa được tính.

Với bảng trên, tổng lương có dữ liệu là 29.000: 3.000 + 4.000 + 5.000 + 5.000 + 3.500 + 4.500 + 4.000. Có 7 giá trị salary khác NULL nên trung bình là 29.000 / 7 = 4.142,857… `COUNT(*)` vẫn là 8 vì đếm cả dòng Huy; `COUNT(salary)` là 7. Hàm tổng hợp thường bỏ qua NULL ở cột được tính. Nếu tất cả giá trị trong nhóm là NULL, kết quả AVG, SUM, MIN hoặc MAX là NULL.

> [!TIP] Chọn cột cần thiết
> Khi tạo truy vấn dùng thường xuyên, liệt kê cột cần phân tích thay vì dùng `SELECT *`. Điều đó giúp đọc kết quả nhanh và tránh phụ thuộc vào cột không cần thiết.

> [!WARNING] Điều kiện với NULL
> Không so sánh giá trị thiếu bằng `= NULL` hoặc `<> NULL`. Dùng `IS NULL` và `IS NOT NULL`; NULL biểu thị chưa biết nên phép so sánh thông thường không cho kết quả đúng/sai như số hay văn bản.

> [!NOTE] Khác biệt giữa các hệ quản trị
> `LIMIT ... OFFSET` dùng được trong PostgreSQL, MySQL, SQLite và BigQuery; SQL Server dùng `TOP` hoặc `OFFSET ... FETCH`. `LIKE` có phân biệt chữ hoa/chữ thường hay không tùy hệ quản trị và cách cấu hình. Hãy kiểm tra hành vi của hệ đang dùng trước khi dựa vào khác biệt hoa thường.

## 7. Ví dụ minh họa

Giả sử nhà phân tích muốn xem lương từ 3.500 đến 5.000 của nhân viên ở Hanoi hoặc Danang, xếp lương cao xuống thấp, rồi lấy hai dòng đầu. Dùng điều kiện trên bảng mẫu:

```sql
SELECT name, salary, city
FROM employees
WHERE salary BETWEEN 3500 AND 5000
  AND city IN ('hanoi', 'danang')
ORDER BY salary DESC, id ASC
LIMIT 2 OFFSET 0;
```

Tính tay: các dòng thỏa khoảng lương là Binh (4.000), Chi (5.000), Dung (5.000), Giang (3.500), Lan (4.500), Minh (4.000). Giang và Lan bị loại vì city là NULL; các dòng còn lại được sắp theo salary giảm dần: Chi 5.000, Dung 5.000, Binh 4.000, Minh 4.000. `id ASC` giữ Chi trước Dung và Binh trước Minh. Bỏ qua 0 dòng, lấy 2 dòng:

| name | salary | city |
|---|---:|---|
| Chi | 5000 | hanoi |
| Dung | 5000 | hanoi |

## 8. Thực hành

Dùng bảng `employees` ở mục 5.1. Tự viết truy vấn rồi đối chiếu lời giải.

- [ ] Liệt kê toàn bộ cột và dòng.
- [ ] Tìm nhân viên có `department` là `data` hoặc `hr`, chỉ hiện name và department.
- [ ] Tìm nhân viên có city chưa được ghi nhận.
- [ ] Tính số dòng, số lương có dữ liệu, tổng và trung bình lương.
- [ ] Tính số nhân viên và lương trung bình từng phòng ban; chỉ giữ nhóm có ít nhất ba người.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. `SELECT * FROM employees;` Kết quả gồm 8 dòng và 5 cột như bảng mẫu.

2. `SELECT name, department FROM employees WHERE department IN ('data', 'hr');` Kết quả: Chi/data, Dung/data, Giang/hr, Huy/hr, Minh/data (5 dòng).

3. `SELECT name, city FROM employees WHERE city IS NULL;` Kết quả: Giang/NULL và Lan/NULL (2 dòng).

4. `SELECT COUNT(*) AS row_count, COUNT(salary) AS salary_count, SUM(salary) AS salary_sum, AVG(salary) AS salary_avg FROM employees;` Kết quả: 8, 7, 29000, 4142.857…; phép chia trung bình là 29.000 / 7.

5. `SELECT department, COUNT(*) AS employee_count, AVG(salary) AS avg_salary FROM employees GROUP BY department HAVING COUNT(*) >= 3;` Sales có An, Binh, Lan: 3 người; lương trung bình (3.000 + 4.000 + 4.500) / 3 = 3.833,333… Data cũng có 3 người; trung bình (5.000 + 5.000 + 4.000) / 3 = 4.666,667… Hr có 2 người nên bị HAVING loại. Kết quả có hai dòng: data/3/4666.667… và sales/3/3833.333… (thứ tự hai nhóm không được đảm bảo nếu thiếu ORDER BY).

</details>

## 9. Những lỗi thường gặp

- **Nhầm `WHERE` với `HAVING`** — WHERE lọc dòng trước khi gom nhóm; HAVING lọc nhóm sau khi tính tổng hợp.
- **Nhầm `COUNT(*)` với `COUNT(cột)`** — hàm đầu đếm mọi dòng; hàm sau bỏ qua NULL ở cột được đếm.
- **Nhầm `NULL` với số 0** — NULL là giá trị chưa biết/chưa ghi, còn 0 là một con số thực.
- **Nhầm sắp xếp với giới hạn dòng** — ORDER BY quyết định thứ tự; LIMIT/OFFSET quyết định lấy đoạn nào trong thứ tự đó.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả SELECT và FROM phối hợp ra sao trong một truy vấn.
2. Hãy tự đặt ví dụ cho điều kiện LIKE dùng `%` và điều kiện dùng `_`.
3. Hãy giải thích vì sao HAVING phù hợp để giữ phòng ban có mức lương trung bình trên một ngưỡng.
4. Hãy phân biệt COUNT(*) và COUNT(salary) khi bảng có NULL.

## 11. Câu hỏi ôn tập

### Câu 1

Muốn lấy tên và thành phố của mọi nhân viên trong bảng employees, câu lệnh nào phù hợp?

A. `SELECT name, city FROM employees;`  
B. `SELECT employees FROM name, city;`  
C. `SELECT name, city WHERE employees;`  
D. `SELECT DISTINCT * FROM employees;`  

**Đáp án:** A. **Giải thích:** SELECT liệt kê cột và FROM nêu bảng. B sai thứ tự cú pháp; C thiếu FROM; D lấy mọi cột và còn loại dòng trùng.

### Câu 2

Điều kiện nào chọn đúng các dòng có city chưa được ghi nhận?

A. `city = NULL`  
B. `city IS NULL`  
C. `city BETWEEN NULL AND NULL`  
D. `city IN (NULL)`  

**Đáp án:** B. **Giải thích:** NULL được kiểm tra bằng IS NULL. Các phép so sánh hoặc IN với NULL không thay thế kiểm tra này.

### Câu 3

Câu lệnh nào chọn những nhân viên có tên bắt đầu bằng chữ A?

A. `name LIKE '_A'`  
B. `name IN ('A%')`  
C. `name LIKE 'A%'`  
D. `name BETWEEN 'A' AND '%'`  

**Đáp án:** C. **Giải thích:** `%` khớp với phần ký tự theo sau A. `_A` yêu cầu ký tự thứ hai là A; IN tìm giá trị đúng bằng chuỗi; BETWEEN không diễn đạt mẫu.

### Câu 4

Muốn sắp xếp lương từ thấp đến cao rồi lấy 3 dòng đầu, cách hiểu nào đúng?

A. `DESC` sắp tăng dần và `OFFSET 3` lấy ba dòng đầu.  
B. `LIMIT` sắp xếp dữ liệu, còn `ORDER BY` đếm dòng.  
C. `ASC` sắp giảm dần; `LIMIT 3` bỏ ba dòng đầu.  
D. `ASC` sắp tăng dần; `LIMIT 3` giữ tối đa ba dòng.  

**Đáp án:** D. **Giải thích:** ASC là tăng dần và LIMIT giới hạn số dòng; OFFSET mới là số dòng bỏ qua.

### Câu 5

Chọn các nhận định đúng về hàm đếm (chọn nhiều).

A. `COUNT(*)` đếm cả dòng có salary là NULL.  
B. `COUNT(salary)` bỏ qua giá trị salary là NULL.  
C. `COUNT(*)` chỉ đếm giá trị không NULL trong cột salary.  
D. `COUNT(salary)` luôn bằng tổng số dòng.  

**Đáp án:** A, B. **Giải thích:** COUNT(*) đếm dòng; COUNT(cột) đếm các giá trị có dữ liệu ở cột đó. Vì vậy C và D đảo ngược ý nghĩa.

### Câu 6

Đúng hay sai: HAVING thường lọc các nhóm sau GROUP BY dựa trên giá trị tổng hợp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** HAVING xét nhóm đã được tạo; WHERE lọc dòng đầu vào trước khi nhóm.

### Câu 7

Giả sử bạn cần báo cáo số nhân viên và lương cao nhất của từng phòng ban. Hãy nêu cách dùng GROUP BY và hai hàm tổng hợp phù hợp.

**Đáp án:** Nhóm theo department bằng GROUP BY department. Dùng COUNT(*) để đếm nhân viên và MAX(salary) để tìm lương cao nhất trong từng nhóm.

## 12. Tóm tắt kiến thức

- SELECT và FROM xác định cột cùng bảng; WHERE lọc dòng theo điều kiện.
- DISTINCT loại giá trị trùng; LIKE, IN, BETWEEN và IS NULL phục vụ các kiểu lọc khác nhau.
- ORDER BY điều khiển thứ tự; LIMIT và OFFSET chọn một phần kết quả.
- GROUP BY tạo nhóm; AVG, COUNT, SUM, MAX và MIN tính chỉ số; HAVING lọc nhóm.
- NULL không đồng nghĩa với 0; COUNT(*) và COUNT(cột) có cách đếm khác nhau.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 8: Complete a Case Study (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Truy vấn nhiều bảng: các loại JOIN và toán tử tập hợp](./02-truy-van-nhieu-bang-join-va-toan-tu-tap-hop.md) để kết hợp dữ liệu nằm ở các bảng khác nhau.
