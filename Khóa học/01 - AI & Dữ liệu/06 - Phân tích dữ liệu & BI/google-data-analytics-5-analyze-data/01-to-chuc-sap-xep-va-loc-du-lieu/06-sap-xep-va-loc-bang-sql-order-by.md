---
id: "gda-analyze--06"
title: "Sắp xếp và lọc bằng SQL: ORDER BY, DESC, WHERE và AND"
description: "Viết truy vấn SQL để lọc phim theo điều kiện và sắp xếp kết quả theo ngày phát hành tăng hoặc giảm dần."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "sap-xep-loc"]
objectives:
  - "Giải thích vai trò của ORDER BY, DESC, WHERE và AND trong truy vấn SQL."
  - "Phân biệt sắp xếp tăng dần với sắp xếp giảm dần."
  - "Liệt kê đúng thứ tự các mệnh đề WHERE, AND và ORDER BY."
  - "Vận dụng SQL để lọc phim theo thể loại và doanh thu rồi sắp xếp theo ngày phát hành."
prerequisites:
  - "Hàm SORT và sắp xếp theo nhiều điều kiện"
assessment: true
---

# Sắp xếp và lọc bằng SQL: ORDER BY, DESC, WHERE và AND

> [!SUMMARY] Tóm tắt nhanh
> Dùng WHERE và AND để chọn những hàng đáp ứng điều kiện, rồi dùng ORDER BY để sắp xếp kết quả. DESC đổi thứ tự mặc định tăng dần thành giảm dần, giúp tìm nhanh các mục mới nhất hoặc có giá trị lớn nhất.

## 1. Tổng quan

Ở các bài trước, bạn đã sắp xếp dữ liệu bằng giao diện bảng tính và hàm SORT. SQL cũng có thể sắp xếp và lọc, nhưng thao tác được viết trực tiếp thành câu lệnh. Bài này tập trung vào bảng phim với các cột như ngày phát hành, thể loại và doanh thu. Bạn sẽ học cách lấy danh sách phim theo thứ tự ngày, chỉ giữ phim hài, hoặc kết hợp thêm điều kiện doanh thu. Đây là nền tảng để đọc và viết truy vấn rõ ràng trước khi học các phép tổng hợp và kết hợp dữ liệu ở những phần sau.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của ORDER BY, DESC, WHERE và AND trong truy vấn SQL.
- [ ] Phân biệt sắp xếp tăng dần với sắp xếp giảm dần.
- [ ] Liệt kê đúng thứ tự các mệnh đề WHERE, AND và ORDER BY.
- [ ] Vận dụng SQL để lọc phim theo thể loại và doanh thu rồi sắp xếp theo ngày phát hành.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết cách đọc bảng gồm hàng và cột, cũng như chọn cột cần sắp xếp. Bài [Hàm SORT và sắp xếp theo nhiều điều kiện](./05-ham-sort-va-sap-xep-nhieu-dieu-kien.md) đã giới thiệu sắp xếp trong bảng tính; trong SQL, ý tưởng vẫn là thay đổi thứ tự hiển thị để quan sát dữ liệu thuận tiện hơn.

Một **truy vấn** là câu lệnh yêu cầu cơ sở dữ liệu trả về dữ liệu. `SELECT` chọn cột, `FROM` chỉ ra bảng. Các mệnh đề lọc và sắp xếp sẽ được thêm sau hai phần này.

## 4. Thử đoán trước

1. Nếu sắp xếp ngày phát hành mà không ghi ASC hay DESC, phim cũ hay phim mới xuất hiện trước?
2. Muốn lấy phim hài có doanh thu lớn hơn một ngưỡng, cần đặt điều kiện ở đâu?
3. Trong truy vấn có WHERE và ORDER BY, mệnh đề nào nằm sau cùng?

## 5. Kiến thức cốt lõi

### 5.1. Sắp xếp bằng ORDER BY

**ORDER BY** (mệnh đề sắp xếp) sắp xếp các hàng trong kết quả truy vấn theo một cột được chỉ định. Ví dụ với `Release_Date`, thứ tự mặc định là tăng dần: ngày cũ hơn trước, ngày mới hơn sau. Khi trường là số, tăng dần nghĩa là từ nhỏ đến lớn; với văn bản, thứ tự phụ thuộc quy tắc sắp xếp của hệ quản trị cơ sở dữ liệu.

```sql
SELECT *
FROM projectID.movie_data.movies
ORDER BY Release_Date;
```

Thay `projectID` bằng mã dự án BigQuery của bạn. Truy vấn trả về tất cả các cột và các phim được sắp theo ngày phát hành từ cũ nhất đến mới nhất. `ORDER BY` đặt ở cuối truy vấn để sắp xếp tập kết quả sau khi các hàng cần lấy đã được xác định.

### 5.2. Dùng DESC để sắp xếp giảm dần

**DESC** (descending, giảm dần) đặt các giá trị lớn hơn hoặc mới hơn lên trước. Với ngày phát hành, phim mới nhất xuất hiện trước. Nếu bỏ `DESC`, thứ tự mặc định là tăng dần; có thể viết `ASC` để chỉ rõ tăng dần, nhưng không bắt buộc.

```sql
SELECT *
FROM projectID.movie_data.movies
ORDER BY Release_Date DESC;
```

### 5.3. Lọc bằng WHERE

**WHERE** (mệnh đề điều kiện lọc) giữ lại những hàng thỏa điều kiện. Chẳng hạn, `Genre = 'Comedy'` chỉ lấy các hàng có thể loại bằng Comedy. So sánh văn bản cần đặt giá trị chuỗi trong dấu nháy; trong SQL thông dụng, dấu nháy đơn là cách viết dễ tương thích nhất.

```sql
SELECT *
FROM MovieDatabase
WHERE Genre = 'Comedy'
ORDER BY Release_Date DESC;
```

### 5.4. Kết hợp điều kiện bằng AND

**AND** (toán tử logic “và”) yêu cầu mọi điều kiện nối với nó đều đúng. Vì vậy, phim phải vừa có `Genre = 'Comedy'`, vừa có `Revenue > 300000000` mới được giữ lại. Dấu `>` nghĩa là lớn hơn, không bao gồm giá trị bằng đúng ngưỡng.

```sql
SELECT *
FROM MovieDatabase
WHERE Genre = 'Comedy'
  AND Revenue > 300000000
ORDER BY Release_Date DESC;
```

### 5.5. Thứ tự mệnh đề

Mệnh đề lọc đứng trước mệnh đề sắp xếp. `AND` nối điều kiện trong phần WHERE; nó không phải mệnh đề độc lập. Luồng đơn giản của truy vấn:

```mermaid
flowchart LR
    A["FROM chọn bảng"] --> B["WHERE giữ hàng phù hợp"]
    B --> C["AND yêu cầu thêm điều kiện"]
    C --> D["ORDER BY sắp kết quả"]
    D --> E["DESC đặt giá trị mới hơn lên trước"]
```

Thứ tự viết đầy đủ ở mức này là `SELECT`, `FROM`, `WHERE` (nếu cần), các điều kiện kết hợp như `AND` trong WHERE, rồi `ORDER BY` (nếu cần).

## 6. Giải thích chi tiết

Sắp xếp giúp tái cấu trúc cách nhìn về dữ liệu mà không thay đổi nội dung lưu trong bảng. Ví dụ, danh sách phim vốn được lưu theo mã có thể được nhìn theo ngày phát hành để thấy phim cũ và mới. Một góc nhìn mới giúp người phân tích nhận ra thứ tự, nhóm đầu/cuối hoặc trường hợp cần kiểm tra. Việc sắp xếp không tự tạo ra kết luận về nguyên nhân hay ý nghĩa của dữ liệu.

Lọc làm giảm số hàng được trả về theo điều kiện đã nêu. Kết hợp lọc và sắp xếp hữu ích khi câu hỏi vừa giới hạn phạm vi vừa yêu cầu thứ tự, chẳng hạn tìm các phim hài doanh thu cao rồi xem phim nào mới phát hành gần đây. `WHERE` xử lý điều kiện trước khi kết quả được sắp xếp; `ORDER BY` luôn đặt sau cùng trong dạng truy vấn đang học.

SQL phù hợp với tập dữ liệu lớn vì cơ sở dữ liệu được thiết kế để truy vấn và xử lý dữ liệu. So với việc tải lượng dữ liệu lớn vào một bảng tính, truy vấn có thể giúp tránh tình trạng bảng tính chạy chậm, treo hoặc phát sinh thao tác thủ công dễ sai; quy trình lọc và sắp xếp cũng có thể nhanh hơn. Hiệu năng thực tế còn tùy hệ thống, dữ liệu và cách viết truy vấn, nên không nên hiểu là mọi truy vấn SQL luôn nhanh hơn mọi bảng tính.

> [!TIP] Đọc từ câu hỏi
> Hãy xác định hai việc riêng: điều kiện nào quyết định hàng được giữ lại, và cột nào quyết định thứ tự. Viết điều kiện vào WHERE, rồi đặt ORDER BY sau các điều kiện.

> [!WARNING] Kiểm tra dấu so sánh
> `Revenue > 300000000` không bao gồm doanh thu bằng 300000000. Nếu đề bài muốn “từ 300 triệu trở lên”, điều kiện cần dùng `>=`.

> [!NOTE] Dữ liệu thiếu
> Nếu cột dùng để sắp xếp có giá trị NULL, vị trí của chúng có thể khác nhau giữa các hệ quản trị cơ sở dữ liệu. Khi cần quy định rõ, hãy kiểm tra cú pháp của hệ thống đang dùng.

## 7. Ví dụ minh họa

Giả sử bạn đang dùng BigQuery để xem dữ liệu phim trong tập dữ liệu `movie_data`, bảng `movies`. Trong Explorer, mở tập dữ liệu `movie`, chọn bảng `movies`, xem tab Preview trong khung Details; sau đó chọn Query, chọn In new tab để mở trình soạn thảo. Khi chạy truy vấn, thay `projectID` bằng mã dự án của bạn.

**Bước 1: Xem tất cả phim theo ngày phát hành.** Bắt đầu với truy vấn chọn toàn bộ cột, sau đó đặt `ORDER BY Release_Date` ở cuối. Vì không có DESC, ngày được sắp tăng dần, từ cũ nhất đến mới nhất.

```sql
SELECT *
FROM projectID.movie_data.movies
ORDER BY Release_Date;
```

**Bước 2: Đưa phim mới nhất lên trước.** Thêm `DESC` sau tên cột trong ORDER BY. Tập dữ liệu vẫn gồm tất cả phim, nhưng thứ tự đi từ mới nhất đến cũ nhất.

```sql
SELECT *
FROM projectID.movie_data.movies
ORDER BY Release_Date DESC;
```

**Bước 3: Chỉ giữ phim hài.** Chèn WHERE trước ORDER BY. Điều kiện chuỗi cần khớp với giá trị thể loại `Comedy`.

```sql
SELECT *
FROM projectID.movie_data.movies
WHERE Genre = 'Comedy'
ORDER BY Release_Date DESC;
```

**Bước 4: Thêm ngưỡng doanh thu.** Nối điều kiện thứ hai bằng AND. Kết quả chỉ có các phim vừa là Comedy vừa có doanh thu lớn hơn 300 triệu đô la, sắp theo ngày phát hành giảm dần. Chạy bằng nút RUN trong BigQuery; không thể suy ra số phim cụ thể nếu chưa chạy trên bảng thật.

```sql
SELECT *
FROM projectID.movie_data.movies
WHERE Genre = 'Comedy'
  AND Revenue > 300000000
ORDER BY Release_Date DESC;
```

Lưu ý cách viết tên bảng trong các ví dụ có thể là `MovieDatabase` hoặc tên đầy đủ của BigQuery tùy môi trường. Cấu trúc quan trọng không đổi: bảng ở FROM, điều kiện ở WHERE, và sắp xếp ở cuối.

## 8. Thực hành

Bạn cần tìm các phim thể loại Comedy có doanh thu trên 300 triệu đô la và muốn xem phim mới nhất trước. Hãy tự viết truy vấn cho bảng `projectID.movie_data.movies`. Thay mã dự án trước khi chạy.

- [ ] Chọn tất cả cột từ đúng bảng.
- [ ] Lọc đúng thể loại Comedy.
- [ ] Dùng AND để yêu cầu doanh thu lớn hơn 300000000.
- [ ] Sắp xếp `Release_Date` giảm dần và đặt ORDER BY cuối cùng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```sql
SELECT *
FROM projectID.movie_data.movies
WHERE Genre = 'Comedy'
  AND Revenue > 300000000
ORDER BY Release_Date DESC;
```

Thứ tự này lọc cả hai điều kiện trước, rồi sắp xếp kết quả theo ngày phát hành từ mới nhất đến cũ nhất.

</details>

## 9. Những lỗi thường gặp

- **Nhầm ORDER BY với WHERE** — WHERE chọn hàng thỏa điều kiện; ORDER BY chỉ thay đổi thứ tự hiển thị của các hàng còn lại.
- **Nhầm DESC với mặc định** — mặc định là tăng dần; chỉ thêm DESC khi muốn giảm dần.
- **Nhầm AND với OR** — AND yêu cầu mọi điều kiện đều đúng; OR chỉ cần ít nhất một điều kiện đúng.
- **Đặt ORDER BY trước WHERE** — trong cú pháp đang học, WHERE phải đứng trước và ORDER BY nằm cuối truy vấn.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích ORDER BY làm gì và vì sao nó không lọc bỏ hàng.
2. Hãy mô tả bằng lời sự khác nhau giữa thứ tự mặc định và DESC khi sắp xếp ngày.
3. Hãy giải thích vì sao AND trong ví dụ phim yêu cầu cả thể loại lẫn doanh thu cùng phù hợp.
4. Hãy viết lại thứ tự các mệnh đề trong một truy vấn có lọc rồi sắp xếp.

## 11. Câu hỏi ôn tập

### Câu 1

Trong truy vấn SQL, ORDER BY có nhiệm vụ gì?

A. Chọn tên bảng để đọc dữ liệu  
B. Sắp xếp các hàng trong kết quả theo cột được chỉ định  
C. Xóa các hàng không thỏa điều kiện  
D. Tạo thêm một cột doanh thu  

**Đáp án:** B. **Giải thích:** ORDER BY sắp thứ tự kết quả. FROM chỉ bảng, WHERE lọc hàng, còn truy vấn này không tạo cột mới hay xóa dữ liệu khỏi bảng.

### Câu 2

Truy vấn nào đưa ngày phát hành mới nhất lên trước?

A. `ORDER BY Release_Date DESC`  
B. `ORDER BY Release_Date`  
C. `WHERE Release_Date DESC`  
D. `AND Release_Date DESC`  

**Đáp án:** A. **Giải thích:** DESC yêu cầu sắp xếp giảm dần, nên ngày mới hơn đứng trước. ORDER BY không kèm DESC mặc định tăng dần; hai cách còn lại không phải cú pháp sắp xếp hợp lệ.

### Câu 3

Trong SQL, điều kiện `Genre = 'Comedy'` thường được đặt ở đâu?

A. Sau DESC  
B. Trong FROM  
C. Trong WHERE  
D. Sau dấu chấm phẩy  

**Đáp án:** C. **Giải thích:** WHERE chứa điều kiện để lọc hàng. FROM chỉ ra bảng, DESC bổ nghĩa thứ tự, còn dấu chấm phẩy kết thúc câu lệnh.

### Câu 4

(chọn nhiều) Muốn lấy phim hài có doanh thu lớn hơn 300000000 và sắp ngày phát hành mới nhất trước, thành phần nào cần có?

A. `WHERE Genre = 'Comedy'`  
B. `AND Revenue > 300000000`  
C. `ORDER BY Release_Date DESC`  
D. `GROUP BY Release_Date`  

**Đáp án:** A, B, C. **Giải thích:** A và B lọc theo cả thể loại lẫn doanh thu; C sắp theo ngày giảm dần. GROUP BY dùng cho nhóm dữ liệu và không cần cho yêu cầu này.

### Câu 5

Đúng hay sai: Nếu bỏ DESC khỏi `ORDER BY Release_Date`, ngày phát hành được sắp tăng dần theo mặc định.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khi không chỉ định chiều giảm dần, ORDER BY mặc định tăng dần; với ngày, ngày cũ hơn thường đứng trước ngày mới hơn.

### Câu 6

Câu lệnh nào có thứ tự mệnh đề phù hợp để lọc trước rồi sắp xếp?

A. `SELECT`, `ORDER BY`, `FROM`, `WHERE`  
B. `SELECT`, `WHERE`, `FROM`, `ORDER BY`  
C. `FROM`, `ORDER BY`, `WHERE`, `SELECT`  
D. `SELECT`, `FROM`, `WHERE`, `ORDER BY`  

**Đáp án:** D. **Giải thích:** Truy vấn có dạng SELECT rồi FROM; WHERE nếu có nằm trước ORDER BY, và ORDER BY đặt cuối.

### Câu 7

Vì sao truy vấn `WHERE Genre = 'Comedy' AND Revenue > 300000000` chỉ giữ các hàng phù hợp cả hai điều kiện?

**Đáp án:** AND yêu cầu từng điều kiện được nối phải đúng, nên hàng phải có thể loại Comedy và doanh thu lớn hơn 300000000. Nếu chỉ đúng một trong hai điều kiện, hàng đó không được giữ lại.

## 12. Tóm tắt kiến thức

- ORDER BY sắp xếp kết quả theo cột chỉ định và thường đặt cuối truy vấn.
- Thứ tự mặc định là tăng dần; DESC sắp giảm dần, thích hợp để đưa ngày mới hoặc giá trị lớn lên trước.
- WHERE giữ lại những hàng thỏa điều kiện; giá trị chuỗi như Comedy được đặt trong dấu nháy.
- AND kết hợp điều kiện theo nghĩa tất cả điều kiện đều phải đúng.
- Có thể kết hợp WHERE, AND và ORDER BY để lọc phim theo thể loại, doanh thu rồi sắp theo ngày phát hành.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo, học [Ôn tập Module 1: thuật ngữ và đề kiểm tra](./07-on-tap-module-1.md) để củng cố cách tổ chức, sắp xếp và lọc dữ liệu trước khi chuyển sang module mới.
