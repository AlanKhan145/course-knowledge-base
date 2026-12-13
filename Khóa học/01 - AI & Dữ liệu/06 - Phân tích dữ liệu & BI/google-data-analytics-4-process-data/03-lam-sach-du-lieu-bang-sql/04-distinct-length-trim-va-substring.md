---
id: "gda-process--21"
title: "Làm sạch bằng SQL: DISTINCT, LENGTH, TRIM và SUBSTRING"
description: "Dùng DISTINCT và các hàm xử lý chuỗi để phát hiện, kiểm tra và chuẩn hóa dữ liệu văn bản trong truy vấn SQL."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "lam-sach-du-lieu"]
objectives:
  - "Giải thích cách DISTINCT loại bỏ giá trị trùng trong kết quả truy vấn."
  - "Dùng LENGTH để kiểm tra độ dài chuỗi và nhận diện giá trị bất thường."
  - "Vận dụng TRIM và SUBSTRING để chuẩn hóa hoặc lọc chuỗi theo quy tắc rõ ràng."
  - "Phân biệt truy vấn kiểm tra dữ liệu với thao tác cập nhật dữ liệu gốc."
prerequisites:
  - "Truy vấn SQL cơ bản: SELECT, INSERT, UPDATE, CREATE TABLE, DROP TABLE"
assessment: true
---

# Làm sạch bằng SQL: DISTINCT, LENGTH, TRIM và SUBSTRING
> [!SUMMARY] Tóm tắt nhanh
> Dùng DISTINCT và các hàm xử lý chuỗi để tìm giá trị lặp, độ dài không nhất quán và khoảng trắng dư. Những kiểm tra này giúp phát hiện lỗi trước khi chuẩn hóa dữ liệu hoặc đưa vào phân tích.

## 1. Tổng quan
Trong bảng địa chỉ, cùng một quốc gia có thể được ghi thành `US`, `USA` hoặc có khoảng trắng ở đầu/cuối; mã tiểu bang cũng có thể mang ký tự thừa. Những khác biệt nhỏ khiến việc đếm nhóm hoặc nối bảng cho kết quả sai. Bài này giới thiệu DISTINCT, LENGTH, TRIM và SUBSTRING để khảo sát và lọc chuỗi trong SQL. Đây là bước tiếp nối các câu lệnh cơ bản, trước khi học thêm cách chuyển đổi và kết hợp giá trị ở bài kế tiếp.

## 2. Mục tiêu học tập
- [ ] Giải thích cách DISTINCT loại bỏ giá trị trùng trong kết quả truy vấn.
- [ ] Dùng LENGTH để kiểm tra độ dài chuỗi và nhận diện giá trị bất thường.
- [ ] Vận dụng TRIM và SUBSTRING để chuẩn hóa hoặc lọc chuỗi theo quy tắc rõ ràng.
- [ ] Phân biệt truy vấn kiểm tra dữ liệu với thao tác cập nhật dữ liệu gốc.

## 3. Kiến thức cần chuẩn bị
Ôn lại [Truy vấn SQL cơ bản: SELECT, INSERT, UPDATE, CREATE TABLE, DROP TABLE](./03-truy-van-sql-co-ban.md). Bài này dùng `SELECT`, `FROM`, `WHERE` và bí danh `AS`. Hãy nhớ rằng `SELECT` tạo kết quả truy vấn; nó không tự sửa dữ liệu đang lưu trong bảng.

## 4. Thử đoán trước
1. Nếu một cột có nhiều dòng `US`, `US`, `CA`, DISTINCT trả về những giá trị nào?
2. Mã `USA` có độ dài bao nhiêu; kiểm tra độ dài có chứng minh mã đó sai không?
3. TRIM xử lý được khoảng trắng ở giữa hai từ không?

## 5. Kiến thức cốt lõi

### 5.1. DISTINCT: xem các giá trị duy nhất
**DISTINCT** (khử trùng lặp trong kết quả) yêu cầu SQL chỉ trả về mỗi tổ hợp giá trị một lần. Ví dụ:

```sql
SELECT DISTINCT country
FROM customer_data.customer_address;
```

Nếu nhiều khách hàng cùng có `US`, kết quả chỉ hiển thị `US` một lần. Đây là cách hữu ích để kiểm kê các cách viết đang tồn tại. DISTINCT không xóa dòng trùng khỏi bảng và cũng không xác định bản ghi nào nên được giữ nếu hai dòng bị lặp hoàn toàn. Khi chọn nhiều cột, tính duy nhất được xét trên cả tổ hợp cột được chọn.

### 5.2. LENGTH: kiểm tra độ dài
**LENGTH** (độ dài chuỗi) trả về số ký tự theo cách hệ quản trị cơ sở dữ liệu định nghĩa. Một số hệ thống dùng tên hàm `LEN`. Hàm này giúp tìm những giá trị không theo quy cách, chẳng hạn mã quốc gia dự kiến có hai ký tự nhưng lại có độ dài ba.

```sql
SELECT country,
       LENGTH(country) AS letters_in_country
FROM customer_data.customer_address;
```

Bí danh `letters_in_country` đặt tên dễ đọc cho cột kết quả. Ví dụ nguồn nêu mã `USA` dài 3 ký tự trong khi định dạng mong muốn là `US` dài 2 ký tự. LENGTH giúp nhận diện khác biệt, nhưng không thể tự kết luận mọi giá trị dài hơn hai đều phải cắt còn hai.

### 5.3. TRIM: bỏ khoảng trắng ở hai đầu
**TRIM** (loại bỏ khoảng trắng dư ở đầu và cuối chuỗi) thường được dùng khi dữ liệu có dấu cách thừa bao quanh mã. Ví dụ ` OH ` có thể được kiểm tra như `OH` sau khi áp dụng TRIM. Theo cú pháp thông dụng, TRIM không xóa dấu cách ở giữa nội dung và không thay thế mã sai bằng mã đúng.

```sql
SELECT DISTINCT customer_id
FROM customer_data.customer_address
WHERE TRIM(state) = 'OH';
```

Truy vấn lấy mã khách hàng có giá trị tiểu bang sau khi bỏ khoảng trắng bằng `OH`. Nó chỉ tạo kết quả lọc; muốn sửa bảng cần thao tác cập nhật riêng, có quy trình kiểm tra và sao lưu phù hợp.

### 5.4. SUBSTRING: lấy một phần chuỗi
**SUBSTRING** (trích một đoạn của chuỗi) chọn các ký tự bắt đầu tại vị trí chỉ định. Cú pháp cụ thể và chỉ số bắt đầu có thể khác giữa các hệ quản trị; một số hệ dùng tên `SUBSTR`. Mẫu thường gặp là `SUBSTRING(chuỗi, vị_trí_bắt_đầu, số_ký_tự)`.

```sql
SELECT DISTINCT customer_id
FROM customer_data.customer_address
WHERE SUBSTRING(country, 1, 2) = 'US';
```

Truy vấn này lọc khách hàng có hai ký tự đầu của `country` là `US`. Với dữ liệu `USA`, hai ký tự đầu là `US`, nên dòng đó thỏa điều kiện. Tuy nhiên, đây chỉ là quy tắc lọc theo tiền tố, không chứng minh rằng mọi giá trị bắt đầu bằng `US` đều là mã quốc gia hợp lệ.

### 5.5. Ghép các phép kiểm tra
Có thể dùng các hàm trên để khảo sát dạng dữ liệu trước khi quyết định cách xử lý. Quy trình tư duy cơ bản:

```mermaid
flowchart LR
    A["Liệt kê giá trị"] --> B["Kiểm tra độ dài"]
    B --> C["Xem khoảng trắng"]
    C --> D["Xác định quy tắc"]
    D --> E["Lọc và xác minh"]
```

DISTINCT cho biết các dạng giá trị; LENGTH cho biết độ dài; TRIM và SUBSTRING tạo cách xem hoặc so khớp đã biến đổi. Quy tắc nghiệp vụ cần được xác nhận trước khi sửa dữ liệu.

## 6. Giải thích chi tiết
Dữ liệu chuỗi thường không được tự động chuẩn hóa. Hai giá trị `OH` và ` OH ` nhìn gần giống nhau nhưng có thể được hệ thống xem là khác nhau. Điều này làm phân nhóm tách thành hai nhãn hoặc khiến phép nối không khớp. Kiểm tra độ dài là một cách sàng lọc nhanh, không phải phép xác nhận ý nghĩa. Một chuỗi có độ dài đúng vẫn có thể chứa ký tự sai; chuỗi dài hơn có thể hợp lệ trong một số ngữ cảnh.

Kết quả DISTINCT cũng phụ thuộc vào các cột được truy vấn. Nếu chọn `country` riêng, các dòng giống nhau ở cột đó gộp thành một giá trị. Nếu chọn `country, state`, một quốc gia có thể xuất hiện nhiều lần vì các tổ hợp tiểu bang khác nhau. DISTINCT không đồng nghĩa với xóa trùng dữ liệu trong bảng.

> [!TIP] Kiểm tra theo bước
> Trước tiên dùng DISTINCT để xem những giá trị thực tế. Sau đó kiểm tra LENGTH và xem các mẫu cụ thể. Chỉ áp dụng phép biến đổi sau khi quy tắc mong muốn đã rõ.

> [!WARNING] Cắt chuỗi tùy tiện
> Lấy hai ký tự đầu của `USA` cho ra `US`, nhưng cắt chuỗi có thể che giấu lỗi hoặc làm mất thông tin. Hãy xác nhận rằng cột này thật sự phải theo mã hai ký tự và xem các giá trị bị ảnh hưởng trước khi cập nhật.

> [!NOTE] Khác biệt giữa hệ thống
> Tên hàm độ dài có thể là LENGTH hoặc LEN; hàm trích chuỗi có thể là SUBSTRING hoặc SUBSTR. Cú pháp và cách đếm vị trí có thể khác theo phương ngữ SQL. Kiểm tra tài liệu của hệ quản trị đang dùng trước khi chạy truy vấn.

Làm sạch giúp tránh sai sót, nâng độ tin cậy của kết quả phân tích và tiết kiệm thời gian ở các giai đoạn tiếp theo. Lợi ích chỉ đạt được khi quy tắc sửa có căn cứ và thay đổi được kiểm tra.

## 7. Ví dụ minh họa
Giả sử bảng địa chỉ có các dòng quốc gia `US`, `USA`, `CA` và các mã tiểu bang gồm `OH`, ` OH `.

**Bước 1: kiểm kê quốc gia.**

```sql
SELECT DISTINCT country
FROM customer_data.customer_address;
```

Kết quả cho biết các cách ghi khác nhau đang tồn tại, nhưng không cho biết bản ghi nào sai.

**Bước 2: xem độ dài.**

```sql
SELECT country,
       LENGTH(country) AS letters_in_country
FROM customer_data.customer_address;
```

Nếu quy ước cột là mã quốc gia hai ký tự, `USA` có độ dài 3 là giá trị cần xem xét. Có thể lọc các dòng đáng kiểm tra:

```sql
SELECT country
FROM customer_data.customer_address
WHERE LENGTH(country) > 2;
```

**Bước 3: dùng quy tắc tiền tố để tìm khách hàng liên quan.**

```sql
SELECT DISTINCT customer_id
FROM customer_data.customer_address
WHERE SUBSTRING(country, 1, 2) = 'US';
```

Truy vấn có thể chọn cả `US` và `USA`; đó là tiêu chí lọc, chưa phải hành động sửa.

**Bước 4: kiểm tra mã tiểu bang có khoảng trắng.**

```sql
SELECT state
FROM customer_data.customer_address
WHERE LENGTH(state) > 2;
```

Giá trị ` OH ` có độ dài lớn hơn `OH`. Để tìm khách hàng có mã sau khi bỏ khoảng trắng là `OH`, dùng truy vấn:

```sql
SELECT DISTINCT customer_id
FROM customer_data.customer_address
WHERE TRIM(state) = 'OH';
```

Cách làm theo từng bước giúp tách việc phát hiện, xác định quy tắc và sửa dữ liệu. Trước khi cập nhật bảng, cần đếm và xem mẫu dòng sẽ bị ảnh hưởng.

## 8. Thực hành
Bạn cần tìm khách hàng có mã quốc gia dài hơn hai ký tự hoặc mã tiểu bang có khoảng trắng thừa quanh `OH`. Hãy viết truy vấn kiểm kê giá trị quốc gia duy nhất, truy vấn lọc quốc gia dài hơn hai ký tự, và truy vấn lấy `customer_id` cho `OH` sau TRIM.

- [ ] Dùng DISTINCT trên cột `country`.
- [ ] Dùng LENGTH với điều kiện lớn hơn 2.
- [ ] Dùng TRIM trong điều kiện so sánh `state` với `'OH'`.
- [ ] Nêu rõ vì sao các truy vấn này chưa sửa dữ liệu gốc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```sql
SELECT DISTINCT country
FROM customer_data.customer_address;

SELECT country
FROM customer_data.customer_address
WHERE LENGTH(country) > 2;

SELECT DISTINCT customer_id
FROM customer_data.customer_address
WHERE TRIM(state) = 'OH';
```

Các câu lệnh đều là SELECT nên chỉ trả kết quả. LENGTH tìm chuỗi dài hơn hai ký tự; TRIM được áp dụng trước khi so sánh với `OH`.

</details>

## 9. Những lỗi thường gặp
- **Nhầm DISTINCT với xóa dòng trùng** — DISTINCT chỉ khử lặp trong kết quả truy vấn; dữ liệu lưu trong bảng không bị xóa.
- **Nhầm độ dài với tính hợp lệ** — LENGTH phát hiện độ dài khác dự kiến, còn quy tắc nghiệp vụ mới quyết định giá trị có hợp lệ không.
- **Nhầm TRIM với xóa mọi khoảng trắng** — TRIM thường bỏ khoảng trắng ở đầu và cuối, không xóa dấu cách nằm giữa chuỗi.
- **Nhầm SUBSTRING với chuẩn hóa mã** — trích tiền tố để lọc không tự biến giá trị gốc thành mã đúng.

## 10. Giải thích bằng lời của bạn
1. DISTINCT trả về gì và không làm gì với bảng gốc?
2. Khi nào LENGTH hữu ích; vì sao nó không đủ để xác nhận dữ liệu đúng?
3. TRIM thay đổi cách so khớp chuỗi như thế nào?
4. Rủi ro gì có thể xảy ra khi luôn lấy hai ký tự đầu bằng SUBSTRING?

## 11. Câu hỏi ôn tập

### Câu 1
Câu lệnh nào liệt kê mỗi mã quốc gia chỉ một lần trong kết quả?

A. `SELECT DISTINCT country FROM customer_data.customer_address;`  
B. `SELECT country FROM customer_data.customer_address;`  
C. `SELECT LENGTH(country) FROM customer_data.customer_address;`  
D. `SELECT TRIM(country) FROM customer_data.customer_address;`  

**Đáp án:** A. **Giải thích:** DISTINCT khử các giá trị lặp trong kết quả. B có thể trả nhiều dòng lặp; C trả độ dài; D loại khoảng trắng nhưng không tự khử trùng lặp.

### Câu 2
Trong quy ước mã quốc gia hai ký tự, điều gì cho thấy giá trị `USA` cần được xem xét?

A. TRIM trả về hai ký tự.  
B. LENGTH trả về độ dài 3.  
C. DISTINCT xóa giá trị khỏi bảng.  
D. SUBSTRING sửa trực tiếp cột country.  

**Đáp án:** B. **Giải thích:** `USA` có ba ký tự, khác quy ước hai ký tự. Các lựa chọn khác mô tả sai tác dụng của hàm.

### Câu 3
Điều kiện nào khớp mã tiểu bang sau khi loại khoảng trắng ở hai đầu?

A. `LENGTH(state) = 'OH'`  
B. `SUBSTRING(state, 1, 2) > 'OH'`  
C. `TRIM(state) = 'OH'`  
D. `DISTINCT(state) = 'OH'`  

**Đáp án:** C. **Giải thích:** TRIM loại khoảng trắng quanh chuỗi trước khi so sánh. Các lựa chọn còn lại dùng hàm sai mục đích hoặc cú pháp không phù hợp.

### Câu 4
Điều kiện `SUBSTRING(country, 1, 2) = 'US'` làm gì? (chọn nhiều)

A. Chọn giá trị có hai ký tự đầu là `US`.  
B. Tự sửa giá trị `USA` trong bảng thành `US`.  
C. Có thể khớp cả `US` lẫn `USA`.  
D. Chứng minh mọi giá trị bắt đầu bằng `US` là mã hợp lệ.  

**Đáp án:** A, C. **Giải thích:** Điều kiện so sánh tiền tố nên có thể khớp cả hai dạng. Nó không cập nhật bảng và không xác minh quy tắc nghiệp vụ.

### Câu 5
Đúng hay sai: `SELECT DISTINCT country` xóa các dòng quốc gia lặp khỏi bảng gốc.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** DISTINCT chỉ tác động đến tập kết quả của truy vấn, không xóa dữ liệu lưu trữ.

### Câu 6
Một hệ thống gọi hàm độ dài chuỗi là LEN. Có thể suy ra điều gì?

A. Mọi hệ quản trị SQL đều dùng LEN.  
B. LEN luôn đếm byte thay vì ký tự.  
C. Một số hệ thống dùng tên LEN thay cho LENGTH.  
D. LEN tự loại khoảng trắng đầu cuối.  

**Đáp án:** C. **Giải thích:** Tên hàm có thể khác giữa các hệ thống. Không thể kết luận mọi hệ dùng cùng tên hoặc cùng cách xử lý.

### Câu 7
Nêu một trình tự ngắn để kiểm tra mã quốc gia không nhất quán trước khi sửa dữ liệu.

**Đáp án:** Liệt kê các giá trị khác nhau bằng DISTINCT, dùng LENGTH để tìm độ dài bất thường, xem các dòng cụ thể và xác nhận quy tắc mã trước khi quyết định sửa. **Giải thích:** Trình tự này phân biệt phát hiện bất thường với quyết định chuẩn hóa.

## 12. Tóm tắt kiến thức
- DISTINCT trả các giá trị hoặc tổ hợp giá trị duy nhất trong kết quả, không xóa dữ liệu khỏi bảng.
- LENGTH kiểm tra độ dài chuỗi; một số hệ thống dùng LEN.
- TRIM hỗ trợ xử lý khoảng trắng ở đầu và cuối khi lọc hoặc so khớp.
- SUBSTRING trích một đoạn chuỗi; tên hoặc cú pháp có thể khác, chẳng hạn SUBSTR.
- Kiểm tra bất thường không thay thế việc xác nhận quy tắc nghiệp vụ và xác minh thay đổi.
- Làm sạch hợp lý giúp giảm lỗi phân tích và tiết kiệm thời gian cho các bước sau.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate, Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Biến đổi dữ liệu bằng SQL: CAST, CONCAT và COALESCE](./05-cast-concat-va-coalesce.md) để học cách chuyển kiểu dữ liệu, ghép chuỗi và xử lý giá trị thiếu trong truy vấn.
