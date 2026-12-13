---
id: "gda-rprog--15"
title: "Câu lệnh điều kiện: if, else và else if"
description: "Sau bài này, bạn có thể chọn nhánh mã phù hợp với một hoặc nhiều điều kiện và viết câu lệnh điều kiện cơ bản trong R."
order: 8
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "cau-lenh-dieu-kien"]
objectives:
  - "Giải thích vai trò của điều kiện và giá trị logic trong luồng chương trình."
  - "So sánh cách dùng if, else và else if trong R."
  - "Liệt kê các lưu ý cú pháp quan trọng khi viết nhánh điều kiện."
  - "Vận dụng if và else if để phân loại một điểm số."
prerequisites:
  - "Toán tử logic AND, OR, NOT trong R"
assessment: true
---

# Câu lệnh điều kiện: if, else và else if

> [!SUMMARY] Tóm tắt nhanh
> Câu lệnh điều kiện giúp chương trình chọn việc cần làm dựa trên kết quả đúng hoặc sai. Bài này chỉ cách dùng `if`, `else` và `else if` để điều khiển luồng mã trong R.

## 1. Tổng quan

Một chương trình thường cần phản ứng khác nhau tùy dữ liệu đầu vào. Chẳng hạn, hệ thống có thể thông báo một số là dương, bằng không hay âm. **Câu lệnh điều kiện** (conditional statement) cho phép diễn đạt quy tắc “nếu điều kiện đúng thì thực hiện việc tương ứng”. Trong khóa học, bài này nối tiếp phần toán tử logic và chuẩn bị cho những thao tác biến đổi dữ liệu có điều kiện ở các phần sau.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của điều kiện và giá trị logic trong luồng chương trình.
- [ ] So sánh cách dùng `if`, `else` và `else if` trong R.
- [ ] Liệt kê các lưu ý cú pháp quan trọng khi viết nhánh điều kiện.
- [ ] Vận dụng `if` và `else if` để phân loại một điểm số.

## 3. Kiến thức cần chuẩn bị

Bài này tiếp nối [Toán tử logic AND, OR, NOT trong R](./07-toan-tu-logic-and-or-not.md). Hãy nhớ rằng phép so sánh như `x > 0` tạo ra giá trị logic `TRUE` hoặc `FALSE`; các toán tử `&&` và `||` có thể ghép hai điều kiện đơn thành một điều kiện cho luồng điều khiển.

## 4. Thử đoán trước

1. Nếu `x` bằng 4, điều kiện `x > 0` đúng hay sai?
2. Nếu điều kiện trong `if` sai và không có `else`, chương trình có in thông báo ở nhánh đó không?
3. Trong chuỗi `if` / `else if` / `else`, nếu hai điều kiện đầu sai thì nhánh nào được xét cuối cùng?

## 5. Kiến thức cốt lõi

### 5.1. Điều kiện dẫn đường cho chương trình

Một câu lệnh điều kiện phát biểu rằng nếu một điều kiện nào đó đúng thì một sự kiện hoặc hành động phải xảy ra. Trong R, điều kiện của `if` được đánh giá trước. Nếu nó là `TRUE`, các biểu thức trong khối mã sẽ chạy; nếu là `FALSE`, R bỏ qua khối ấy và tiếp tục.

**Giá trị logic** (logical value) là kết quả đúng/sai của một phép so sánh hay phép logic. Với câu lệnh `if` cơ bản, điều kiện cần cho ra đúng một giá trị logic duy nhất, thay vì một vectơ gồm nhiều kết quả.

### 5.2. Ba dạng thường dùng

| Dạng | Khi nào chạy | Cấu trúc |
|---|---|---|
| `if` | Điều kiện đúng | `if (condition) { expr }` |
| `if ... else` | Chọn một trong hai nhánh | `if (condition) { expr1 } else { expr2 }` |
| `if ... else if ... else` | Xét lần lượt nhiều trường hợp | `if (condition1) { expr1 } else if (condition2) { expr2 } else { expr3 }` |

Trong mã R, `if`, `else` và `else if` là các từ khóa điều khiển. `else()` không phải cách viết đúng ở đây: hãy viết từ khóa `else` không có dấu ngoặc đơn.

### 5.3. Luồng ra quyết định

R kiểm tra điều kiện đầu tiên. Khi gặp điều kiện đúng, R chạy khối tương ứng rồi bỏ qua các nhánh còn lại. Nếu mọi điều kiện trước đó đều sai, khối `else` cuối cùng chạy.

```mermaid
flowchart TD
    A["Kiểm tra điều kiện 1"] --> B{"Đúng?"}
    B -->|Có| C["Chạy khối 1"]
    B -->|Không| D{"Kiểm tra điều kiện 2"}
    D -->|Có| E["Chạy khối 2"]
    D -->|Không| F["Chạy khối else"]
```

### 5.4. Khối mã và dấu ngoặc

Phần lệnh cần chạy được đặt trong cặp ngoặc nhọn `{` và `}`. Dùng ngoặc nhọn giúp khối lệnh rõ ràng, nhất là khi có nhiều dòng. Trong script, đặt `else` cùng dòng với dấu `}` đóng khối ngay trước nó để R nhận ra đây là nhánh tiếp nối.

## 6. Giải thích chi tiết

Một câu lệnh `if` có thể đứng riêng khi chỉ cần làm điều gì đó trong một trường hợp. Ví dụ, chỉ in cảnh báo khi số lớn hơn không. Nếu điều kiện sai, R không làm gì trong khối đó và tiếp tục dòng kế tiếp.

Thêm `else` khi cần xử lý trường hợp còn lại. Với hai nhánh, một nhánh chạy khi điều kiện đúng, nhánh kia chạy khi điều kiện sai. Nếu điều kiện là `x > 0`, nhánh sai bao gồm cả số âm lẫn số không. Vì vậy, nội dung thông báo ở nhánh `else` cần phản ánh đúng phạm vi đó.

Dùng `else if` khi có từ hai trường hợp trở lên cần phân biệt. R xét từ trên xuống và chỉ chạy khối đầu tiên có điều kiện đúng. Thứ tự điều kiện vì thế quan trọng: một điều kiện rộng đặt trước có thể khiến điều kiện hẹp hơn phía sau không bao giờ được xét. Nhánh `else` cuối cùng là lựa chọn mặc định cho các trường hợp còn lại.

> [!TIP] Mẹo viết
> Mỗi nhánh nên xử lý một trường hợp dễ diễn đạt. Viết điều kiện cụ thể trước và để `else` cho trường hợp còn lại giúp người đọc kiểm tra logic nhanh hơn.

Điều kiện ghép có thể dùng toán tử logic đã học. Chẳng hạn, `x > 0 && x < 10` kiểm tra một số nằm giữa hai ngưỡng. Với điều kiện duy nhất cho `if`, hãy dùng `&&` hoặc `||` khi muốn kết hợp các phép kiểm tra thành một giá trị TRUE/FALSE duy nhất.

> [!WARNING] Cảnh báo
> Không đưa trực tiếp một vectơ nhiều giá trị vào `if` với ý định kiểm tra từng phần tử. `if` điều khiển một lựa chọn đơn; muốn xử lý từng phần tử cần cách tiếp cận khác. Ngoài ra, thiếu dấu ngoặc nhọn hoặc đặt `else` tách khỏi dấu `}` trước đó trong script có thể gây lỗi cú pháp hoặc khiến R không ghép nhánh như dự định.

## 7. Ví dụ minh họa

Các ví dụ sau minh họa từ một điều kiện đơn đến ba trường hợp phân loại.

**Ví dụ 1: chỉ kiểm tra số dương.**

```r
x <- 4
if (x > 0) {
  print("x is a positive number")
}
```

Vì `4 > 0` là TRUE, R chạy lệnh `print()`. Kết quả in ra là:

```text
[1] "x is a positive number"
```

**Ví dụ 2: thêm trường hợp còn lại.**

```r
x <- 7
if (x > 0) {
  print("x is a positive number")
} else {
  print("x is either a negative number or zero")
}
```

Vì `7 > 0` là TRUE, R chạy nhánh `if`; nhánh `else` bị bỏ qua. Kết quả in ra là:

```text
[1] "x is a positive number"
```

**Ví dụ 3: phân biệt dương, không và âm.**

```r
x <- 0
if (x > 0) {
  print("x is a positive number")
} else if (x == 0) {
  print("x is zero")
} else {
  print("x is a negative number")
}
```

Điều kiện đầu sai. Điều kiện `x == 0` đúng, nên chương trình in thông báo ở nhánh thứ hai và không xét nhánh cuối. Kết quả in ra là:

```text
[1] "x is zero"
```

Dấu `==` dùng để so sánh bằng nhau; dấu `<-` ở đầu ví dụ là phép gán giá trị cho biến. Hai toán tử này có mục đích khác nhau.

## 8. Thực hành

Viết một hàm R nhận điểm số từ 0 đến 100 và phân loại theo quy tắc giả định: từ 60 trở lên là “Đạt”; từ 0 đến dưới 60 là “Chưa đạt”. Giá trị ngoài khoảng 0–100 phải được báo là “Điểm không hợp lệ”. Dùng `if`, `else if` và `else`. Các ngưỡng này là quy ước giả định riêng cho bài tập.

Checklist:

- [ ] Định nghĩa hàm nhận một đối số là điểm.
- [ ] Kiểm tra điểm nhỏ hơn 0 hoặc lớn hơn 100 trước.
- [ ] Kiểm tra điểm từ 60 trở lên.
- [ ] Xử lý trường hợp còn lại là chưa đạt.
- [ ] Gọi hàm với điểm 75 và điểm 45 để tự kiểm tra.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Hàm dưới đây kiểm tra trường hợp không hợp lệ trước, rồi mới phân loại điểm hợp lệ:

```r
classify_score <- function(score) {
  if (score < 0 || score > 100) {
    "Điểm không hợp lệ"
  } else if (score >= 60) {
    "Đạt"
  } else {
    "Chưa đạt"
  }
}

classify_score(75)
#> [1] "Đạt"
classify_score(45)
#> [1] "Chưa đạt"
```

Với 75, điều kiện ngoài khoảng sai và điều kiện `score >= 60` đúng. Với 45, cả điều kiện ngoài khoảng lẫn điều kiện đạt đều sai, nên nhánh cuối trả về “Chưa đạt”. Trong R, biểu thức cuối của mỗi nhánh được trả về làm kết quả của hàm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm `else()` với `else`** — `else` là từ khóa không có ngoặc đơn; ngoặc nhọn dùng để bao khối mã.
- **Nhầm `==` với `<-`** — `==` so sánh hai giá trị, còn `<-` gán giá trị cho biến.
- **Nhầm `if` với cách xử lý cả vectơ** — `if` cần một giá trị logic duy nhất; nó không tự áp dụng điều kiện riêng cho từng phần tử.
- **Nhầm `else` là nhánh cho số âm** — với điều kiện `x > 0`, nhánh này gồm số âm và số không; hãy thêm `else if (x == 0)` nếu cần tách riêng.

## 10. Giải thích bằng lời của bạn

1. Câu lệnh điều kiện giải quyết vấn đề gì trong một chương trình?
2. Khi nào chỉ cần `if`, và khi nào nên thêm `else`?
3. R xử lý chuỗi `if` và `else if` theo thứ tự nào?
4. Vì sao cần kiểm tra giá trị ngoài phạm vi trước khi phân loại điểm?

## 11. Câu hỏi ôn tập

### Câu 1

Trong R, khi điều kiện của `if` là TRUE thì điều gì xảy ra?

A. Chạy các biểu thức trong khối `if`  
B. Chạy mọi nhánh trong câu lệnh  
C. Bỏ qua khối `if`  
D. Tự lặp lại điều kiện  

**Đáp án:** A. **Giải thích:** A đúng vì khối `if` chạy khi điều kiện đúng; B sai vì chỉ nhánh phù hợp đầu tiên chạy, C mô tả trường hợp sai, còn D không phải hành vi của `if`.

### Câu 2

Từ khóa nào xử lý trường hợp điều kiện `if` sai trong cấu trúc hai nhánh?

A. `otherwise`  
B. `else`  
C. `then`  
D. `next`  

**Đáp án:** B. **Giải thích:** B là từ khóa R dùng cho nhánh thay thế; A và C không phải từ khóa trong cấu trúc này, còn D không biểu thị nhánh điều kiện.

### Câu 3

Cho `x <- 0` và chuỗi điều kiện kiểm tra `x > 0`, rồi `x == 0`, rồi `else`. Nhánh nào chạy?

A. Nhánh đầu  
B. Nhánh cuối  
C. Không nhánh nào  
D. Nhánh `else if`  

**Đáp án:** D. **Giải thích:** D đúng vì điều kiện đầu sai và điều kiện thứ hai đúng; A sai do 0 không lớn hơn 0, B bị bỏ qua sau khi tìm được nhánh đúng, C sai vì có nhánh khớp.

### Câu 4

Đoạn nào ghép đúng nhánh `else` trong script R?

A. `if (x > 0) { print("Duong") }` kết thúc ở một dòng, rồi `else { print("Con lai") }` viết ở dòng kế tiếp  
B. `if (x > 0) { print("Duong") } else { print("Con lai") }` với `else` đặt ngay sau dấu `}` đóng khối `if`  
C. `if (x > 0) print("Duong") else() print("Con lai")` — dùng `else()` có ngoặc tròn  
D. `if x > 0 { print("Duong") } else { print("Con lai") }` — điều kiện không đặt trong ngoặc tròn  

**Đáp án:** B. **Giải thích:** B có cú pháp ngoặc đúng và đặt `else` cùng dòng với dấu đóng khối. A có thể khiến R phân tích dòng trước thành một câu lệnh hoàn chỉnh trước khi gặp `else`; C dùng `else()` sai, còn D thiếu ngoặc quanh điều kiện.

### Câu 5

Chọn tất cả phát biểu đúng về `if` trong R (chọn nhiều).

A. Điều kiện cần cho ra một giá trị logic duy nhất.  
B. Nhánh `else` chạy ngay cả khi nhánh `if` đã chạy.  
C. `else if` cho phép kiểm tra thêm điều kiện.  
D. Dấu `==` dùng để gán giá trị cho biến.  

**Đáp án:** A, C. **Giải thích:** A đúng vì `if` chọn theo một kết quả logic; C đúng vì `else if` bổ sung phép kiểm tra. B sai vì chỉ một nhánh chạy, còn D sai vì gán dùng `<-`.

### Câu 6

Trong cấu trúc `if` / `else if` / `else`, R xét các nhánh theo thứ tự từ trên xuống và chạy nhánh đầu tiên có điều kiện đúng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đúng; khi một điều kiện khớp, các nhánh phía sau không được thực hiện.

### Câu 7

Vì sao trong ví dụ phân loại số, điều kiện `x == 0` cần được đặt sau `x > 0` và trước nhánh `else` cuối cùng?

**Đáp án:** Điều kiện `x > 0` tách các số dương trước. Sau đó, `x == 0` nhận diện riêng số không; nếu không khớp điều kiện nào trước đó, nhánh `else` xử lý số âm.

## 12. Tóm tắt kiến thức

- Câu lệnh điều kiện khiến chương trình chọn hành động dựa trên TRUE/FALSE.
- `if` chạy khối mã khi điều kiện đúng; nếu sai, khối đó bị bỏ qua.
- `else` xử lý trường hợp còn lại, còn `else if` kiểm tra thêm trường hợp theo thứ tự.
- Điều kiện của `if` cần tạo một giá trị logic duy nhất.
- Viết điều kiện theo thứ tự hợp lý, dùng ngoặc nhọn và đặt `else` cùng dòng với dấu `}` trước đó trong script.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 2: thuật ngữ và đề kiểm tra](./09-on-tap-module-2.md) để củng cố các khái niệm và kiểm tra mức độ nắm vững R cơ bản.
