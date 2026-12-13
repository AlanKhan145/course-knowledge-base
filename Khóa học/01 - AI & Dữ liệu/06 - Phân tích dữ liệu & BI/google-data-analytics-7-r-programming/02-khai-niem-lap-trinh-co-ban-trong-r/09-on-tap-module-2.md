---
id: "gda-rprog--16"
title: "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa khái niệm lập trình cơ bản trong R và vận dụng chúng để đọc mã, chọn hàm, kiểu dữ liệu, toán tử và cấu trúc điều kiện."
order: 9
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "on-tap"]
objectives:
  - "Giải thích và phân biệt các thuật ngữ lập trình cơ bản trong R."
  - "Nhận diện tên biến hợp lệ, kiểu dữ liệu và cấu trúc dữ liệu phù hợp."
  - "Chọn hàm xử lý ngày, vectơ và toán tử theo mục đích."
  - "Vận dụng toán tử logic và câu lệnh điều kiện để dự đoán kết quả mã R."
prerequisites:
  - "Câu lệnh điều kiện: if, else và else if"
assessment: true
---

# Ôn tập Module 2: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối các khái niệm từ hàm, biến và cấu trúc dữ liệu đến toán tử và câu lệnh điều kiện trong R.
> Khi nắm được mối liên hệ đó, bạn có thể đọc mã ngắn, kiểm tra giả định và chọn cách biểu diễn dữ liệu phù hợp.

## 1. Tổng quan

Module 2 xây nền tảng để viết và đọc mã R. Bạn đã làm quen với hàm và đối số, cách lưu giá trị bằng biến, các kiểu dữ liệu, vectơ, danh sách, khung dữ liệu và ma trận. Bạn cũng đã thực hành ngày giờ với các hàm của gói lubridate.

Phần sau của module tập trung vào cách máy tính thực hiện công việc: toán tử gán lưu kết quả, toán tử số học tính giá trị, toán tử quan hệ và logic tạo kết quả đúng hoặc sai, rồi câu lệnh điều kiện chọn nhánh mã cần chạy. Bài ôn giúp bạn kiểm tra cả thuật ngữ lẫn khả năng đọc tình huống thực tế.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của hàm, đối số, biến, kiểu dữ liệu và bình luận.
- [ ] So sánh vectơ, danh sách, khung dữ liệu và ma trận.
- [ ] Chọn cách viết tên biến, hàm ngày giờ và toán tử phù hợp.
- [ ] Dự đoán kết quả biểu thức logic và câu lệnh if/else đơn giản.

## 3. Kiến thức cần chuẩn bị

Nếu cần xem lại từng phần, hãy đọc [Biến, quy tắc đặt tên và kiểu dữ liệu](./02-bien-quy-tac-dat-ten-va-kieu-du-lieu.md), [Vectơ, danh sách và cấu trúc dữ liệu trong R](./03-vecto-danh-sach-va-cau-truc-du-lieu.md), [Ngày và giờ trong R với gói lubridate](./04-ngay-gio-trong-r-voi-lubridate.md), và [Toán tử logic AND, OR, NOT trong R](./07-toan-tu-logic-and-or-not.md). Phần điều kiện được trình bày trong [Câu lệnh điều kiện: if, else và else if](./08-cau-lenh-dieu-kien-if-else.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Hàm và đối số"] --> B["Biến và kiểu dữ liệu"]
 B --> C["Cấu trúc dữ liệu"]
 C --> D["Vectơ, danh sách, bảng, ma trận"]
 B --> E["Toán tử"]
 E --> F["Giá trị logic"]
 F --> G["if, else, else if"]
 B --> H["Ngày giờ với lubridate"]
```

Hàm nhận đối số để thực hiện một tác vụ; kết quả có thể được lưu trong biến để dùng tiếp. Kiểu dữ liệu cho biết giá trị là văn bản, số, logic hay ngày giờ, còn cấu trúc dữ liệu tổ chức một hay nhiều giá trị.

Toán tử tạo ra giá trị mới hoặc kiểm tra quan hệ giữa các giá trị. Các phép so sánh thường trả về `TRUE` hoặc `FALSE`, và điều kiện dùng kết quả đó để chọn nhánh mã.

Các hàm ngày giờ như `ymd()` và `mdy()` giúp biến chuỗi ngày thành dữ liệu ngày có thể xử lý. Cần chọn hàm theo thứ tự năm, tháng, ngày xuất hiện trong chuỗi.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **function** (hàm) | Đoạn mã có thể tái sử dụng để thực hiện một tác vụ cụ thể. | `print("Xin chào")` in văn bản. |
| **argument** (đối số) | Giá trị hoặc thông tin được đưa vào hàm để hàm thực hiện công việc. | Trong `print("Xin chào")`, chuỗi là đối số. |
| **comment** (bình luận) | Dòng chú thích cho người đọc; trong R bắt đầu bằng `#` và không được chạy như biểu thức mã. | `# Tính tổng doanh thu` |
| **variable** (biến) | Tên gắn với một giá trị để lưu trữ và tái sử dụng; trong R cũng thường gọi là đối tượng. | `sales <- 100` |
| **data type** (kiểu dữ liệu) | Loại giá trị, quyết định cách dữ liệu được lưu và thao tác. | `"R"` là ký tự; `TRUE` là logic. |
| **vector** (vectơ) | Dãy có thứ tự gồm các phần tử cùng kiểu; `c()` thường dùng để kết hợp giá trị thành vectơ. | `c(2, 4, 6)` |
| **list** (danh sách) | Cấu trúc có thể chứa phần tử thuộc các kiểu khác nhau. | `list("R", 2L, TRUE)` |
| **data frame** (khung dữ liệu) | Dữ liệu dạng bảng; mỗi cột là một biến và mỗi hàng là một quan sát. | `data.frame(id = c(1, 2), score = c(8, 9))` |
| **matrix** (ma trận) | Cấu trúc hai chiều mà các phần tử có cùng kiểu dữ liệu. | `matrix(1:6, nrow = 2)` |
| **operator** (toán tử) | Ký hiệu biểu thị phép tính, phép gán hoặc phép so sánh cần thực hiện. | `+`, `<-`, `==`, `&` |
| **conditional statement** (câu lệnh điều kiện) | Cấu trúc chọn đoạn mã chạy dựa trên việc điều kiện đúng hay sai. | `if (x > 0) { print("positive") }` |
| **lubridate** (gói xử lý ngày giờ) | Gói R cung cấp các hàm đọc, chuyển đổi và thao tác ngày giờ. | `mdy("December 10, 2020")` |

## 6. Ví dụ minh họa

**Ví dụ minh họa 1: xác định hàm đọc ngày.** Chuỗi `"July 10th, 2020"` viết theo thứ tự tháng-ngày-năm. Vì vậy, `mdy()` phù hợp và trả về ngày chuẩn `2020-07-10`. `ymd()` giả định năm đứng trước; `dmy()` giả định ngày đứng trước. `myd()` không phải hàm phân tích ngày chuẩn trong lubridate, và biểu thức không đặt tháng dạng chữ trong dấu ngoặc kép cũng không phải cú pháp đúng cho chuỗi.

**Ví dụ minh họa 2: chọn tên biến hợp lệ.** Tên biến trong R có thể bắt đầu bằng chữ cái, sau đó có thể chứa chữ, số và dấu gạch dưới. `autos_5` và `utility2` hợp lệ. `3_sales` bắt đầu bằng số; `_red_1` bắt đầu bằng dấu gạch dưới, nên cả hai không tuân theo quy tắc được học. Theo quy ước phổ biến, tên nên dễ đọc và thường dùng chữ thường; `total_plums` dễ hiểu hơn một chuỗi khó phân tích.

**Ví dụ minh họa 3: phân biệt phép tính và điều kiện.** Với `Q1 <- 500`, `Q2 <- 600`, biểu thức `Q1 + Q2` dùng toán tử số học để tính tổng. Nếu viết `Q1 > Q2`, toán tử quan hệ so sánh hai giá trị và trả về `FALSE`. Một điều kiện có thể kết hợp các kết quả so sánh bằng `&` hoặc `|`, rồi `if` quyết định đoạn mã nào chạy. Phương án “gán” không đúng khi mục tiêu là cộng; toán tử gán chỉ lưu một giá trị vào tên biến.

## 7. Những lỗi thường gặp

- **Tên biến hợp lệ và tên theo quy ước:** `alpha21` hợp lệ dù không có dấu gạch dưới. Quy ước đặt tên là khuyến nghị để đọc dễ, không phải điều kiện cú pháp bắt buộc.
- **Dấu gạch dưới đầu tên:** Trong quy tắc nhập môn của module, tên biến bắt đầu bằng chữ cái; vì vậy `_21alpha` không hợp lệ theo quy tắc này. Tên bắt đầu bằng số như `21_alpha` cũng không hợp lệ.
- **Vectơ và danh sách:** Vectơ nguyên tử thường chứa các phần tử cùng kiểu. Danh sách linh hoạt hơn, có thể chứa cả chuỗi, số nguyên và giá trị logic.
- **Khung dữ liệu và ma trận:** Cả hai đều có hai chiều, nhưng cột của khung dữ liệu có thể có kiểu khác nhau; ma trận dùng một kiểu chung.
- **Toán tử số học và toán tử gán:** `+`, `-`, `*`, `/` tính toán. `<-` gán kết quả vào biến.
- **Toán tử quan hệ và logic:** `>` tạo kết quả logic từ phép so sánh. `&`, `|`, `!` kết hợp hoặc đảo các giá trị logic.
- **Tên hàm và chữ hoa:** R phân biệt chữ hoa chữ thường. Tên hàm nên mô tả hành động; dùng động từ thường giúp người đọc đoán được chức năng.

## 8. Câu hỏi ôn tập

### Câu 1

Những tên nào có thể dùng làm tên biến theo quy tắc nhập môn của R? (Chọn nhiều.)

A. `3_sales`  
B. `_red_1`  
C. `autos_5`  
D. `utility2`  

**Đáp án:** C, D. **Giải thích:** Tên biến bắt đầu bằng chữ cái và có thể chứa số hoặc dấu gạch dưới. A bắt đầu bằng số; B bắt đầu bằng dấu gạch dưới.

### Câu 2

Hàm nào thường được dùng để kết hợp các giá trị thành một vectơ trong R?

A. `vector()`  
B. `c()`  
C. `v()`  
D. `combine()`  

**Đáp án:** B. **Giải thích:** `c()` kết hợp các giá trị thành một vectơ. Các lựa chọn còn lại không phải hàm được dùng theo cách này trong nội dung nhập môn.

### Câu 3

Những biểu thức nào chuyển chuỗi hoặc giá trị ngày thành ngày `2020-07-10`? (Chọn nhiều.)

A. `ymd(20200710)`  
B. `myd(2020, July 10)`  
C. `dmy("7-10-2020")`  
D. `mdy("July 10th, 2020")`  

**Đáp án:** A, D. **Giải thích:** A sắp thứ tự năm-tháng-ngày; D đọc tháng-ngày-năm và trả về ngày 10 tháng 7 năm 2020. B dùng tên hàm không phù hợp và cú pháp đối số sai. C đọc ngày-tháng-năm, nên biểu diễn ngày 7 tháng 10 năm 2020.

### Câu 4

Một nhà phân tích muốn cộng hai giá trị bằng phép tính. Loại toán tử nào phù hợp?

A. Toán tử gán  
B. Toán tử logic  
C. Toán tử điều kiện  
D. Toán tử số học  

**Đáp án:** D. **Giải thích:** Toán tử số học như `+` thực hiện phép cộng. Toán tử gán lưu giá trị, còn toán tử logic đánh giá giá trị đúng/sai.

### Câu 5

Cách đặt tên nào là thực hành phổ biến, dễ hiểu khi tự viết tên hàm?

A. Viết hoa toàn bộ tên hàm  
B. Bắt đầu tên bằng ký tự đặc biệt  
C. Dùng một động từ mô tả hành động  
D. Làm tên thật dài dù không thêm thông tin  

**Đáp án:** C. **Giải thích:** Động từ mô tả hành động giúp người đọc hiểu mục đích của hàm. Tên hàm không cần viết hoa toàn bộ, bắt đầu bằng ký tự đặc biệt hay dài không cần thiết.

### Câu 6

Những tên nào hợp lệ theo quy tắc nhập môn về tên biến trong R? (Chọn nhiều.)

A. `alpha21`  
B. `21_alpha`  
C. `alpha_21`  
D. `_21alpha`  

**Đáp án:** A, C. **Giải thích:** Cả hai tên đều bắt đầu bằng chữ cái; tên có thể chứa chữ số và dấu gạch dưới. B bắt đầu bằng số, D bắt đầu bằng dấu gạch dưới.

### Câu 7

Dữ liệu có ngày viết thành chuỗi `"December 10, 2020"`. Nên dùng hàm nào của lubridate để chuyển đổi?

A. `lubridate()`  
B. `mdy()`  
C. `now()`  
D. `datetime()`  

**Đáp án:** B. **Giải thích:** Chuỗi có thứ tự tháng-ngày-năm, nên dùng `mdy()`. `now()` lấy thời điểm hiện tại; các tên còn lại không phải hàm phân tích chuỗi theo thứ tự ngày này.

### Câu 8

Những tên nào tuân theo quy ước tên biến phổ biến, dễ đọc trong danh sách dưới đây? (Chọn nhiều.)

A. `1_plum_total`  
B. `totalplums`  
C. `total_plums`  
D. `plum_total_1`  

**Đáp án:** B, C, D. **Giải thích:** B, C, D bắt đầu bằng chữ cái và có thể đọc được; dấu gạch dưới phân tách từ trong C và D. A bắt đầu bằng số nên không hợp lệ.

### Câu 9

Biến `first_variable` trong mã dưới đây lưu giá trị nào và có kiểu dữ liệu gì?

```r
first_variable <- "This is my variable"
```

A. Giá trị số `This is my variable`  
B. Chuỗi ký tự `This is my variable`  
C. Giá trị logic `TRUE`  
D. Một hàm có tên `first_variable`  

**Đáp án:** B. **Giải thích:** Dấu ngoặc kép cho biết giá trị là chuỗi ký tự. `<-` gán chuỗi đó cho biến; nó không tạo số, giá trị logic hay hàm.

### Câu 10

Biểu thức nào tạo một vectơ số gồm ba phần tử?

A. `list(2, 4, 6)`  
B. `c("2", "4", "6")`  
C. `c(2, 4, 6)`  
D. `matrix(2:6, nrow = 1)`  

**Đáp án:** C. **Giải thích:** `c(2, 4, 6)` tạo vectơ số ba phần tử. A tạo danh sách, B tạo vectơ ký tự vì các giá trị được đặt trong dấu ngoặc kép, còn D tạo ma trận.

### Câu 11

Cấu trúc nào phù hợp nhất để lưu một bảng có cột `id` là số và cột `name` là văn bản?

A. Vectơ  
B. Ma trận  
C. Danh sách lồng nhau  
D. Khung dữ liệu  

**Đáp án:** D. **Giải thích:** Khung dữ liệu tổ chức dữ liệu theo hàng và cột, đồng thời các cột có thể mang kiểu khác nhau. Ma trận yêu cầu các phần tử cùng kiểu; một vectơ là một dãy một chiều.

### Câu 12

Đoạn mã sau in ra kết quả nào?

```r
Q1 <- 500
Q2 <- 600
midyear_sales <- Q1 + Q2
midyear_sales
```

A. `1100`  
B. `100`  
C. `FALSE`  
D. `600`  

**Đáp án:** A. **Giải thích:** `<-` lưu 500 và 600 vào hai biến; `+` cộng chúng, nên `midyear_sales` nhận giá trị 1100. Không có phép so sánh để tạo `FALSE`.

### Câu 13

Với `x <- 10`, biểu thức `x > 3 & x < 12` trả về gì?

A. `FALSE`, vì toán tử `&` luôn phủ định phép so sánh  
B. `TRUE`, vì cả hai điều kiện đều đúng  
C. `TRUE`, vì chỉ cần một điều kiện đúng  
D. `10`, vì `&` cộng hai điều kiện  

**Đáp án:** B. **Giải thích:** Với `x = 10`, cả `10 > 3` và `10 < 12` đều đúng. AND (`&`) chỉ trả về `TRUE` khi cả hai vế đều đúng; quy tắc “chỉ cần một vế” thuộc OR (`|`).

### Câu 14

Đoạn mã sau in ra thông báo nào?

```r
x <- 0
if (x > 0) {
  print("positive")
} else if (x == 0) {
  print("zero")
} else {
  print("negative")
}
```

A. `positive`  
B. `negative`  
C. `zero`  
D. Không có thông báo nào  

**Đáp án:** C. **Giải thích:** `x > 0` sai, nên R xét điều kiện kế tiếp. `x == 0` đúng và in `zero`; phần `else` cuối chỉ chạy nếu các điều kiện trước đều sai.

### Câu 15

Đúng hay sai: Một danh sách trong R có thể chứa cả chuỗi, số nguyên và giá trị logic.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Danh sách có thể chứa các phần tử khác kiểu, ví dụ `list("a", 1L, TRUE)`. Vectơ nguyên tử thường giữ các phần tử cùng kiểu.

### Câu 16

Đúng hay sai: Ma trận trong R có thể chứa cột số và cột ký tự mà vẫn giữ nguyên hai kiểu riêng biệt như khung dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ma trận là cấu trúc hai chiều có một kiểu dữ liệu chung. Khung dữ liệu phù hợp hơn khi các cột cần kiểu khác nhau.

### Câu 17

Giải thích ngắn sự khác nhau giữa toán tử gán `<-` và toán tử quan hệ `==`.

**Đáp án:** `<-` gán một giá trị cho biến, còn `==` kiểm tra hai giá trị có bằng nhau không và trả về `TRUE` hoặc `FALSE`.

### Câu 18

Viết một biểu thức R dùng `|` để kiểm tra `y` nhỏ hơn 8 hoặc lớn hơn 16. Nếu `y <- 7`, kết quả là gì?

**Đáp án:** `y < 8 | y > 16` cho kết quả `TRUE`, vì vế `y < 8` đúng; OR chỉ cần ít nhất một vế đúng.

## 9. Tóm tắt kiến thức

- Hàm thực hiện tác vụ; đối số cung cấp dữ liệu hoặc thông tin cho hàm.
- Biến lưu giá trị để dùng lại; tên biến nhập môn bắt đầu bằng chữ cái và có thể chứa số hoặc dấu gạch dưới.
- Kiểu dữ liệu phân biệt văn bản, số, logic và ngày giờ; chọn hàm ngày theo thứ tự thành phần ngày trong chuỗi.
- `c()` tạo vectơ; danh sách có thể chứa nhiều kiểu, khung dữ liệu lưu bảng có các cột khác kiểu, còn ma trận dùng một kiểu chung.
- Toán tử số học tính toán, `<-` gán, toán tử quan hệ so sánh, còn AND, OR và NOT thao tác trên giá trị logic.
- Câu lệnh `if`, `else if` và `else` chọn nhánh mã dựa trên điều kiện.

## 10. Bài học tiếp theo

Tiếp theo là [Gói R: nguồn gốc, CRAN và cách chọn gói phù hợp](../03-goi-r-tidyverse-va-pipe/01-goi-r-cran-va-cach-chon-goi.md).
