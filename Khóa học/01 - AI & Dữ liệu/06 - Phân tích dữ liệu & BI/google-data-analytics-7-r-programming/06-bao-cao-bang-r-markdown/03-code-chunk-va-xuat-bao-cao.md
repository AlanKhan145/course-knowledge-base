---
id: "gda-rprog--42"
title: "Code chunk và xuất báo cáo bằng nút Knit"
description: "Tạo code chunk có cấu trúc, kiểm soát phần mã và thông báo hiển thị, rồi xuất báo cáo R Markdown bằng Knit."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r-markdown", "code-chunk"]
objectives:
  - "Giải thích vai trò và thành phần của code chunk trong tệp R Markdown."
  - "Tạo chunk nạp gói, đặt tên và chọn tùy chọn hiển thị phù hợp."
  - "Mô tả quy trình Knit và so sánh cách chọn HTML, PDF, Word."
  - "Vận dụng mẫu báo cáo để tổ chức công việc phân tích định kỳ."
prerequisites:
  - "Soạn tệp R Markdown: YAML, định dạng Markdown, mã in-line và Knit"
assessment: true
---

# Code chunk và xuất báo cáo bằng nút Knit

> [!SUMMARY] Tóm tắt nhanh
> Code chunk đưa mã R vào báo cáo để chạy phân tích và hiển thị mã hoặc kết quả theo lựa chọn. Bài này hướng dẫn tạo chunk nạp gói, kiểm soát nội dung, rồi dùng Knit để tạo tệp HTML, PDF hoặc Word có thể chia sẻ.

## 1. Tổng quan

Một báo cáo phân tích thường cần kết hợp giải thích bằng văn bản, mã xử lý và kết quả. Nếu chúng nằm rời rạc, người đọc khó kiểm tra kết quả được tạo ra thế nào và người viết dễ quên cập nhật một phần khi dữ liệu thay đổi. R Markdown giải quyết việc đó bằng cách ghép văn bản, mã R và đầu ra trong một tệp `.Rmd`. Bài này nối tiếp [Soạn tệp R Markdown: YAML, định dạng Markdown, mã in-line và Knit](./02-soan-tep-rmd-yaml-markdown-va-knit.md), tập trung vào code chunk và thao tác xuất báo cáo.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò và thành phần của code chunk trong tệp R Markdown.
- [ ] Tạo chunk nạp gói, đặt tên và chọn tùy chọn hiển thị phù hợp.
- [ ] Mô tả quy trình Knit và so sánh cách chọn HTML, PDF, Word.
- [ ] Vận dụng mẫu báo cáo để tổ chức công việc phân tích định kỳ.

## 3. Kiến thức cần chuẩn bị

Trong [Soạn tệp R Markdown: YAML, định dạng Markdown, mã in-line và Knit](./02-soan-tep-rmd-yaml-markdown-va-knit.md), bạn đã gặp YAML, cú pháp Markdown, mã in-line và khái niệm Knit. Hãy nhớ YAML mô tả thông tin và định dạng đầu ra của tài liệu; phần thân kết hợp nội dung đọc được với mã.

Một tệp `.Rmd` không phải chỉ là tập lệnh R: nó còn chứa văn bản giải thích. Khi Knit, các chunk được chạy theo thứ tự trong một lần dựng báo cáo. Vì vậy, báo cáo có thể tái tạo được nếu dữ liệu, gói và các bước cần thiết đều sẵn sàng.

## 4. Thử đoán trước

1. Nếu muốn chạy mã nhưng không in mã lệnh vào báo cáo, tùy chọn chunk nào có thể giúp?
2. Vì sao một chunk nạp gói thường được đặt gần đầu tài liệu?
3. Khi đổi YAML từ HTML sang PDF, bạn cần làm gì để tạo bản PDF mới?

## 5. Kiến thức cốt lõi

### 5.1. Code chunk làm gì?

**Code chunk** (đoạn mã) là đoạn mã được nhúng trong tệp R Markdown. Nó chạy mã R và có thể đưa kết quả vào báo cáo. Theo thiết lập mặc định thường gặp, tài liệu hiển thị cả mã lệnh lẫn kết quả; bạn có thể thay đổi cách hiển thị bằng tùy chọn chunk.

Chunk có thể có chú thích và tên. Tên giúp bạn nhận diện mục đích của nó khi xem tệp, tìm lỗi hoặc quản lý đầu ra. Ví dụ, `loading-packages` cho biết chunk nạp các gói cần dùng.

### 5.2. Tạo chunk nạp gói

Bắt đầu bằng một tiêu đề Markdown như `## Thiết lập môi trường`, rồi thêm chú thích cho người đọc, chẳng hạn “Tải tidyverse và palmerpenguins”. Trong RStudio, bạn có thể chèn chunk từ menu hoặc dùng phím tắt: PC là `Ctrl + Alt + I`; Mac là `Command + Option + I`.

Khung mã dưới đây là nội dung của tệp `.Rmd`. Hàng rào ngoài dùng dấu ngã để hiển thị nguyên vẹn hàng rào chunk bên trong.

~~~markdown
## Thiết lập môi trường

Tải tidyverse và palmerpenguins.

```{r loading_packages}
library(tidyverse)
library(palmerpenguins)
```
~~~

Dòng mở đầu có dạng ```` ```{r tên_chunk} ````; dòng đóng là ba dấu backtick riêng. Tên ở đây là `loading_packages`. Các lệnh `library()` nạp gói vào phiên R để những hàm của gói có thể được sử dụng trong các chunk tiếp theo. Hãy chạy chunk để kiểm tra lỗi trước khi Knit toàn bộ tài liệu.

### 5.3. Chọn nội dung xuất hiện

Tùy chọn chunk đặt sau tên chunk, ngăn cách bằng dấu phẩy. Có thể tắt thông báo nạp gói và cảnh báo để báo cáo gọn hơn, hoặc ẩn mã nếu người đọc chỉ cần kết quả.

~~~markdown
```{r loading_packages, message=FALSE, warning=FALSE}
library(tidyverse)
library(palmerpenguins)
```
~~~

- `message = FALSE` ẩn các thông báo mà lệnh có thể in ra, ví dụ thông tin khi nạp gói.
- `warning = FALSE` ẩn cảnh báo trong đầu ra; chỉ nên dùng khi bạn đã hiểu và xử lý cảnh báo cần thiết.
- `echo = FALSE` ẩn mã nguồn của chunk trong báo cáo, nhưng chunk vẫn chạy và kết quả vẫn có thể xuất hiện.

Các tùy chọn có thể kết hợp: ```` ```{r loading_packages, message=FALSE, warning=FALSE, echo=FALSE} ````. Đừng nhầm việc ẩn thông báo với việc sửa lỗi: nếu mã bị lỗi, Knit vẫn có thể dừng.

### 5.4. Knit và định dạng báo cáo

**Knit** là thao tác chạy nội dung R Markdown và kết hợp mã, kết quả với văn bản thành báo cáo hoàn chỉnh. Nút Knit trong RStudio có menu thả xuống cho các lựa chọn HTML, PDF và Word. Bạn cũng có thể đặt định dạng trong YAML rồi nhấn Knit để tạo lại tài liệu theo cấu hình mới.

| Định dạng | Cách chọn | Lưu ý |
|---|---|---|
| HTML | Chọn HTML trong menu Knit hoặc đặt `output: html_document` trong YAML | Phù hợp để đọc trên trình duyệt; tập trung vào nội dung và không hỗ trợ ngắt trang theo cách tài liệu in thường cần. |
| PDF | Chọn PDF trong menu Knit hoặc đặt `output: pdf_document` rồi Knit | Cần có LaTeX trên máy để dựng PDF. |
| Word | Chọn Word trong menu Knit hoặc đặt `output: word_document` rồi Knit | Tạo tài liệu có thể tiếp tục chỉnh sửa trong Word. |

Ví dụ YAML đặt đầu tệp để chuyển đầu ra sang PDF:

```yaml
output: pdf_document
```

Sau khi sửa YAML, nhấn Knit lại. Chuyển đổi sang PDF không chỉ là đổi tên phần mở rộng; trình dựng phải thực sự tạo tài liệu PDF.

### 5.5. Luồng làm việc trong báo cáo

Một tài liệu có thể chia phân tích thành các chunk theo nhiệm vụ: nạp gói, xử lý dữ liệu, tạo biểu đồ. Thứ tự giúp người đọc hiểu quy trình và bảo đảm các đối tượng được tạo trước khi dùng.

```mermaid
flowchart LR
    A["Chunk nạp gói"] --> B["Chunk phân tích"] --> C["Chunk biểu đồ"] --> D["Knit"]
```

R Markdown chuyển được thành nhiều loại đầu ra và giúp tạo báo cáo dễ chia sẻ, dùng lại. Một mẫu báo cáo định kỳ có thể tự xử lý các bước đã viết sẵn sau khi dữ liệu được cập nhật; người làm vẫn cần kiểm tra dữ liệu mới, lỗi và cách diễn giải trước khi phát hành.

## 6. Giải thích chi tiết

Chunk biến báo cáo thành một quy trình có thể chạy lại. Thay vì sao chép thủ công một bảng kết quả vào tài liệu, bạn giữ mã tạo bảng cạnh phần giải thích. Khi dữ liệu thay đổi, Knit chạy lại mã và cập nhật đầu ra. Điều này tăng tính minh bạch vì người đọc có thể thấy bằng chứng, mã và phần giải thích trong cùng tài liệu.

Tên chunk hữu ích khi tài liệu dài. Chẳng hạn, tên `loading_packages` mô tả mục tiêu của chunk rõ hơn một chunk không tên. Chia nội dung theo công việc cũng giúp khoanh vùng lỗi: nếu bước biểu đồ không chạy, bạn có thể kiểm tra chunk tạo dữ liệu và chunk vẽ biểu đồ liên quan.

Tùy chọn hiển thị cho phép kiểm soát nội dung không cần thiết. Trong báo cáo dành cho người đọc không cần xem mã, `echo=FALSE` có thể giữ lại kết quả mà giấu mã. Với tài liệu dùng để rà soát hoặc dạy cách phân tích, hiển thị mã lại có ích. `message=FALSE` và `warning=FALSE` giúp giảm nhiễu thị giác, nhưng không nên che những vấn đề có ý nghĩa. Hãy đọc và xử lý cảnh báo trước khi quyết định ẩn chúng.

> [!TIP] Mẹo
> Đặt chunk nạp gói gần đầu tài liệu, dùng tên mô tả công việc và chạy chunk ngay sau khi viết. Việc kiểm tra từng phần giúp phát hiện lỗi trước khi chạy toàn báo cáo.

Định dạng đầu ra phục vụ cách sử dụng khác nhau. HTML thuận tiện khi đọc trên trình duyệt và thường nhấn vào nội dung hơn bố cục trang in; tài liệu HTML không hỗ trợ ngắt trang như PDF hoặc Word. PDF hữu ích khi cần bản cố định để xem hoặc in, nhưng quy trình dựng PDF cần LaTeX. Word thích hợp khi người nhận cần tiếp tục chỉnh sửa. Cả ba có thể được chọn qua menu Knit hoặc khai báo bằng YAML.

> [!WARNING] Cảnh báo
> Knit chạy tài liệu trong một quy trình dựng mới. Đừng dựa vào một đối tượng chỉ tồn tại trong Environment do bạn chạy thủ công trước đó; hãy bảo đảm các chunk trong tệp tự tạo ra những đối tượng cần dùng theo đúng thứ tự.

Mẫu báo cáo hữu ích cho công việc theo tháng hoặc theo năm. Bạn có thể giữ cấu trúc, mã và cách trình bày ổn định rồi cập nhật dữ liệu. Tự động hóa giảm thao tác lặp, nhưng không tự bảo đảm dữ liệu mới hợp lệ hoặc kết luận còn phù hợp. Hãy kiểm tra đầu vào, đầu ra và diễn giải sau mỗi lần dựng.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích muốn lập báo cáo hằng tháng về dữ liệu bán hàng trong tệp `data/sales.csv`. Mục tiêu là dùng lại một báo cáo có sẵn và cập nhật tệp dữ liệu mỗi tháng. Các bước sau minh họa cách sắp xếp; chúng không đưa ra số liệu bán hàng thật.

1. **Tạo phần thiết lập.** Thêm tiêu đề `## Thiết lập môi trường` và chú thích “Tải các gói cần thiết”. Tạo chunk có tên `loading_packages`, rồi nạp gói sẽ dùng. Chạy chunk để phát hiện lỗi nạp gói sớm.

2. **Thêm chunk đọc dữ liệu.** Ví dụ, nếu đã cài và nạp `readr`, bạn có thể đọc tệp bằng lệnh sau:

   ```r
   sales <- readr::read_csv("data/sales.csv")
   ```

   Đường dẫn là tương đối với thư mục làm việc của dự án. Khi thay tệp tháng mới bằng dữ liệu đúng cấu trúc, lệnh đọc vẫn có thể dùng lại.

3. **Đặt chunk phân tích sau chunk đọc dữ liệu.** Viết các bước tóm tắt mà báo cáo cần. Chunk này phải dựa trên đối tượng `sales` đã tạo ở bước trước. Giữ phần văn bản giải thích gần kết quả để người đọc hiểu câu hỏi mà phép tính đang trả lời.

4. **Đặt chunk biểu đồ sau bước phân tích.** Biểu đồ phải dùng dữ liệu đã đọc hoặc đã xử lý. Khi tài liệu được Knit, thứ tự từ thiết lập đến phân tích rồi biểu đồ giúp toàn quy trình chạy liền mạch.

5. **Chọn đầu ra và Knit.** Nếu nhóm đọc báo cáo trên trình duyệt, chọn HTML. Nếu cần PDF, đặt `output: pdf_document` trong YAML hoặc chọn PDF từ menu; bảo đảm máy có LaTeX. Sau khi Knit, mở tệp tạo ra để kiểm tra nội dung, cảnh báo và biểu đồ.

Cách làm này biến báo cáo thành một mẫu có thể dùng lại. Chỉ cập nhật dữ liệu khi các tháng sau, rồi dựng lại và xác nhận kết quả trước khi chia sẻ.

## 8. Thực hành

Tạo phần khung cho báo cáo phân tích chim cánh cụt bằng gói `palmerpenguins`. Chưa cần tính thống kê. Hãy viết tiêu đề thiết lập, chú thích, chunk nạp `tidyverse` và `palmerpenguins`; đặt tên chunk, ẩn thông báo và cảnh báo; sau đó ghi YAML để xuất HTML. Chạy chunk và Knit tài liệu.

- [ ] Có tiêu đề `## Thiết lập môi trường` và chú thích phù hợp.
- [ ] Chunk tên `loading_packages` nạp cả hai gói bằng `library()`.
- [ ] Tùy chọn chunk dùng cú pháp đúng để ẩn message và warning.
- [ ] YAML khai báo đầu ra HTML.
- [ ] Đã chạy chunk, Knit và kiểm tra tệp đầu ra.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

YAML ở đầu tệp có thể khai báo `output: html_document`. Trong phần thân, thêm tiêu đề và chú thích rồi dùng chunk sau:

```r
library(tidyverse)
library(palmerpenguins)
```

Trong tệp `.Rmd`, chunk hoàn chỉnh phải có hàng rào mở và đóng, ví dụ:

~~~markdown
## Thiết lập môi trường

Tải tidyverse và palmerpenguins.

```{r loading_packages, message=FALSE, warning=FALSE}
library(tidyverse)
library(palmerpenguins)
```
~~~

Chạy chunk trước để kiểm tra việc nạp gói, sau đó Knit. Với HTML, xem báo cáo trong trình duyệt và kiểm tra phần tiêu đề, chú thích cùng các phần nội dung.

</details>

## 9. Những lỗi thường gặp

- **Nhầm chunk với toàn bộ tệp `.Rmd`** — chunk chỉ là vùng mã R; tệp còn có YAML và nội dung văn bản Markdown.
- **Nhầm `echo=FALSE` với không chạy mã** — mã vẫn chạy, chỉ phần mã nguồn bị ẩn khỏi báo cáo.
- **Nhầm ẩn cảnh báo với sửa cảnh báo** — `warning=FALSE` chỉ điều khiển hiển thị; cần hiểu nguyên nhân cảnh báo trước khi ẩn.
- **Nhầm đổi YAML với đổi tệp đã xuất** — sửa `output` mới chỉ thay cấu hình; cần Knit lại để tạo báo cáo theo định dạng mới.

## 10. Giải thích bằng lời của bạn

1. Code chunk là gì và nó kết nối mã R với báo cáo như thế nào?
2. Vì sao chunk nạp gói thường nằm trước chunk phân tích?
3. Hãy giải thích sự khác nhau giữa `message=FALSE`, `warning=FALSE` và `echo=FALSE`.
4. Bạn sẽ chọn HTML, PDF hay Word cho báo cáo của mình, và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Code chunk trong tệp R Markdown có vai trò nào?

A. Chỉ lưu chú thích, không chạy mã R  
B. Chạy mã R và đưa mã hoặc kết quả vào báo cáo theo thiết lập  
C. Thay thế YAML ở đầu tệp  
D. Chỉ chuyển tài liệu sang Word  

**Đáp án:** B. **Giải thích:** Chunk chạy mã và có thể hiển thị mã, kết quả. A sai vì chunk thực thi mã; C sai vì YAML có vai trò metadata và cấu hình; D sai vì Knit có thể tạo nhiều định dạng.

### Câu 2

Phím tắt chèn code chunk trên PC được nêu trong bài là gì?

A. Ctrl + Alt + I  
B. Ctrl + Shift + M  
C. Alt + Enter  
D. Ctrl + Alt + K  

**Đáp án:** A. **Giải thích:** Phím tắt trên PC là Ctrl + Alt + I. Các lựa chọn khác không phải phím tắt đã nêu cho thao tác chèn chunk.

### Câu 3

Bạn muốn chunk vẫn chạy và hiện kết quả, nhưng không in mã lệnh vào báo cáo. Tùy chọn nào phù hợp?

A. `message=FALSE`  
B. `warning=FALSE`  
C. `echo=FALSE`  
D. `output=FALSE`  

**Đáp án:** C. **Giải thích:** `echo=FALSE` ẩn mã nguồn nhưng chunk vẫn chạy. `message=FALSE` ẩn thông báo, `warning=FALSE` ẩn cảnh báo; chúng không có chức năng ẩn mã. `output=FALSE` không phải tùy chọn chunk chuẩn với ý nghĩa mô tả trong câu hỏi.

### Câu 4

Chọn tất cả nhận định đúng về việc xuất báo cáo. (chọn nhiều)

A. Có thể chọn HTML, PDF hoặc Word từ menu Knit.  
B. Sau khi đổi định dạng YAML, cần Knit để tạo đầu ra mới.  
C. Đổi phần mở rộng `.html` thành `.pdf` là đủ để chuyển đổi báo cáo.  
D. Tạo PDF bằng quy trình này cần có LaTeX trên máy.  

**Đáp án:** A, B, D. **Giải thích:** Menu Knit có các lựa chọn HTML, PDF và Word; sau khi đổi YAML cần dựng lại; PDF cần LaTeX. C sai vì đổi tên tệp không tạo một tài liệu PDF thực sự.

### Câu 5

Với báo cáo HTML, nhận định nào đúng?

A. Luôn hỗ trợ ngắt trang như tài liệu in.  
B. Chỉ chứa mã R, không thể có văn bản.  
C. Chỉ đọc được sau khi cài LaTeX.  
D. Tập trung vào nội dung và không hỗ trợ ngắt trang theo cách tài liệu in thường cần.  

**Đáp án:** D. **Giải thích:** HTML thuận tiện để đọc trên trình duyệt và tập trung vào nội dung; ngắt trang theo bố cục in không phải thế mạnh của nó. A đảo ngược đặc điểm này; B sai vì R Markdown kết hợp văn bản với mã; C là yêu cầu liên quan đến dựng PDF, không phải đọc HTML.

### Câu 6

Đúng hay sai: `warning=FALSE` sửa nguyên nhân của cảnh báo để Knit không còn vấn đề.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tùy chọn này ẩn cảnh báo khỏi đầu ra, không sửa nguyên nhân. Cần xem xét và xử lý cảnh báo trước khi quyết định ẩn.

### Câu 7

Nêu một cách mẫu báo cáo R Markdown giúp công việc phân tích định kỳ hiệu quả hơn và một việc vẫn cần kiểm tra sau khi cập nhật dữ liệu.

**Đáp án:** Mẫu giữ lại cấu trúc và mã, nên khi cập nhật dữ liệu tháng mới có thể Knit lại để tự tạo báo cáo. Sau khi dựng, cần kiểm tra dữ liệu đầu vào, cảnh báo và kết quả để xác nhận chúng hợp lý trước khi chia sẻ.

## 12. Tóm tắt kiến thức

- Code chunk là đoạn mã R được nhúng trong `.Rmd`; chunk chạy mã và có thể hiển thị cả mã lẫn kết quả.
- Có thể chèn chunk từ menu RStudio hoặc bằng `Ctrl + Alt + I` trên PC, `Command + Option + I` trên Mac; đặt tên để mô tả mục đích.
- `message=FALSE`, `warning=FALSE` và `echo=FALSE` lần lượt điều khiển việc hiển thị thông báo, cảnh báo và mã nguồn.
- Nút Knit dựng tài liệu thành HTML, PDF hoặc Word; sửa YAML rồi Knit lại để đổi đầu ra. PDF cần LaTeX.
- Mẫu báo cáo hỗ trợ công việc định kỳ khi dữ liệu được cập nhật, nhưng người phân tích vẫn cần kiểm tra đầu vào, cảnh báo và kết quả.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Định dạng đầu ra: HTML, PDF, Word, bản trình bày, bảng điều khiển và Shiny](./04-dinh-dang-dau-ra-html-pdf-word-trinh-bay-shiny.md) để tìm hiểu thêm cách chọn định dạng báo cáo phù hợp với người đọc và mục đích sử dụng.
