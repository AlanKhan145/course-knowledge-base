---
id: "gda-process--23"
title: "Ôn tập Module 3: thuật ngữ và đề kiểm tra"
description: "Ôn lại truy vấn và làm sạch dữ liệu bằng SQL, đồng thời vận dụng các hàm biến đổi để giải quyết lỗi dữ liệu thường gặp."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "lam-sach-du-lieu"]
objectives:
  - "Giải thích ý nghĩa của các thuật ngữ SQL cốt lõi trong module."
  - "So sánh cách DISTINCT, SUBSTRING, CAST, CONCAT và COALESCE xử lý dữ liệu."
  - "Nhận diện kiểu dữ liệu sai và chọn phép biến đổi phù hợp."
  - "Vận dụng câu lệnh SQL để làm sạch và chuẩn hóa dữ liệu."
prerequisites:
  - "Biến đổi dữ liệu bằng SQL: CAST, CONCAT và COALESCE"
assessment: true
---

# Ôn tập Module 3: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống hóa cách SQL truy vấn, kiểm tra và biến đổi dữ liệu trước khi phân tích. Bạn sẽ ôn thuật ngữ, phân biệt những hàm dễ nhầm và tự đánh giá khả năng chọn câu lệnh đúng.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module 3 bắt đầu từ vai trò của SQL trong việc làm việc với dữ liệu lưu trong cơ sở dữ liệu. Bạn đã làm quen với câu lệnh truy vấn cơ bản như `SELECT`, `INSERT`, `UPDATE`, `CREATE TABLE` và `DROP TABLE`, rồi học cách phát hiện và xử lý một số lỗi thường gặp bằng `DISTINCT`, `LENGTH`, `TRIM` và `SUBSTRING`.

Phần cuối module chuyển sang biến đổi dữ liệu. `CAST` giúp đưa giá trị về đúng kiểu dữ liệu; `CONCAT` nối chuỗi; `COALESCE` chọn giá trị đầu tiên không phải `NULL`. Bài ôn tập này kết nối các ý đó thành một quy trình: xác định vấn đề, chọn phép xử lý phù hợp, rồi xem kết quả có đúng mục tiêu hay không.

Đừng chỉ học thuộc tên hàm. Hãy tự hỏi dữ liệu đang sai ở đâu: trùng lặp, độ dài không nhất quán, khoảng trắng dư, kiểu dữ liệu không phù hợp hay thiếu giá trị. Mỗi vấn đề cần một cách xử lý khác nhau.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích và minh họa sáu thuật ngữ trọng tâm của module.
- [ ] Chọn hàm SQL phù hợp với dữ liệu trùng, chuỗi bẩn, sai kiểu hoặc bị thiếu.
- [ ] Phân tích vì sao một câu truy vấn có thể cho kết quả sắp xếp không đúng.
- [ ] Viết hoặc diễn giải câu lệnh SQL làm sạch dữ liệu ở mức cơ bản.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Nếu cần ôn lại khái niệm cơ sở dữ liệu và mục đích của SQL, xem [SQL là gì, vì sao phân tích viên cần SQL và lịch sử phát triển](./01-sql-la-gi-va-lich-su-phat-trien.md). Để nhớ cách truy vấn và thao tác bảng, xem [Truy vấn SQL cơ bản: SELECT, INSERT, UPDATE, CREATE TABLE, DROP TABLE](./03-truy-van-sql-co-ban.md). Bài gần nhất là [Biến đổi dữ liệu bằng SQL: CAST, CONCAT và COALESCE](./05-cast-concat-va-coalesce.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Cơ sở dữ liệu"] --> B["Truy vấn SELECT"]
B --> C["Kiểm tra chất lượng"]
C --> D["DISTINCT và LENGTH"]
C --> E["TRIM và SUBSTRING"]
B --> F["Biến đổi kiểu CAST"]
B --> G["Nối chuỗi CONCAT"]
B --> H["Chọn giá trị COALESCE"]
```

SQL cho phép yêu cầu cơ sở dữ liệu trả về đúng những cột và dòng cần làm việc. Các phép kiểm tra chuỗi giúp nhận ra giá trị lặp, độ dài bất thường hoặc khoảng trắng không mong muốn. Khi phát hiện dữ liệu sai kiểu, cần chuyển kiểu trước khi tính toán hay sắp xếp. `CONCAT` và `COALESCE` phục vụ hai mục tiêu khác nhau: tạo chuỗi mới và dự phòng cho giá trị `NULL`.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **CAST** (hàm chuyển kiểu) | *“A SQL function that converts data from one datatype to another”* — hàm SQL chuyển dữ liệu từ kiểu này sang kiểu khác. | Chuyển cột giá đang là văn bản sang số thực để sắp xếp theo giá trị số. |
| **COALESCE** (hàm chọn giá trị không null) | *“A SQL function that returns non-null values in a list”* — hàm trả về giá trị không `NULL` đầu tiên trong danh sách; nếu tất cả đều `NULL`, kết quả cũng là `NULL`. | `COALESCE(product, product_code)` dùng mã sản phẩm khi tên sản phẩm bị thiếu. |
| **CONCAT** (hàm nối chuỗi) | *“A SQL function that adds strings together to create new text strings that can be used as unique keys”* — hàm nối các chuỗi để tạo chuỗi văn bản mới, có thể dùng làm khóa nhận diện. | Nối mã sản phẩm với màu để phân biệt các biến thể. |
| **DISTINCT** (từ khóa lấy giá trị khác biệt) | *“A keyword that is added to a SQL SELECT statement to retrieve only non-duplicate entries”* — từ khóa thêm vào `SELECT` để chỉ lấy các kết quả không trùng lặp. | `SELECT DISTINCT state FROM customer_address;` liệt kê mỗi mã bang một lần. |
| **Float** (số thực) | *“A number that contains a decimal”* — một số có phần thập phân. | Giá mua có thể là `89.85`; kiểu `FLOAT64` phù hợp với số thực. |
| **Substring** (chuỗi con) | *“A subset of a text string”* — một phần được trích ra từ chuỗi văn bản. | Lấy hai ký tự đầu của mã quốc gia để kiểm tra tiền tố. |

`Typecasting` (chuyển đổi kiểu dữ liệu) là quá trình chuyển dữ liệu từ kiểu này sang kiểu khác. Trong SQL, `CAST` là hàm thường dùng để thực hiện việc đó. Chẳng hạn, dữ liệu nhập dưới dạng ký tự có thể cần được chuyển thành số để phép sắp xếp hiểu giá trị số thay vì thứ tự ký tự.

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Ví dụ 1: Sắp xếp giá khi cột đang là văn bản.** Giả sử các giá trị `purchase_price` được lưu dưới dạng chuỗi. Truy vấn `ORDER BY purchase_price DESC` có thể sắp xếp theo ký tự, nên thứ tự không phản ánh giá trị số. Ta chuyển kiểu trong cả phần hiển thị và phần sắp xếp:

```sql
SELECT CAST(purchase_price AS FLOAT64) AS purchase_price_number
FROM customer_data.customer_purchase
ORDER BY CAST(purchase_price AS FLOAT64) DESC;
```

`FLOAT64` biểu diễn số có phần thập phân. Chỉ chuyển kiểu ở `SELECT` nhưng vẫn sắp xếp cột văn bản gốc sẽ không giải quyết được thứ tự. `DISTINCT` loại bản ghi trùng, còn `CONCAT` nối chuỗi; cả hai không sửa kiểu dữ liệu.

**Ví dụ 2: Tách và chuẩn hóa mã quốc gia.** Giả sử cột `country` có giá trị `USA`, trong khi quy ước của bảng cần hai ký tự `US`. Có thể kiểm tra các giá trị dài bất thường bằng `LENGTH`, sau đó trích hai ký tự đầu bằng `SUBSTRING`:

```sql
SELECT DISTINCT customer_id
FROM customer_data.customer_address
WHERE SUBSTRING(country, 1, 2) = 'US';
```

`SUBSTRING(country, 1, 2)` tạo chuỗi con bắt đầu từ vị trí 1, lấy hai ký tự. `DISTINCT` tránh liệt kê lặp mã khách hàng. `TRIM` chỉ loại khoảng trắng đầu/cuối, không rút chuỗi xuống hai ký tự; `COALESCE` xử lý phương án dự phòng khi giá trị là `NULL`.

**Ví dụ 3: Dự phòng dữ liệu bị thiếu.** Giả sử một giao dịch thiếu tên sản phẩm nhưng có mã sản phẩm. `COALESCE` trả về tên nếu có, nếu không thì dùng mã:

```sql
SELECT COALESCE(product, product_code) AS product_info
FROM customer_data.customer_purchase;
```

Thứ tự đối số có ý nghĩa: hàm lấy giá trị không `NULL` đầu tiên. `CONCAT(product, product_code)` sẽ nối hai chuỗi hiện có, chứ không tự chọn một trong hai; `CAST` cũng không điền giá trị thiếu.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **`CAST` và `CONCAT`:** `CAST` đổi kiểu dữ liệu; `CONCAT` ghép chuỗi. Đổi số dạng văn bản thành số cần `CAST`, còn ghép mã và màu cần `CONCAT`.
- **`COALESCE` và `CONCAT`:** `COALESCE` chọn giá trị đầu tiên không `NULL`; `CONCAT` tạo chuỗi từ nhiều đầu vào. Không dùng nối chuỗi như một cách thay thế có điều kiện cho dữ liệu thiếu.
- **`DISTINCT` và xóa dữ liệu trùng trong bảng:** `SELECT DISTINCT` làm kết quả truy vấn không lặp theo các cột được chọn; nó không đồng nghĩa với việc xóa hàng trùng khỏi bảng gốc.
- **`SUBSTRING` và `TRIM`:** `SUBSTRING` lấy một đoạn chuỗi theo vị trí; `TRIM` bỏ khoảng trắng thừa ở đầu/cuối. Một hàm cắt nội dung, hàm kia loại khoảng trắng.
- **Số thực và số lưu dạng văn bản:** ký tự số có thể trông như số nhưng được sắp xếp theo quy tắc văn bản. Cần xác nhận kiểu dữ liệu trước khi tính toán hoặc sắp xếp.
- **`NULL` và chuỗi rỗng:** `NULL` biểu thị không có giá trị đã biết; chuỗi rỗng là một giá trị văn bản có độ dài bằng không. `COALESCE` chỉ thay thế trường hợp `NULL`.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Hàm nào chuyển đổi dữ liệu từ kiểu này sang kiểu khác?

A. `CONCAT`  
B. `COALESCE`  
C. `CAST`  
D. `DISTINCT`  

**Đáp án:** C. **Giải thích:** `CAST` chuyển kiểu dữ liệu; `CONCAT` nối chuỗi, `COALESCE` chọn giá trị khác `NULL`, còn `DISTINCT` loại kết quả trùng.

### Câu 2

Một cột giá được lưu dưới dạng chuỗi nhưng cần sắp xếp như số có phần thập phân. Kiểu nào phù hợp để chuyển đổi?

A. `FLOAT64`  
B. `STRING`  
C. `BOOLEAN`  
D. `DATE`  

**Đáp án:** A. **Giải thích:** `FLOAT64` biểu diễn số thực có phần thập phân. `STRING` vẫn là văn bản; `BOOLEAN` biểu diễn đúng/sai; `DATE` dùng cho ngày tháng.

### Câu 3

Từ khóa nào trong `SELECT` giúp kết quả chỉ chứa các mục không trùng lặp?

A. `ORDER BY`  
B. `DISTINCT`  
C. `WHERE`  
D. `INSERT INTO`  

**Đáp án:** B. **Giải thích:** `DISTINCT` loại các hàng kết quả lặp theo những cột được chọn. `ORDER BY` sắp xếp, `WHERE` lọc theo điều kiện, còn `INSERT INTO` thêm dữ liệu.

### Câu 4

Hàm `COALESCE(value1, value2)` trả về điều gì khi `value1` có giá trị, không phải `NULL`?

A. Luôn nối `value1` với `value2`  
B. Giá trị `value2`  
C. `NULL`  
D. Giá trị `value1`  

**Đáp án:** D. **Giải thích:** Hàm trả về đối số không `NULL` đầu tiên. Vì `value1` đã có giá trị nên hàm không cần xét đến `value2`; hàm không nối hai giá trị.

### Câu 5

Nếu `product` là `NULL` và `product_code` có giá trị, kết quả của `COALESCE(product, product_code)` là gì?

A. Giá trị của `product_code`  
B. `NULL` trong mọi trường hợp  
C. Chuỗi ghép giữa hai cột  
D. Giá trị của `product`  

**Đáp án:** A. **Giải thích:** `COALESCE` bỏ qua đối số `NULL` đầu tiên và trả về giá trị không `NULL` kế tiếp. Hàm không ghép chuỗi và không thể trả về `product` đang `NULL` khi có giá trị dự phòng.

### Câu 6

Mục đích phù hợp nhất của `CONCAT(product_code, product_color)` là gì?

A. Chuyển mã sản phẩm thành số  
B. Bỏ các khoảng trắng thừa trong màu  
C. Tạo chuỗi kết hợp mã và màu để phân biệt biến thể  
D. Chỉ giữ một mã không trùng lặp  

**Đáp án:** C. **Giải thích:** `CONCAT` ghép các chuỗi thành chuỗi mới, có thể dùng làm khóa nhận diện. Chuyển kiểu cần `CAST`, bỏ khoảng trắng cần `TRIM`, còn lọc trùng cần `DISTINCT`.

### Câu 7

`Substring` là gì?

A. Một kiểu số có phần thập phân  
B. Một phần được trích ra từ chuỗi văn bản  
C. Từ khóa loại bỏ bản ghi trùng  
D. Hàm chọn giá trị đầu tiên không `NULL`  

**Đáp án:** B. **Giải thích:** Chuỗi con là một phần của chuỗi văn bản. Các lựa chọn khác lần lượt nói về số thực, `DISTINCT` và `COALESCE`.

### Câu 8

Câu lệnh nào lấy hai ký tự đầu của `country` để tìm các mã bắt đầu bằng `US`?

A. `TRIM(country) = 'US'`  
B. `LENGTH(country) = 2`  
C. `CAST(country AS FLOAT64) = 'US'`  
D. `SUBSTRING(country, 1, 2) = 'US'`  

**Đáp án:** D. **Giải thích:** `SUBSTRING` trích hai ký tự từ vị trí đầu. `TRIM` chỉ bỏ khoảng trắng, `LENGTH` kiểm tra độ dài, còn chuyển mã chữ sang số không phù hợp.

### Câu 9

Chọn tất cả phát biểu đúng về `DISTINCT` (chọn nhiều).

A. Có thể thêm vào câu lệnh `SELECT`  
B. Luôn xóa hàng trùng khỏi bảng lưu trữ  
C. Có thể trả về danh sách giá trị không lặp ở cột được chọn  
D. Chuyển chuỗi số thành số thực  

**Đáp án:** A, C. **Giải thích:** `DISTINCT` làm kết quả truy vấn duy nhất theo các cột được chọn. Nó không xóa dữ liệu trong bảng; chuyển chuỗi thành số là việc của `CAST`.

### Câu 10

Chọn tất cả trường hợp có thể cần `CAST` (chọn nhiều).

A. Giá mua lưu dạng văn bản cần sắp xếp theo giá trị số  
B. Mã bang có khoảng trắng đầu/cuối  
C. Cần nối mã sản phẩm với màu sắc  
D. Giá trị nhập vào không khớp kiểu dữ liệu mong đợi  

**Đáp án:** A, D. **Giải thích:** `CAST` đổi kiểu, phù hợp khi giá đang là văn bản hoặc kiểu nhập không khớp. B cần `TRIM`; C cần `CONCAT`.

### Câu 11

Đúng hay sai: `COALESCE(a, b)` nối văn bản của `a` và `b` để tạo chuỗi mới.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `COALESCE` trả về giá trị không `NULL` đầu tiên, không ghép các chuỗi. Hàm dùng để chọn giá trị dự phòng khi giá trị ưu tiên bị thiếu.

### Câu 12

Đúng hay sai: Nếu tất cả đối số đưa vào `COALESCE` đều là `NULL`, kết quả là `NULL`.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Không có đối số nào là giá trị không `NULL` đầu tiên, nên hàm trả về `NULL`.

### Câu 13

Một nhà phân tích thấy mã tiểu bang `OH` có khoảng trắng dư ở đầu hoặc cuối. Nên chọn hàm nào để chuẩn hóa khoảng trắng?

A. `SUBSTRING`  
B. `TRIM`  
C. `COALESCE`  
D. `FLOAT`  

**Đáp án:** B. **Giải thích:** `TRIM` loại khoảng trắng thừa ở đầu/cuối chuỗi. `SUBSTRING` trích một phần chuỗi, `COALESCE` xử lý `NULL`, còn `FLOAT` là kiểu dữ liệu số.

### Câu 14

Giải thích ngắn gọn vì sao một giá trị như `89.85` có thể được sắp xếp sai khi cột được lưu dưới dạng văn bản, và nêu cách khắc phục.

**Đáp án:** Khi cột là văn bản, hệ thống có thể so sánh ký tự thay vì giá trị số, nên thứ tự không phản ánh giá mua. Dùng `CAST` chuyển sang kiểu số thực rồi sắp xếp theo biểu thức đã chuyển kiểu.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- `DISTINCT` làm kết quả truy vấn không lặp; không tự xóa hàng trùng trong bảng gốc.
- `LENGTH` kiểm tra độ dài; `TRIM` bỏ khoảng trắng dư; `SUBSTRING` trích chuỗi con.
- `CAST` thực hiện chuyển đổi kiểu; dữ liệu số lưu dạng văn bản cần chuyển kiểu trước khi sắp xếp số học.
- `FLOAT` là kiểu số có phần thập phân.
- `CONCAT` ghép nhiều chuỗi để tạo chuỗi mới, có thể dùng làm khóa nhận diện.
- `COALESCE` trả về đối số không `NULL` đầu tiên; nếu tất cả đều `NULL`, kết quả là `NULL`.
- Chọn phép xử lý dựa trên lỗi cụ thể: kiểu sai, trùng lặp, khoảng trắng, chuỗi cần cắt hay giá trị thiếu.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói khóa tiếp theo là Khóa 5 "Analyze Data to Answer Questions").

Tiếp theo, học cách kiểm tra dữ liệu sau khi làm sạch trong [Xác minh dữ liệu là gì và vì sao cần xác minh](../04-xac-minh-va-bao-cao-ket-qua-lam-sach/01-xac-minh-du-lieu-la-gi.md).
