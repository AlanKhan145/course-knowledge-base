---
id: "gda-rprog--10"
title: "Vectơ, danh sách và cấu trúc dữ liệu trong R"
description: "Giải thích và vận dụng vectơ nguyên tử, danh sách, thuộc tính và tên phần tử trong R."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "cau-truc-du-lieu"]
objectives:
  - "Giải thích vai trò của cấu trúc dữ liệu và nêu bốn loại phổ biến trong R."
  - "Phân biệt vectơ nguyên tử với danh sách dựa trên kiểu phần tử."
  - "Tạo vectơ và danh sách, rồi kiểm tra kiểu, độ dài và cấu trúc của chúng."
  - "Đặt tên phần tử và chọn cấu trúc phù hợp cho một tình huống đơn giản."
prerequisites:
  - "Biến, quy tắc đặt tên và kiểu dữ liệu"
assessment: true
---

# Vectơ, danh sách và cấu trúc dữ liệu trong R

> [!SUMMARY] Tóm tắt nhanh
> Cấu trúc dữ liệu là cách tổ chức và lưu trữ dữ liệu; trong R, vectơ và danh sách là hai cấu trúc cơ bản cần phân biệt. Biết cách tạo, kiểm tra và đặt tên cho chúng giúp bạn chuẩn bị dữ liệu có tổ chức trước khi chuyển sang khung dữ liệu và ma trận.

## 1. Tổng quan

Dữ liệu trong R không chỉ là những giá trị rời rạc; chúng được gom và sắp xếp theo các cấu trúc để chương trình có thể xử lý. Hãy hình dung cấu trúc dữ liệu như những ngôi nhà chứa dữ liệu: mỗi kiểu nhà sắp xếp đồ vật theo một cách khác nhau. Trong số các cấu trúc thường gặp có vectơ, khung dữ liệu, ma trận và mảng. Bài này tập trung vào vectơ nguyên tử và danh sách; khung dữ liệu và ma trận sẽ được tìm hiểu kỹ hơn ở bài sau.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của cấu trúc dữ liệu và nêu bốn loại phổ biến trong R.
- [ ] Phân biệt vectơ nguyên tử với danh sách dựa trên kiểu phần tử.
- [ ] Tạo vectơ và danh sách, rồi kiểm tra kiểu, độ dài và cấu trúc của chúng.
- [ ] Đặt tên phần tử và chọn cấu trúc phù hợp cho một tình huống đơn giản.

## 3. Kiến thức cần chuẩn bị

Ở bài [Biến, quy tắc đặt tên và kiểu dữ liệu](./02-bien-quy-tac-dat-ten-va-kieu-du-lieu.md), bạn đã làm quen với biến và các kiểu dữ liệu cơ bản. Hai ý cần nhớ: phép gán `<-` lưu một giá trị dưới tên biến; còn kiểu dữ liệu cho biết giá trị là logic, số hay ký tự. Bài này sẽ gom những giá trị đó vào cấu trúc có thể chứa một hoặc nhiều phần tử.

## 4. Thử đoán trước

1. Nếu một tập hợp có cả chữ và số, liệu vectơ nguyên tử có giữ nguyên kiểu riêng của từng phần tử không?
2. Hàm nào cho biết số phần tử của một vectơ?
3. Khi cần giữ chung một chữ, một số nguyên, một số thập phân và một giá trị logic, nên dùng vectơ nguyên tử hay danh sách?

## 5. Kiến thức cốt lõi

### 5.1. Cấu trúc dữ liệu là cách sắp xếp dữ liệu

**Data structure** (cấu trúc dữ liệu) là cách tổ chức và lưu trữ dữ liệu để có thể truy cập, xem xét hoặc xử lý. Trong R, các cấu trúc này được dùng thường xuyên khi phân tích dữ liệu. Có thể hình dung chúng như những ngôi nhà chứa dữ liệu: cấu trúc khác nhau phù hợp với cách sắp xếp khác nhau.

Bốn loại phổ biến là **vector** (vectơ), **data frame** (khung dữ liệu), **matrix** (ma trận) và **array** (mảng). Vectơ và danh sách là trọng tâm ở đây. Khung dữ liệu và ma trận sẽ được học ở bài về khung dữ liệu, tệp và ma trận.

### 5.2. Vectơ nguyên tử gom các giá trị cùng kiểu

Một vectơ là một chuỗi có thứ tự gồm các phần tử cùng kiểu. Hàm `c()` (viết tắt của “combine”, kết hợp) tạo vectơ bằng cách gom các giá trị.

```r
vec_1 <- c(1, 2, 3, 4, 5)
vec_1
```

Khi nhập tên `vec_1`, R in các phần tử theo thứ tự: `1 2 3 4 5`. Đây là một **atomic vector** (vectơ nguyên tử): tất cả phần tử trong vectơ có cùng một kiểu. Nếu cần tập hợp các giá trị thuần nhất như điểm số hoặc mã trạng thái, đây thường là lựa chọn phù hợp.

### 5.3. Bốn kiểu thường gặp trong vectơ nguyên tử

Các kiểu cơ bản gồm **logical** (logic), **integer** (số nguyên), **double** (số thực) và **character** (ký tự). Số học **numeric** gồm integer và double. Integer thường được biểu thị bằng hậu tố `L`, còn số có phần thập phân như `101.175` được lưu là double.

```r
c(TRUE, FALSE)
c(1L, 5L)
c(101.175, 2.5)
c("Coding", "R")
```

Ví dụ thêm về cách tạo từng loại:

```r
c(2.5, 48.5, 101.5)
c(1L, 5L, 15L)
c("Sara", "Lisa", "Anna")
c(TRUE, FALSE, TRUE)
```

Trong một vectơ nguyên tử, các phần tử không giữ các kiểu khác nhau song song: vectơ có một kiểu chung. Vì vậy, khi làm việc với dữ liệu không đồng nhất, hãy cân nhắc dùng danh sách.

### 5.4. Danh sách có thể chứa phần tử khác kiểu

**List** (danh sách) là cấu trúc linh hoạt, trong đó các phần tử có thể thuộc kiểu khác nhau. Tạo danh sách bằng `list()`:

```r
mixed <- list("a", 1L, 1.5, TRUE)
```

Danh sách trên chứa một chuỗi, một số nguyên, một số thực và một giá trị logic. Danh sách cũng có thể lồng nhau, tức là một phần tử của danh sách lại là một danh sách:

```r
nested <- list(list(list(1, 3, 5)))
```

| Đặc điểm | Vectơ nguyên tử | Danh sách |
|---|---|---|
| Kiểu phần tử | Một kiểu chung | Có thể khác kiểu |
| Tạo bằng | `c()` | `list()` |
| Ví dụ | `c(1L, 5L, 15L)` | `list("a", 1L, 1.5, TRUE)` |
| Phù hợp khi | Các giá trị cùng loại và có thứ tự | Cần gom các đối tượng không đồng nhất hoặc cấu trúc lồng nhau |

### 5.5. Kiểm tra kiểu và độ dài

`typeof()` cho biết kiểu cơ bản của một đối tượng; `length()` đếm số phần tử ở cấp ngoài cùng. Các hàm `is.logical()`, `is.double()`, `is.integer()` và `is.character()` kiểm tra một kiểu cụ thể, trả về `TRUE` hoặc `FALSE`.

```r
typeof(c("a", "b"))
typeof(c(1L, 3L))

x <- c(33.5, 57.75, 120.05)
length(x)

is.integer(c(2L, 5L, 11L))
is.character(c(TRUE, FALSE))
```

`typeof(c("a", "b"))` là `"character"`, còn `typeof(c(1L, 3L))` là `"integer"`. `length(x)` là `3`; phép kiểm tra integer cho vectơ có hậu tố `L` trả về `TRUE`, còn kiểm tra character với vectơ logic trả về `FALSE`.

### 5.6. Đặt tên phần tử

Có thể gán tên cho các phần tử vectơ bằng `names()`. Tên không thay đổi thứ tự hay giá trị, nhưng giúp diễn giải từng vị trí dễ hơn.

```r
x <- c(1, 3, 5)
names(x) <- c("a", "b", "c")
x
```

R hiển thị tên `a`, `b`, `c` tương ứng với các giá trị `1`, `3`, `5`. Với danh sách, có thể đặt tên ngay khi tạo:

```r
cities <- list("Chicago" = 1, "New York" = 2, "Los Angeles" = 3)
```

Các tên giúp người đọc nhận ra từng phần tử, nhất là khi danh sách chứa dữ liệu có ý nghĩa khác nhau.

## 6. Giải thích chi tiết

### Vì sao kiểu phần tử quan trọng?

Các hàm trong R cần biết cách diễn giải giá trị. Một phép tính số học có ý nghĩa với số nguyên và số thực, trong khi ký tự như `"Coding"` không phải là số để cộng theo nghĩa thông thường. Vectơ nguyên tử giữ tính nhất quán bằng cách dùng một kiểu chung. Danh sách cho phép gom những thành phần khác kiểu, nhưng vì linh hoạt hơn nên bạn cần kiểm tra cấu trúc trước khi thao tác.

### Đọc kết quả kiểm tra

`typeof()` trả lời câu hỏi “đối tượng được lưu theo kiểu cơ bản nào?”, còn `length()` trả lời “có bao nhiêu phần tử?”. Hai câu hỏi này khác nhau. Một vectơ ký tự dài hai phần tử có kiểu character và độ dài 2. Với danh sách lồng nhau, `length()` đếm các phần tử trực tiếp của danh sách ngoài cùng, không đếm tổng mọi giá trị nằm sâu bên trong.

`str()` (structure, cấu trúc) tóm tắt cấu trúc của một đối tượng, rất hữu ích khi danh sách phức tạp. Với danh sách có bốn phần tử dưới đây, phần mở đầu đầu ra là `List of 4`:

```r
str(list("a", 1L, 1.5, TRUE))
```

> [!TIP] Mẹo
> Khi chưa rõ một đối tượng chứa gì, thử `typeof()`, `length()` và `str()` theo thứ tự: kiểu, số phần tử, rồi cấu trúc chi tiết.

> [!WARNING] Cảnh báo
> Đừng suy ra kiểu chỉ từ cách một giá trị được viết. `1L` là integer, còn `1` không có hậu tố thường là double trong R. Hãy xác nhận bằng `typeof()` khi kiểu có ảnh hưởng đến bước xử lý tiếp theo.

> [!NOTE] Ghi chú
> Tên phần tử giúp mã dễ đọc, nhưng bản thân tên không biến đổi kiểu hoặc giá trị. Hãy bảo đảm số tên bạn gán khớp với số phần tử.

### Chọn cấu trúc phù hợp

Nếu dữ liệu là một dãy số cùng kiểu, vectơ nguyên tử thường gọn và thuận tiện. Nếu mỗi mục cần giữ nhiều loại thông tin khác nhau hoặc danh sách con, danh sách phù hợp hơn. Khi bảng có các hàng và cột với kiểu cột khác nhau, khung dữ liệu là cấu trúc chuyên dụng; nội dung đó sẽ được mở rộng ở bài tiếp theo về khung dữ liệu và ma trận.

## 7. Ví dụ minh họa

Giả sử bạn đang ghi điểm của ba bài kiểm tra và muốn xem mỗi điểm thuộc mục nào.

Bước 1: Tạo vectơ số. Các giá trị đều là số và có thứ tự, nên dùng `c()`:

```r
scores <- c(82, 91, 76)
```

Bước 2: Kiểm tra kiểu và số lượng. Điều này giúp xác nhận dữ liệu được gom đúng như dự định:

```r
typeof(scores)
length(scores)
```

Kiểu là double và độ dài là 3, vì vectơ gồm ba số được viết không có hậu tố `L`.

Bước 3: Gắn tên để biết mỗi vị trí là bài nào:

```r
names(scores) <- c("bai_1", "bai_2", "bai_3")
scores
```

Giờ các giá trị vẫn theo thứ tự ban đầu nhưng mỗi giá trị có nhãn. Nếu thay vào đó bạn cần lưu một tên người học, số bài đã nộp và trạng thái hoàn thành, các thành phần có kiểu khác nhau; một danh sách có thể giữ chúng cùng nhau:

```r
learner <- list("An", 3L, TRUE)
str(learner)
```

Vectơ phù hợp với dãy điểm đồng nhất; danh sách phù hợp với một nhóm thông tin không cùng kiểu. Việc chọn đúng cấu trúc khiến ý nghĩa dữ liệu rõ hơn trước khi phân tích.

## 8. Thực hành

Tạo một vectơ nguyên gồm ba số nguyên `2L`, `5L`, `11L`, rồi kiểm tra kiểu, độ dài và điều kiện integer. Tiếp đó tạo danh sách chứa chuỗi `"a"`, số nguyên `1L`, số thực `1.5` và `TRUE`; dùng `str()` để xem cấu trúc. Cuối cùng, gán tên `"a"`, `"b"`, `"c"` cho vectơ đầu tiên.

- [ ] Tạo vectơ bằng `c()`.
- [ ] Dùng `typeof()` và `length()`.
- [ ] Dùng `is.integer()` để kiểm tra kiểu.
- [ ] Tạo danh sách bằng `list()` và kiểm tra bằng `str()`.
- [ ] Gán tên phần tử bằng `names()`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
v <- c(2L, 5L, 11L)
typeof(v)
length(v)
is.integer(v)
names(v) <- c("a", "b", "c")

items <- list("a", 1L, 1.5, TRUE)
str(items)
```

Vectơ có kiểu integer và độ dài 3; `is.integer(v)` trả về `TRUE`. Danh sách có bốn phần tử khác kiểu và `str()` cho biết đây là `List of 4`.

</details>

## 9. Những lỗi thường gặp

- **Nhầm vectơ nguyên tử với danh sách** — vectơ nguyên tử có một kiểu chung; danh sách có thể chứa các phần tử khác kiểu.
- **Nhầm số nguyên với số thực** — `1L` là integer, còn `1` thường là double; dùng `typeof()` để kiểm tra.
- **Nhầm `typeof()` với `length()`** — hàm thứ nhất cho biết kiểu, hàm thứ hai đếm phần tử.
- **Nhầm tên phần tử với giá trị** — `names()` thêm nhãn để đọc dễ hơn, không thay đổi giá trị được lưu.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả cấu trúc dữ liệu bằng cách so sánh với một vật dụng hoặc cách lưu trữ quen thuộc.
2. Bạn sẽ giải thích thế nào về điểm khác nhau giữa vectơ nguyên tử và danh sách?
3. Trong một tình huống bạn tự chọn, khi nào `length()` hữu ích?
4. Tên phần tử có thể giúp người khác hiểu một vectơ ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Hàm nào thường dùng để kết hợp các giá trị thành một vectơ?

A. `str()`  
B. `c()`  
C. `names()`  
D. `length()`  

**Đáp án:** B. **Giải thích:** `c()` kết hợp các giá trị; `str()` xem cấu trúc, `names()` đặt hoặc đọc tên, còn `length()` đếm phần tử.

### Câu 2

Giá trị nào dưới đây được viết dưới dạng số nguyên trong R?

A. `1.5`  
B. `"1"`  
C. `1L`  
D. `TRUE`  

**Đáp án:** C. **Giải thích:** Hậu tố `L` biểu thị integer; `1.5` là double, `"1"` là character và `TRUE` là logical.

### Câu 3

Đối tượng nào có thể chứa phần tử thuộc nhiều kiểu khác nhau?

A. Danh sách tạo bằng `list()`  
B. Vectơ nguyên tử tạo bằng `c()`  
C. Vectơ integer  
D. Vectơ character  

**Đáp án:** A. **Giải thích:** Danh sách có thể chứa các phần tử khác kiểu. Vectơ nguyên tử có một kiểu chung.

### Câu 4

Một nhà phân tích muốn gom tên dạng ký tự, số đếm integer và trạng thái logic vào cùng một đối tượng, đồng thời giữ kiểu riêng của từng thành phần. Chọn tất cả phương án phù hợp (chọn nhiều).

A. Dùng `list()` để tạo danh sách  
B. Dùng `c()` vì vectơ nguyên tử giữ riêng từng kiểu  
C. Dùng `str()` để tạo đối tượng lưu dữ liệu  
D. Có thể dùng danh sách lồng nhau nếu một thành phần cần chứa nhóm con  

**Đáp án:** A, D. **Giải thích:** Danh sách giữ được các kiểu khác nhau và có thể lồng nhau. `c()` tạo vectơ nguyên tử với một kiểu chung; `str()` chỉ kiểm tra cấu trúc.

### Câu 5

Phát biểu sau đúng hay sai? `length()` cho biết kiểu cơ bản của một đối tượng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `length()` đếm số phần tử. `typeof()` mới cho biết kiểu cơ bản.

### Câu 6

Đoạn mã `is.integer(c(2L, 5L, 11L))` trả về giá trị nào?

A. `FALSE`  
B. `3`  
C. `"integer"`  
D. `TRUE`  

**Đáp án:** D. **Giải thích:** Cả ba phần tử đều được viết với hậu tố `L`, nên vectơ có kiểu integer và phép kiểm tra trả về `TRUE`.

### Câu 7

Bạn cần lưu ba giá trị `1`, `3`, `5` và đặt tên tương ứng là `a`, `b`, `c`. Hãy nêu cách tạo vectơ và gán tên.  

**Đáp án:** Tạo `x <- c(1, 3, 5)`, sau đó gán `names(x) <- c("a", "b", "c")`. Vectơ giữ nguyên thứ tự và giá trị, còn tên giúp nhận diện từng phần tử.

## 12. Tóm tắt kiến thức

- Cấu trúc dữ liệu là cách tổ chức và lưu trữ dữ liệu; bốn loại phổ biến gồm vectơ, khung dữ liệu, ma trận và mảng.
- Vectơ nguyên tử có thứ tự và một kiểu chung; dùng `c()` để tạo.
- Các kiểu thường gặp là logical, integer, double và character; numeric gồm integer và double.
- Danh sách tạo bằng `list()` có thể chứa phần tử khác kiểu hoặc danh sách lồng nhau.
- Dùng `typeof()`, `length()`, các hàm `is.*()`, `str()` và `names()` để kiểm tra hoặc mô tả đối tượng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ngày và giờ trong R với gói lubridate](./04-ngay-gio-trong-r-voi-lubridate.md) để học cách biểu diễn và xử lý dữ liệu thời gian trong R.
