---
id: "gda-analyze--39"
title: "Ôn tập Module 5 và tổng kết khóa"
description: "Hệ thống hóa phép tính SQL, xác thực dữ liệu, bảng tạm và chọn công cụ phù hợp để trả lời câu hỏi phân tích."
order: 8
duration: 35
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "xac-thuc-du-lieu"]
objectives:
  - "Giải thích và vận dụng các phép tính SQL, hàm tổng hợp, GROUP BY và ORDER BY."
  - "Phân biệt sáu kiểu kiểm tra xác thực dữ liệu và nêu giới hạn của từng kiểu."
  - "So sánh CTE, bảng tạm và các cách tạo bảng phục vụ phân tích."
  - "Tóm tắt vai trò của các công cụ và kỹ thuật chính trong toàn khóa."
prerequisites:
  - "Connected Sheets: phân tích dữ liệu BigQuery ngay trong bảng tính"
assessment: true
---

# Ôn tập Module 5 và tổng kết khóa

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn kết nối các phép tính SQL, kiểm tra chất lượng dữ liệu và bảng tạm thành một quy trình phân tích có thể kiểm tra lại. Phần cuối hệ thống hóa kỹ năng của cả khóa và kiểm tra khả năng chọn công cụ phù hợp.

## 1. Tổng quan

Module 5 đưa phép tính vào truy vấn SQL, chỉ cách kiểm tra dữ liệu trước khi tin vào kết quả, và giới thiệu cách lưu kết quả trung gian để dùng tiếp. Các nội dung này liên quan chặt chẽ: phép tính tạo ra chỉ số; xác thực kiểm tra chỉ số và dữ liệu đầu vào; bảng tạm hoặc CTE giúp tổ chức các bước xử lý.

Bài ôn tập nhắc lại kiến thức trọng tâm, làm rõ những cặp dễ nhầm và kiểm tra khả năng áp dụng. Phần tổng kết mở rộng góc nhìn ra toàn khóa: phân tích bắt đầu từ câu hỏi, đi qua dữ liệu và xử lý, rồi kết thúc bằng kết quả có thể chia sẻ. Bảng tính, SQL, bảng tổng hợp và R là những công cụ có vai trò khác nhau; không công cụ nào tự thay thế được tư duy đặt câu hỏi và kiểm tra chất lượng.

## 2. Mục tiêu học tập

- [ ] Tính và đặt tên kết quả trong SQL, đồng thời nhóm và sắp xếp kết quả.
- [ ] Chọn kiểu kiểm tra dữ liệu phù hợp với lỗi cần phát hiện.
- [ ] So sánh CTE, bảng tạm, SELECT INTO và CREATE TABLE theo cách sử dụng.
- [ ] Liên hệ các kỹ thuật của khóa với bốn giai đoạn phân tích và lựa chọn công cụ.

## 3. Kiến thức cần chuẩn bị

Nếu cần xem lại phép tính, hàm tổng hợp và nhóm kết quả, hãy đọc [Tính toán trong SQL: toán tử số học, bí danh, modulo và hàm tổng hợp](./01-toan-tu-so-hoc-va-ham-tong-hop-trong-sql.md) và [Ví dụ túi bơ, tránh chia cho 0, đặt tên cột, GROUP BY và ORDER BY](./02-vi-du-tui-bo-chia-cho-khong-dat-ten-cot-group-by-order-by.md). Để ôn quy trình kiểm tra chất lượng, xem [Quy trình xác thực dữ liệu: mục tiêu, lợi ích và ví dụ kiểm tra](./03-quy-trinh-xac-thuc-du-lieu.md) và [Sáu kiểm tra xác thực: kiểu dữ liệu, phạm vi, ràng buộc, nhất quán, cấu trúc và mã](./04-sau-kieu-kiem-tra-xac-thuc-du-lieu.md).

Để xem cách lưu và tái sử dụng kết quả, đọc [Bảng tạm thời (temporary table) trong SQL: khái niệm, công dụng và ví dụ](./05-bang-tam-thoi-la-gi.md), [Các cách tạo bảng tạm: WITH, SELECT INTO, CREATE TABLE và CREATE TEMPORARY TABLE](./06-ba-cach-tao-bang-tam-with-select-into-create-table.md), và bài trước [Connected Sheets: phân tích dữ liệu BigQuery ngay trong bảng tính](./07-connected-sheets-bigquery-trong-google-sheets.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Câu hỏi phân tích"] --> B["Phép tính SQL"]
B --> C["Xác thực dữ liệu"]
C --> D["CTE hoặc bảng tạm"]
D --> E["Tổng hợp và sắp xếp"]
E --> F["Chia sẻ qua Connected Sheets"]
G["Bảng tính hoặc R"] --> A
```

Câu hỏi quyết định dữ liệu và phép tính cần thiết. SQL có thể tính trực tiếp trên các cột, còn hàm tổng hợp rút gọn nhiều hàng thành chỉ số như tổng hoặc trung bình. Trước khi diễn giải chỉ số, hãy kiểm tra kiểu, phạm vi, ràng buộc, tính nhất quán, cấu trúc và mã tạo ra dữ liệu.

CTE hoặc bảng tạm chia truy vấn nhiều bước thành phần dễ đọc và tái sử dụng. Sau đó có thể nhóm, sắp xếp kết quả và chia sẻ qua Connected Sheets. Bảng tính phù hợp với thao tác ô, kiểm tra trực quan và cộng tác; R hữu ích cho phân tích có lập trình và quy trình lặp; lựa chọn cuối cùng tùy quy mô, quyền truy cập và yêu cầu công việc.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Data security** (bảo mật dữ liệu) | *"Protecting data from unauthorized access or corruption by adopting safety measures"* — bảo vệ dữ liệu khỏi truy cập trái phép hoặc bị sửa hỏng bằng biện pháp an toàn. | Hạn chế quyền xem bảng khách hàng. |
| **Data validation process** (quy trình xác thực dữ liệu) | *"The process of checking and rechecking the quality of data so that it is complete, accurate, secure and consistent"* — quá trình kiểm tra lặp lại để dữ liệu đầy đủ, chính xác, an toàn và nhất quán. | Kiểm tra dữ liệu khi nhập và trước khi báo cáo. |
| **GROUP BY** (mệnh đề nhóm) | *"A SQL clause that groups rows that have the same values from a table into summary rows"* — mệnh đề SQL nhóm các hàng có cùng giá trị thành các hàng tổng hợp. | Đếm số chuyến đi theo năm. |
| **Modulo** (phép modulo, lấy phần dư) | *"An operator (%) that returns the remainder when one number is divided by another"* — toán tử `%` trả về phần dư của phép chia. | `10 % 3` bằng `1`. |
| **Temporary table** (bảng tạm thời) | *"A database table that is created and exists temporarily on a database server"* — bảng cơ sở dữ liệu được tạo và tồn tại tạm thời trên máy chủ. | Lưu tập con để truy vấn nhiều lần trong phiên làm việc. |
| **Underscores** (dấu gạch dưới) | *"Lines used to underline words and connect text characters"* — các nét gạch dưới từ hoặc nối các ký tự; trong tên cột SQL, dấu `_` thường nối các từ. | `total_bags_calc`. |
| **Aggregate function** (hàm tổng hợp) | Hàm tính trên nhiều hàng và thường trả về một giá trị cho cả nhóm hoặc tập dữ liệu. | `SUM(amount)`, `AVG(amount)`. |
| **SAFE_DIVIDE** (chia an toàn) | Hàm BigQuery dùng để chia an toàn; khi mẫu số bằng không, trả về `NULL` thay vì lỗi. | `SAFE_DIVIDE(small_bags, total_bags)`. |
| **Data type** (kiểu dữ liệu) | Loại giá trị một trường được phép chứa, chẳng hạn số, văn bản hoặc ngày. | Điểm phải là kiểu số. |
| **Data range** (phạm vi dữ liệu) | Giới hạn thấp nhất và cao nhất được chấp nhận cho giá trị. | Điểm trong khoảng từ 1 đến 12. |
| **Data constraints** (ràng buộc dữ liệu) | Điều kiện cụ thể về dạng hoặc thuộc tính giá trị, ví dụ số nguyên hay độ dài văn bản. | Điểm phải là số nguyên. |
| **Data consistency** (tính nhất quán dữ liệu) | Mức độ hợp lý của dữ liệu khi so với dữ liệu liên quan. | Ngày giao hàng không sớm hơn ngày sản xuất. |
| **Data structure** (cấu trúc dữ liệu) | Cách dữ liệu được tổ chức theo cấu trúc đã định trước. | Bản ghi có các trường bắt buộc theo lược đồ. |
| **Code validation** (xác thực mã) | Kiểm tra mã có thực thi các quy tắc xác thực khi nhập dữ liệu hay không. | Kiểm tra mã có chặn giá trị ngoài phạm vi. |
| **CTE / WITH** (biểu thức bảng chung) | Cách đặt tên cho một tập kết quả truy vấn để dùng trong câu lệnh tiếp theo; thường chỉ có phạm vi trong một truy vấn. | Tạo tập chuyến đi đã lọc rồi nhóm theo năm. |
| **SELECT INTO** (tạo bảng từ kết quả chọn) | Cú pháp ở một số hệ quản trị SQL để chọn dữ liệu và tạo bảng mới từ kết quả. | Chọn các cột cần thiết vào bảng mới. |
| **CREATE TABLE** (tạo bảng) | Lệnh khai báo bảng và cột, kiểu dữ liệu, ràng buộc; có thể nạp dữ liệu bằng `INSERT INTO`. | Tạo bảng kết quả có cột năm và số chuyến. |
| **Connected Sheets** (Sheets kết nối BigQuery) | Tính năng kết nối Google Sheets với dữ liệu BigQuery để phân tích và cộng tác từ bảng tính. | Tạo bảng tổng hợp từ dữ liệu BigQuery. |
| **Bốn giai đoạn phân tích dữ liệu** | Tổ chức dữ liệu; định dạng và điều chỉnh dữ liệu; lấy ý kiến từ người khác; chuyển đổi dữ liệu để xác định các mối quan hệ quan trọng và ra quyết định. | Chọn quà cưới: sắp xếp danh sách, lọc theo ngân sách, xem món đã có người mua, rồi chọn món phù hợp. |
| **VLOOKUP** (tra cứu dọc) | Hàm bảng tính tìm khóa ở cột đầu của vùng tra cứu rồi trả về giá trị ở cột khác cùng hàng. | Tra tên sản phẩm theo mã. |
| **JOIN** (nối bảng) | Kết hợp hàng từ các bảng dựa trên điều kiện khóa liên quan. | Nối đơn hàng với thông tin khách hàng. |
| **Subquery** (truy vấn con) | Truy vấn được lồng bên trong truy vấn khác để tạo giá trị hoặc tập dữ liệu trung gian. | Lọc sản phẩm có doanh thu trên mức trung bình. |
| **Pivot table** (bảng tổng hợp) | Công cụ bảng tính tóm tắt dữ liệu bằng cách sắp trường theo hàng, cột, giá trị và bộ lọc. | Tổng hợp doanh thu theo năm và thể loại. |
| **SUMPRODUCT** (tổng tích) | Hàm bảng tính nhân các phần tử tương ứng trong các mảng rồi cộng các tích. | Tính doanh thu bằng số lượng nhân đơn giá theo từng dòng. |

## 6. Ví dụ minh họa

Giả sử một bảng chuyến xe có thời điểm bắt đầu và cần đếm chuyến theo năm. Trước tiên trích năm, sau đó nhóm theo chính biểu thức năm và sắp xếp giảm dần:

```sql
SELECT EXTRACT(YEAR FROM start_time) AS year, COUNT(*) AS trip_count
FROM trips
GROUP BY year
ORDER BY year DESC;
```

Ở BigQuery, `EXTRACT` là cách rõ ràng để lấy năm từ ngày/giờ. `GROUP BY` tạo một nhóm cho mỗi năm; `ORDER BY` chỉ sắp xếp kết quả sau khi đếm. Không nên chỉ dùng `ORDER BY` để mong các chuyến được gộp: sắp xếp không tạo nhóm. Cũng cần lưu ý một số hệ quản trị không cho dùng bí danh `year` trong `GROUP BY`; khi đó lặp lại biểu thức năm.

Ví dụ minh họa: cần tính tỷ lệ túi bơ nhỏ trong tổng túi. Phép chia không hợp lệ khi tổng bằng không, nên có thể dùng hàm an toàn trong BigQuery:

```sql
SELECT
  date,
  region,
  SAFE_DIVIDE(Small_Bags, Total_Bags) * 100 AS small_bags_percent
FROM avocado_data.avocado_prices;
```

`SAFE_DIVIDE` tránh lỗi chia cho không bằng cách trả về `NULL`; `WHERE Total_Bags > 0` là lựa chọn khác nếu muốn loại các hàng có tổng bằng không. Loại bỏ hàng có thể làm thay đổi tập dữ liệu được báo cáo, trong khi `NULL` giữ hàng nhưng biểu thị tỷ lệ không xác định. Không nên thay mẫu số bằng một số tùy ý vì sẽ tạo tỷ lệ sai. Dấu gạch dưới trong bí danh làm tên dễ đọc và tránh khoảng trắng gây bất tiện.

Ví dụ minh họa: kiểm tra điểm trường từ 1 đến 12. Giá trị văn bản như “mười” sai kiểu; 13 là số nhưng ngoài phạm vi; 11.5 thuộc phạm vi số học nhưng vi phạm ràng buộc số nguyên. Ngày giao hàng sau ngày sản xuất có thể nhất quán mà vẫn sai nếu ngày thực tế bị nhập nhầm. Vì vậy một kiểm tra không chứng minh toàn bộ dữ liệu chính xác; cần các kiểm tra bổ sung và xem xét ngữ cảnh.

## 7. Những lỗi thường gặp

- **GROUP BY và ORDER BY:** GROUP BY tạo nhóm tổng hợp; ORDER BY chỉ sắp xếp các hàng đã có.
- **Kiểu dữ liệu và phạm vi:** số 13 là số hợp lệ về kiểu nhưng không nằm trong khoảng điểm 1–12.
- **Phạm vi và ràng buộc:** 11.5 nằm trong khoảng nhưng có thể không hợp lệ nếu điểm phải là số nguyên.
- **Nhất quán và chính xác:** hai ngày theo đúng thứ tự vẫn có thể sai so với sự kiện thật.
- **CTE và bảng tạm:** CTE thường sống trong một câu truy vấn; bảng tạm được tạo trong phiên hoặc thời hạn do hệ quản trị quy định. Bảng thường được tạo bằng CREATE TABLE có thể tồn tại lâu dài.
- **SELECT INTO và CREATE TABLE:** cú pháp và hành vi phụ thuộc hệ quản trị; SELECT INTO không đồng nghĩa ở mọi nơi với bảng tạm tự xóa.
- **Bảo mật và xác thực:** bảo mật kiểm soát truy cập và nguy cơ hư hỏng; xác thực kiểm tra chất lượng và tính hợp lệ.
- **Bảng tính và SQL:** hàm bảng tính thường áp dụng theo ô hoặc vùng; hàm tổng hợp SQL tính trên nhiều hàng theo truy vấn.
- **Dữ liệu lớn và công cụ:** Connected Sheets cho phép làm việc với BigQuery từ Sheets nhưng vẫn phụ thuộc quyền truy cập và giới hạn nền tảng.

> [!NOTE] Hiệu chỉnh
> Hành vi của SELECT INTO, vòng đời bảng tạm và các giới hạn Connected Sheets tùy hệ quản trị, cấu hình và thời điểm. Hãy kiểm tra tài liệu nền tảng đang dùng; không xem các ngưỡng hoặc mô tả giới hạn như quy tắc áp dụng cho mọi môi trường.

## 8. Câu hỏi ôn tập

### Câu 1

Trong SQL, phép tính `10 % 3` trả về kết quả nào?

A. 3  
B. 1  
C. 0  
D. 10  

**Đáp án:** B. **Giải thích:** modulo trả về phần dư, là 1; 3 là thương nguyên, còn 0 và 10 không phải phần dư.

### Câu 2

Một truy vấn cần tổng doanh thu và doanh thu trung bình trên nhiều hàng. Cặp hàm nào phù hợp?

A. `SUM` và `AVG`  
B. `ORDER BY` và `GROUP BY`  
C. `CAST` và `SAFE_CAST`  
D. `LEFT` và `RIGHT`  

**Đáp án:** A. **Giải thích:** SUM và AVG là hàm tổng hợp. ORDER BY và GROUP BY điều khiển thứ tự và nhóm; các lựa chọn còn lại đổi kiểu hoặc thao tác chuỗi.

### Câu 3

Muốn đếm số chuyến đi theo năm, chức năng chính của GROUP BY là gì?

A. Đổi tên cột năm  
B. Sắp năm giảm dần  
C. Gom các hàng cùng năm thành nhóm để đếm  
D. Xóa các hàng trùng lặp  

**Đáp án:** C. **Giải thích:** GROUP BY tạo nhóm theo giá trị năm để hàm đếm tính trên từng nhóm. Sắp xếp là nhiệm vụ ORDER BY; đổi tên và xóa trùng cần thao tác khác.

### Câu 4

Cần sắp kết quả theo năm từ mới đến cũ. Cách nào phù hợp?

A. `GROUP BY year ASC`  
B. `WHERE year DESC`  
C. `ORDER BY year`  
D. `ORDER BY year DESC`  

**Đáp án:** D. **Giải thích:** DESC yêu cầu thứ tự giảm dần. ORDER BY không ghi hướng thường tăng dần; GROUP BY và WHERE không phải mệnh đề sắp xếp.

### Câu 5

Trong BigQuery, điều gì phù hợp nhất khi mẫu số có thể bằng không và vẫn muốn giữ hàng trong kết quả?

A. Dùng `SAFE_DIVIDE`, chấp nhận kết quả `NULL` khi không chia được  
B. Chia cho 1 thay cho mọi mẫu số bằng 0  
C. Dùng `ORDER BY` trước phép chia  
D. Xóa cột mẫu số khỏi truy vấn  

**Đáp án:** A. **Giải thích:** SAFE_DIVIDE tránh lỗi và trả về NULL khi mẫu số bằng 0. Thay mẫu số bằng 1 tạo kết quả sai; sắp xếp hoặc bỏ cột không xử lý phép chia.

### Câu 6

Một trường điểm chỉ chấp nhận số nguyên từ 1 đến 12. Giá trị 11.5 vượt qua kiểu số và phạm vi từ 1 đến 12 nhưng phải bị từ chối bởi kiểm tra nào?

A. Data security  
B. Data structure  
C. Data constraints  
D. ORDER BY  

**Đáp án:** C. **Giải thích:** Ràng buộc yêu cầu số nguyên. Giá trị này không vi phạm kiểu số hay khoảng; ORDER BY không xác thực dữ liệu.

### Câu 7

Giá trị 13 là số nguyên nhưng không được công nhận là điểm trong thang từ 1 đến 12. Kiểm tra nào phát hiện lỗi này?

A. Kiểu dữ liệu  
B. Phạm vi dữ liệu  
C. Cấu trúc dữ liệu  
D. Xác thực mã  

**Đáp án:** B. **Giải thích:** 13 đúng kiểu và là số nguyên nhưng vượt giới hạn. Kiểm tra phạm vi phát hiện; các kiểm tra khác không trực tiếp xác định giới hạn điểm.

### Câu 8

Ngày giao hàng muộn hơn ngày sản xuất nhưng cả hai ngày vẫn bị nhập nhầm so với thực tế. Kết luận nào đúng?

A. Dữ liệu chắc chắn chính xác vì thứ tự hợp lý  
B. Chỉ cần kiểm tra kiểu dữ liệu  
C. Dữ liệu không có cấu trúc  
D. Dữ liệu có thể nhất quán nhưng vẫn không chính xác  

**Đáp án:** D. **Giải thích:** Tính nhất quán là hợp lý giữa các giá trị liên quan, không bảo đảm sự kiện đúng thực tế. Kiểu ngày hoặc cấu trúc đúng cũng không đủ chứng minh độ chính xác.

### Câu 9

Phát biểu nào mô tả đúng CTE được khai báo bằng WITH?

A. Một tên cho kết quả trung gian dùng trong câu truy vấn, thường trong phạm vi truy vấn đó  
B. Một tệp CSV tải xuống máy tính  
C. Một bảng luôn được lưu vĩnh viễn  
D. Một hàm chỉ dùng trong bảng tính  

**Đáp án:** A. **Giải thích:** CTE đặt tên cho truy vấn trung gian, giúp truy vấn rõ hơn. Nó không mặc nhiên là bảng lưu lâu dài hay tệp bên ngoài.

### Câu 10

Trường hợp nào phù hợp nhất với bảng tạm?

A. Lưu hồ sơ lâu dài cho mọi người dùng  
B. Tạo tập con để chạy nhiều phép phân tích trong phiên làm việc  
C. Thay thế mọi quy tắc bảo mật  
D. Sắp xếp một cột theo thứ tự chữ cái  

**Đáp án:** B. **Giải thích:** Bảng tạm hữu ích cho kết quả trung gian hoặc tập con được dùng trong tác vụ ngắn hạn. Nó không thay thế bảo mật, không mặc nhiên tồn tại lâu dài, và sắp xếp là việc khác.

### Câu 11

Chọn nhiều nhận định đúng về xác thực dữ liệu.

A. Có thể lặp lại ở nhiều giai đoạn của dự án.  
B. Một lần kiểm tra kiểu dữ liệu chứng minh mọi giá trị đều chính xác.  
C. Có thể giúp giảm lỗi nhập liệu và tăng độ tin cậy của báo cáo.  
D. Chỉ cần thực hiện khi dữ liệu đã được phân tích xong.  

**Đáp án:** A, C. **Giải thích:** Xác thực cần lặp lại và giúp phát hiện sai lệch sớm. Kiểu dữ liệu không chứng minh giá trị đúng về phạm vi hay ngữ cảnh; kiểm tra chỉ ở cuối sẽ bỏ lỡ lỗi từ trước.

### Câu 12

Chọn nhiều lợi ích hoặc cách dùng gắn với Connected Sheets.

A. Kết nối Google Sheets với BigQuery  
B. Cộng tác và tạo bảng tổng hợp hoặc biểu đồ từ dữ liệu  
C. Loại bỏ nhu cầu có quyền truy cập BigQuery  
D. Hỗ trợ làm việc với dữ liệu lớn qua giao diện bảng tính  

**Đáp án:** A, B, D. **Giải thích:** Connected Sheets kết nối Sheets với BigQuery, hỗ trợ cộng tác và trực quan hóa. Người dùng vẫn cần quyền phù hợp; công cụ không bỏ qua kiểm soát truy cập.

### Câu 13

Đúng hay sai: ORDER BY tự nhóm các hàng có cùng năm thành một hàng tổng hợp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** GROUP BY mới tạo nhóm để tổng hợp. ORDER BY chỉ sắp xếp thứ tự hàng trong kết quả.

### Câu 14

Đúng hay sai: Xác thực dữ liệu là công việc lặp lại; chất lượng dữ liệu quan trọng hơn việc chỉ thu thập thật nhiều dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Kiểm tra cần được lặp lại khi thu thập, xử lý hoặc quy trình thay đổi. Dữ liệu nhiều nhưng không phù hợp hay sai lệch vẫn dẫn đến kết luận kém tin cậy.

### Câu 15

Nêu ngắn gọn vai trò của bốn giai đoạn phân tích dữ liệu.

**Đáp án:** Tổ chức dữ liệu giúp dữ liệu dễ quản lý và truy cập; định dạng và điều chỉnh làm cho dữ liệu phù hợp mục tiêu phân tích; lấy ý kiến từ người khác bổ sung góc nhìn; chuyển đổi dữ liệu giúp xác định mối quan hệ quan trọng để ra quyết định.

### Câu 16

Nêu một tình huống nên dùng bảng tổng hợp và một tình huống nên dùng VLOOKUP hoặc JOIN.

**Đáp án:** Bảng tổng hợp phù hợp để tóm tắt doanh thu theo năm hoặc nhóm sản phẩm. VLOOKUP hoặc JOIN phù hợp khi cần ghép thông tin sản phẩm hay khách hàng vào bảng giao dịch dựa trên khóa chung.

### Câu 17

Tóm tắt sự khác nhau giữa bảng tính, SQL và R trong một quy trình phân tích.

**Đáp án:** Bảng tính thuận tiện cho thao tác ô, kiểm tra và chia sẻ; SQL truy vấn và tính toán trên dữ liệu trong cơ sở dữ liệu; R hỗ trợ phân tích và tự động hóa bằng mã. Chọn công cụ theo câu hỏi, quy mô dữ liệu, khả năng truy cập và kỹ năng cần thiết.

## 9. Tóm tắt kiến thức

- Các toán tử số học và modulo tính trực tiếp trên cột; bí danh giúp kết quả dễ đọc.
- SUM và AVG là hàm tổng hợp; GROUP BY tạo nhóm, còn ORDER BY sắp kết quả.
- Tránh lỗi chia cho không bằng cách lọc mẫu số phù hợp hoặc dùng hàm chia an toàn như SAFE_DIVIDE trong BigQuery.
- Xác thực gồm kiểm tra kiểu, phạm vi, ràng buộc, nhất quán, cấu trúc và mã; mỗi kiểu phát hiện một dạng vấn đề riêng.
- CTE, bảng tạm, SELECT INTO và CREATE TABLE giúp tổ chức truy vấn hoặc lưu kết quả, nhưng vòng đời tùy cách tạo và hệ quản trị.
- Connected Sheets nối khả năng cộng tác của Sheets với dữ liệu BigQuery; vẫn cần quyền truy cập và chú ý giới hạn nền tảng.
- Toàn khóa kết nối câu hỏi phân tích với chuẩn bị, xử lý, phân tích và chia sẻ; hãy chọn bảng tính, SQL, bảng tổng hợp hay R theo nhiệm vụ.

## 10. Bài học tiếp theo

Đây là bài cuối của Khóa 5. Khóa tiếp theo là Khóa 6, **Share Data Through the Art of Visualization**, tập trung vào cách chia sẻ kết quả phân tích bằng trực quan hóa dữ liệu.
