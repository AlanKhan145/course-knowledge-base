---
id: "gda-rprog--08"
title: "Hàm, đối số và bình luận trong R"
description: "Giải thích cách gọi hàm, truyền đối số, tra cứu trợ giúp và viết bình luận để mã R dễ chạy, dễ đọc."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ham-r", "lap-trinh-co-ban"]
objectives:
  - "Giải thích vai trò của R, RStudio, hàm, đối số và bình luận trong một đoạn mã R."
  - "Nhận diện cách gọi hàm bằng tên và đối số đặt trong dấu ngoặc đơn."
  - "Vận dụng print(), trợ giúp ? và dấu # trong một ví dụ đơn giản."
  - "Phân biệt tên hàm có chữ hoa và chữ thường trong R."
prerequisites:
  - "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
assessment: true
---

# Hàm, đối số và bình luận trong R
> [!SUMMARY] Tóm tắt nhanh
> Hàm giúp thực hiện lại một tác vụ bằng cách gọi tên hàm và cung cấp đối số trong ngoặc đơn. Bình luận bắt đầu bằng #, được R bỏ qua khi chạy và giúp con người hiểu mục đích của mã.

## 1. Tổng quan
Hãy hình dung R là động cơ ô tô dùng để xử lý dữ liệu, còn RStudio là chân ga và vô lăng giúp bạn điều khiển động cơ ấy qua một giao diện thuận tiện. R có điểm chung với Excel và SQL là đều hỗ trợ xử lý hoặc truy vấn dữ liệu, nhưng R linh hoạt vì bạn có thể viết chương trình để lặp lại quy trình. Trong Module 2, bạn bắt đầu học những thành phần cơ bản của mã R, trước hết là hàm, đối số và bình luận. Nắm được cách gọi hàm sẽ giúp bạn thực hiện tác vụ; viết bình luận sẽ giúp bạn và người khác hiểu vì sao mã được viết như vậy.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của R, RStudio, hàm, đối số và bình luận trong một đoạn mã R.
- [ ] Nhận diện cách gọi hàm bằng tên và đối số đặt trong dấu ngoặc đơn.
- [ ] Vận dụng `print()`, trợ giúp `?` và dấu `#` trong một ví dụ đơn giản.
- [ ] Phân biệt tên hàm có chữ hoa và chữ thường trong R.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem [Ôn tập Module 1: thuật ngữ và đề kiểm tra](../01-lam-quen-voi-r-va-rstudio/07-on-tap-module-1.md). Nhớ rằng R là ngôn ngữ và môi trường xử lý dữ liệu; RStudio cung cấp giao diện để soạn và chạy mã R. Bạn không cần biết lập trình trước: bài này giải thích các thành phần ngay từ đầu.

## 4. Thử đoán trước
1. Trong `print("Xin chào")`, phần nào là tên hàm và phần nào là thông tin được đưa vào hàm?
2. R có thực thi dòng `# kiểm tra dữ liệu` như một lệnh không?
3. `Print("Test")` có giống `print("Test")` trong R không?

## 5. Kiến thức cốt lõi

### 5.1. R, RStudio và cú pháp
R xử lý dữ liệu; RStudio là môi trường phát triển tích hợp giúp bạn viết, chạy và quản lý mã R. Có thể ví R như động cơ, còn RStudio là chân ga và vô lăng. Bạn cũng có thể dùng RStudio Cloud, phiên bản chạy trong trình duyệt, nên không cần cài phần mềm RStudio trên máy tính để bắt đầu. Nếu muốn, bạn cũng có thể cài RStudio để dùng trên máy cá nhân.

Mã R thường gọi hàm bằng dấu ngoặc đơn `()`. Để lưu giá trị vào tên biến, người học sẽ gặp toán tử `<-` hoặc dấu `=`; quy ước thông dụng là đặt tên liền nhau, chữ cái đầu thường, chẳng hạn `total_sales`. Biến và quy tắc đặt tên sẽ được học kỹ trong chủ đề “Biến, quy tắc đặt tên và kiểu dữ liệu”.

### 5.2. Sáu khái niệm nền tảng
Các khái niệm sau tạo nên nhiều đoạn mã R. Bảng chỉ giới thiệu nhanh; mỗi khái niệm có chủ đề học sâu hơn ở phần sau của khóa.

| Khái niệm | Ý nghĩa ngắn gọn | Chủ đề học kỹ |
|---|---|---|
| **function** (hàm) | Mã có thể tái sử dụng để làm một tác vụ cụ thể | Hàm, đối số và bình luận trong R |
| **comment** (bình luận) | Ghi chú cho người đọc mã; R bỏ qua khi chạy | Hàm, đối số và bình luận trong R |
| **variable** (biến) | Tên đại diện cho một giá trị để dùng về sau | Biến, quy tắc đặt tên và kiểu dữ liệu |
| **data type** (kiểu dữ liệu) | Loại giá trị, như chuỗi, số, logic hoặc ngày tháng | Biến, quy tắc đặt tên và kiểu dữ liệu; Ngày và giờ trong R với gói lubridate |
| **vector** (vectơ) | Dãy phần tử thường cùng kiểu dữ liệu | Vectơ, danh sách và cấu trúc dữ liệu trong R |
| **pipe** (pipe) | Cách nối các bước/hàm để thể hiện chuỗi thao tác | Pipe và cách viết mã R dễ đọc |

### 5.3. Hàm và đối số
Một **function** (hàm) là đoạn mã có thể tái sử dụng để thực hiện một tác vụ cụ thể. Bạn gọi hàm bằng tên, sau đó đặt thông tin cần thiết trong ngoặc đơn. Thông tin truyền vào hàm được gọi là **argument** (đối số); trong tài liệu lập trình, từ “tham số” đôi khi dùng để nói về những đầu vào này. Hàm có thể nhận một hoặc nhiều đối số, tùy chức năng.

```r
print("Hello, R!")
```

Ở đây `print` là tên hàm, còn chuỗi văn bản trong dấu ngoặc kép là đối số. Hàm `print()` hiển thị giá trị được cung cấp. Khi chạy lệnh trên, R in `Hello, R!` trong vùng kết quả.

### 5.4. Bình luận và trợ giúp
Một **comment** (bình luận) trong R bắt đầu bằng dấu `#`. R bỏ qua phần từ dấu `#` đến hết dòng đó khi thực thi. Bình luận mô tả hoặc giải thích mã để bạn và người khác dễ hiểu hơn.

```r
#In một lời nhắc ra vùng kết quả
print("Coding in R")
```

Để tìm hiểu một hàm có sẵn, nhập dấu `?` trước tên hàm vào bảng điều khiển RStudio, ví dụ `?print`. RStudio mở trang trợ giúp cho hàm đó; trang thường trình bày công dụng, đối số và cách dùng.

### 5.5. Gói và tidyverse
R có các **package** (gói), tức tập hợp hàm tái sử dụng do cộng đồng hoặc nhóm phát triển xây dựng. Có thể cài gói bằng `install.packages()`. Một bộ gói phổ biến là **tidyverse**; trong đó `ggplot2` hỗ trợ vẽ đồ thị, `dplyr` hỗ trợ xử lý dữ liệu và `tidyr` hỗ trợ tổ chức, làm sạch dữ liệu. Các gói, cách cài đặt và cách dùng sẽ được học kỹ trong Module 3.

```r
install.packages("tidyverse")
```

## 6. Giải thích chi tiết

### Từ tên hàm đến kết quả
Hãy đọc lời gọi hàm từ trái sang phải: tên hàm cho biết tác vụ, cặp ngoặc xác định vùng chứa đầu vào, còn đối số cho biết hàm cần xử lý thông tin nào. Với `print("Coding in R")`, hàm `print()` nhận một chuỗi và hiển thị chuỗi ấy. Dấu ngoặc kép bao quanh văn bản để R hiểu đó là chuỗi ký tự, thay vì tên một đối tượng.

Tên hàm trong R phân biệt chữ hoa và chữ thường. `print` và `Print` là hai tên khác nhau. R có hàm tên `print`, nhưng mặc định không có hàm tên `Print`, nên gọi `Print("Test")` sẽ báo lỗi `could not find function "Print"`. Khi gặp lỗi này, hãy kiểm tra chính tả và chữ hoa/chữ thường trước khi tìm nguyên nhân phức tạp hơn.

> [!TIP] Tra cứu đúng lúc
> Khi chưa rõ một hàm nhận đầu vào nào, thử `?ten_ham` trong RStudio. Đọc phần mô tả và ví dụ để hiểu cách gọi trước khi sửa mã.

Bình luận hướng tới người đọc mã, không phải máy tính. Một bình luận hữu ích giải thích mục đích hoặc lý do của bước làm. Lặp lại nguyên văn điều mã đã nói thường không giúp nhiều: `# dùng print` ngay trước `print("Coding in R")` ít thông tin hơn `# Hiển thị nhãn để kiểm tra đầu ra`.

> [!WARNING] Đặt dấu thăng
> Dấu `#` khiến phần còn lại của cùng dòng trở thành bình luận. Nếu đặt dấu này trước một lệnh, lệnh ấy sẽ không chạy. Đặt bình luận trên dòng riêng hoặc sau lệnh khi cần giải thích ngắn.

R và RStudio không phải cùng một thứ. R thực thi mã; RStudio là một giao diện để làm việc với R. Tương tự, hàm và gói cũng không đồng nghĩa: hàm thực hiện tác vụ, còn gói gom nhiều hàm và tài nguyên liên quan. Chẳng hạn `print()` là một hàm; tidyverse là một bộ gói. Bài này chỉ giới thiệu tên các gói để bạn nhận diện, phần cài đặt và sử dụng sẽ nằm ở Module 3.

## 7. Ví dụ minh họa
Giả sử bạn đang viết một đoạn mã để hiển thị lời nhắc trước khi kiểm tra một quy trình phân tích. Bạn muốn mã dễ đọc với người cùng nhóm.

**Bước 1: Gọi hàm để hiển thị chuỗi.**

```r
print("Coding in R")
```

`print` là hàm; `"Coding in R"` là đối số dạng chuỗi. Khi chạy, R hiển thị chính dòng chữ `Coding in R`.

**Bước 2: Thêm bình luận giải thích mục đích.**

```r
#Hiển thị nhãn để nhận biết đoạn mã đang chạy
print("Coding in R")
```

R bỏ qua dòng đầu vì nó bắt đầu bằng `#`. Dòng thứ hai vẫn chạy như trước. Bình luận cho biết lý do hiển thị dòng chữ, nhờ đó người khác không phải đoán mục đích.

**Bước 3: Tra cứu hàm khi cần.** Trong bảng điều khiển, nhập `?print`. Trang trợ giúp giải thích cách dùng `print()` và cung cấp ví dụ.

**Bước 4: Kiểm tra chữ hoa, chữ thường.** Nếu gõ `Print("Test")`, R không tìm thấy hàm có tên đó và báo `could not find function "Print"`. Sửa thành `print("Test")` để gọi đúng tên hàm có sẵn.

## 8. Thực hành
Tạo một đoạn mã ngắn để in lời nhắc `Kiểm tra dữ liệu` và ghi chú rằng dòng lệnh dùng để hiển thị nhãn. Sau đó xác định tên hàm, đối số và dòng mà R bỏ qua. Cuối cùng, hãy thử tra cứu `print()` bằng cú pháp trợ giúp.

- [ ] Viết một lời gọi `print()` với chuỗi `"Kiểm tra dữ liệu"`.
- [ ] Thêm một bình luận có dấu `#` ở dòng riêng để giải thích mục đích.
- [ ] Nêu tên hàm và đối số trong lời gọi.
- [ ] Mở trợ giúp bằng `?print`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
#Hiển thị nhãn dùng khi kiểm tra quy trình
print("Kiểm tra dữ liệu")
```

`print` là tên hàm, còn `"Kiểm tra dữ liệu"` là đối số. R bỏ qua dòng bình luận và hiển thị dòng chữ từ lời gọi hàm. Có thể nhập `?print` vào bảng điều khiển để xem trợ giúp.

</details>

## 9. Những lỗi thường gặp
- **Nhầm R với RStudio** — R xử lý và chạy mã; RStudio cung cấp giao diện để làm việc với R.
- **Nhầm tên hàm với đối số** — tên hàm đứng trước ngoặc; đối số nằm bên trong ngoặc.
- **Nhầm chữ hoa với chữ thường** — R phân biệt `print` và `Print`; dùng đúng tên hàm đã định nghĩa.
- **Nhầm bình luận với lệnh chạy** — nội dung sau `#` trên cùng dòng bị bỏ qua khi thực thi.

## 10. Giải thích bằng lời của bạn
Hãy tự viết câu trả lời ngắn vào ghi chú cá nhân:
1. R và RStudio đảm nhiệm hai vai trò khác nhau như thế nào?
2. Một lời gọi hàm gồm những phần nào? Dùng `print("Hello, R!")` để minh họa.
3. Đối số cung cấp thông tin gì cho hàm?
4. Dấu `#` ảnh hưởng thế nào đến việc R thực thi dòng mã?

## 11. Câu hỏi ôn tập

### Câu 1
Trong `print("Hello, R!")`, đâu là tên hàm?

A. `"Hello, R!"`  
B. `print`  
C. `()`  
D. `R`  

**Đáp án:** B. **Giải thích:** `print` là tên hàm. Chuỗi trong ngoặc là đối số; `()` bao quanh đối số, còn chữ R nằm trong chuỗi.

### Câu 2
Đối số trong một lời gọi hàm thường được đặt ở đâu?

A. Sau dấu `#`  
B. Trong dấu ngoặc nhọn `{}`  
C. Trong dấu ngoặc đơn `()`  
D. Sau dấu `?`  

**Đáp án:** C. **Giải thích:** Đối số được đặt trong ngoặc đơn sau tên hàm. Dấu `#` bắt đầu bình luận, `{}` dùng cho các cấu trúc mã khác, còn `?` mở trợ giúp.

### Câu 3
Cách nào dùng để mở trợ giúp cho hàm `print` trong R?

A. `help(print())`  
B. `#print`  
C. `print?`  
D. `?print`  

**Đáp án:** D. **Giải thích:** Cú pháp được dùng là dấu hỏi trước tên hàm. Các lựa chọn khác không phải cú pháp trợ giúp được giới thiệu ở đây.

### Câu 4
Bạn muốn R bỏ qua một ghi chú giải thích trên một dòng riêng. Cách nào phù hợp? (chọn một)

A. Bắt đầu dòng bằng `#`  
B. Đặt ghi chú trong `print()`  
C. Viết ghi chú sau tên hàm mà không có ký hiệu  
D. Đặt ghi chú trong dấu ngoặc đơn  

**Đáp án:** A. **Giải thích:** Dấu `#` mở đầu bình luận và R bỏ qua phần còn lại của dòng. Các cách khác có thể bị hiểu là mã hoặc đối số.

### Câu 5
Chọn tất cả phát biểu đúng về `print("Coding in R")`.

A. `print` là tên hàm.  
B. `"Coding in R"` là đối số dạng chuỗi.  
C. Dòng lệnh không thể hiển thị văn bản.  
D. Tên hàm trong R không phân biệt chữ hoa và chữ thường.  

**Đáp án:** A, B. **Giải thích:** `print` là hàm và chuỗi trong ngoặc là đối số. `print()` có thể hiển thị văn bản; R phân biệt chữ hoa và chữ thường.

### Câu 6
Trong R, `Print("Test")` chắc chắn gọi cùng hàm với `print("Test")` vì R bỏ qua khác biệt chữ hoa và chữ thường. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Sai. Tên hàm phân biệt chữ hoa và chữ thường; `Print` khác `print` và sẽ báo không tìm thấy hàm `Print` nếu hàm đó chưa được định nghĩa.

### Câu 7
Nêu ngắn gọn vai trò của hàm và bình luận trong một đoạn mã R.

**Đáp án:** Hàm thực hiện một tác vụ và có thể được gọi lại bằng tên cùng các đối số phù hợp. Bình luận bắt đầu bằng `#`, được R bỏ qua khi chạy và giúp người đọc hiểu mục đích của mã.

## 12. Tóm tắt kiến thức
- R là động cơ xử lý và chạy mã; RStudio cung cấp giao diện để viết và điều khiển mã R.
- Hàm là mã tái sử dụng cho tác vụ cụ thể; tên hàm thường theo sau bởi đối số trong `()`.
- `print()` hiển thị giá trị được cung cấp; dùng `?print` để mở trợ giúp.
- R phân biệt chữ hoa và chữ thường, nên `Print` không tự động tương đương `print`.
- Bình luận bắt đầu bằng `#`, được bỏ qua khi chạy và giúp mã dễ hiểu hơn.
- Các chủ đề về biến, kiểu dữ liệu, vectơ, pipe và gói sẽ được học sâu hơn ở những phần tiếp theo.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Biến, quy tắc đặt tên và kiểu dữ liệu](./02-bien-quy-tac-dat-ten-va-kieu-du-lieu.md) để học cách lưu giá trị, đặt tên rõ ràng và nhận biết loại dữ liệu mà các hàm có thể xử lý.
