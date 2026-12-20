---
id: "gda-case--10"
title: "Truy vấn nhiều bảng: các loại JOIN và toán tử tập hợp"
description: "Sau bài này, người học có thể chọn JOIN hoặc toán tử tập hợp phù hợp để kết hợp dữ liệu từ nhiều bảng và kiểm tra kết quả."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "join"]
objectives:
  - "Giải thích cách JOIN ghép dòng dựa trên điều kiện kết nối."
  - "So sánh kết quả của INNER, LEFT, RIGHT, FULL OUTER và CROSS JOIN."
  - "Phân biệt self join, UNION, UNION ALL, INTERSECT và MINUS hoặc EXCEPT."
  - "Vận dụng truy vấn nhiều bảng và đối chiếu kết quả theo từng dòng."
prerequisites:
  - "Truy vấn một bảng: lọc, sắp xếp, nhóm và hàm tổng hợp"
assessment: true
---

# Truy vấn nhiều bảng: các loại JOIN và toán tử tập hợp
> [!SUMMARY] Tóm tắt nhanh
> JOIN ghép các cột từ nhiều bảng theo quan hệ giữa các dòng; toán tử tập hợp ghép hoặc đối chiếu các dòng từ những truy vấn có cấu trúc tương thích. Chọn đúng cách kết hợp giúp phân tích đủ dữ liệu mà không làm mất dòng hoặc tạo bản ghi ngoài ý muốn.

## 1. Tổng quan
Dữ liệu phân tích thường được chia thành nhiều bảng để tránh lặp thông tin. Chẳng hạn, bảng nhân viên lưu mã phòng ban, còn bảng phòng ban lưu tên phòng. Truy vấn nhiều bảng cho phép đặt các thông tin liên quan cạnh nhau. Bài này nối tiếp [Truy vấn một bảng: lọc, sắp xếp, nhóm và hàm tổng hợp](./01-truy-van-mot-bang-loc-sap-xep-nhom-va-ham-tong-hop.md), rồi mở rộng từ một bảng sang phép kết hợp dữ liệu. Ta cũng sẽ phân biệt việc ghép cột bằng JOIN với việc ghép kết quả truy vấn bằng toán tử tập hợp.

## 2. Mục tiêu học tập
- [ ] Giải thích cách JOIN ghép dòng dựa trên điều kiện kết nối.
- [ ] So sánh kết quả của INNER, LEFT, RIGHT, FULL OUTER và CROSS JOIN.
- [ ] Phân biệt self join, UNION, UNION ALL, INTERSECT và MINUS hoặc EXCEPT.
- [ ] Vận dụng truy vấn nhiều bảng và đối chiếu kết quả theo từng dòng.

## 3. Kiến thức cần chuẩn bị
Bạn nên biết `SELECT`, `FROM`, cách lọc dòng và cách đọc bảng. Khóa trước đã giới thiệu truy vấn SQL; ở đây ta tập trung vào cách các bảng liên hệ với nhau. Một **join condition** (điều kiện kết nối) xác định dòng nào ở bảng này tương ứng với dòng nào ở bảng kia. Một **alias** (bí danh) là tên ngắn tạm thời dùng để tham chiếu bảng hoặc cột trong truy vấn.

## 4. Thử đoán trước
1. Nếu một nhân viên chưa có mã phòng ban hợp lệ, kiểu JOIN nào vẫn giữ dòng nhân viên?
2. Nếu cần liệt kê mọi kết hợp có thể giữa hai danh sách, JOIN nào phù hợp?
3. UNION khác UNION ALL ở điểm nào?

## 5. Kiến thức cốt lõi

### 5.1. Hai bảng mẫu để hình dung
Giả sử có dữ liệu nhân sự và phòng ban như sau. Phòng `Thiết kế` chưa có nhân viên; nhân viên `Dũng` có mã phòng 40 chưa xuất hiện trong bảng phòng ban. Những dòng không khớp này giúp nhìn rõ sự khác nhau giữa các phép JOIN.

| employees.emp_id | employees.emp_name | employees.dept_id |
|---:|---|---:|
| 1 | An | 10 |
| 2 | Bình | 20 |
| 3 | Chi | 20 |
| 4 | Dũng | 40 |

| departments.dept_id | departments.dept_name |
|---:|---|
| 10 | Bán hàng |
| 20 | Phân tích |
| 30 | Thiết kế |

### 5.2. Các kiểu JOIN giữ dòng nào?
**JOIN** (phép nối) đặt cột từ các bảng cạnh nhau khi điều kiện `ON` khớp. Khi không có dòng đối ứng, một số kiểu nối vẫn giữ dòng đó và điền `NULL` ở phía còn lại.

| Kiểu | Dòng được giữ | Kết quả từ hai bảng mẫu |
|---|---|---|
| INNER JOIN | Chỉ cặp dòng khớp | An–Bán hàng; Bình–Phân tích; Chi–Phân tích |
| LEFT JOIN | Mọi dòng bên trái, cộng dòng khớp | An–Bán hàng; Bình–Phân tích; Chi–Phân tích; Dũng–NULL |
| RIGHT JOIN | Mọi dòng bên phải, cộng dòng khớp | An–Bán hàng; Bình–Phân tích; Chi–Phân tích; NULL–Thiết kế |
| FULL OUTER JOIN | Mọi dòng hai bên; ghép nơi khớp | Ba cặp khớp, Dũng–NULL, NULL–Thiết kế |
| CROSS JOIN | Mọi kết hợp có thể | 4 nhân viên × 3 phòng = 12 dòng |

INNER JOIN dùng điều kiện kết nối, ví dụ `employees.dept_id = departments.dept_id`. LEFT JOIN giữ toàn bộ bảng đứng bên trái `FROM`, còn RIGHT JOIN giữ toàn bộ bảng bên phải. FULL OUTER JOIN giữ cả hai phía, kể cả những dòng không khớp. CROSS JOIN tạo tích Đề-các: mỗi dòng của bảng thứ nhất đi với từng dòng bảng thứ hai.

```sql
SELECT e.emp_name, d.dept_name
FROM employees e INNER JOIN departments d
ON e.dept_id = d.dept_id;
```

Truy vấn trên trả ba dòng: An–Bán hàng, Bình–Phân tích, Chi–Phân tích. Mã 40 không có phòng đối ứng; phòng 30 không có nhân viên đối ứng nên INNER JOIN bỏ cả hai.

### 5.3. Cú pháp và ghép bảng với chính nó
LEFT, RIGHT và FULL OUTER JOIN có cùng dạng: thay loại JOIN và giữ điều kiện `ON`. Truy vấn LEFT JOIN mẫu trả bốn dòng; Dũng vẫn xuất hiện với `dept_name` là `NULL`. RIGHT JOIN trả bốn dòng và thêm Thiết kế với tên nhân viên `NULL`. FULL OUTER JOIN trả năm dòng: ba dòng khớp, Dũng không khớp và Thiết kế không khớp.

```sql
SELECT e.emp_name, d.dept_name
FROM employees e LEFT JOIN departments d
ON e.dept_id = d.dept_id;
```

CROSS JOIN không cần điều kiện `ON`. Cú pháp `FROM employees, departments` cũng tạo tích Đề-các nếu không có điều kiện lọc; dạng CROSS JOIN nói rõ ý định hơn. Với bốn nhân viên và ba phòng, số dòng là 12, không phải 7 hay số dòng khớp.

**Self join** (nối bảng với chính nó) hữu ích khi các dòng trong cùng bảng có quan hệ, chẳng hạn nhân viên và người quản lý đều được lưu trong `employees`. Bí danh A và B phân biệt hai vai trò của cùng bảng.

| employees.emp_id | employees.emp_name | employees.manager_id |
|---:|---|---:|
| 1 | Hà | NULL |
| 2 | Lan | 1 |
| 3 | Minh | 1 |

```sql
SELECT A.emp_name, B.emp_name
FROM employees A INNER JOIN employees B
ON A.manager_id = B.emp_id;
```

Kết quả là Lan–Hà và Minh–Hà. Hà không có quản lý nên không xuất hiện trong INNER JOIN.

### 5.4. Toán tử tập hợp
Toán tử tập hợp kết hợp các dòng từ hai truy vấn. Mỗi truy vấn cần trả cùng số cột theo cùng thứ tự, và kiểu dữ liệu tương ứng phải tương thích.

| Toán tử | Ý nghĩa |
|---|---|
| UNION | Nối kết quả và loại dòng trùng |
| UNION ALL | Nối kết quả và giữ cả dòng trùng |
| INTERSECT | Chỉ lấy dòng có ở cả hai kết quả |
| MINUS / EXCEPT | Lấy dòng ở kết quả thứ nhất nhưng không ở kết quả thứ hai |

```sql
SELECT dept_id FROM employees
UNION
SELECT dept_id FROM departments;
```

Trong ví dụ này, các giá trị `dept_id` trong employees là 10, 20, 40; trong departments là 10, 20, 30. UNION cho bốn giá trị 10, 20, 30, 40, không lặp 10 và 20. UNION ALL sẽ giữ các lần xuất hiện từ cả hai truy vấn. INTERSECT cho 10 và 20. MINUS/EXCEPT lấy truy vấn thứ nhất trừ truy vấn thứ hai, nên kết quả là 40.

## 6. Giải thích chi tiết
JOIN thường dùng khi cần thêm thuộc tính từ bảng liên quan, ví dụ tên phòng bên cạnh tên nhân viên. Toán tử tập hợp dùng khi hai truy vấn đã có cùng loại cột và cần xếp chồng, tìm phần chung hoặc phần chỉ có ở tập thứ nhất. Chúng giải quyết hai hình dạng khác nhau: JOIN thêm cột; UNION và các phép liên quan thêm hoặc lọc dòng.

Điều kiện `ON` rất quan trọng. Nếu nối nhầm cột hoặc thiếu điều kiện trong một phép nối thường, kết quả có thể nhân dòng. CROSS JOIN cố ý nhân dòng, vì vậy nên tính trước số dòng dự kiến. Nếu khóa ở bảng tra cứu bị lặp, một dòng bên trái có thể khớp nhiều dòng và xuất hiện nhiều lần.

> [!TIP] Kiểm tra khóa
> Trước khi nối, xác định cột khóa và kiểm tra khóa đó có duy nhất ở phía được kỳ vọng hay không. Sau truy vấn, so sánh số dòng với số dòng dự kiến và xem riêng các dòng không khớp.

> [!WARNING] NULL không phải giá trị
> LEFT, RIGHT và FULL OUTER JOIN có thể tạo `NULL` ở phía thiếu dữ liệu. `NULL` biểu thị chưa biết hoặc không có giá trị; không thể kiểm tra bằng `= NULL`. Dùng `IS NULL` khi lọc.

> [!NOTE] Khác biệt giữa các hệ quản trị
> FULL OUTER JOIN không có trong MySQL. MINUS là tên dùng trong Oracle; PostgreSQL, SQL Server, SQLite và BigQuery dùng EXCEPT cho ý nghĩa tương ứng. Hãy kiểm tra cú pháp của hệ quản trị đang sử dụng.

UNION loại dòng trùng, còn UNION ALL giữ nguyên các lần lặp. Vì vậy UNION thường cần phân biệt dòng trùng và có thể làm thay đổi số dòng; không nên dùng nó thay UNION ALL nếu cần bảo toàn số lần xuất hiện. INTERSECT và MINUS/EXCEPT cũng so sánh toàn bộ dòng được chọn theo cấu trúc truy vấn, không phải tự động so sánh một cột khóa ẩn nào đó.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Mô tả LEFT JOIN đúng là giữ bảng `t1` và ghép với `t2`; cụm “t1 and t1” là lỗi đánh máy. MINUS và EXCEPT có cùng mục đích lấy phần chỉ có ở kết quả thứ nhất, nhưng tên toán tử tùy hệ quản trị.

## 7. Ví dụ minh họa
Giả sử nhóm phân tích cần báo cáo từng nhân viên cùng tên phòng, nhưng vẫn muốn phát hiện người chưa được gán vào phòng hợp lệ.

Bước 1: Xác định bảng trái là employees vì báo cáo phải giữ mọi nhân viên. Bước 2: Nối theo `dept_id`. Bước 3: dùng LEFT JOIN để dòng mã 40 còn lại. Bước 4: đối chiếu thủ công: mã 10 khớp An với Bán hàng; mã 20 khớp Bình và Chi với Phân tích; mã 40 không khớp nên tên phòng là NULL.

| emp_name | dept_name |
|---|---|
| An | Bán hàng |
| Bình | Phân tích |
| Chi | Phân tích |
| Dũng | NULL |

```sql
SELECT e.emp_name, d.dept_name
FROM employees e LEFT JOIN departments d
ON e.dept_id = d.dept_id;
```

Kết quả có bốn dòng, tương ứng bốn nhân viên. Nếu mục tiêu đổi thành tìm phòng chưa có người, dùng RIGHT JOIN và lọc các dòng thiếu nhân viên; từ bảng mẫu chỉ có Thiết kế. Có thể đổi vị trí hai bảng và dùng LEFT JOIN để biểu đạt cùng ý một cách nhất quán.

## 8. Thực hành
Giả sử dùng hai bảng employees và departments ở mục 5.1. Tự viết hoặc mô tả kết quả cho bốn yêu cầu:

- [ ] INNER JOIN: liệt kê nhân viên và phòng khớp.
- [ ] LEFT JOIN: giữ tất cả nhân viên.
- [ ] CROSS JOIN: tính số dòng và nêu một cặp kết quả.
- [ ] Dùng tập hợp để tìm mã phòng có trong employees nhưng không có trong departments.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. INNER JOIN: An–Bán hàng, Bình–Phân tích, Chi–Phân tích; tổng cộng 3 dòng. Mã 40 không khớp.
2. LEFT JOIN: ba dòng khớp trên và Dũng–NULL; tổng cộng 4 dòng vì giữ cả bốn nhân viên.
3. CROSS JOIN: 4 × 3 = 12 dòng. Ví dụ một cặp là An–Bán hàng; mỗi nhân viên xuất hiện với cả ba phòng.
4. Truy vấn employees trừ departments cho mã 40. Kiểm tra từng mã: 10 và 20 có ở departments; 40 không có.

```sql
SELECT dept_id FROM employees
EXCEPT
SELECT dept_id FROM departments;
```

Trong Oracle, thay EXCEPT bằng MINUS. Kết quả một dòng: 40.
</details>

## 9. Những lỗi thường gặp
- **Nhầm LEFT JOIN với INNER JOIN** — LEFT giữ mọi dòng bảng trái; INNER chỉ giữ dòng khớp.
- **Nhầm CROSS JOIN với phép nối theo khóa** — CROSS tạo mọi tổ hợp, không kiểm tra khóa.
- **Nhầm UNION với UNION ALL** — UNION loại dòng trùng; UNION ALL giữ số lần lặp.
- **Nhầm JOIN với toán tử tập hợp** — JOIN ghép cột; toán tử tập hợp kết hợp các dòng từ hai kết quả tương thích.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả bằng lời điều kiện ON và vai trò của nó.
2. Vì sao LEFT JOIN phù hợp khi cần giữ tất cả nhân viên?
3. Nêu một tình huống hợp lý để dùng CROSS JOIN và cách ước lượng số dòng.
4. Giải thích điểm khác giữa UNION, INTERSECT và EXCEPT/MINUS.

## 11. Câu hỏi ôn tập

### Câu 1
Một truy vấn cần giữ mọi dòng ở bảng employees, kể cả khi không có phòng phù hợp. Chọn phép nối phù hợp.

A. INNER JOIN theo dept_id  
B. LEFT JOIN từ employees sang departments  
C. CROSS JOIN employees với departments  
D. INTERSECT giữa hai truy vấn  

**Đáp án:** B. **Giải thích:** LEFT JOIN giữ mọi dòng phía employees. INNER chỉ giữ dòng khớp; CROSS tạo mọi tổ hợp; INTERSECT so sánh các dòng của hai kết quả truy vấn.

### Câu 2
Với 4 dòng employees và 3 dòng departments, CROSS JOIN tạo bao nhiêu dòng?

A. 7 dòng vì cộng kích thước hai bảng  
B. 3 dòng vì bảng departments ngắn hơn  
C. 12 dòng vì mỗi dòng bên trái ghép với mọi dòng bên phải  
D. 4 dòng vì bảng employees là bảng đứng trước  

**Đáp án:** C. **Giải thích:** Tích Đề-các có 4 × 3 = 12 tổ hợp. Các cách cộng hoặc lấy kích thước một bảng không mô tả số cặp.

### Câu 3
Điều kiện nào cần có để dùng UNION giữa hai truy vấn?

A. Hai truy vấn phải trả cùng số cột với kiểu dữ liệu tương thích  
B. Hai bảng phải có tên giống nhau và cùng số dòng  
C. Truy vấn thứ nhất phải dùng LEFT JOIN  
D. Mọi cột bắt buộc phải chứa giá trị duy nhất  

**Đáp án:** A. **Giải thích:** Các cột phải tương ứng về số lượng, thứ tự và kiểu tương thích. Tên bảng, số dòng và tính duy nhất không phải điều kiện bắt buộc.

### Câu 4
Đúng hay sai: UNION ALL loại bỏ các dòng trùng trong hai kết quả.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** UNION ALL giữ các dòng trùng; UNION mới loại trùng.

### Câu 5
(chọn nhiều) Phát biểu nào đúng về các kiểu kết hợp?

A. FULL OUTER JOIN giữ dòng không khớp ở cả hai phía  
B. RIGHT JOIN chỉ giữ các dòng khớp  
C. INTERSECT lấy phần chung của hai kết quả tương thích  
D. CROSS JOIN yêu cầu có điều kiện ON để ghép khóa  

**Đáp án:** A, C. **Giải thích:** FULL OUTER JOIN giữ cả hai phía; INTERSECT lấy dòng chung. RIGHT JOIN giữ toàn bộ phía phải; CROSS JOIN không cần điều kiện ON.

### Câu 6
Nhân viên Dũng có `dept_id` 40 nhưng không có mã này trong departments. LEFT JOIN employees sang departments trả về gì cho Dũng?

A. Dòng Dũng bị loại như INNER JOIN  
B. Dòng Dũng ghép với mọi phòng  
C. Dòng Dũng được giữ và dept_name là NULL  
D. Dòng Dũng tự đổi mã thành 30  

**Đáp án:** C. **Giải thích:** LEFT JOIN giữ nhân viên bên trái; cột từ phía không khớp nhận NULL. Nó không tự ghép, xóa hay sửa mã.

### Câu 7
Một bảng nhân viên lưu `manager_id` trỏ đến `emp_id` trong chính bảng đó. Cách truy vấn nào cho phép lấy tên nhân viên và tên quản lý?

A. UNION bảng employees với chính nó  
B. CROSS JOIN không điều kiện  
C. INTERSECT hai truy vấn tên nhân viên  
D. Self join với hai bí danh và điều kiện manager_id = emp_id  

**Đáp án:** D. **Giải thích:** Self join dùng cùng bảng hai lần với bí danh để thể hiện hai vai trò, sau đó nối theo mã quản lý. Các phép khác không ghép hai vai trò theo quan hệ đó.

### Câu 8
Nêu ngắn gọn sự khác nhau giữa JOIN và toán tử tập hợp, đồng thời cho biết tên phổ biến thay cho MINUS trong một số hệ quản trị.

**Đáp án:** JOIN ghép cột từ các bảng theo quan hệ giữa dòng, còn toán tử tập hợp kết hợp hoặc đối chiếu dòng của các truy vấn có cấu trúc tương thích. EXCEPT là tên dùng trong PostgreSQL, SQL Server, SQLite và BigQuery cho phép trừ tập hợp có ý nghĩa như MINUS của Oracle.

## 12. Tóm tắt kiến thức
- INNER JOIN chỉ giữ dòng khớp; LEFT, RIGHT và FULL OUTER JOIN giữ thêm dòng ở một hoặc cả hai phía.
- CROSS JOIN và `FROM t1, t2` không có điều kiện lọc tạo tích Đề-các.
- Self join dùng bí danh để nối một bảng với chính nó theo hai vai trò.
- UNION loại trùng, UNION ALL giữ trùng; INTERSECT lấy phần chung; MINUS/EXCEPT lấy phần chỉ có ở kết quả đầu.
- Toán tử tập hợp yêu cầu hai truy vấn có cùng số cột và kiểu tương thích.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 8: Complete a Case Study.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics).

## 14. Bài học tiếp theo
Tiếp tục với [Quản lý bảng, ràng buộc và sửa dữ liệu](./03-quan-ly-bang-rang-buoc-va-sua-du-lieu.md) để tìm hiểu cách tạo, quản lý cấu trúc và cập nhật dữ liệu trong bảng.
