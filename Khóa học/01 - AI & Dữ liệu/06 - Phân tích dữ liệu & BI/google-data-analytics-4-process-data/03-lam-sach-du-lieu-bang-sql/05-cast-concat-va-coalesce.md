---
id: "gda-process--22"
title: "Biến đổi dữ liệu bằng SQL: CAST, CONCAT và COALESCE"
description: "Sau bài này, bạn có thể chuyển kiểu dữ liệu, nối các chuỗi và chọn giá trị dự phòng để chuẩn bị dữ liệu cho phân tích."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "lam-sach-du-lieu"]
objectives:
  - "Giải thích mục đích và giới hạn của CAST khi chuyển kiểu dữ liệu."
  - "Vận dụng CAST để sắp xếp giá trị số đang được lưu dưới dạng văn bản."
  - "Dùng CONCAT để nối trường và COALESCE để chọn giá trị không NULL đầu tiên."
  - "Phân biệt NULL với chuỗi rỗng và kiểm tra kết quả biến đổi."
prerequisites:
  - "Làm sạch bằng SQL: DISTINCT, LENGTH, TRIM và SUBSTRING"
assessment: true
---

# Biến đổi dữ liệu bằng SQL: CAST, CONCAT và COALESCE

> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách đổi kiểu dữ liệu, ghép các chuỗi và xử lý giá trị thiếu bằng CAST, CONCAT và COALESCE. Dùng đúng các hàm giúp sắp xếp, đối chiếu và phân tích dữ liệu đáng tin cậy hơn.

## 1. Tổng quan

Trong Module 3, bạn đã làm quen với truy vấn SQL và một số hàm làm sạch văn bản. Bước tiếp theo là biến đổi kiểu dữ liệu và kết hợp các trường để dữ liệu phù hợp với mục đích phân tích. Một cột có thể trông như con số nhưng đang được lưu dưới dạng văn bản; hai cột có thể cần ghép thành một mã; một trường thiếu có thể cần dùng giá trị dự phòng. Bài này tập trung vào CAST, CONCAT và COALESCE, đồng thời nhắc bạn kiểm tra kết quả thay vì chỉ tin rằng câu lệnh đã chạy.

## 2. Mục tiêu học tập

- [ ] Giải thích mục đích và giới hạn của CAST khi chuyển kiểu dữ liệu.
- [ ] Vận dụng CAST để sắp xếp giá trị số đang được lưu dưới dạng văn bản.
- [ ] Dùng CONCAT để nối trường và COALESCE để chọn giá trị không NULL đầu tiên.
- [ ] Phân biệt NULL với chuỗi rỗng và kiểm tra kết quả biến đổi.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết cách chọn cột bằng `SELECT`, đọc dữ liệu từ bảng bằng `FROM` và sắp xếp bằng `ORDER BY`. Bài trước, [Làm sạch bằng SQL: DISTINCT, LENGTH, TRIM và SUBSTRING](./04-distinct-length-trim-va-substring.md), giới thiệu các thao tác kiểm tra và xử lý chuỗi. Hãy nhớ rằng kiểu dữ liệu của một cột quyết định các phép so sánh và tính toán SQL thực hiện; `NULL` biểu thị giá trị chưa có hoặc chưa biết, không phải số 0 hay văn bản rỗng.

## 4. Thử đoán trước

1. Vì sao sắp xếp `"89.85"` và `"799.99"` theo văn bản có thể khác sắp xếp theo số?
2. Nếu ghép mã sản phẩm `C123` với màu `Blue`, chuỗi nào được tạo ra?
3. Khi `product` là `NULL` nhưng `product_code` có giá trị, COALESCE trả về gì?

## 5. Kiến thức cốt lõi

### 5.1. Chuyển kiểu với CAST

**CAST** (ép kiểu) chuyển một giá trị từ kiểu dữ liệu này sang kiểu khác. Hàm này hữu ích khi dữ liệu mới nhập không khớp với kiểu cột dự kiến, chẳng hạn giá tiền được nhận diện là chuỗi thay vì số. Kiểu dữ liệu không đồng nhất thường xuất hiện khi kết hợp dữ liệu từ nhiều nguồn. Chuẩn hóa kiểu giúp sắp xếp và phân tích theo ý nghĩa thực của dữ liệu, đồng thời CAST cũng có thể dùng để chuyển đổi ngày tháng hoặc các kiểu khác.

Cú pháp tổng quát:

```sql
CAST(expression AS data_type)
```

Tên kiểu phụ thuộc hệ quản trị. Ví dụ `FLOAT64` trong BigQuery biểu thị số dấu phẩy động; các hệ khác có thể dùng tên như `FLOAT`, `DOUBLE` hoặc `DECIMAL`. Hãy kiểm tra cú pháp của hệ SQL đang dùng. `DECIMAL` thường phù hợp hơn cho giá trị tiền tệ cần độ chính xác thập phân; số dấu phẩy động có thể có sai số biểu diễn nhỏ.

### 5.2. Vì sao kiểu dữ liệu làm thay đổi thứ tự

Khi một cột là số, SQL so sánh giá trị số. Khi cột là văn bản, SQL so sánh theo thứ tự ký tự và quy tắc đối chiếu của hệ thống. Do đó, chuỗi `'89.85'` có thể đứng trước `'799.99'` theo thứ tự giảm dần vì ký tự đầu `'8'` lớn hơn `'7'`, dù 89.85 nhỏ hơn 799.99 về mặt số học.

| Mục đích | Cách so sánh | Hệ quả |
|---|---|---|
| Sắp xếp chuỗi | Theo thứ tự ký tự | Kết quả có thể không theo độ lớn số |
| Sắp xếp số | Theo giá trị số | Thứ tự phản ánh số lớn và nhỏ |
| CAST trước khi sắp xếp | Chuyển chuỗi thành kiểu số rồi so sánh | Cần xử lý các giá trị không chuyển đổi được |

### 5.3. Nối chuỗi với CONCAT

**CONCAT** (nối chuỗi) ghép hai hoặc nhiều chuỗi thành một chuỗi mới. Cú pháp là `CONCAT(string1, string2, ..., stringN)`. Đối số có thể là văn bản hoặc cột phù hợp. Chẳng hạn, ghép mã sản phẩm và màu sắc có thể tạo thông tin phân biệt các sản phẩm cùng mẫu nhưng khác màu.

```sql
CONCAT(product_code, product_color)
```

Kết quả có thể là `C123Blue` hoặc `C123Red`. Khi dùng chuỗi ghép làm khóa, hãy kiểm tra nguy cơ trùng do ranh giới mơ hồ: `AB` + `C` và `A` + `BC` đều tạo `ABC`. Có thể cần dấu phân cách hoặc một thiết kế khóa khác. CONCAT tạo nhãn hữu ích, nhưng tự nó không đảm bảo tính duy nhất.

### 5.4. Chọn giá trị với COALESCE

**COALESCE** (chọn giá trị không NULL đầu tiên) kiểm tra danh sách đối số theo thứ tự và trả về giá trị đầu tiên khác `NULL`. Nếu tất cả đối số đều `NULL`, kết quả cũng là `NULL`.

```sql
COALESCE(value1, value2, ..., valueN)
```

Ví dụ, có thể lấy tên sản phẩm nếu có, nếu thiếu thì dùng mã sản phẩm:

```sql
COALESCE(product, product_code)
```

Nếu `product` là `NULL` và `product_code` là `P001`, kết quả là `P001`; nếu `product` có tên thì kết quả là tên đó. Chuỗi rỗng `''` không phải `NULL`, nên COALESCE sẽ giữ chuỗi rỗng thay vì đi đến giá trị kế tiếp.

### 5.5. Ba phép biến đổi giải quyết ba vấn đề

```mermaid
flowchart LR
 A["Giá trị sai kiểu"] --> B["CAST đổi kiểu"]
 C["Các phần văn bản riêng"] --> D["CONCAT ghép chuỗi"]
 E["Trường NULL"] --> F["COALESCE chọn dự phòng"]
```

## 6. Giải thích chi tiết

CAST thường đặt trong `SELECT` để hiển thị kiểu đã chuyển đổi, hoặc trong `ORDER BY` để sắp xếp theo kiểu mới. Ép kiểu trong truy vấn không nhất thiết sửa dữ liệu gốc trong bảng. Nếu cần lưu dữ liệu đã chuẩn hóa, cần một bước ghi dữ liệu riêng và phải tuân theo quy trình quản lý dữ liệu phù hợp.

Một chuỗi có ký tự không hợp lệ, chẳng hạn giá tiền có chữ hoặc dấu phân cách không đúng định dạng, có thể khiến CAST báo lỗi hoặc trả kết quả không mong muốn tùy hệ thống và cách dùng. Trước khi chuyển đổi hàng loạt, hãy tìm các giá trị bất thường và xác minh số hàng chuyển đổi thành công.

> [!TIP] Kiểm tra kiểu
> Chạy truy vấn xem một số giá trị gốc cùng kiểu cột, rồi so sánh với kết quả CAST. Kiểm tra cả các giá trị nhỏ, lớn và trường hợp biên trước khi dùng kết quả cho báo cáo.

CONCAT hữu ích để tạo cột mô tả hoặc mã ghép, nhưng phải hiểu quy tắc tạo chuỗi. Dấu cách, chữ hoa, chữ thường và dấu phân cách đều ảnh hưởng kết quả. Nếu mục đích là khóa, kiểm tra các va chạm và đảm bảo những thành phần đầu vào đã được chuẩn hóa nhất quán.

COALESCE chọn theo thứ tự đối số, vì vậy thứ tự thể hiện ưu tiên nghiệp vụ. Có thể truyền nhiều hơn hai giá trị dự phòng. Cần bảo đảm kiểu của các đối số tương thích theo quy tắc của hệ SQL; một số hệ yêu cầu chuyển kiểu tường minh.

> [!WARNING] NULL và rỗng
> COALESCE chỉ bỏ qua `NULL`. Nếu ô chứa `''` hoặc chỉ có khoảng trắng, đó vẫn là một giá trị. Nếu muốn coi các trường hợp này là thiếu, hãy làm sạch chúng trước, chẳng hạn dùng `NULLIF` hoặc `TRIM` theo cú pháp hệ đang dùng.

## 7. Ví dụ minh họa

Lauren quản lý dữ liệu giao dịch của một cửa hàng nội thất. Cột `purchase_price` được nhập dưới dạng chuỗi. Cô muốn sắp xếp giá mua từ cao xuống thấp. Truy vấn ban đầu là:

```sql
SELECT purchase_price
FROM customer_data.customer_purchase
ORDER BY purchase_price DESC;
```

Truy vấn chạy nhưng thứ tự sai theo mục tiêu vì cơ sở dữ liệu đang so sánh chuỗi. Ví dụ `'89.85'` có thể đứng trước `'799.99'`: chữ số đầu `8` đứng sau `7` theo thứ tự ký tự, nên chuỗi bắt đầu bằng `8` được xem lớn hơn trong sắp xếp giảm dần.

Trong BigQuery, chuyển kiểu sang `FLOAT64` ở cả phần hiển thị lẫn sắp xếp:

```sql
SELECT CAST(purchase_price AS FLOAT64) AS purchase_price_number
FROM customer_data.customer_purchase
ORDER BY CAST(purchase_price AS FLOAT64) DESC;
```

Từng bước: CAST chuyển từng giá trị sang số thực; `ORDER BY ... DESC` sắp xếp số từ cao xuống thấp; bí danh `purchase_price_number` cho biết rõ cột đầu ra đã đổi kiểu. Trong hệ khác, thay `FLOAT64` bằng kiểu số hợp lệ, ví dụ `FLOAT`, `DOUBLE` hoặc `DECIMAL`. Trước khi dùng cho toàn bộ bảng, Lauren cần kiểm tra các giá trị không phải số và chọn kiểu thích hợp cho độ chính xác cần thiết.

Tiếp đó, để phân biệt sản phẩm theo mã và màu, cô có thể truy vấn:

```sql
SELECT CONCAT(product_code, product_color) AS product_info
FROM customer_data.customer_purchase
WHERE product = 'couch';
```

Kết quả có thể gồm `C123Blue` và `C123Red`. Cột mới nối hai giá trị để nhận diện biến thể màu; nó không ghi đè cột gốc.

Cuối cùng, để thay tên sản phẩm thiếu bằng mã:

```sql
SELECT COALESCE(product, product_code) AS product_info
FROM customer_data.customer_purchase;
```

Nếu `product` là `NULL` nhưng `product_code` là `P001`, đầu ra là `P001`. Nếu tên sản phẩm đã có, tên được giữ lại. Đây là lựa chọn giá trị dự phòng, không phải khôi phục tên thật đã mất.

## 8. Thực hành

Bảng `customer_data.customer_purchase` có `purchase_price` lưu dạng văn bản, các trường `product_code`, `product_color`, và `product`. Hãy viết truy vấn để: (1) hiển thị giá dưới kiểu số và sắp xếp giảm dần; (2) ghép mã với màu thành `product_info` cho sản phẩm có `product = 'couch'`; (3) trả về tên sản phẩm nếu có, nếu không dùng mã. Trong BigQuery, dùng `FLOAT64` cho phần giá. Trước khi xem lời giải, hãy đánh dấu checklist:

- [ ] Tôi ép kiểu ở cột giá và sắp xếp theo biểu thức đã ép kiểu.
- [ ] Tôi nối đúng hai trường mã và màu.
- [ ] Tôi đặt tên sản phẩm trước mã trong COALESCE.
- [ ] Tôi nhận ra các chuỗi giá không hợp lệ cần kiểm tra riêng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```sql
SELECT CAST(purchase_price AS FLOAT64) AS purchase_price_number
FROM customer_data.customer_purchase
ORDER BY CAST(purchase_price AS FLOAT64) DESC;
```

```sql
SELECT CONCAT(product_code, product_color) AS product_info
FROM customer_data.customer_purchase
WHERE product = 'couch';
```

```sql
SELECT COALESCE(product, product_code) AS product_info
FROM customer_data.customer_purchase;
```

Lý do: CAST làm cho thứ tự dựa trên giá trị số; CONCAT tạo chuỗi kết hợp; COALESCE ưu tiên tên và chỉ dùng mã khi tên là `NULL`. Nếu kiểu cột tiền cần độ chính xác thập phân, cân nhắc kiểu thập phân phù hợp thay vì số dấu phẩy động.

</details>

## 9. Những lỗi thường gặp

- **Nhầm số lưu dạng văn bản với kiểu số** — nhìn hình thức không đủ để biết kiểu cột; kiểm tra kiểu và dùng CAST khi cần so sánh số.
- **Nhầm CAST trong truy vấn với sửa dữ liệu gốc** — CAST tạo giá trị đã chuyển cho truy vấn; nó không tự cập nhật bảng.
- **Nhầm CONCAT với tạo khóa duy nhất** — nối chuỗi có thể gây va chạm; kiểm tra ranh giới và tính duy nhất của kết quả.
- **Nhầm NULL với chuỗi rỗng** — COALESCE bỏ qua NULL nhưng không bỏ qua `''`; chuẩn hóa trường rỗng nếu quy tắc nghiệp vụ yêu cầu.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao kiểu văn bản có thể làm thứ tự giá tiền sai.
2. Viết lại cách CAST giúp thay đổi phép sắp xếp.
3. Nêu một tình huống CONCAT hữu ích và một rủi ro khi dùng kết quả làm khóa.
4. Mô tả thứ tự COALESCE chọn giá trị và sự khác nhau giữa NULL với chuỗi rỗng.

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của CAST trong truy vấn SQL là gì?

A. Đếm số hàng trong bảng  
B. Chuyển một biểu thức sang kiểu dữ liệu khác  
C. Xóa các giá trị NULL  
D. Ghép nhiều chuỗi thành một chuỗi  

**Đáp án:** B. **Giải thích:** CAST đổi kiểu của biểu thức. A là chức năng đếm, C không phải tác dụng của CAST, còn D là việc CONCAT có thể làm.

### Câu 2

Trong BigQuery, vì sao dùng `CAST(purchase_price AS FLOAT64)` trước khi sắp xếp giá đang lưu dạng văn bản?

A. Để chuyển giá thành ngày tháng  
B. Để loại bỏ hàng có giá thiếu  
C. Để so sánh các giá theo giá trị số  
D. Để nối giá với mã sản phẩm  

**Đáp án:** C. **Giải thích:** CAST sang kiểu số khiến sắp xếp dựa trên giá trị số. Nó không đổi giá thành ngày, không tự loại hàng thiếu và không nối chuỗi.

### Câu 3

Biểu thức `CONCAT(product_code, product_color)` làm gì?

A. Tạo một chuỗi kết hợp mã và màu  
B. Trả về trường có giá trị không NULL đầu tiên  
C. Chuyển màu thành kiểu số  
D. Sắp xếp màu theo thứ tự giảm dần  

**Đáp án:** A. **Giải thích:** CONCAT nối các đối số thành chuỗi. B mô tả COALESCE; C và D không phải chức năng CONCAT.

### Câu 4

`COALESCE(product, product_code)` trả về gì khi `product` là `NULL` và `product_code` là `P001`?

A. `NULL`  
B. Chuỗi rỗng  
C. Tên cột `product`  
D. `P001`  

**Đáp án:** D. **Giải thích:** COALESCE trả về đối số đầu tiên khác NULL. Trong trường hợp này đó là mã `P001`; không có căn cứ để trả về chuỗi rỗng hay tên cột.

### Câu 5

(chọn nhiều) Những phát biểu nào đúng về COALESCE?

A. Trả về giá trị không NULL đầu tiên theo thứ tự đối số  
B. Nếu mọi đối số đều NULL thì kết quả là NULL  
C. Tự động coi chuỗi rỗng là NULL  
D. Có thể nhận nhiều hơn hai đối số  

**Đáp án:** A, B, D. **Giải thích:** COALESCE tìm giá trị không NULL đầu tiên và có thể nhận một danh sách đối số; nếu tất cả NULL thì trả về NULL. Chuỗi rỗng không tự được xem là NULL.

### Câu 6

CONCAT hai trường thành một chuỗi luôn bảo đảm kết quả là khóa duy nhất.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Sai. Các cặp thành phần khác nhau có thể ghép thành cùng một chuỗi nếu không có dấu phân cách rõ, và dữ liệu đầu vào cũng có thể trùng.

### Câu 7

Viết một đến ba câu giải thích cách xử lý khi `purchase_price` lưu dạng văn bản nhưng cần sắp xếp theo giá từ cao xuống thấp.

**Đáp án:** Dùng CAST để chuyển `purchase_price` sang kiểu số phù hợp trong `SELECT` và `ORDER BY`, rồi sắp xếp với `DESC`. Kiểm tra các giá trị không chuyển đổi được; trong BigQuery có thể dùng `FLOAT64`, còn hệ khác có thể cần `FLOAT`, `DOUBLE` hoặc `DECIMAL`.

## 12. Tóm tắt kiến thức

- CAST chuyển biểu thức sang kiểu dữ liệu khác; kiểu đích và cú pháp tùy hệ SQL.
- Sắp xếp văn bản và sắp xếp số có quy tắc khác nhau; CAST có thể giúp sắp xếp theo giá trị số.
- CONCAT nối các chuỗi, nhưng không đảm bảo chuỗi ghép là khóa duy nhất.
- COALESCE trả về đối số khác NULL đầu tiên; nếu tất cả là NULL thì kết quả là NULL.
- NULL khác chuỗi rỗng; hãy kiểm tra dữ liệu bất thường và xác minh kết quả biến đổi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo, học [Ôn tập Module 3: thuật ngữ và đề kiểm tra](./06-on-tap-module-3.md) để củng cố các thao tác SQL đã học và tự kiểm tra mức độ nắm vững.
