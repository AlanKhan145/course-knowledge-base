---
id: "gda-rprog--44"
title: "Ôn tập Module 6 và tổng kết khóa"
description: "Hệ thống hóa cách tạo báo cáo tái lập bằng R Markdown và kết nối quy trình R từ nhập dữ liệu đến chia sẻ kết quả."
order: 5
duration: 35
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r-markdown", "on-tap"]
objectives:
  - "Giải thích vai trò của R Markdown, Markdown, YAML và các thành phần của tệp .Rmd."
  - "So sánh code chunk, mã in-line và cách kết xuất báo cáo bằng Knit."
  - "Lựa chọn định dạng đầu ra phù hợp với người đọc và mục đích chia sẻ."
  - "Mô tả quy trình phân tích dữ liệu trong R từ nhập dữ liệu đến báo cáo."
prerequisites:
  - "Định dạng đầu ra: HTML, PDF, Word, bản trình bày, bảng điều khiển và Shiny"
assessment: true
---

# Ôn tập Module 6 và tổng kết khóa

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn nối các thành phần của R Markdown thành một quy trình báo cáo có thể chạy lại, đọc và chia sẻ. Sau đó, bạn sẽ nhìn lại sáu module để thấy R hỗ trợ toàn bộ hành trình phân tích dữ liệu như thế nào.

## 1. Tổng quan

Module 6 tập trung vào cách ghi lại một phân tích và biến nó thành báo cáo. Tệp R Markdown kết hợp văn bản giải thích, mã R và kết quả chạy mã. Nhờ vậy, người phân tích có thể trình bày câu hỏi, cách xử lý dữ liệu, biểu đồ và kết luận trong cùng một tài liệu.

Một báo cáo tốt không chỉ lưu kết quả. Nó giúp bên liên quan hiểu phát hiện đến từ đâu, xem lại quy trình và phản hồi để nhóm cải thiện công việc. Khi dữ liệu được cập nhật, một mẫu báo cáo có thể chạy lại để làm mới các kết quả thay vì phải sửa từng con số bằng tay.

Bài ôn này vừa củng cố kiến thức về R Markdown, vừa nối kiến thức cả khóa: từ làm quen R, viết mã và dùng gói, đến làm sạch, trực quan hóa và báo cáo. Các câu hỏi cuối bài kiểm tra khả năng nhớ thuật ngữ lẫn lựa chọn cách làm trong tình huống thực tế.

## 2. Mục tiêu học tập

- [ ] Giải thích cấu trúc cơ bản của tệp .Rmd và vai trò của từng phần.
- [ ] Phân biệt YAML header, Markdown, mã in-line và code chunk.
- [ ] Chọn cách kết xuất và định dạng đầu ra phù hợp với nhu cầu.
- [ ] Tóm tắt các bước chính của quy trình phân tích dữ liệu bằng R.

## 3. Kiến thức cần chuẩn bị

Nếu cần xem lại cách viết tệp, hãy đọc [Soạn tệp R Markdown: YAML, định dạng Markdown, mã in-line và Knit](./02-soan-tep-rmd-yaml-markdown-va-knit.md). Để ôn cách chạy và kiểm soát mã trong báo cáo, xem [Code chunk và xuất báo cáo bằng nút Knit](./03-code-chunk-va-xuat-bao-cao.md). Bài gần nhất là [Định dạng đầu ra: HTML, PDF, Word, bản trình bày, bảng điều khiển và Shiny](./04-dinh-dang-dau-ra-html-pdf-word-trinh-bay-shiny.md).

Bạn cũng nên nhớ những kỹ năng trước đó: dùng `read_csv()` để đọc dữ liệu, `select()` và `rename()` để chọn hoặc đổi tên cột, `filter()` để lọc hàng, `mutate()` để tạo biến, `group_by()` và `summarize()` để tổng hợp, rồi dùng `ggplot()` cùng các lớp hình học để trực quan hóa.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
  M1["Module 1 R và RStudio"] --> M2["Module 2 Lập trình cơ bản"]
  M2 --> M3["Module 3 Gói tidyverse và pipe"]
  M3 --> M4["Module 4 Khung dữ liệu và làm sạch"]
  M4 --> M5["Module 5 Trực quan hóa ggplot2"]
  M5 --> M6["Module 6 Báo cáo R Markdown"]
  M6 --> R["Nhập dữ liệu"]
  R --> S["Làm sạch và biến đổi"]
  S --> T["Tóm tắt và trực quan hóa"]
  T --> B["Báo cáo và chia sẻ"]
```

Module 1 giúp bạn định hướng trong R và RStudio; Module 2 cung cấp nền tảng về hàm, biến, kiểu dữ liệu và điều kiện. Module 3 giới thiệu gói, tidyverse và pipe để tổ chức mã. Module 4 đưa các công cụ đó vào khung dữ liệu và quy trình làm sạch.

Module 5 dùng ggplot2 để chuyển dữ liệu thành biểu đồ có thể giải thích. Module 6 đưa mã, diễn giải và kết quả vào một báo cáo có thể kết xuất lại. Nhìn tổng thể, quy trình là nhập dữ liệu → làm sạch → tóm tắt → trực quan hóa → báo cáo. Chẳng hạn, bạn có thể đọc bằng `read_csv()`, lọc bằng `filter()`, tổng hợp bằng `summarize()`, vẽ bằng `ggplot()` rồi Knit tệp .Rmd.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **R Markdown** (định dạng tài liệu động với R) | Định dạng tệp kết hợp văn bản, mã R và kết quả để ghi lại các bước phân tích, kết luận và tạo báo cáo có thể chạy lại. | Một tệp .Rmd chứa phần giải thích, phép tính và biểu đồ. |
| **Markdown** (cú pháp định dạng văn bản) | Cách viết văn bản đơn giản bằng ký hiệu để tạo tiêu đề, danh sách, liên kết, chữ đậm hoặc nghiêng. | `**Quan trọng**` hiển thị chữ đậm. |
| **YAML** (ngôn ngữ đánh dấu dễ đọc) | Cách khai báo metadata ở đầu tệp; header được bao bởi ba dấu gạch ngang và có thể đặt tiêu đề, ngày, định dạng đầu ra. | `output: html_document` |
| **metadata** (siêu dữ liệu) | Thông tin mô tả tài liệu hoặc dữ liệu, chẳng hạn tiêu đề, tác giả, ngày và kiểu đầu ra. | Metadata cho biết báo cáo có tiêu đề gì. |
| **code chunk** (khối mã) | Đoạn mã R được nhúng trong .Rmd để thực thi; có thể hiển thị mã, kết quả, chú thích hoặc tên chunk. | Chunk gọi `library(tidyverse)`. |
| **in-line code** (mã in-line) | Mã ngắn nằm ngay trong câu văn và được tính khi kết xuất, hữu ích để diễn giải hoặc hiển thị kết quả tại chỗ. | `` `r 2 + 2` `` hiển thị kết quả trong câu. |
| **Knit** (kết xuất) | Lệnh chạy nội dung trong tệp R Markdown và chuyển nó thành tài liệu đầu ra theo cấu hình. | Nhấn Knit để tạo báo cáo HTML. |
| **html_document** (tài liệu HTML) | Tùy chọn đầu ra tạo tài liệu HTML dễ đọc trên trình duyệt và thuận tiện chia sẻ. | `output: html_document` |
| **pdf_document** (tài liệu PDF) | Tùy chọn đầu ra tạo PDF; thường cần LaTeX để kết xuất. | `output: pdf_document` |
| **flexdashboard** (bảng điều khiển linh hoạt) | Công cụ tạo dashboard gồm các vùng nội dung như biểu đồ, thanh bên, tab hoặc hộp giá trị. | Sắp xếp nhiều biểu đồ vào các khu vực của dashboard. |
| **Shiny** (ứng dụng web tương tác) | Cách xây dựng ứng dụng web tương tác bằng R; trong R Markdown có thể dùng runtime Shiny. | YAML có `runtime: shiny`. |
| **R Notebook** (sổ tay R) | Tùy chọn tương tác cho phép chạy mã và xem biểu đồ trực tiếp, hữu ích khi cộng tác khám phá phân tích. | Chạy một chunk để xem kết quả ngay trong tài liệu. |
| **mẫu báo cáo** (report template) | Tài liệu có cấu trúc và mã đã chuẩn bị để dùng lại; cập nhật dữ liệu rồi chạy lại để tạo báo cáo định kỳ. | Mẫu báo cáo tháng tự tính lại tóm tắt và biểu đồ. |

## 6. Ví dụ minh họa

Giả sử nhóm cần báo cáo tóm tắt dữ liệu chim cánh cụt cho đồng nghiệp không dùng R. Bạn có dữ liệu, muốn giữ lại quy trình và cần một tệp có thể đọc trên trình duyệt.

1. Tạo tệp .Rmd. Phần YAML đầu tệp mô tả tài liệu và định dạng đầu ra:

```yaml
---
title: "Tóm tắt dữ liệu"
output: html_document
---
```

2. Viết tiêu đề và giải thích bằng Markdown. Ví dụ `## Kết quả` tạo tiêu đề cấp nhỏ hơn `# Tổng quan`, còn `**phát hiện chính**` hiển thị chữ đậm. Cú pháp chỉ phục vụ định dạng; người đọc thấy văn bản đã định dạng.

3. Đưa mã cần chạy vào một code chunk:

````r
```{r loading-packages}
library(tidyverse)
library(palmerpenguins)
```
````

Đặt tên chunk giúp tìm và tổ chức mã. Trong RStudio có thể chèn chunk từ menu hoặc dùng Ctrl + Alt + I trên PC, Command + Option + I trên Mac. Mã in-line phù hợp cho một biểu thức ngắn nằm trong câu; chunk phù hợp cho nhiều dòng mã, biểu đồ hoặc kết quả cần trình bày riêng.

4. Nhấn Knit để chạy các phần mã và tạo HTML. Nếu mã lỗi, hãy đọc thông báo, kiểm tra tên gói hoặc đối tượng, rồi chạy lại. HTML thuận tiện đọc trên trình duyệt và tập trung vào nội dung; nếu cần tài liệu Word để biên tập hoặc PDF để phân phối theo bố cục cố định, chọn đầu ra tương ứng trong YAML hoặc menu Knit. Không nên chọn Shiny chỉ để có trang HTML tĩnh: Shiny dành cho nội dung tương tác cần chạy ứng dụng.

## 7. Những lỗi thường gặp

- **Tệp .Rmd và báo cáo HTML:** .Rmd là tài liệu nguồn có thể chỉnh sửa, gồm metadata, văn bản và mã. HTML là một đầu ra đã kết xuất, gồm nội dung đọc được và có thể chứa kết quả phân tích. Người nhận HTML không cần biết R để đọc báo cáo.
- **YAML và Markdown:** YAML khai báo metadata ở đầu tệp và có dấu phân cách `---`; Markdown định dạng nội dung văn bản bên dưới.
- **Code chunk và mã in-line:** chunk chứa mã R để thực hiện một khối công việc; mã in-line chèn biểu thức ngắn ngay trong câu văn.
- **Kết xuất và chỉnh sửa:** Knit tạo đầu ra từ tài liệu nguồn. Khi cần sửa mã hoặc nội dung, sửa .Rmd rồi Knit lại; không xem tệp HTML/PDF là nơi lưu quy trình có thể tái lập.
- **HTML tĩnh và Shiny:** HTML thường phù hợp để đọc nội dung; Shiny hỗ trợ ứng dụng có tương tác và cần thiết lập runtime phù hợp.
- **Bảng điều khiển và bản trình bày:** flexdashboard tổ chức nội dung thành các vùng dashboard; các định dạng như PowerPoint hoặc ioslides tạo bản trình bày theo từng trang/slide.

> [!TIP] Mẹo kiểm tra
> Trước khi Knit, hãy đọc YAML, chạy thử các chunk quan trọng và kiểm tra xem báo cáo có thể được hiểu nếu người đọc không xem mã hay không.

## 8. Câu hỏi ôn tập

### Câu 1

R Markdown phù hợp nhất với mục tiêu nào?

A. Tạo tài liệu kết hợp văn bản, mã R và kết quả phân tích  
B. Thay thế hoàn toàn mọi cơ sở dữ liệu  
C. Chỉ dùng để tạo biểu đồ tương tác  
D. Chỉ lưu các lệnh mà không có phần giải thích  

**Đáp án:** A. **Giải thích:** R Markdown kết nối mã nguồn, văn bản và đầu ra thành tài liệu động. B, C và D đều giới hạn sai phạm vi sử dụng.

### Câu 2

Ba thành phần cơ bản thường gặp trong tệp .Rmd là gì?

A. Bảng tính, cơ sở dữ liệu và trang web  
B. Metadata, code chunk và văn bản  
C. Chỉ có mã R, không có phần khác  
D. Biểu đồ, ảnh và tệp PDF  

**Đáp án:** B. **Giải thích:** Tệp có metadata ở đầu, văn bản diễn giải và các khối mã. Các lựa chọn còn lại không mô tả cấu trúc tệp .Rmd.

### Câu 3

YAML header thường được đặt ở đâu và dùng để làm gì?

A. Cuối báo cáo, để lưu biểu đồ  
B. Bên trong mỗi câu văn, để in nghiêng  
C. Ở đầu tệp, giữa hai dòng `---`, để khai báo metadata  
D. Trong code chunk, để cài mọi gói R  

**Đáp án:** C. **Giải thích:** YAML header nằm đầu tệp và có thể khai báo tiêu đề, ngày hoặc kiểu đầu ra. Nó không thay thế mã cài gói hay cú pháp văn bản.

### Câu 4

Đoạn nào cấu hình đầu ra HTML hợp lệ trong YAML?

A. `html_document: output`  
B. `output = html_document`  
C. `output: "HTML file"`  
D. `output: html_document`  

**Đáp án:** D. **Giải thích:** YAML dùng cặp khóa và giá trị `output: html_document`. A và C không khai báo đúng giá trị đầu ra; B là cú pháp gán kiểu R, không phải cú pháp YAML.

### Câu 5

Trên PC, phím tắt nào được nêu để chèn code chunk trong RStudio?

A. Ctrl + Alt + I  
B. Ctrl + Shift + S  
C. Alt + F4  
D. Ctrl + Enter  

**Đáp án:** A. **Giải thích:** Phím tắt chèn chunk trên PC là Ctrl + Alt + I; trên Mac là Command + Option + I. Các tổ hợp còn lại không phải phím tắt được nêu cho thao tác này.

### Câu 6

Chọn tất cả cú pháp Markdown đúng theo chức năng được mô tả. (chọn nhiều)

A. `# Tiêu đề` tạo tiêu đề  
B. `**chữ đậm**` tạo chữ đậm  
C. `*chữ nghiêng*` tạo chữ nghiêng  
D. `## Tiêu đề` tạo tiêu đề lớn hơn `# Tiêu đề`  

**Đáp án:** A, B, C. **Giải thích:** Dấu thăng nhiều hơn tạo cấp tiêu đề nhỏ hơn, nên D đảo ngược quy tắc. A, B và C dùng đúng cú pháp.

### Câu 7

Bạn muốn chèn một phép tính ngắn ngay trong câu giải thích để kết quả xuất hiện cùng văn bản. Nên dùng gì?

A. Một tệp CSV  
B. Mã in-line  
C. Một dashboard  
D. YAML header  

**Đáp án:** B. **Giải thích:** Mã in-line đặt biểu thức ngắn trong câu và hiển thị kết quả khi kết xuất. Chunk phù hợp hơn với một khối mã hoặc biểu đồ; YAML và CSV có mục đích khác.

### Câu 8

Code chunk trong .Rmd có vai trò nào? (chọn nhiều)

A. Chỉ đặt tiêu đề tài liệu  
B. Thực thi mã R  
C. Có thể hiển thị mã và kết quả  
D. Có thể được đặt tên và thêm chú thích  

**Đáp án:** B, C, D. **Giải thích:** Chunk chạy mã, có thể trình bày mã/kết quả và được đặt tên hoặc chú thích. Đặt tiêu đề tài liệu thuộc metadata hoặc văn bản.

### Câu 9

Đúng hay sai: Nhấn Knit sẽ kết xuất tệp .Rmd thành đầu ra theo định dạng được chọn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Knit thực thi nội dung cần thiết và tạo báo cáo theo cấu hình đầu ra. Nó không chỉ lưu tệp nguồn.

### Câu 10

Một bên liên quan muốn nhận tài liệu Word để tiếp tục biên tập. Giá trị nào phù hợp nhất cho `output`?

A. `html_document`  
B. `pdf_document`  
C. `word_document`  
D. `flexdashboard`  

**Đáp án:** C. **Giải thích:** `word_document` tạo tài liệu Word. HTML là tài liệu trình duyệt, PDF là đầu ra PDF, còn flexdashboard tạo bố cục bảng điều khiển.

### Câu 11

Muốn tạo ứng dụng web tương tác từ tài liệu R Markdown, lựa chọn nào phù hợp?

A. Chỉ thêm tiêu đề Markdown  
B. Đổi phần mở rộng thành .docx  
C. Dùng `output: pdf_document`  
D. Khai báo `runtime: shiny` trong YAML  

**Đáp án:** D. **Giải thích:** Shiny là lựa chọn để tạo ứng dụng web tương tác; YAML cần runtime Shiny. PDF và Word là tài liệu xuất, không tự tạo ứng dụng tương tác.

### Câu 12

Một báo cáo cần nhiều biểu đồ, thanh bên và các tab nội dung. Công cụ nào được thiết kế cho bố cục dashboard?

A. flexdashboard  
B. `read_csv()`  
C. Markdown in nghiêng  
D. `pdf_document`  

**Đáp án:** A. **Giải thích:** flexdashboard hỗ trợ tổ chức dashboard với biểu đồ, thanh bên và tab. Các lựa chọn khác lần lượt là hàm đọc tệp, cú pháp định dạng và định dạng PDF.

### Câu 13

Đúng hay sai: Tệp .Rmd và báo cáo HTML là cùng một loại tệp, có thể thay thế nhau mà vẫn giữ nguyên mã nguồn chỉnh sửa.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** .Rmd là nguồn có thể chỉnh sửa với metadata, mã và văn bản. HTML là đầu ra kết xuất để đọc/chia sẻ; không nên dựa vào HTML để giữ quy trình mã nguồn.

### Câu 14

Vì sao mẫu báo cáo hữu ích khi cần lập báo cáo định kỳ?

A. Vì mẫu loại bỏ nhu cầu kiểm tra kết quả  
B. Vì chỉ cần cập nhật dữ liệu rồi chạy lại để tự động tạo phần lớn nội dung  
C. Vì báo cáo không còn cần giải thích  
D. Vì mẫu tự bảo đảm dữ liệu không có thiên lệch  

**Đáp án:** B. **Giải thích:** Mẫu giúp tái sử dụng cấu trúc và mã, nên có thể cập nhật dữ liệu rồi kết xuất lại. Người phân tích vẫn phải kiểm tra kết quả, diễn giải và giới hạn dữ liệu; mẫu không tự loại bỏ thiên lệch.

### Câu 15

Viết các bước chính của quy trình tổng hợp từ khi dữ liệu được nhập đến khi kết quả được chia sẻ. Nêu một hàm R phù hợp cho ít nhất ba bước.

**Đáp án:** Đọc dữ liệu bằng `read_csv()`, làm sạch/lọc bằng `filter()` hoặc biến đổi bằng `mutate()`, tóm tắt bằng `group_by()` và `summarize()`, trực quan hóa bằng `ggplot()`, rồi đưa nội dung vào R Markdown và Knit thành báo cáo.

### Câu 16

Nêu một điểm khác nhau giữa R Notebook và báo cáo tĩnh được Knit, cùng một tình huống phù hợp cho mỗi loại.

**Đáp án:** R Notebook cho phép chạy mã và xem biểu đồ trực tiếp, phù hợp khi khám phá hoặc cộng tác. Báo cáo tĩnh như HTML/PDF phù hợp khi cần chia sẻ kết quả đã trình bày ổn định cho người đọc.

## 9. Tóm tắt kiến thức

- R Markdown kết hợp văn bản, mã R và kết quả để ghi lại quy trình phân tích và kết luận.
- YAML header lưu metadata và cấu hình đầu ra; Markdown định dạng phần văn bản.
- Code chunk chạy các khối mã; mã in-line chèn biểu thức ngắn ngay trong câu.
- Knit kết xuất tệp nguồn thành HTML, PDF, Word hoặc định dạng đã chọn.
- R Notebook hỗ trợ chạy mã và xem biểu đồ trực tiếp; flexdashboard tạo dashboard; Shiny tạo ứng dụng web tương tác.
- Sáu module kết nối thành quy trình: nhập dữ liệu, làm sạch, tóm tắt, trực quan hóa và báo cáo.
- Mẫu báo cáo giúp tái sử dụng quy trình, nhưng vẫn cần kiểm tra dữ liệu và giải thích kết quả.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming. Bước tiếp theo là Khóa 8, **Complete a Case Study**, nơi bạn vận dụng quy trình phân tích để hoàn thiện một nghiên cứu tình huống.
