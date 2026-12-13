---
id: "gda-rprog--14"
title: "Toán tử logic AND, OR, NOT trong R"
description: "Giải thích và vận dụng AND, OR, NOT để kết hợp điều kiện logic trong R."
order: 7
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "toan-tu-logic"]
objectives:
  - "Giải thích kết quả TRUE/FALSE của AND, OR và NOT."
  - "So sánh toán tử theo từng phần tử với toán tử chỉ xét một giá trị."
  - "Vận dụng biểu thức logic để kiểm tra biến và từng hàng dữ liệu."
  - "Nhận biết ảnh hưởng của giá trị thiếu NA trong kết quả logic."
prerequisites:
  - "Toán tử gán, số học và quan hệ trong R"
assessment: true
---

# Toán tử logic AND, OR, NOT trong R

> [!SUMMARY] Tóm tắt nhanh
> Toán tử logic kết hợp hoặc đảo ngược các điều kiện và trả về TRUE, FALSE, đôi khi là NA. Chúng giúp chuyển câu hỏi phân tích thành quy tắc rõ ràng để kiểm tra một giá trị hay lọc các hàng dữ liệu.

## 1. Tổng quan

Trong phân tích dữ liệu, một điều kiện thường chưa đủ để mô tả nhóm cần xem xét. Chẳng hạn, nhà phân tích có thể muốn tìm các ngày vừa nắng vừa có gió mạnh, hoặc các ngày thỏa mãn ít nhất một trong hai tiêu chí. R cung cấp AND, OR và NOT để kết hợp các điều kiện đó. Bài này nối tiếp phần toán tử gán, số học và quan hệ, đồng thời chuẩn bị cho bài về câu lệnh điều kiện.

## 2. Mục tiêu học tập

- [ ] Giải thích kết quả TRUE/FALSE của AND, OR và NOT.
- [ ] So sánh toán tử theo từng phần tử với toán tử chỉ xét một giá trị.
- [ ] Vận dụng biểu thức logic để kiểm tra biến và từng hàng dữ liệu.
- [ ] Nhận biết ảnh hưởng của giá trị thiếu NA trong kết quả logic.

## 3. Kiến thức cần chuẩn bị

Trong [Toán tử gán, số học và quan hệ trong R](./06-toan-tu-gan-so-hoc-va-quan-he.md), bạn đã gặp phép gán bằng `<-` và các phép so sánh như `>`, `<`, `==`, `!=`. Phép so sánh tạo ra kết quả logic TRUE hoặc FALSE. Biến lưu một giá trị; vectơ có thể chứa nhiều giá trị cùng kiểu, nên một điều kiện trên vectơ thường tạo ra nhiều kết quả logic.

## 4. Thử đoán trước

1. Nếu một trong hai điều kiện đúng, `TRUE & FALSE` trả về kết quả nào?
2. Biểu thức `!(Solar.R > 150 | Wind > 10)` mô tả trường hợp nào?
3. Khi kiểm tra cả một cột dữ liệu, nên dùng `&` hay `&&`?

## 5. Kiến thức cốt lõi

### 5.1. Giá trị logic

**Logical operator** (toán tử logic) nhận giá trị logic và tạo kết quả logic. Trong R, hai giá trị thường gặp là `TRUE` (đúng) và `FALSE` (sai). Khi dữ liệu chưa cho biết một điều kiện đúng hay sai, kết quả có thể là `NA`, tức giá trị thiếu.

### 5.2. AND: cả hai điều kiện đều đúng

**AND** (và) được viết `&` hoặc `&&`. AND chỉ trả về TRUE khi cả hai điều kiện đều TRUE. Trong bối cảnh một ngày vừa nắng vừa gió mạnh, điều kiện phải đồng thời đạt cả tiêu chí nắng và tiêu chí gió.

| A | B | A & B |
|---|---|---|
| TRUE | TRUE | TRUE |
| FALSE | TRUE | FALSE |
| TRUE | FALSE | FALSE |
| FALSE | FALSE | FALSE |

### 5.3. OR: ít nhất một điều kiện đúng
**OR** (hoặc) được viết `|` hoặc `||`. OR trả về TRUE nếu ít nhất một điều kiện là TRUE. Chỉ khi cả hai đều FALSE, kết quả mới là FALSE.

| A | B | Kết quả OR (A hoặc B) |
|---|---|---|
| TRUE | TRUE | TRUE |
| FALSE | TRUE | TRUE |
| TRUE | FALSE | TRUE |
| FALSE | FALSE | FALSE |

### 5.4. NOT: đảo kết quả

**NOT** (phủ định) dùng dấu `!`. Nó đảo TRUE thành FALSE và FALSE thành TRUE.

| A | !A |
|---|---|
| TRUE | FALSE |
| FALSE | TRUE |

### 5.5. Kết hợp điều kiện

Một điều kiện so sánh có thể được kết hợp với AND hoặc OR. NOT có thể đặt trước cả biểu thức trong ngoặc để phủ định kết quả của toàn bộ biểu thức.

```mermaid
flowchart TD
    A["Điều kiện thứ nhất"] --> B["Kết hợp bằng AND hoặc OR"]
    C["Điều kiện thứ hai"] --> B
    B --> D["Kết quả TRUE hoặc FALSE"]
    D --> E["Có thể phủ định bằng NOT"]
```

### 5.6. Toán tử vectơ và toán tử đơn

Trong R, `&` và `|` xử lý từng phần tử tương ứng của vectơ. Chúng hữu ích khi tạo mặt nạ logic cho nhiều hàng, chẳng hạn trong `filter()`. Ngược lại, `&&` và `||` chỉ xét một giá trị logic đơn lẻ, thường dùng trong điều kiện `if`. Với một vectơ dài, `&&` chỉ xét phần tử đầu tiên; không dùng nó để kiểm tra mọi hàng.

## 6. Giải thích chi tiết

### Đọc biểu thức theo từng bước

Xét `x > 3 & x < 12`. Trước hết, R đánh giá hai phép so sánh. Nếu `x` bằng 10, vế trái là `10 > 3`, đúng; vế phải là `10 < 12`, cũng đúng. AND của hai kết quả TRUE là TRUE. Nếu `x` bằng 20, phép so sánh thứ nhất đúng nhưng phép thứ hai sai, vì vậy toàn biểu thức là FALSE.

Với OR, chỉ cần một vế đúng. Chẳng hạn `y < 8 | y > 16` khi `y` bằng 7: vế trái đúng, vế phải sai, nhưng kết quả chung vẫn TRUE.

### Dùng NOT và dấu ngoặc

NOT áp dụng vào biểu thức ngay sau nó. Khi cần phủ định một tổ hợp điều kiện, hãy đặt cả tổ hợp trong ngoặc để ý định rõ ràng. Theo quy tắc logic, phủ định “A hoặc B” tương đương “không A và không B”. Vì vậy `!(A | B)` chỉ đúng khi cả A lẫn B đều sai.

> [!TIP] Mẹo đọc
> Hãy tính từng phép so sánh trước, ghi TRUE/FALSE cho mỗi vế, rồi mới áp dụng AND, OR hoặc NOT. Cách này giúp phát hiện nhanh vế nào làm kết quả thay đổi.

### Giá trị thiếu

Các phép so sánh với `NA` thường tạo ra `NA`, vì R không thể kết luận điều kiện là đúng hay sai. Khi kết hợp logic, một kết quả có thể vẫn xác định được, ví dụ `FALSE & NA` là FALSE và `TRUE | NA` là TRUE; các tổ hợp khác có thể còn NA. Khi lọc dữ liệu, cần chủ động kiểm tra hoặc xử lý giá trị thiếu nếu chúng ảnh hưởng đến câu hỏi phân tích.

> [!WARNING] Giá trị thiếu
> TRUE/FALSE không phải lúc nào cũng là toàn bộ kết quả. Nếu dữ liệu có NA, biểu thức logic có thể chứa NA; đừng diễn giải NA như FALSE nếu chưa xác định cách xử lý phù hợp.

> [!NOTE] Chọn toán tử
> Dùng `&` và `|` cho các vectơ điều kiện theo từng hàng. Dùng `&&` và `||` khi chỉ cần đánh giá một giá trị logic trong luồng điều khiển như `if`. Hai dạng ký hiệu không thể thay thế tùy tiện cho nhau.

### Phân biệt với toán tử quan hệ

Toán tử quan hệ như `>` và `!=` tạo ra điều kiện; toán tử logic kết hợp hoặc đảo các điều kiện ấy. Ví dụ `Day != 1` tự nó đã là một điều kiện phủ định phép bằng: nó kiểm tra Day khác 1. Không cần đặt thêm `!` trước điều kiện đó. Ngược lại, `!x` với x là số không phải phép kiểm tra “x khác 0” theo cách viết rõ ràng; trong R, một số khác 0 được coi là TRUE khi ép sang logic, rồi NOT đảo nó thành FALSE. Nên ưu tiên viết `x != 0` để diễn đạt phép so sánh trực tiếp.

## 7. Ví dụ minh họa

Bộ dữ liệu có sẵn `airquality` trong RStudio ghi số đo chất lượng không khí hằng ngày tại New York từ tháng 5 đến tháng 9 năm 1973. Bộ dữ liệu có sáu cột: `Ozone`, `Solar.R`, `Wind`, `Temp`, `Month` và `Day`. Các biểu thức dưới đây tạo vectơ TRUE/FALSE theo từng ngày; do dữ liệu có giá trị thiếu, một số phần tử có thể là NA.

Giả sử câu hỏi là tìm ngày vừa có mức bức xạ mặt trời trên 150 vừa có gió trên 10:

```r
airquality$Solar.R > 150 & airquality$Wind > 10
```

1. `airquality$Solar.R > 150` kiểm tra tiêu chí nắng.
2. `airquality$Wind > 10` kiểm tra tiêu chí gió.
3. `&` yêu cầu hai điều kiện cùng đúng ở mỗi hàng.

Nếu muốn ngày nắng hoặc có gió trên 10, dùng OR:

```r
airquality$Solar.R > 150 | airquality$Wind > 10
```

Chỉ cần một điều kiện đúng tại một hàng là kết quả hàng đó TRUE. Để tìm các ngày không phải ngày đầu tháng, điều kiện quan hệ là:

```r
airquality$Day != 1
```

Cuối cùng, để tìm ngày không nắng cũng không gió theo hai ngưỡng đã nêu, phủ định toàn bộ biểu thức OR:

```r
!(airquality$Solar.R > 150 | airquality$Wind > 10)
```

Đọc lần lượt: tính hai tiêu chí, dùng OR để đánh dấu ngày thỏa ít nhất một tiêu chí, rồi dùng NOT để giữ trường hợp không thỏa tiêu chí nào. Đây là cách biến câu hỏi bằng lời thành quy tắc logic có thể áp dụng cho từng hàng.

## 8. Thực hành

Cho `x <- 10` và `y <- 7`. Tự xác định kết quả của từng biểu thức trước khi xem lời giải:

- [ ] `x > 3 & x < 12`
- [ ] `x > 3 & x < 12` khi đổi x thành 20
- [ ] `y < 8 | y > 16`
- [ ] `!TRUE`
- [ ] Trong một cột có nhiều hàng, chọn `&` hay `&&` để kết hợp điều kiện theo từng hàng?

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- `x > 3 & x < 12` là TRUE vì 10 lớn hơn 3 và nhỏ hơn 12.
- Khi x bằng 20, biểu thức là FALSE vì 20 không nhỏ hơn 12.
- `y < 8 | y > 16` là TRUE vì 7 nhỏ hơn 8, dù 7 không lớn hơn 16.
- `!TRUE` là FALSE.
- Dùng `&` để kết hợp điều kiện theo từng hàng; `&&` chỉ xét một giá trị logic đơn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm AND với OR** — AND đòi hỏi mọi điều kiện đều đúng; OR chỉ cần ít nhất một điều kiện đúng.
- **Nhầm `&` với `&&`** — `&` xử lý vectơ theo từng phần tử; `&&` chỉ xét một giá trị đơn.
- **Nhầm `!x` với `x != 0`** — `!x` phủ định giá trị logic sau khi ép kiểu; `x != 0` là phép so sánh trực tiếp, dễ hiểu hơn.
- **Bỏ qua NA** — dữ liệu thiếu có thể làm kết quả biểu thức chứa NA, không chỉ TRUE hoặc FALSE.

## 10. Giải thích bằng lời của bạn

1. AND khác OR ở yêu cầu nào để kết quả trở thành TRUE?
2. NOT làm gì với một giá trị logic? Hãy tự nêu hai kết quả.
3. Vì sao `&` phù hợp để kiểm tra các hàng dữ liệu?
4. Một NA trong cột được dùng làm điều kiện có thể ảnh hưởng kết quả ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Toán tử nào chỉ trả về TRUE khi cả hai điều kiện đều TRUE?

A. `!`  
B. `|`  
C. `&`  
D. `!=`  

**Đáp án:** C. **Giải thích:** AND `&` yêu cầu cả hai vế đúng; `|` chỉ cần một vế, `!` đảo logic, còn `!=` là toán tử quan hệ kiểm tra khác bằng.

### Câu 2

Nếu `y <- 7`, kết quả của `y < 8 | y > 16` là gì?

A. TRUE  
B. FALSE  
C. NA  
D. Lỗi cú pháp  

**Đáp án:** A. **Giải thích:** `y < 8` đúng vì 7 nhỏ hơn 8; OR vẫn đúng dù `y > 16` sai.

### Câu 3

Khi cần kết hợp hai điều kiện theo từng phần tử của các vectơ để kiểm tra nhiều hàng, nên dùng gì?

A. `&&` và `||`  
B. `&` và `|`  
C. `!` và `!=`  
D. Chỉ dùng `<-`  

**Đáp án:** B. **Giải thích:** `&` và `|` tác động từng phần tử tương ứng; `&&` và `||` chỉ xét một giá trị logic đơn.

### Câu 4

Biểu thức nào chọn các ngày KHÔNG nắng nhiều (`Solar.R > 150`) và cũng KHÔNG gió mạnh (`Wind > 10`)? (chọn một)

A. `!(Solar.R > 150 & Wind > 10)`  
B. `Solar.R <= 150 | Wind <= 10`  
C. `!(Solar.R > 150 | Wind > 10)`  
D. `Solar.R > 150 | Wind > 10`  

**Đáp án:** C. **Giải thích:** NOT đặt ngoài biểu thức OR để phủ định toàn bộ điều kiện “nắng hoặc gió”. A phủ định AND nên vẫn cho TRUE nếu chỉ một tiêu chí sai; B tương đương phủ định AND; D là điều kiện ban đầu.

### Câu 5

Chọn tất cả phát biểu đúng về `!` (chọn nhiều).

A. `!TRUE` trả về FALSE.  
B. `!FALSE` trả về TRUE.  
C. `!` kết hợp hai điều kiện giống AND.  
D. `!` đảo giá trị logic.  

**Đáp án:** A, B, D. **Giải thích:** NOT đảo TRUE/FALSE; nó không kết hợp hai điều kiện như AND.

### Câu 6

Đúng hay sai: `Day != 1` kiểm tra những ngày có giá trị Day khác 1.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `!=` là toán tử quan hệ “khác”, vì vậy biểu thức trả về điều kiện đúng cho giá trị Day không bằng 1.

### Câu 7

Nếu `x <- 20`, vì sao `x > 3 & x < 12` trả về FALSE?

**Đáp án:** Vì `20 > 3` là TRUE nhưng `20 < 12` là FALSE. AND chỉ trả về TRUE khi cả hai điều kiện cùng đúng.

### Câu 8

Giải thích ngắn sự khác nhau giữa `&` và `&&` trong R.

**Đáp án:** `&` áp dụng theo từng phần tử của vectơ, phù hợp để tạo điều kiện cho nhiều hàng. `&&` chỉ xét một giá trị logic đơn, thường dùng trong điều kiện `if`.

## 12. Tóm tắt kiến thức

- Toán tử logic tạo hoặc kết hợp giá trị TRUE/FALSE; dữ liệu thiếu có thể làm xuất hiện NA.
- AND `&` đúng khi cả hai điều kiện đúng; OR `|` đúng khi ít nhất một điều kiện đúng.
- NOT `!` đảo TRUE thành FALSE và FALSE thành TRUE.
- `&` và `|` xử lý vectơ theo từng phần tử; `&&` và `||` chỉ xét một giá trị logic.
- Dùng dấu ngoặc để thể hiện rõ phạm vi của NOT khi phủ định một biểu thức kết hợp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Câu lệnh điều kiện: if, else và else if](./08-cau-lenh-dieu-kien-if-else.md) để dùng điều kiện logic điều khiển các nhánh thực thi trong chương trình R.
