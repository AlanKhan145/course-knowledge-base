---
id: "gda-rprog--43"
title: "Định dạng đầu ra: HTML, PDF, Word, bản trình bày, bảng điều khiển và Shiny"
description: "So sánh định dạng R Markdown và chọn đầu ra phù hợp với người đọc, mục đích và mức độ tương tác."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r-markdown", "bao-cao"]
objectives:
  - "Giải thích cách khai báo và chọn định dạng đầu ra trong YAML."
  - "So sánh các định dạng tài liệu, sổ tay, trình bày, bảng điều khiển và ứng dụng tương tác."
  - "Chọn định dạng phù hợp với người xem và mục đích sử dụng."
  - "Mô tả vai trò của flexdashboard và Shiny trong việc chia sẻ kết quả phân tích."
prerequisites:
  - "Code chunk và xuất báo cáo bằng nút Knit"
assessment: true
---

# Định dạng đầu ra: HTML, PDF, Word, bản trình bày, bảng điều khiển và Shiny

> [!SUMMARY] Tóm tắt nhanh
> R Markdown có thể biến cùng một tài liệu phân tích thành nhiều dạng sản phẩm, từ báo cáo tĩnh đến trang tương tác. Chọn đúng định dạng giúp người xem đọc, chỉnh sửa hoặc khám phá kết quả thuận tiện hơn.

## 1. Tổng quan

Trong R Markdown, nội dung, mã R và kết quả được kết hợp trong một tệp nguồn rồi kết xuất thành sản phẩm để chia sẻ. Định dạng đầu ra quyết định hình thức của sản phẩm và cách người đọc sử dụng nó. HTML, PDF và Word phù hợp với các nhu cầu báo cáo khác nhau; sổ tay giữ mã để cộng tác, còn bản trình bày, bảng điều khiển và Shiny phục vụ cách truyền đạt hoặc tương tác riêng. Bài này nối tiếp thao tác Knit bằng cách giúp bạn chọn định dạng thay vì chỉ xuất theo mặc định.

## 2. Mục tiêu học tập

- [ ] Giải thích cách khai báo và chọn định dạng đầu ra trong YAML.
- [ ] So sánh các định dạng tài liệu, sổ tay, trình bày, bảng điều khiển và ứng dụng tương tác.
- [ ] Chọn định dạng phù hợp với người xem và mục đích sử dụng.
- [ ] Mô tả vai trò của flexdashboard và Shiny trong việc chia sẻ kết quả phân tích.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết tạo tài liệu R Markdown, đặt siêu dữ liệu YAML và chạy code chunk bằng Knit. Nếu cần ôn lại, xem [Code chunk và xuất báo cáo bằng nút Knit](./03-code-chunk-va-xuat-bao-cao.md).

Hai điểm cần nhớ: YAML nằm ở đầu tệp và mô tả cấu hình; Knit chạy các phần mã rồi kết xuất tài liệu. Đầu ra là sản phẩm người khác xem được, còn tệp R Markdown là nơi bạn duy trì nội dung và mã.

## 4. Thử đoán trước

1. Nếu người quản lý cần một tài liệu dễ lưu trữ và gửi qua email, bạn sẽ cân nhắc định dạng nào?
2. Khi nhóm kỹ thuật cần xem cả nội dung lẫn mã nguồn nhúng, lựa chọn nào hợp lý?
3. Một trang để người dùng thay đổi đầu vào rồi xem kết quả cần loại đầu ra nào?

## 5. Kiến thức cốt lõi

### 5.1. Khai báo đầu ra trong YAML

Tên **output** (định dạng đầu ra) cho biết R Markdown sẽ tạo loại sản phẩm nào. Chẳng hạn, chọn HTML:

```yaml
---
title: "Demo"
output: html_document
---
```

Để tạo PDF:

```yaml
---
title: "Demo"
output: pdf_document
---
```

Khi nhấn Knit, tài liệu được kết xuất theo định dạng đầu tiên trong mục output. Nếu tài liệu khai báo nhiều định dạng, menu thả xuống bên cạnh Knit cho phép chọn định dạng khác.

### 5.2. So sánh các nhóm đầu ra

| Nhóm | Giá trị output trong YAML | Dùng khi nào |
|---|---|---|
| Tài liệu | `html_document` | Báo cáo dạng trang web, dễ mở trên trình duyệt. |
| Tài liệu | `pdf_document` | Báo cáo PDF cố định bố cục; kết xuất qua LaTeX. |
| Tài liệu | `word_document` | Tạo Microsoft Word (.docx) khi người nhận cần đọc hoặc chỉnh sửa trong Word. |
| Tài liệu | `odt_document` | Tạo OpenDocument (.odt). |
| Tài liệu | `rtf_document` | Tạo Rich Text (.rtf), định dạng văn bản có thể mở bằng nhiều trình xử lý văn bản. |
| Tài liệu | `md_document` | Kết xuất Markdown thuần. |
| Tài liệu | `github_document` | Markdown hướng tới cách hiển thị trên GitHub. |
| Sổ tay | `html_notebook` | HTML có mã nguồn nhúng, phù hợp cho cộng tác và xem cách phân tích được thực hiện. |
| Trình bày | `beamer_presentation` | Bộ trình chiếu PDF dùng Beamer. |
| Trình bày | `ioslides_presentation` | Bản trình bày HTML theo ioslides. |
| Trình bày | `slidy_presentation` | Bản trình bày HTML theo Slidy. |
| Trình bày | `powerpoint_presentation` | Bản trình bày PowerPoint. |
| Trình bày | `revealjs::revealjs_presentation` | Bản trình bày HTML dùng reveal.js. |
| Bảng điều khiển | `flexdashboard::flex_dashboard` | Bố trí biểu đồ, thanh bên, các bộ tab và hộp hiển thị giá trị trên một bảng điều khiển. |
| Ứng dụng tương tác | `html_document` kết hợp `runtime: shiny` | Tạo ứng dụng web tương tác trong tài liệu R Markdown. |

Tên định dạng trong bảng là giá trị cần đặt vào cấu hình YAML. Một số định dạng có thể yêu cầu gói hoặc công cụ bổ trợ được cài đặt trong môi trường kết xuất.

### 5.3. Sổ tay, trình bày và bảng điều khiển

**Notebook** (sổ tay) với `html_notebook` tạo HTML có mã nguồn nhúng. Người cộng tác có thể đọc diễn giải và xem mã đã tạo kết quả. Đây là lựa chọn hữu ích khi quy trình phân tích cũng quan trọng như kết luận.

**Presentation** (bản trình bày) chia nội dung thành các trang hoặc trang chiếu để thuyết trình. Các lựa chọn gồm PDF Beamer, HTML ioslides hoặc Slidy, PowerPoint và HTML reveal.js. Chọn theo nơi sẽ trình chiếu và định dạng người nhận có thể mở.

**Dashboard** (bảng điều khiển) với flexdashboard sắp xếp nhiều thành phần trực quan trong một giao diện, có thể gồm biểu đồ, thanh bên, bộ tab và hộp hiển thị giá trị. Nó giúp người xem theo dõi một nhóm chỉ số cùng lúc, nhưng bản thân việc bố trí dạng bảng điều khiển không đồng nghĩa với việc mọi thành phần đều thay đổi theo đầu vào.

### 5.4. Shiny tạo tương tác

**Shiny** là cách tạo ứng dụng web tương tác từ R. Trong tài liệu R Markdown, có thể bật thời gian chạy Shiny bằng cách thêm `runtime: shiny` vào YAML:

```yaml
---
title: "Shiny Web App"
output: html_document
runtime: shiny
---
```

Với cấu hình này, đầu ra là tài liệu HTML chạy bằng Shiny. Ứng dụng có thể nhận đầu vào từ người dùng và cập nhật kết quả, nếu tài liệu có mã Shiny phù hợp. Chỉ thêm cấu hình runtime không tự tạo ra nút bấm hay điều khiển; bạn vẫn cần viết thành phần tương tác.

## 6. Giải thích chi tiết

### Chọn theo người nhận và mục đích

Hãy bắt đầu từ câu hỏi: người đọc sẽ làm gì với kết quả? Người quản lý có thể cần bản PDF gọn, dễ lưu trữ hoặc Word để góp ý. Nhóm kỹ thuật có thể cần HTML hoặc notebook để xem mã và quy trình. Một cuộc họp cần câu chuyện ngắn theo từng trang chiếu; bản trình bày phù hợp hơn báo cáo dài. Khi người xem cần nhìn nhiều chỉ số trong cùng một màn hình, flexdashboard có thể hữu ích. Khi họ cần tự đổi đầu vào và xem phản hồi, Shiny phù hợp hơn.

**Kết xuất** không giống với chỉnh sửa. PDF thường giữ bố cục ổn định để đọc và phân phối, trong khi Word thuận tiện cho việc sửa nội dung. HTML mở trên trình duyệt và có thể chứa nội dung tương tác, nhưng khả năng tương tác phụ thuộc vào cách tạo trang. Markdown và GitHub Markdown là dạng văn bản có cấu trúc, thuận lợi cho quy trình làm việc dựa trên văn bản và kho mã.

> [!TIP] Chọn theo tác vụ
> Viết ra người xem, hành động họ cần làm và nơi họ sẽ mở sản phẩm. Sau đó chọn định dạng đáp ứng cả ba điều kiện, thay vì chỉ chọn định dạng quen thuộc.

### Hiểu giới hạn của đầu ra

Các sản phẩm xuất ra có thể khác nhau về bố cục và khả năng chạy mã. PDF qua LaTeX cần môi trường LaTeX phù hợp; nếu thiếu công cụ này, kết xuất PDF có thể thất bại. Tệp HTML tĩnh không tự biến thành ứng dụng Shiny. Một trình chiếu HTML cần trình duyệt, còn PowerPoint cần phần mềm tương thích. Tên output cũng cần đúng chính tả và đúng hệ sinh thái định dạng.

flexdashboard chủ yếu cung cấp cách sắp xếp nội dung và thành phần trên trang. Shiny bổ sung khả năng phản hồi đầu vào qua runtime tương tác. Có thể kết hợp các công nghệ trong thực tế, nhưng với lựa chọn ở bài này, cần phân biệt mục tiêu bố cục bảng điều khiển với mục tiêu tạo ứng dụng web tương tác.

> [!WARNING] Kiểm tra môi trường
> Trước khi chia sẻ, hãy kết xuất trên môi trường bạn định dùng và mở thử tệp đầu ra. PDF có thể cần LaTeX; định dạng trình bày hoặc dashboard có thể cần gói bổ trợ; Shiny cần được chạy trong môi trường hỗ trợ ứng dụng tương tác.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích doanh số chuẩn bị kết quả cho ba đối tượng: quản lý cần tài liệu để lưu, nhóm kỹ thuật muốn kiểm tra cách tính, còn cả nhóm sẽ họp để nghe kết luận.

1. **Xác định nhu cầu quản lý.** Họ cần tài liệu dễ lưu và chia sẻ, không cần chạy mã. Chọn `pdf_document` nếu bố cục cố định là ưu tiên; chọn `word_document` nếu họ cần chỉnh sửa hoặc bình luận trực tiếp.
2. **Xác định nhu cầu nhóm kỹ thuật.** Họ muốn xem mã R cùng nội dung. Chọn `html_notebook` để cung cấp HTML có mã nguồn nhúng. Nếu mục tiêu là trang báo cáo HTML thông thường, có thể chọn `html_document`.
3. **Xác định nhu cầu cuộc họp.** Nội dung cần chia thành các phần trình bày lần lượt. Chọn `powerpoint_presentation` nếu buổi họp dùng PowerPoint, hoặc một định dạng trình bày HTML/PDF nếu thiết bị và cách chia sẻ phù hợp.
4. **Khai báo và kết xuất.** Đặt định dạng cần dùng trong YAML, lưu tệp, rồi nhấn Knit. Nếu tài liệu cấu hình nhiều đầu ra, chọn định dạng tương ứng từ menu thả xuống. Mở tệp vừa tạo để kiểm tra tiêu đề, biểu đồ và bố cục trước khi gửi.

Lý do của các lựa chọn nằm ở công việc của người nhận: lưu trữ, kiểm tra quy trình hay trình bày kết luận. Không cần tạo ba bản chỉ vì có ba người; có thể duy trì một tệp nguồn và kết xuất các đầu ra thích hợp khi cần.

## 8. Thực hành

Một nhóm có ba đối tượng nhận kết quả: quản lý cần PDF hoặc Word; nhóm kỹ thuật cần HTML; buổi họp cần bản trình bày. Hãy chọn giá trị output phù hợp, ghi một lý do cho mỗi lựa chọn và mô tả cách chọn đầu ra khi nhấn Knit. Bạn có thể chọn PDF hay Word cho quản lý, nhưng cần giải thích quyết định.

- [ ] Chọn một định dạng tài liệu cho quản lý: `pdf_document` hoặc `word_document`.
- [ ] Chọn `html_document` cho nhóm kỹ thuật.
- [ ] Chọn một định dạng trình bày trong danh sách: Beamer, ioslides, Slidy, PowerPoint hoặc reveal.js.
- [ ] Nêu rằng Knit mặc định dùng định dạng đầu tiên trong output; menu thả xuống dùng để chọn định dạng khác.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể chọn `pdf_document` cho quản lý nếu cần bố cục ổn định, hoặc `word_document` nếu cần chỉnh sửa tài liệu. Chọn `html_document` cho nhóm kỹ thuật để xem báo cáo trên trình duyệt; nếu họ cần mã nguồn nhúng, `html_notebook` cũng phù hợp nhưng là một loại đầu ra sổ tay. Chọn `powerpoint_presentation` cho buổi họp dùng PowerPoint; nếu trình chiếu trực tiếp bằng trình duyệt, có thể chọn `ioslides_presentation`, `slidy_presentation` hoặc `revealjs::revealjs_presentation`. Khi nhấn Knit, định dạng đầu tiên được chạy; menu thả xuống cho phép chọn định dạng khác đã khai báo.

</details>

## 9. Những lỗi thường gặp

- **Nhầm PDF với Word** — PDF phù hợp khi cần giữ bố cục để đọc; Word phù hợp khi cần sửa và góp ý nội dung.
- **Nhầm HTML Notebook với HTML Document** — `html_notebook` nhúng mã nguồn và phục vụ cộng tác; `html_document` tạo tài liệu HTML thông thường.
- **Nhầm flexdashboard với Shiny** — flexdashboard tổ chức nội dung thành bảng điều khiển; Shiny cung cấp khả năng ứng dụng phản hồi đầu vào khi được lập trình.
- **Nhầm nhấn Knit là luôn xuất HTML** — Knit kết xuất định dạng đầu tiên trong output; có thể dùng menu thả xuống để chọn định dạng khác.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích output trong YAML quyết định điều gì.
2. Hãy mô tả tình huống bạn sẽ chọn PDF thay vì Word.
3. Hãy phân biệt sổ tay HTML với báo cáo HTML thông thường.
4. Hãy giải thích sự khác nhau giữa bảng điều khiển và ứng dụng Shiny.

## 11. Câu hỏi ôn tập

### Câu 1

Trong YAML của tài liệu R Markdown, giá trị nào chọn đầu ra Word?

A. `word_document`  
B. `html_notebook`  
C. `md_document`  
D. `pdf_document`  

**Đáp án:** A. **Giải thích:** `word_document` tạo tệp Microsoft Word .docx; các lựa chọn còn lại lần lượt là sổ tay HTML, Markdown và PDF.

### Câu 2

Định dạng nào phù hợp nhất khi nhóm cộng tác cần xem HTML có mã nguồn nhúng?

A. `rtf_document`  
B. `html_notebook`  
C. `beamer_presentation`  
D. `odt_document`  

**Đáp án:** B. **Giải thích:** `html_notebook` tạo HTML có mã nhúng; các lựa chọn khác là tài liệu RTF, trình bày PDF và tài liệu OpenDocument.

### Câu 3

Khi nhấn Knit trên tài liệu khai báo nhiều định dạng trong output, điều gì xảy ra mặc định?

A. Luôn tạo PDF.  
B. Tạo lần lượt mọi định dạng.  
C. Kết xuất định dạng đầu tiên được khai báo.  
D. Chọn ngẫu nhiên định dạng phù hợp với hệ điều hành.  

**Đáp án:** C. **Giải thích:** Knit mặc định kết xuất định dạng đầu tiên; người dùng có thể chọn định dạng khác qua menu thả xuống.

### Câu 4

Bạn cần tạo ứng dụng web trong R Markdown có thể nhận đầu vào và cập nhật kết quả. (Chọn một.)

A. Chỉ đặt `output: html_document`.  
B. Đặt `output: pdf_document`.  
C. Đặt `output: md_document`.  
D. Đặt `runtime: shiny` cùng với output HTML và viết mã tương tác phù hợp.  

**Đáp án:** D. **Giải thích:** Shiny runtime hỗ trợ ứng dụng tương tác trong tài liệu HTML; chỉ chọn HTML tĩnh hoặc PDF/Markdown không tạo hành vi tương tác.

### Câu 5

Những định dạng nào là bản trình bày HTML? (Chọn nhiều.)

A. `ioslides_presentation`  
B. `beamer_presentation`  
C. `slidy_presentation`  
D. `revealjs::revealjs_presentation`  

**Đáp án:** A, C, D. **Giải thích:** ioslides, Slidy và reveal.js là các lựa chọn trình bày HTML; Beamer tạo trình bày PDF.

### Câu 6

flexdashboard có thể bố trí biểu đồ, thanh bên, bộ tab và hộp hiển thị giá trị. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** flexdashboard được dùng để bố trí các thành phần kể trên; khả năng tương tác phụ thuộc cách xây dựng ứng dụng và không tự có chỉ vì dùng dashboard.

### Câu 7

Hãy nêu sự khác nhau giữa `md_document` và `github_document`.

**Đáp án:** `md_document` kết xuất Markdown; `github_document` tạo Markdown hướng tới cách hiển thị trên GitHub. Cả hai đều là đầu ra dạng văn bản có cấu trúc, nhưng được chọn theo nơi và cách bạn dự định sử dụng tài liệu.

## 12. Tóm tắt kiến thức

- Khai báo định dạng trong YAML bằng giá trị output phù hợp; Knit mặc định dùng định dạng đầu tiên.
- Đầu ra tài liệu gồm HTML, PDF, Word, OpenDocument, Rich Text và Markdown, mỗi loại phục vụ cách đọc hoặc chỉnh sửa khác nhau.
- `html_notebook` nhúng mã nguồn; các lựa chọn trình bày gồm Beamer, ioslides, Slidy, PowerPoint và reveal.js.
- flexdashboard tổ chức biểu đồ, thanh bên, bộ tab và hộp giá trị thành bảng điều khiển.
- Shiny runtime kết hợp với HTML và mã tương tác để tạo ứng dụng web có thể phản hồi đầu vào.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 6 và tổng kết khóa](./05-on-tap-module-6-va-tong-ket-khoa.md) để củng cố các khái niệm R Markdown và nhìn lại những kỹ năng đã học trong khóa.
