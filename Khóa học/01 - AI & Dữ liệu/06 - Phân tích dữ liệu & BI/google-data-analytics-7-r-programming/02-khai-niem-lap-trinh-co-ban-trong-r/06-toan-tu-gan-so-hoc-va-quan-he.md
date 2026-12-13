---
id: "gda-rprog--13"
title: "Toán tử gán, số học và quan hệ trong R"
description: "Giải thích cách gán giá trị, tính toán và so sánh dữ liệu bằng các toán tử cơ bản trong R."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "toan-tu"]
objectives:
  - "Giải thích sự khác nhau giữa phép toán, tính toán và toán tử."
  - "Liệt kê và vận dụng toán tử gán, số học và quan hệ trong R."
  - "So sánh <- với các dạng gán khác và phân biệt = với ==."
  - "Viết, chạy và lưu một script R đơn giản trong RStudio."
prerequisites:
  - "Khung dữ liệu, thao tác với tệp và ma trận"
assessment: true
---

# Toán tử gán, số học và quan hệ trong R
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn lưu giá trị vào biến, tính toán với số và kiểm tra quan hệ giữa các giá trị trong R. Đây là nền tảng để tạo điều kiện và phân tích dữ liệu ở các phần tiếp theo.

## 1. Tổng quan
Khi phân tích doanh số, ta thường cần lưu số liệu, cộng các quý, rồi kiểm tra một giá trị có đạt ngưỡng hay không. R thực hiện những việc đó thông qua các toán tử. Bài này nằm sau phần làm việc với khung dữ liệu, tệp và ma trận, và trước phần toán tử logic. Bạn sẽ bắt đầu bằng các phép tính đơn giản, sau đó đọc kết quả so sánh dạng đúng/sai.

## 2. Mục tiêu học tập
- [ ] Giải thích sự khác nhau giữa phép toán, tính toán và toán tử.
- [ ] Liệt kê và vận dụng toán tử gán, số học và quan hệ trong R.
- [ ] So sánh `<-` với các dạng gán khác và phân biệt `=` với `==`.
- [ ] Viết, chạy và lưu một script R đơn giản trong RStudio.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Khung dữ liệu, thao tác với tệp và ma trận](./05-khung-du-lieu-tep-va-ma-tran.md). Cần nhớ rằng biến đặt tên cho một giá trị hoặc đối tượng trong R; vectơ có thể chứa nhiều giá trị cùng kiểu. R có thể áp dụng cùng một phép toán lên nhiều phần tử của vectơ.

## 4. Thử đoán trước
1. Trong `midyear_sales <- Q1 + Q2`, phần nào là phép gán và phần nào là phép tính?
2. `x = 2` và `x == 2` có cùng ý nghĩa không?
3. Nếu `y` chia cho `x` còn dư, toán tử nào giúp lấy phần dư?

## 5. Kiến thức cốt lõi

### 5.1. Phép toán, tính toán và toán tử
**Operation** (phép toán) là một hành động toán học như cộng hoặc chia. **Calculation** (tính toán) là quá trình thực hiện phép toán để nhận kết quả. **Operator** (toán tử) là ký hiệu chỉ phép toán hoặc tính toán cần thực hiện, chẳng hạn `+`, `/` hay `<-`.

Trong R, toán tử vừa giúp xử lý dữ liệu, ví dụ tính doanh số, vừa giúp gán giá trị cho biến hoặc vectơ. Phân biệt ký hiệu với hành động giúp đọc mã dễ hơn: `+` là toán tử; cộng hai giá trị là phép toán; thực hiện phép cộng để thu kết quả là tính toán.

### 5.2. Các toán tử gán
**Assignment operator** (toán tử gán) đưa giá trị ở một phía vào biến ở phía kia. Cách viết phổ biến và được khuyến nghị là `<-`: tên biến nằm bên trái, giá trị hoặc biểu thức nằm bên phải.

| Toán tử | Hướng và phạm vi | Ví dụ | Ghi chú |
|---|---|---|---|
| `<-` | Gán sang trái | `x <- 2` | Cách dùng thông dụng, nhất quán |
| `<<-` | Gán sang trái, phạm vi rộng hơn | `x <<- 7` | Có thể thay đổi biến ở môi trường bên ngoài |
| `=` | Gán | `x = 9` | Có thể dùng để gán; cũng thường dùng đặt đối số hàm |
| `->` | Gán sang phải | `11 -> x` | Giá trị ở trái, biến ở phải |
| `->>` | Gán sang phải, phạm vi rộng hơn | `21 ->> x` | Dạng gán phạm vi rộng |

Cú pháp cơ bản là `variable <- value`. Ví dụ `sales <- c(100, 200, 300)` gán một vectơ ba giá trị cho `sales`. Trong phạm vi bài này, hãy ưu tiên `<-` để mã dễ đọc và đồng nhất.

### 5.3. Các toán tử số học
**Arithmetic operator** (toán tử số học) dùng để cộng, trừ, nhân, chia và thực hiện các phép tính khác. Với `x = 2` và `y = 5`, các kết quả sau nhất quán:

| Ý nghĩa | Toán tử | Biểu thức | Kết quả |
|---|---|---|---|
| Cộng | `+` | `x + y` | `7` |
| Trừ | `-` | `x - y` | `-3` |
| Nhân | `*` | `x * y` | `10` |
| Chia | `/` | `x / y` | `0.4` |
| Phần dư (modulus) | `%%` | `y %% x` | `1` |
| Chia lấy phần nguyên | `%/%` | `y %/% x` | `2` |
| Lũy thừa | `^` | `y ^ x` | `25` |

Trong hai phép chia cuối, `5` chia `2` được thương nguyên `2` và dư `1`; vì vậy `y %/% x` trả về `2`, còn `y %% x` trả về `1`.

### 5.4. Các toán tử quan hệ
**Relational operator** (toán tử quan hệ) so sánh hai giá trị. Kết quả thường là `TRUE` (đúng) hoặc `FALSE` (sai), và có thể dùng với các vectơ để nhận một kết quả cho mỗi phần tử.

| Ý nghĩa | Toán tử | Biểu thức | Kết quả với `x = 2`, `y = 5` |
|---|---|---|---|
| Nhỏ hơn | `<` | `x < y` | `TRUE` |
| Lớn hơn | `>` | `x > y` | `FALSE` |
| Nhỏ hơn hoặc bằng | `<=` | `x <= 2` | `TRUE` |
| Lớn hơn hoặc bằng | `>=` | `y >= 10` | `FALSE` |
| Bằng nhau | `==` | `y == 5` | `TRUE` |
| Không bằng nhau | `!=` | `x != 2` | `FALSE` |

### 5.5. Luồng làm việc trong RStudio
Bạn viết và lưu lệnh trong **script** (tập lệnh); kết quả hiển thị ở **Console** (bảng điều khiển). Viết nhận xét bắt đầu bằng `#`, gán các giá trị, tạo biểu thức tính rồi nhập tên biến vào Console để xem nội dung.

```mermaid
flowchart LR
A["Viết mã trong script"] --> B["Chạy lệnh trong R"]
B --> C["Xem kết quả ở Console"]
C --> D["Lưu script dạng .R"]
```

## 6. Giải thích chi tiết
Phép gán và phép so sánh có vẻ gần nhau khi đọc nhanh nhưng chúng làm việc khác nhau. `x <- 2` lưu giá trị `2` vào `x`. Ngược lại, `x == 2` hỏi xem giá trị hiện tại của `x` có bằng `2` không; nó trả về giá trị logic chứ không thay đổi `x`. Ký hiệu `=` cũng có thể gán giá trị, nên đừng dùng nó thay cho `==` khi muốn đặt câu hỏi bằng nhau.

Toán tử số học có thể kết hợp thành biểu thức. R tính nhân và chia trước cộng và trừ; dùng ngoặc nếu muốn nêu rõ thứ tự hoặc tránh người đọc phải tự suy đoán. Với vectơ cùng độ dài, R tính theo từng phần tử. Chú ý các phép chia: `/` giữ phần thập phân, `%/%` lấy thương nguyên và `%%` lấy phần dư.

Toán tử quan hệ tạo điều kiện kiểm tra. Ví dụ `sales > 500` có thể trả về một vectơ `TRUE`/`FALSE`, rất hữu ích khi xác định giá trị cần xem xét. Việc kết hợp nhiều điều kiện bằng AND, OR, NOT được học trong [Toán tử logic AND, OR, NOT trong R](./07-toan-tu-logic-and-or-not.md).

> [!TIP] Mẹo
> Khi đọc biểu thức, hãy tìm phép gán trước để biết kết quả được lưu ở đâu; sau đó lần theo các phép toán bên phải.

> [!WARNING] Cảnh báo
> `<<-` và `->>` có phạm vi rộng hơn dạng gán thông thường. Chúng có thể làm thay đổi biến ngoài phạm vi hiện tại và khiến mã khó theo dõi; người mới nên dùng `<-` trừ khi có lý do rõ ràng.

> [!NOTE] Ghi chú
> Dấu `=` trong một lệnh gọi hàm thường gắn giá trị với tên đối số, chẳng hạn `round(3.14, digits = 1)`. Đây vẫn khác phép so sánh bằng `==`.

## 7. Ví dụ minh họa
Giả sử nhóm phân tích muốn ước tính doanh số năm từ hai quý đầu năm và giả định hai nửa năm có doanh số bằng nhau. Đây là giả định minh họa, không phải số liệu thực tế.

```r
Q1 <- 500 # doanh số giả định
Q2 <- 600
midyear_sales <- Q1 + Q2
midyear_sales
annual_sales <- midyear_sales * 2
annual_sales
```

1. Hai lệnh đầu gán `500` cho `Q1` và `600` cho `Q2`.
2. `Q1 + Q2` cộng hai giá trị; `midyear_sales <-` lưu tổng vào biến mới. Tổng là `1100`.
3. Gõ `midyear_sales` trong Console để xem giá trị đã lưu.
4. Nhân giá trị đó với `2` theo giả định hai nửa năm bằng nhau; `annual_sales` nhận `2200`.
5. Trong RStudio, nhập các lệnh vào script, chạy chúng để xem kết quả ở Console, rồi chọn Save As và lưu tập lệnh với phần mở rộng `.R`.

## 8. Thực hành
Tạo một script R tính doanh số giả định từ hai quý đầu năm, rồi tính mức chênh lệch giữa Q2 và Q1. Dùng `Q1 <- 500` và `Q2 <- 600`. Gán tổng vào `midyear_sales`, tạo `difference <- Q2 - Q1`, xem cả hai biến trong Console và lưu script với đuôi `.R`.

- [ ] Thêm một dòng nhận xét bắt đầu bằng `#`.
- [ ] Gán giá trị cho `Q1` và `Q2` bằng `<-`.
- [ ] Tạo tổng và mức chênh lệch bằng toán tử số học.
- [ ] Đoán kết quả trước khi chạy mã.
- [ ] Chạy mã, xem biến trong Console và lưu tệp `.R`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
Q1 <- 500 # doanh số giả định cho hai quý
Q2 <- 600
midyear_sales <- Q1 + Q2
difference <- Q2 - Q1
midyear_sales
difference
```

`midyear_sales` là `1100`; `difference` là `100`. Phép trừ có thứ tự: Q2 trừ Q1.

</details>

## 9. Những lỗi thường gặp
- **Nhầm `=` với `==`** — `=` có thể gán giá trị; `==` kiểm tra hai giá trị có bằng nhau không.
- **Nhầm `/` với `%/%`** — `/` giữ kết quả chia thông thường; `%/%` lấy thương nguyên.
- **Nhầm `%/%` với `%%`** — `%/%` cho thương nguyên; `%%` cho phần dư.
- **Nhầm `<-` với `<<-`** — cả hai gán sang trái, nhưng `<<-` tìm và gán trong phạm vi rộng hơn; ưu tiên `<-` khi không cần hành vi đặc biệt.

## 10. Giải thích bằng lời của bạn
1. Bạn sẽ giải thích phép toán, tính toán và toán tử khác nhau thế nào?
2. Vì sao `<-` là lựa chọn dễ đọc khi tạo biến trong R?
3. Với phép chia, khi nào bạn cần `/`, `%/%` hoặc `%%`?
4. Một kết quả quan hệ `TRUE` hoặc `FALSE` có thể giúp bạn làm gì khi phân tích dữ liệu?

## 11. Câu hỏi ôn tập

### Câu 1
Toán tử nào được khuyến nghị để gán giá trị cho biến theo cách nhất quán trong R?

A. `==`  
B. `<-`  
C. `%%`  
D. `<=`  

**Đáp án:** B. **Giải thích:** `<-` là cách gán thông dụng; `==` so sánh, `%%` lấy phần dư, còn `<=` so sánh nhỏ hơn hoặc bằng.

### Câu 2
Với `x <- 2` và `y <- 5`, biểu thức nào cho kết quả `1`?

A. `y / x`  
B. `y %/% x`  
C. `y %% x`  
D. `y ^ x`  

**Đáp án:** C. **Giải thích:** `y %% x` lấy phần dư của `5` chia `2`, bằng `1`; các biểu thức còn lại lần lượt là phép chia thường, thương nguyên và lũy thừa.

### Câu 3
Với `x <- 2` và `y <- 5`, kết quả của `x > y` là gì?

A. `FALSE`  
B. `TRUE`  
C. `7`  
D. `-3`  

**Đáp án:** A. **Giải thích:** `2` không lớn hơn `5`, nên phép so sánh trả về `FALSE`.

### Câu 4
Với `x <- 2` và `y <- 5`, chọn tất cả biểu thức trả về `TRUE` (chọn nhiều).

A. `x < y`  
B. `x > y`  
C. `y == 5`  
D. `x != 2`  

**Đáp án:** A, C. **Giải thích:** `2 < 5` đúng và `5 == 5` đúng; `2 > 5` sai, còn `2 != 2` sai.

### Câu 5

Đúng hay sai: Lệnh `x <- 2` kiểm tra xem `x` có bằng `2` hay không.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lệnh này gán giá trị `2` cho `x`; phép kiểm tra bằng nhau được viết `x == 2`.

### Câu 6
Với `x <- 2` và `y <- 5`, biểu thức nào cho thương nguyên của `y` chia `x`?

A. `y %% x`  
B. `y %/% x`  
C. `y / x`  
D. `x - y`  

**Đáp án:** B. **Giải thích:** `%/%` lấy thương nguyên, bằng `2`; `%%` lấy phần dư, `/` cho phép chia thường, còn `x - y` là phép trừ.

### Câu 7
Mô tả ngắn cách bạn tạo và kiểm tra tổng doanh số hai quý trong RStudio.

**Đáp án:** Gán doanh số từng quý vào biến bằng `<-`, rồi dùng `midyear_sales <- Q1 + Q2` để lưu tổng. Chạy lệnh trong script, nhập `midyear_sales` để xem kết quả ở Console.

## 12. Tóm tắt kiến thức
- Phép toán là hành động toán học; tính toán là thực hiện phép toán; toán tử là ký hiệu biểu thị thao tác.
- `<-` gán sang trái và là lựa chọn nhất quán; các dạng khác gồm `<<-`, `=`, `->` và `->>`.
- Toán tử số học gồm `+`, `-`, `*`, `/`, `%%`, `%/%` và `^`.
- Toán tử quan hệ so sánh giá trị và trả về `TRUE` hoặc `FALSE`.
- Trong RStudio, viết mã ở script, xem kết quả tại Console và lưu tập lệnh dạng `.R`.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Toán tử logic AND, OR, NOT trong R](./07-toan-tu-logic-and-or-not.md) để kết hợp các điều kiện và lọc trường hợp theo nhiều tiêu chí.
