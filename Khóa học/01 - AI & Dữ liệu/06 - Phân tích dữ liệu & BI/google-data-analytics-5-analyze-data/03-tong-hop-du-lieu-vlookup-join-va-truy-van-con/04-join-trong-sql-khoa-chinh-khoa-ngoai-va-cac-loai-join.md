---
id: "gda-analyze--21"
title: "JOIN trong SQL: khóa chính, khóa ngoại và bốn loại JOIN"
description: "Giải thích khóa và phân biệt bốn loại JOIN để kết hợp dữ liệu đúng mục tiêu."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "join"]
objectives:
  - "Giải thích JOIN, khóa chính và khóa ngoại."
  - "So sánh bốn loại JOIN."
  - "Dự đoán cách JOIN xử lý dòng không khớp."
  - "Vận dụng JOIN cho bảng nhân viên và phòng ban."
prerequisites:
  - "Khắc phục sự cố và hạn chế của VLOOKUP"
assessment: true
---

# JOIN trong SQL: khóa chính, khóa ngoại và bốn loại JOIN

> [!SUMMARY] Tóm tắt nhanh
> JOIN ghép các dòng từ nhiều bảng qua cột liên quan. Hiểu các khóa và dòng được giữ giúp chọn đúng phép nối, tránh bỏ sót dữ liệu.

## 1. Tổng quan

Cơ sở dữ liệu thường chia thông tin thành nhiều bảng. Bảng nhân viên lưu mã phòng ban, còn bảng phòng ban lưu mã và tên phòng. JOIN (phép nối bảng) kết hợp các dòng từ hai bảng trở lên dựa trên cột liên quan. Bài này nối tiếp phần VLOOKUP trong Module 3, chuyển từ tra cứu bảng tính sang kết hợp bảng bằng SQL. Bạn sẽ phân biệt bốn loại JOIN và hiểu cách xử lý dòng không khớp.

## 2. Mục tiêu học tập

- [ ] Giải thích JOIN, khóa chính và khóa ngoại.
- [ ] So sánh INNER JOIN, LEFT JOIN, RIGHT JOIN và FULL OUTER JOIN.
- [ ] Dự đoán cách JOIN xử lý dòng không khớp.
- [ ] Vận dụng JOIN cho bảng nhân viên và phòng ban.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Khắc phục sự cố và hạn chế của VLOOKUP](./03-khac-phuc-su-co-va-han-che-cua-vlookup.md). Bảng gồm dòng (bản ghi) và cột (trường); để nối hai bảng, cần xác định cột mang cùng ý nghĩa, như mã phòng ban.

## 4. Thử đoán trước

1. Muốn chỉ lấy nhân viên có mã phòng ban khớp, chọn JOIN nào?
2. Muốn giữ mọi nhân viên, kể cả người chưa được phân phòng, chọn JOIN nào?
3. Phía không có đối tác sẽ nhận giá trị gì?

## 5. Kiến thức cốt lõi

### 5.1. JOIN và các khóa

**JOIN** là câu lệnh SQL kết hợp dòng từ các bảng theo cột có liên quan. **Primary key** (khóa chính) là cột có giá trị duy nhất cho mỗi dòng, dùng nhận diện dòng. **Foreign key** (khóa ngoại) là cột tham chiếu đến khóa chính của bảng khác, tạo mối quan hệ giữa bảng. Mã phòng ban trong bảng nhân viên có thể tham chiếu mã phòng ban ở bảng phòng ban.

### 5.2. Bốn loại JOIN

| Loại | Dòng được giữ | Khi không khớp |
|---|---|---|
| INNER JOIN | Chỉ dòng khớp hai bảng | Dòng không khớp bị loại |
| LEFT JOIN | Mọi dòng trái và dòng khớp phải | Cột phải là NULL |
| RIGHT JOIN | Mọi dòng phải và dòng khớp trái | Cột trái là NULL |
| FULL OUTER JOIN | Mọi dòng cả hai bảng | Phía thiếu nhận NULL |

Bảng liệt kê trước JOIN là bảng trái; bảng sau là bảng phải. JOIN viết trơn thường mặc định là INNER JOIN.

### 5.3. Phạm vi dòng

~~~mermaid
flowchart LR
    A["Chỉ khớp"] --> B["INNER JOIN"]
    C["Giữ bên trái"] --> D["LEFT JOIN"]
    E["Giữ bên phải"] --> F["RIGHT JOIN"]
    G["Giữ cả hai bên"] --> H["FULL OUTER JOIN"]
~~~

## 6. Giải thích chi tiết

SQL so sánh hai cột theo điều kiện ON. Khi mã khớp, hai dòng được ghép. Khi không khớp, loại JOIN quyết định dòng có xuất hiện hay không.

INNER JOIN lấy phần giao nhau. Nó phù hợp khi chỉ quan tâm các quan hệ đã xác định, nhưng loại nhân viên chưa có phòng ban và phòng ban chưa có người.

LEFT JOIN giữ toàn bộ bảng trái, dù bảng phải không có dòng phù hợp. Đặt bảng nhân viên bên trái nếu muốn danh sách đủ nhân viên. RIGHT JOIN giữ toàn bộ bảng phải. Đổi thứ tự hai bảng có thể biểu diễn cùng kết quả: employees RIGHT JOIN departments tương đương departments LEFT JOIN employees nếu đổi vị trí bảng và điều chỉnh điều kiện/cột tương ứng.

FULL OUTER JOIN giữ mọi dòng từ cả hai phía. Dòng khớp được ghép; dòng chỉ có ở một phía vẫn xuất hiện, phía thiếu nhận NULL. Cú pháp đầy đủ là FULL OUTER JOIN; mức hỗ trợ có thể khác theo hệ quản trị cơ sở dữ liệu.

> [!TIP] Chọn bảng trái
> Với LEFT JOIN, đặt bên trái bảng cần giữ trọn vẹn, thường là bảng nhân viên khi lập danh sách nhân sự.

> [!WARNING] Hiểu NULL
> NULL không phải số 0 hay chuỗi rỗng. Trong kết quả nối, nó thường cho biết không có giá trị tương ứng từ bảng kia.

Nếu mã phòng ban không duy nhất ở bảng phòng ban, một nhân viên có thể khớp nhiều dòng và làm kết quả tăng số dòng. Hãy xác nhận khóa và cột nối trước khi diễn giải.

## 7. Ví dụ minh họa

Giả sử… employees có:

| employee_id | name | department_id |
|---|---|---|
| 1 | An | 10 |
| 2 | Bình | 20 |
| 3 | Chi | NULL |

departments có:

| department_id | name |
|---|---|
| 10 | Kinh doanh |
| 20 | Phân tích |
| 30 | Nhân sự |

An và Bình khớp; Chi chưa có mã phòng ban; Nhân sự chưa có nhân viên. Mã phòng ban ở departments là khóa chính, còn mã trong employees là khóa ngoại.

**INNER JOIN** chỉ giữ An và Bình:

~~~sql
SELECT employees.name, departments.name AS department_name
FROM employees
INNER JOIN departments
ON employees.department_id = departments.department_id;
~~~

| name | department_name |
|---|---|
| An | Kinh doanh |
| Bình | Phân tích |

**LEFT JOIN** giữ đủ nhân viên, nên Chi có tên phòng ban NULL; phòng Nhân sự bị bỏ vì bảng phòng ban ở bên phải.

~~~sql
SELECT employees.name, departments.name AS department_name
FROM employees
LEFT JOIN departments
ON employees.department_id = departments.department_id;
~~~

| name | department_name |
|---|---|
| An | Kinh doanh |
| Bình | Phân tích |
| Chi | NULL |

**RIGHT JOIN** giữ đủ phòng ban, nên Nhân sự xuất hiện với tên nhân viên NULL; Chi bị bỏ.

~~~sql
SELECT employees.name, departments.name AS department_name
FROM employees
RIGHT JOIN departments
ON employees.department_id = departments.department_id;
~~~

| name | department_name |
|---|---|
| An | Kinh doanh |
| Bình | Phân tích |
| NULL | Nhân sự |

**FULL OUTER JOIN** giữ cả Chi lẫn Nhân sự:

~~~sql
SELECT employees.name, departments.name AS department_name
FROM employees
FULL OUTER JOIN departments
ON employees.department_id = departments.department_id;
~~~

| name | department_name |
|---|---|
| An | Kinh doanh |
| Bình | Phân tích |
| Chi | NULL |
| NULL | Nhân sự |

Chọn JOIN theo mục tiêu: chỉ quan hệ khớp dùng INNER; đủ nhân viên dùng LEFT; đủ phòng ban dùng RIGHT; kiểm kê cả hai bảng dùng FULL OUTER.

## 8. Thực hành

Dựa vào hai bảng trên, viết truy vấn lấy mọi phòng ban cùng tên nhân viên nếu có.

- [ ] Đặt bảng cần giữ ở đúng phía.
- [ ] Chọn phép nối bảo toàn mọi phòng ban.
- [ ] So sánh hai cột department_id.
- [ ] Dự đoán dòng Nhân sự.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dùng RIGHT JOIN vì departments ở bên phải.

~~~sql
SELECT employees.name, departments.name AS department_name
FROM employees
RIGHT JOIN departments
ON employees.department_id = departments.department_id;
~~~

Kết quả gồm An–Kinh doanh, Bình–Phân tích và NULL–Nhân sự. Chi không xuất hiện vì không có phòng ban khớp. Đổi thứ tự bảng và dùng LEFT JOIN cũng giữ cùng tập phòng ban.

</details>

## 9. Những lỗi thường gặp

- **Nhầm khóa chính với khóa ngoại** — khóa chính nhận diện dòng duy nhất; khóa ngoại tham chiếu khóa chính nơi khác.
- **Nhầm LEFT JOIN với INNER JOIN** — LEFT giữ mọi dòng trái; INNER chỉ giữ dòng khớp.
- **Nhầm bảng trái với bảng quan trọng hơn** — trái chỉ là bảng viết trước JOIN.
- **Nhầm FULL OUTER JOIN với chỉ lấy dòng khớp** — FULL giữ cả dòng không khớp từ hai phía và điền NULL.

## 10. Giải thích bằng lời của bạn

1. JOIN giúp giải quyết tình huống nào khi dữ liệu nằm ở hai bảng?
2. Khóa chính và khóa ngoại khác nhau ra sao?
3. Vì sao LEFT JOIN thích hợp để giữ mọi nhân viên?
4. FULL OUTER JOIN xử lý dòng chỉ có ở một bảng thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Khóa chính có đặc điểm nào?

A. Giá trị duy nhất nhận diện mỗi dòng  
B. Giá trị giống nhau ở mọi dòng  
C. Chỉ lưu văn bản  
D. Bắt buộc tham chiếu bảng khác  

**Đáp án:** A. **Giải thích:** Khóa chính nhận diện duy nhất một dòng. B không duy nhất; C không phải yêu cầu; D gần với vai trò khóa ngoại.

### Câu 2

Muốn lấy mọi nhân viên, kể cả người không có mã phòng ban khớp, dùng gì?

A. INNER JOIN  
B. LEFT JOIN  
C. RIGHT JOIN  
D. WHERE  

**Đáp án:** B. **Giải thích:** Đặt nhân viên bên trái để LEFT JOIN giữ đủ nhân viên. INNER loại dòng không khớp; RIGHT giữ bảng phải; WHERE không tự nối bảng.

### Câu 3

Bảng nhân viên viết trước LEFT JOIN là bảng nào?

A. Bảng phòng ban  
B. Bảng có ít dòng  
C. Bảng nhân viên  
D. Bảng có khóa chính  

**Đáp án:** C. **Giải thích:** Bảng viết trước JOIN là bảng trái, không phụ thuộc kích thước hay khóa.

### Câu 4

Chọn các phát biểu đúng về FULL OUTER JOIN. (Chọn nhiều)

A. Giữ dòng khớp  
B. Loại mọi dòng không khớp  
C. Giữ dòng chỉ có ở bảng trái  
D. Giữ dòng chỉ có ở bảng phải  

**Đáp án:** A, C, D. **Giải thích:** FULL giữ dòng khớp và dòng chỉ xuất hiện ở mỗi bên. B mô tả INNER JOIN.

### Câu 5

Với employees RIGHT JOIN departments, phòng không có nhân viên sẽ thế nào?

A. Được giữ, cột nhân viên là NULL  
B. Bị loại vì mọi JOIN chỉ giữ dòng khớp  
C. Tên phòng bị thay bằng chuỗi rỗng  
D. Chỉ giữ nếu mã bằng 0  

**Đáp án:** A. **Giải thích:** RIGHT giữ mọi dòng bên phải; phía nhân viên thiếu đối tác nhận NULL. B nhầm với INNER; C và D không phải quy tắc JOIN.

### Câu 6

Đúng hay sai: JOIN trơn thường có hành vi của INNER JOIN.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** JOIN không ghi loại thường được hiểu là INNER JOIN; viết rõ loại giúp truy vấn minh bạch.

### Câu 7

Vì sao LEFT JOIN phù hợp khi lập danh sách nhân viên kèm tên phòng ban?

**Đáp án:** LEFT JOIN giữ mọi dòng nhân viên ở bảng trái. Người chưa có phòng ban vẫn xuất hiện, còn tên phòng ban nhận NULL.

## 12. Tóm tắt kiến thức

- JOIN ghép dòng theo cột liên quan.
- Khóa chính nhận diện duy nhất; khóa ngoại tham chiếu đến khóa chính bảng khác.
- INNER chỉ giữ dòng khớp; LEFT và RIGHT giữ trọn bảng tương ứng.
- FULL OUTER giữ dòng cả hai phía; phần thiếu đối tác nhận NULL.
- Bảng trước JOIN là trái, bảng sau là phải.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Học [Viết truy vấn JOIN: các bước, đặt bí danh và cú pháp tổng quát](./05-viet-truy-van-join-bi-danh-va-cu-phap-tong-quat.md) để thực hành viết truy vấn rõ ràng.
