---
id: "gda-analyze--32"
title: "Tính toán trong SQL: toán tử số học, bí danh, modulo và hàm tổng hợp"
description: "Sau bài này, bạn có thể viết phép tính trong truy vấn SQL, đặt bí danh dễ đọc và phân biệt toán tử số học với hàm tổng hợp."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "ham-tong-hop"]
objectives:
  - "Liệt kê và vận dụng các toán tử số học cơ bản trong câu lệnh SELECT."
  - "Giải thích cách dùng FROM và AS để chọn dữ liệu, xác định bảng và đặt bí danh."
  - "Tính phần dư bằng modulo và nhận biết khác biệt cú pháp giữa các hệ SQL."
  - "So sánh SUM, AVG trong SQL với hàm tính toán trong bảng tính."
prerequisites:
  - "Ôn tập Module 4: công thức bảng tính, bảng tổng hợp và thuật ngữ"
assessment: true
---

# Tính toán trong SQL: toán tử số học, bí danh, modulo và hàm tổng hợp

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn tính toán trực tiếp trong truy vấn SQL bằng toán tử, bí danh và hàm tổng hợp. Bạn sẽ biết cách diễn giải kết quả và chọn cú pháp phù hợp với hệ cơ sở dữ liệu.

## 1. Tổng quan

Nhà phân tích thường cần tính tổng tiền, số lượng, tỷ lệ hoặc giá trị trung bình từ dữ liệu. Bảng tính làm được việc đó bằng công thức, còn SQL cho phép đưa phép tính vào câu truy vấn để dữ liệu được xử lý ngay khi truy xuất. Bài này mở đầu Module 5, sau phần tính toán trong bảng tính và bảng tổng hợp. Trọng tâm là biểu thức số học, cách đặt tên cột kết quả và hai hàm tổng hợp phổ biến là SUM, AVG.

## 2. Mục tiêu học tập

- [ ] Liệt kê và vận dụng các toán tử số học cơ bản trong câu lệnh SELECT.
- [ ] Giải thích cách dùng FROM và AS để chọn dữ liệu, xác định bảng và đặt bí danh.
- [ ] Tính phần dư bằng modulo và nhận biết khác biệt cú pháp giữa các hệ SQL.
- [ ] So sánh SUM, AVG trong SQL với hàm tính toán trong bảng tính.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập Module 4: công thức bảng tính, bảng tổng hợp và thuật ngữ](../04-tinh-toan-trong-bang-tinh-va-bang-tong-hop/06-on-tap-module-4.md). Hai ý cần nhớ: một bảng gồm các cột và hàng; một công thức kết hợp giá trị hoặc cột để tạo kết quả. SQL là ngôn ngữ truy vấn cơ sở dữ liệu, trong đó SELECT xác định dữ liệu cần trả về và FROM chỉ bảng chứa dữ liệu.

## 4. Thử đoán trước

1. Nếu giá bán và số lượng nằm ở hai cột, bạn sẽ viết phép tính doanh thu cho mỗi hàng như thế nào?
2. Phép tính 10 chia 3 có phần dư bằng bao nhiêu?
3. SUM và AVG khác phép nhân hai cột ở điểm nào?

## 5. Kiến thức cốt lõi

### 5.1. SELECT và FROM xác định dữ liệu

**SELECT** (chọn) nêu cột hoặc biểu thức cần hiển thị. **FROM** (từ) nêu bảng mà truy vấn đọc dữ liệu. Chẳng hạn, truy vấn sau trả về hai cột từ bảng sales_data:

```sql
SELECT column_A, column_B
FROM sales_data;
```

Tên cột phải phù hợp với cấu trúc bảng thực tế. SELECT không tự tạo hay sửa dữ liệu nguồn; nó tạo kết quả truy vấn.

### 5.2. Toán tử số học

**Arithmetic operators** (toán tử số học) thực hiện các phép tính cơ bản. Trong SQL, dấu nhân là dấu sao `*`, không phải chữ x.

| Phép tính | Toán tử | Ví dụ |
|---|---:|---:|
| Cộng | `+` | `price + tax` |
| Trừ | `-` | `revenue - cost` |
| Nhân | `*` | `price * quantity` |
| Chia | `/` | `distance / time` |

Có thể đặt biểu thức giữa các cột. Ví dụ minh họa: nếu bảng lưu số tiền trước thuế và tiền thuế riêng, `column_A + column_B` tính tổng của hai giá trị trên từng hàng.

### 5.3. Bí danh cho cột kết quả

**Alias** (bí danh) là tên thay thế giúp cột kết quả dễ đọc. Từ khóa **AS** (đặt tên là) đặt bí danh sau biểu thức:

```sql
SELECT (column_A + column_B) AS total_column
FROM table_name;
```

Bí danh không đổi tên cột gốc trong bảng. Nó chỉ đặt nhãn cho kết quả truy vấn, hữu ích khi biểu thức dài hoặc tên mặc định khó hiểu.

### 5.4. Kết hợp nhiều toán tử và ngoặc

Một biểu thức có thể kết hợp nhiều toán tử. Dấu ngoặc làm rõ phần cần tính trước và giúp người đọc kiểm tra logic:

```sql
SELECT (column_A + column_B) * column_C AS result_column
FROM table_name;
```

Ở đây, tổng của A và B được nhân với C. Nếu bỏ ngoặc, thứ tự ưu tiên toán tử có thể khiến kết quả khác với ý định. Khi biểu thức có nhiều bước, dùng ngoặc để ghi rõ cách nhóm phép tính.

### 5.5. Modulo lấy phần dư

**Modulo** (phép chia lấy dư) trả về phần còn lại sau phép chia số nguyên. Ví dụ, 10 chia 3 được 3 và dư 1, nên 10 modulo 3 bằng 1. Dấu `%` thường được dùng trong nhiều hệ SQL:

```sql
SELECT column_A % column_B AS remainder
FROM table_name;
```

Cú pháp phụ thuộc hệ quản trị cơ sở dữ liệu. BigQuery dùng hàm `MOD(a, b)`, ví dụ `MOD(10, 3)`; vì vậy cần tra cú pháp của nền tảng đang dùng thay vì giả định dấu phần trăm được hỗ trợ ở mọi nơi.

### 5.6. Hàm tổng hợp SUM và AVG

**Aggregate functions** (hàm tổng hợp) tính trên nhiều giá trị, thường là nhiều hàng, rồi trả về một giá trị tổng hợp. **SUM** cộng các giá trị; **AVG** tính trung bình cộng:

```sql
SELECT
  SUM(sales_amount) AS total_sales,
  AVG(sales_amount) AS average_sales
FROM sales_data;
```

Truy vấn này trả tổng và trung bình của cột sales_amount trong tập hàng được truy vấn. Khác với phép nhân hai cột tạo kết quả riêng cho từng hàng, hàm tổng hợp gom nhiều hàng vào kết quả tóm tắt.

## 6. Giải thích chi tiết

### SQL tính ở đâu?

Khi biểu thức như `price * quantity` xuất hiện trong SELECT, hệ cơ sở dữ liệu thực hiện phép tính trên các giá trị cột của từng hàng được truy vấn. Đây là cách kết hợp truy vấn và tính toán: chọn đúng bảng bằng FROM, chỉ định biểu thức bằng SELECT, rồi đặt nhãn kết quả để có đầu ra dễ hiểu. Việc tính trong truy vấn thường làm quy trình gọn hơn vì không cần xuất dữ liệu rồi tạo thêm cột công thức trong bảng tính.

### Phép tính theo hàng và phép tính tổng hợp

Biểu thức số học thông thường thường tạo một kết quả cho mỗi hàng. Nếu mỗi hàng là một sản phẩm bán ra, `price * quantity` tạo doanh thu từng sản phẩm. SUM và AVG lại hoạt động trên tập giá trị của nhiều hàng và thu về một giá trị tổng hợp. Có thể dùng bí danh cho cả hai loại kết quả.

Trong bảng tính, hàm tính toán có thể được áp dụng cho một ô, hoặc cho một vùng ô được chỉ định. Không nên khái quát rằng mọi hàm bảng tính chỉ tính trên một ô: SUM trong bảng tính cũng có thể cộng cả vùng. Điểm cần phân biệt ở đây là cách SQL tổng hợp các hàng của tập kết quả và cách công thức bảng tính tham chiếu ô/vùng.

> [!TIP] Đọc biểu thức
> Đọc lần lượt từ tên cột đến toán tử, rồi kiểm tra ngoặc và bí danh. Tự diễn đạt bằng lời giúp phát hiện biểu thức đang tính mỗi hàng hay đang tóm tắt nhiều hàng.

> [!WARNING] Chia cho không
> Phép chia có mẫu số bằng 0 có thể gây lỗi hoặc giá trị đặc biệt tùy hệ cơ sở dữ liệu. Trước khi chạy phép chia trên dữ liệu thực tế, hãy kiểm tra mẫu số; bài tiếp theo sẽ đi sâu vào cách tránh chia cho 0.

> [!NOTE] Kiểu dữ liệu
> Các cột đem tính cần có kiểu dữ liệu phù hợp. Nếu giá hoặc số lượng đang được lưu dưới dạng văn bản, hãy xử lý kiểu dữ liệu trước khi kỳ vọng phép toán số học cho kết quả đúng.

## 7. Ví dụ minh họa

Giả sử bảng sales_table có các cột product_name, price và quantity. Mục tiêu là xem tên sản phẩm, giá, số lượng và doanh thu từng dòng.

Bước 1: Chọn các trường cần hiển thị trong SELECT: tên sản phẩm, giá và số lượng.

Bước 2: Viết biểu thức nhân giá với số lượng. Đây là phép tính theo từng hàng, không phải tổng doanh thu toàn bảng.

Bước 3: Dùng AS total_sales để đặt tên dễ hiểu cho kết quả.

Bước 4: Chỉ định bảng bằng FROM.

```sql
SELECT
  product_name,
  price,
  quantity,
  price * quantity AS total_sales
FROM sales_table;
```

Nếu một dòng có giá 5 và số lượng 4, biểu thức cho ra 20 ở cột total_sales của dòng đó. Đây là số minh họa để giải thích phép tính, không phải kết quả từ một bộ dữ liệu được cung cấp. Nếu muốn biết tổng doanh thu của mọi dòng, có thể áp dụng SUM lên biểu thức nhân; cách nhóm dữ liệu và sắp xếp sẽ được khai triển trong bài tiếp theo.

## 8. Thực hành

Giả sử bảng inventory có các cột item_name, unit_price, units và discount. Hãy viết truy vấn trả về tên mặt hàng, giá, số lượng, giá trị trước giảm giá là giá nhân số lượng, và phần dư khi số lượng chia cho 3. Đặt bí danh lần lượt là gross_value và remainder_after_groups. Viết thêm một truy vấn tính tổng và trung bình unit_price.

- [ ] Chọn đúng các cột trong SELECT.
- [ ] Dùng phép nhân cho giá trị từng dòng.
- [ ] Đặt bí danh bằng AS.
- [ ] Dùng cú pháp modulo phù hợp với hệ SQL.
- [ ] Dùng SUM và AVG để tóm tắt unit_price.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Truy vấn theo từng dòng, với cú pháp modulo dùng dấu phần trăm ở các hệ hỗ trợ:

```sql
SELECT
  item_name,
  unit_price,
  units,
  unit_price * units AS gross_value,
  units % 3 AS remainder_after_groups
FROM inventory;
```

Trong BigQuery, thay biểu thức modulo bằng `MOD(units, 3)`. Truy vấn tổng hợp:

```sql
SELECT
  SUM(unit_price) AS total_unit_price,
  AVG(unit_price) AS average_unit_price
FROM inventory;
```

Truy vấn đầu giữ từng hàng và thêm phép tính; truy vấn thứ hai tổng hợp các hàng để trả về một dòng kết quả.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bí danh với đổi tên cột gốc** — AS chỉ đặt nhãn cho cột trong kết quả truy vấn, không sửa cấu trúc bảng nguồn.
- **Nhầm phép tính theo hàng với hàm tổng hợp** — phép nhân hai cột tạo kết quả theo hàng; SUM hoặc AVG thường gom giá trị của nhiều hàng.
- **Nhầm modulo với phép chia thông thường** — phép chia cho thương; modulo cho phần dư.
- **Nhầm cú pháp modulo giữa các hệ SQL** — dấu `%` phổ biến nhưng BigQuery dùng MOD(a, b); hãy theo cú pháp nền tảng.

## 10. Giải thích bằng lời của bạn

1. SELECT và FROM phối hợp với nhau như thế nào để lấy dữ liệu?
2. Hãy giải thích bằng lời một biểu thức nhân hai cột và nêu ý nghĩa bí danh của nó.
3. Khi nào bạn dùng SUM hoặc AVG thay vì phép toán số học theo hàng?
4. Modulo có nghĩa gì, và vì sao cú pháp của nó có thể khác nhau giữa các hệ SQL?

## 11. Câu hỏi ôn tập

### Câu 1

Bạn cần cộng cột subtotal và cột tax trong kết quả truy vấn. Toán tử nào phù hợp?

A. `+`  
B. `%`  
C. `*`  
D. `/`  

**Đáp án:** A. **Giải thích:** Dấu cộng tính tổng hai giá trị; phần trăm là modulo, dấu sao là nhân, dấu gạch chéo là chia.

### Câu 2

Trong truy vấn SQL, FROM sales_data có vai trò gì?

A. Tính trung bình cột trong bảng  
B. Xác định bảng chứa dữ liệu được truy vấn  
C. Đặt bí danh cho kết quả  
D. Chọn thứ tự sắp xếp  

**Đáp án:** B. **Giải thích:** FROM chỉ nguồn bảng. Tính trung bình cần AVG, đặt bí danh dùng AS, còn sắp xếp thường dùng ORDER BY.

### Câu 3

Trong các hệ dùng dấu phần trăm làm modulo, kết quả của 10 % 3 là gì?

A. 3  
B. 10  
C. 1  
D. 0  

**Đáp án:** C. **Giải thích:** 10 chia 3 được 3 và dư 1; modulo trả phần dư.

### Câu 4

Bạn muốn có tổng giá trị của nhiều hàng trong cột sales_amount. (Chọn một.)

A. `sales_amount * sales_amount`  
B. `AVG(sales_amount)`  
C. `sales_amount % 2`  
D. `SUM(sales_amount)`  

**Đáp án:** D. **Giải thích:** SUM cộng các giá trị trên tập hàng; AVG tính trung bình, còn các biểu thức khác không tạo tổng cột.

### Câu 5

Chọn tất cả phát biểu đúng về truy vấn `SELECT price * quantity AS total_sales FROM sales_table;` (chọn nhiều).

A. Biểu thức nhân tính kết quả theo từng hàng.  
B. AS đổi vĩnh viễn tên cột price trong bảng.  
C. FROM xác định bảng được đọc.  
D. total_sales là bí danh của cột kết quả.  

**Đáp án:** A, C, D. **Giải thích:** Phép nhân tạo giá trị theo từng hàng; FROM chỉ bảng; total_sales là tên kết quả. AS không đổi cấu trúc hay tên cột gốc.

### Câu 6

Đúng hay sai: SUM và AVG trong SQL là hàm tổng hợp, thường áp dụng trên nhiều hàng để trả về giá trị tóm tắt.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** SUM và AVG tổng hợp một tập giá trị thành kết quả tổng hoặc trung bình.

### Câu 7

Viết một truy vấn lấy price, quantity và giá trị price nhân quantity từ bảng sales_table; đặt bí danh cho phép tính là total_sales.

**Đáp án:** Một truy vấn có thể chọn hai cột và tính tích theo từng hàng, đặt tên kết quả bằng AS:
```sql
SELECT price, quantity, price * quantity AS total_sales
FROM sales_table;
```

## 12. Tóm tắt kiến thức

- SELECT chọn cột hoặc biểu thức; FROM xác định bảng dữ liệu.
- Các toán tử `+`, `-`, `*`, `/` lần lượt cộng, trừ, nhân và chia.
- Dấu ngoặc giúp thể hiện rõ thứ tự thực hiện; AS đặt bí danh cho kết quả.
- Modulo trả phần dư; nhiều hệ dùng `%`, còn BigQuery dùng MOD(a, b).
- SUM và AVG tổng hợp giá trị trên nhiều hàng; biểu thức như price nhân quantity thường tạo kết quả theo từng hàng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ví dụ túi bơ, tránh chia cho 0, đặt tên cột, GROUP BY và ORDER BY](./02-vi-du-tui-bo-chia-cho-khong-dat-ten-cot-group-by-order-by.md) để xem các phép tính được áp dụng trong tình huống cụ thể và cách nhóm, sắp xếp kết quả.
