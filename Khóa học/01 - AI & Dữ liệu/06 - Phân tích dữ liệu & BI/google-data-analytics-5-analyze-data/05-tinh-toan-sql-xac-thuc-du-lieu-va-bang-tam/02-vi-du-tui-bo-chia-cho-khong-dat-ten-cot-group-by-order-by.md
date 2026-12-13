---
id: "gda-analyze--33"
title: "Ví dụ túi bơ, tránh chia cho 0, đặt tên cột, GROUP BY và ORDER BY"
description: "Bạn sẽ viết truy vấn tính toán túi bơ an toàn, nhóm chuyến đi theo năm và sắp xếp kết quả để kiểm tra dữ liệu."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "group-by"]
objectives:
  - "Vận dụng phép cộng và phép chia để tính tổng, tỷ lệ túi bơ trong SQL."
  - "Giải thích cách lọc mẫu số bằng 0 và nêu cách dùng SAFE_DIVIDE khi hệ quản trị hỗ trợ."
  - "Phân biệt GROUP BY với ORDER BY khi tổng hợp và trình bày kết quả."
  - "Viết truy vấn đếm số chuyến đi theo năm và sắp xếp năm giảm dần."
prerequisites:
  - "Tính toán trong SQL: toán tử số học, bí danh, modulo và hàm tổng hợp"
assessment: true
---

# Ví dụ túi bơ, tránh chia cho 0, đặt tên cột, GROUP BY và ORDER BY
> [!SUMMARY] Tóm tắt nhanh
> Bài này áp dụng phép tính SQL để kiểm tra số túi bơ và tính tỷ lệ an toàn, sau đó dùng GROUP BY để tổng hợp chuyến đi theo năm và ORDER BY để sắp xếp kết quả. Hai lệnh có vai trò khác nhau: một lệnh tạo nhóm, lệnh kia quyết định thứ tự hiển thị.

## 1. Tổng quan
Ở bài trước, bạn đã gặp toán tử số học, bí danh và hàm tổng hợp trong SQL. Bài này đưa các ý đó vào hai tình huống: đối chiếu các loại túi bơ với tổng được ghi nhận, và đếm chuyến xe đạp theo năm. Trong dữ liệu thực tế, phép chia có thể gặp mẫu số bằng không, còn kết quả truy vấn có thể khó đọc nếu cột mới không có tên rõ ràng. GROUP BY và ORDER BY giúp chuyển dữ liệu chi tiết thành kết quả tổng hợp có trật tự.

## 2. Mục tiêu học tập
- [ ] Vận dụng phép cộng và phép chia để tính tổng, tỷ lệ túi bơ trong SQL.
- [ ] Giải thích cách lọc mẫu số bằng 0 và nêu cách dùng SAFE_DIVIDE khi hệ quản trị hỗ trợ.
- [ ] Phân biệt GROUP BY với ORDER BY khi tổng hợp và trình bày kết quả.
- [ ] Viết truy vấn đếm số chuyến đi theo năm và sắp xếp năm giảm dần.

## 3. Kiến thức cần chuẩn bị
Bạn nên biết phép tính số học, bí danh cột và hàm tổng hợp như SUM, COUNT từ [Tính toán trong SQL: toán tử số học, bí danh, modulo và hàm tổng hợp](./01-toan-tu-so-hoc-va-ham-tong-hop-trong-sql.md). Hãy nhớ rằng SELECT chọn cột hoặc biểu thức cần xem, WHERE lọc dòng trước khi tổng hợp, còn COUNT(*) đếm số dòng phù hợp.

## 4. Thử đoán trước
1. Nếu tổng số túi bằng 0, điều gì có thể xảy ra khi tính phần trăm túi nhỏ?
2. Nếu muốn mỗi dòng kết quả đại diện cho một năm, lệnh nào tạo ra các nhóm?
3. GROUP BY year có tự sắp xếp các năm từ mới đến cũ không?

## 5. Kiến thức cốt lõi

### 5.1. Tính tổng túi bơ để đối chiếu
Bảng `avocado_data.avocado_prices` có các cột ngày, vùng, số túi nhỏ, lớn, rất lớn và tổng số túi. Ta có thể cộng ba nhóm để tạo tổng tính lại, đặt bí danh `Total_Bags_Calc`, rồi so với `Total_Bags` đã có. Mục đích là kiểm tra sự khớp nhau giữa giá trị chi tiết và giá trị tổng.

```sql
SELECT
  date,
  region,
  Small_Bags,
  Large_Bags,
  XLarge_Bags,
  Total_Bags,
  (Small_Bags + Large_Bags + XLarge_Bags) AS Total_Bags_Calc
FROM avocado_data.avocado_prices;
```

Nếu tổng tính lại khác tổng có sẵn, đó là tín hiệu cần điều tra. Chênh lệch không tự động chứng minh dữ liệu sai: có thể có giá trị thiếu, quy tắc tính khác nhau hoặc sai số nhập liệu. Truy vấn giúp khoanh vùng ngày và khu vực cần xem xét.

### 5.2. Tính tỷ lệ và bảo vệ phép chia
Để tính tỷ lệ phần trăm túi nhỏ, chia `Small_Bags` cho `Total_Bags` rồi nhân 100. Điều kiện `WHERE Total_Bags > 0` loại những dòng có mẫu số bằng không trước khi thực hiện phép tính.

```sql
SELECT
  date,
  region,
  Total_Bags,
  Small_Bags,
  (Small_Bags / Total_Bags) * 100 AS Small_Bags_Percent
FROM avocado_data.avocado_prices
WHERE Total_Bags > 0;
```

Một số hệ quản trị hỗ trợ hàm `SAFE_DIVIDE`; hàm này trả về NULL nếu phép chia không hợp lệ do mẫu số bằng 0 thay vì gây lỗi. Cú pháp thường dùng trong BigQuery là `SAFE_DIVIDE(Small_Bags, Total_Bags) * 100`. Chọn lọc bằng WHERE hay dùng hàm an toàn tùy mục tiêu: WHERE bỏ dòng không thể tính; SAFE_DIVIDE giữ dòng và biểu thị kết quả không xác định bằng NULL.

### 5.3. Đặt tên cột dễ đọc
Tên cột dùng dấu gạch dưới `_` thay vì khoảng trắng để tránh phải xử lý tên định danh phức tạp và giữ cách viết nhất quán. Ví dụ `small_bags` dễ dùng trong truy vấn hơn `Small Bags`; `total_bags_calc` mô tả rõ cột tổng được tính lại. Trong SQL, có thể dùng bí danh sau AS để đặt tên kết quả biểu thức.

### 5.4. Nhóm dòng bằng GROUP BY
**GROUP BY** (gom nhóm) đưa các dòng có cùng giá trị ở cột được chọn vào cùng một nhóm để tính tổng hợp. Ví dụ `GROUP BY year` tạo một nhóm cho mỗi năm. Khi chọn cột thông thường cùng với COUNT hoặc SUM, cột đó thường phải xuất hiện trong GROUP BY, trừ khi nó được bao bởi một phép tổng hợp.

Ví dụ cơ bản đếm dòng trong bảng `trips` theo cột năm:

```sql
SELECT year, COUNT(*)
FROM trips
GROUP BY year;
```

### 5.5. Sắp xếp bằng ORDER BY
**ORDER BY** (sắp xếp kết quả) điều khiển thứ tự các dòng trả về. Mặc định là tăng dần; thêm `DESC` để giảm dần. ORDER BY không gom nhóm và GROUP BY không đảm bảo thứ tự hiển thị.

| Lệnh | Tác dụng | Ví dụ |
|---|---|---|
| GROUP BY | Tạo nhóm để tính tổng hợp | `GROUP BY year` |
| ORDER BY | Sắp xếp các dòng kết quả | `ORDER BY year DESC` |

### 5.6. Trình tự trong truy vấn tổng hợp
Một truy vấn SELECT cơ bản thường đặt GROUP BY sau FROM và ORDER BY sau GROUP BY. Với dữ liệu chuyến đi, chỉ cần lấy năm từ `start_time`, đếm dòng theo năm, rồi sắp xếp giảm dần.

```mermaid
flowchart LR
A["Chọn năm từ start_time"] --> B["Nhóm các chuyến theo năm"]
B --> C["Đếm chuyến trong mỗi nhóm"]
C --> D["Sắp xếp năm giảm dần"]
```

## 6. Giải thích chi tiết

### Từ dòng chi tiết đến phép kiểm tra
Truy vấn túi bơ chưa gom các dòng: mỗi dòng vẫn đại diện cho ngày và khu vực như bảng gốc. Biểu thức cộng tạo thêm một giá trị trên từng dòng. Đặt cạnh `Total_Bags` giúp so sánh trực tiếp, thuận tiện phát hiện các trường hợp tổng không khớp.

### Tại sao phải xử lý mẫu số bằng không?
Phép chia cho 0 không tạo ra tỷ lệ có nghĩa. Một số hệ báo lỗi khiến cả truy vấn thất bại; hệ khác có thể có hành vi riêng. Lọc `Total_Bags > 0` bảo đảm chỉ tính trên mẫu số dương. Cần phân biệt tỷ lệ 0% với không thể tính: nếu tổng là 0 thì phần trăm không nên tự gán thành 0, vì không có cơ sở để suy ra tỷ lệ.

> [!TIP] Chọn cách xử lý
> Dùng WHERE nếu muốn báo cáo chỉ gồm những dòng có thể tính tỷ lệ. Dùng SAFE_DIVIDE nếu muốn giữ nguyên dòng và đánh dấu tỷ lệ không tính được bằng NULL.

### Vì sao phải nhóm theo năm?
Bảng chuyến đi thường có một dòng cho mỗi chuyến và `start_time` chứa thời điểm bắt đầu. Muốn đếm mỗi năm, cần rút năm từ thời điểm rồi gom các dòng có cùng năm. Một số hệ dùng `YEAR(start_time)`; cú pháp này xuất hiện trong ví dụ dưới đây. BigQuery dùng `EXTRACT(YEAR FROM start_time)`. Cú pháp lấy năm khác nhau giữa các hệ quản trị, nên kiểm tra tài liệu của môi trường đang dùng.

```sql
SELECT YEAR(start_time) AS year, COUNT(*)
FROM trips
GROUP BY YEAR(start_time)
ORDER BY year DESC;
```

Trong một SELECT có cột năm được tính từ biểu thức, GROUP BY cần nhóm theo biểu thức năm (hoặc bí danh nếu hệ hỗ trợ cách đó). `COUNT(*)` đếm các chuyến trong từng nhóm. Vì dữ liệu thô có thể chưa được sắp xếp theo ngày hay năm, ORDER BY year DESC làm kết quả dễ đọc từ năm gần nhất đến xa hơn.

> [!WARNING] Đừng đoán cú pháp
> `YEAR()` không phải cú pháp đồng nhất trên mọi hệ quản trị. Nếu truy vấn báo lỗi, hãy kiểm tra cú pháp trích xuất năm của hệ đang dùng; trong BigQuery, viết `EXTRACT(YEAR FROM start_time)`.

### Thứ tự xử lý và thứ tự hiển thị
GROUP BY là bước cần có để tổng hợp các dòng theo tiêu chí. ORDER BY chỉ định thứ tự kết quả trả về sau khi các nhóm đã được tính. Nếu bỏ ORDER BY, bạn không nên dựa vào thứ tự xuất hiện của năm; cơ sở dữ liệu không cam kết kết quả luôn được hiển thị theo một thứ tự cụ thể.

## 7. Ví dụ minh họa
Một nhóm phân tích muốn kiểm tra tổng túi bơ theo từng ngày và khu vực, rồi tính tỷ trọng túi nhỏ.

**Bước 1: Tính lại tổng.** Truy vấn chọn `Small_Bags`, `Large_Bags`, `XLarge_Bags` và cộng chúng thành `Total_Bags_Calc`. Giữ `Total_Bags` bên cạnh để so sánh. Nếu hai giá trị khác nhau, ghi nhận dòng đó để kiểm tra nguồn dữ liệu hoặc quy tắc tổng hợp.

**Bước 2: Tính tỷ lệ trên các dòng hợp lệ.** Dùng `WHERE Total_Bags > 0` trước phép chia. Biểu thức `(Small_Bags / Total_Bags) * 100` cho kết quả phần trăm. Đặt tên `Small_Bags_Percent` để người đọc biết đơn vị biểu đạt là phần trăm.

**Bước 3: Tóm tắt chuyến xe đạp theo năm.** Dữ liệu `trips` có nhiều trường nhưng mục tiêu chỉ cần `start_time`. Trích năm từ thời điểm, dùng COUNT(*) để đếm chuyến từng năm và GROUP BY theo năm. Cuối cùng thêm `ORDER BY year DESC` để năm mới nhất đứng trước. Đây là cách tổ chức lại kết quả; dữ liệu gốc không nhất thiết phải được sắp xếp trước.

## 8. Thực hành
Bảng `trips` có một dòng cho mỗi chuyến và cột `start_time`. Hãy viết truy vấn đếm chuyến theo năm, gán tên cột năm là `year` và sắp xếp năm từ mới đến cũ. Dùng `YEAR(start_time)` cho hệ có hàm YEAR.

- [ ] Chọn năm trích từ `start_time` và đặt bí danh `year`.
- [ ] Đếm dòng bằng `COUNT(*)`.
- [ ] Gom nhóm theo biểu thức năm.
- [ ] Sắp xếp theo `year` giảm dần.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```sql
SELECT YEAR(start_time) AS year, COUNT(*)
FROM trips
GROUP BY YEAR(start_time)
ORDER BY year DESC;
```

SELECT tạo cột năm và số chuyến. GROUP BY gom chuyến cùng năm; ORDER BY year DESC sắp xếp kết quả giảm dần. Với BigQuery, thay `YEAR(start_time)` bằng `EXTRACT(YEAR FROM start_time)` trong SELECT và GROUP BY.

</details>

## 9. Những lỗi thường gặp
- **Nhầm GROUP BY với ORDER BY** — GROUP BY gom các dòng để tính tổng hợp; ORDER BY sắp xếp những dòng kết quả đã tạo.
- **Nhầm dữ liệu chưa sắp xếp với truy vấn không dùng được** — truy vấn vẫn tổng hợp được; ORDER BY chỉ cần khi muốn kết quả có thứ tự xác định.
- **Nhầm mẫu số bằng không với tỷ lệ 0%** — tỷ lệ khi không có tổng là không xác định; lọc dòng hoặc để SAFE_DIVIDE trả NULL.
- **Nhầm bí danh với tên cột gốc** — `Total_Bags_Calc` là tên kết quả biểu thức, còn `Total_Bags` là trường có sẵn trong bảng.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích vì sao tổng túi tính lại hữu ích khi đặt cạnh Total_Bags.
2. Hãy mô tả sự khác nhau giữa lọc mẫu số bằng WHERE và dùng SAFE_DIVIDE.
3. Hãy giải thích GROUP BY year tạo ra loại kết quả nào.
4. Hãy mô tả tác dụng của ORDER BY year DESC và điều sẽ thay đổi nếu bỏ DESC.

## 11. Câu hỏi ôn tập

### Câu 1
Muốn tính tổng số túi bơ từ ba cột loại túi, biểu thức nào phù hợp?

A. `Small_Bags + Large_Bags + XLarge_Bags`  
B. `Small_Bags / Large_Bags / XLarge_Bags`  
C. `COUNT(Small_Bags, Large_Bags, XLarge_Bags)`  
D. `Small_Bags - Large_Bags - XLarge_Bags`  

**Đáp án:** A. **Giải thích:** Cộng ba loại túi cho tổng tính lại. Chia hoặc trừ không biểu đạt tổng; COUNT cũng không cộng giá trị trong các cột.

### Câu 2
Trong truy vấn tính `(Small_Bags / Total_Bags) * 100`, điều kiện nào loại bỏ dòng có mẫu số bằng không?

A. `ORDER BY Total_Bags`  
B. `WHERE Total_Bags > 0`  
C. `GROUP BY Total_Bags`  
D. `SELECT Total_Bags = 0`  

**Đáp án:** B. **Giải thích:** WHERE lọc các dòng có tổng lớn hơn 0 trước khi tính tỷ lệ. Các lựa chọn còn lại không lọc mẫu số theo yêu cầu.

### Câu 3
Trong một hệ hỗ trợ SAFE_DIVIDE, hàm thường trả về gì khi mẫu số bằng 0?

A. Luôn trả về 0  
B. Xóa bảng kết quả  
C. Trả về NULL thay vì lỗi chia cho 0  
D. Sắp xếp kết quả tăng dần  

**Đáp án:** C. **Giải thích:** SAFE_DIVIDE biểu thị phép chia không hợp lệ bằng NULL. Hàm không tự đổi kết quả thành 0, xóa dữ liệu hay sắp xếp dòng.

### Câu 4
Muốn tạo một nhóm kết quả cho mỗi năm trước khi đếm số chuyến, cần dùng lệnh nào?

A. `ORDER BY year`  
B. `WHERE year`  
C. `SELECT year`  
D. `GROUP BY year`  

**Đáp án:** D. **Giải thích:** GROUP BY gom các dòng cùng năm để hàm COUNT tính trên từng nhóm. ORDER BY chỉ sắp xếp, SELECT chọn cột, WHERE lọc.

### Câu 5
Cần làm gì để kết quả truy vấn được sắp xếp từ năm mới đến năm cũ? (chọn một)

A. `GROUP BY year DESC`  
B. `ORDER BY year DESC`  
C. `ORDER BY year`  
D. `COUNT(year DESC)`  

**Đáp án:** B. **Giải thích:** ORDER BY chỉ định sắp xếp và DESC đảo sang thứ tự giảm dần. GROUP BY không điều khiển thứ tự hiển thị; ORDER BY mặc định tăng dần.

### Câu 6
Chọn các phát biểu đúng về truy vấn đếm chuyến theo năm. (chọn nhiều)

A. `COUNT(*)` có thể đếm số dòng chuyến trong mỗi nhóm năm.  
B. GROUP BY bảo đảm nhóm năm được trả về theo thứ tự giảm dần.  
C. `YEAR(start_time)` là cú pháp có trong một số hệ quản trị.  
D. BigQuery có thể trích năm bằng `EXTRACT(YEAR FROM start_time)`.  

**Đáp án:** A, C, D. **Giải thích:** COUNT(*) đếm dòng trong từng nhóm; YEAR() dùng ở một số hệ; BigQuery hỗ trợ EXTRACT. GROUP BY không tự đảm bảo thứ tự giảm dần.

### Câu 7
ORDER BY có tác dụng gom các dòng cùng năm thành một dòng tổng hợp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Sai. GROUP BY mới gom các dòng cùng năm; ORDER BY sắp xếp các dòng kết quả.

### Câu 8
Hãy nêu cách viết truy vấn tổng quát để đếm số chuyến xe đạp theo năm và cho biết vì sao cần ORDER BY khi muốn năm mới nhất xuất hiện trước.

**Đáp án:** Có thể chọn `YEAR(start_time)` cùng `COUNT(*)`, nhóm theo năm và dùng `ORDER BY year DESC`. GROUP BY tạo số chuyến cho từng năm; ORDER BY year DESC bảo đảm thứ tự hiển thị từ năm mới đến năm cũ.

## 12. Tóm tắt kiến thức
- Cộng Small_Bags, Large_Bags và XLarge_Bags để tạo Total_Bags_Calc, rồi so sánh với Total_Bags.
- Tỷ lệ túi nhỏ bằng Small_Bags chia Total_Bags nhân 100; loại mẫu số bằng 0 bằng WHERE hoặc xử lý bằng SAFE_DIVIDE nếu hệ hỗ trợ.
- Tên cột có dấu gạch dưới dễ đọc và thuận tiện khi dùng trong SQL.
- GROUP BY gom các dòng cùng tiêu chí để tính COUNT, SUM hoặc phép tổng hợp khác.
- ORDER BY sắp xếp kết quả; mặc định tăng dần, còn DESC là giảm dần.
- Cú pháp lấy năm phụ thuộc hệ quản trị: YEAR() ở một số hệ, EXTRACT trong BigQuery.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Quy trình xác thực dữ liệu: mục tiêu, lợi ích và ví dụ kiểm tra](./03-quy-trinh-xac-thuc-du-lieu.md) để tìm hiểu cách xác nhận dữ liệu đáng tin cậy trước khi phân tích.
