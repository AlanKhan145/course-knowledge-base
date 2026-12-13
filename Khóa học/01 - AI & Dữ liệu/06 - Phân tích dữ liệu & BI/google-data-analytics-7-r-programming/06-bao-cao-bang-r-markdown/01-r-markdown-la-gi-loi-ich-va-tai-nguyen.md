---
id: "gda-rprog--40"
title: "R Markdown là gì: lợi ích, thành phần và tài nguyên học"
description: "Giải thích cách R Markdown kết hợp văn bản, mã và kết quả để tạo báo cáo phân tích có thể tái hiện, cùng các thành phần và tài nguyên học."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r-markdown", "bao-cao"]
objectives:
  - "Giải thích R Markdown và vai trò của nó trong quy trình phân tích."
  - "Liệt kê các thành phần của tệp .Rmd và phân biệt tệp này với báo cáo HTML."
  - "So sánh lợi ích, định dạng đầu ra và các lựa chọn notebook."
  - "Chọn tài nguyên phù hợp để tiếp tục học R Markdown."
prerequisites:
  - "Ôn tập Module 5: thuật ngữ và đề kiểm tra"
assessment: true
---

# R Markdown là gì: lợi ích, thành phần và tài nguyên học

> [!SUMMARY] Tóm tắt nhanh
> R Markdown kết hợp văn bản giải thích, mã R và kết quả chạy mã để tạo báo cáo có thể chia sẻ và tái hiện. Bài này giới thiệu cấu trúc, lợi ích, các định dạng đầu ra và tài nguyên giúp bạn chọn cách học tiếp.

## 1. Tổng quan

Sau khi đã tạo biểu đồ bằng ggplot2, bạn có thể cần giải thích biểu đồ đó, lưu lại các bước phân tích và gửi kết quả cho người khác. Nếu phần giải thích nằm trong một tệp, mã ở tệp khác và hình ảnh ở nơi khác nữa, người đọc khó theo dõi cách đi đến kết luận. R Markdown giải quyết vấn đề này bằng cách đặt văn bản, mã R và kết quả trong cùng một tài liệu nguồn. Đây là bài mở đầu Module 6; các bài kế tiếp sẽ hướng dẫn soạn tệp, chạy mã và chọn định dạng báo cáo.

## 2. Mục tiêu học tập

- [ ] Giải thích R Markdown và vai trò của nó trong quy trình phân tích.
- [ ] Liệt kê các thành phần của tệp .Rmd và phân biệt tệp này với báo cáo HTML.
- [ ] So sánh lợi ích, định dạng đầu ra và các lựa chọn notebook.
- [ ] Chọn tài nguyên phù hợp để tiếp tục học R Markdown.

## 3. Kiến thức cần chuẩn bị

Bạn có thể ôn lại [Ôn tập Module 5: thuật ngữ và đề kiểm tra](../05-truc-quan-hoa-bang-ggplot2/09-on-tap-module-5.md). Hai ý cần nhớ: một phân tích thường cần được giải thích cho người khác, và biểu đồ chỉ là một phần của câu chuyện dữ liệu. Một báo cáo tốt còn giúp người đọc hiểu câu hỏi, cách làm và kết luận.

## 4. Thử đoán trước

1. Nếu chỉ gửi một biểu đồ mà không gửi các bước tạo ra nó, người nhận có thể khó trả lời câu hỏi nào?
2. Tệp nguồn có mã và báo cáo đã xuất có nhất thiết là cùng một tệp không?
3. Một báo cáo phân tích có thể phục vụ người không biết R bằng cách nào?

## 5. Kiến thức cốt lõi

### 5.1. R Markdown tạo tài liệu động

**R Markdown** là định dạng tệp để tạo tài liệu động với R. Tài liệu động kết hợp văn bản, mã và kết quả phân tích; khi chạy hoặc kết xuất lại, kết quả được tạo từ mã trong tài liệu thay vì phải chép thủ công vào một báo cáo riêng. Tệp nguồn thường có phần mở rộng .Rmd.

Tài liệu này có thể ghi lại từng bước phân tích và kết luận. Vì thế, R Markdown vừa là công cụ ghi chép, tổ chức phân tích bằng mã và chú thích, vừa giúp tạo báo cáo tóm tắt phát hiện.

### 5.2. Báo cáo kết nối phân tích với người đọc

**Báo cáo** lưu trữ kết quả và chia sẻ thông tin với các bên liên quan. R Markdown giúp đội nhóm và các bên liên quan hiểu rõ hơn quá trình phân tích, từ đó đưa ra phản hồi để cải thiện công việc. Khi mã và giải thích ở chung một tài liệu nguồn, đồng nghiệp có thể xem cách kết quả được tạo ra thay vì chỉ nhìn con số cuối cùng.

Báo cáo có thể được dùng ở quy mô khác nhau: ghi lại một phân tích cá nhân, gửi bản tóm tắt cho nhóm, hoặc trình bày kết quả cho một nhóm người xem rộng hơn. Cấu trúc chung giúp các bước phân tích nhất quán và dễ tái hiện hơn.

### 5.3. Markdown là cách định dạng văn bản gọn nhẹ

**Markdown** là cú pháp định dạng văn bản đơn giản, dễ học. Chẳng hạn, đặt dấu gạch dưới hoặc dấu sao ở hai bên từ sẽ tạo chữ in nghiêng:

`_xu hướng_` hoặc `*xu hướng*`

Trong báo cáo kết xuất, người đọc nhìn thấy chữ *xu hướng* được in nghiêng, còn các ký hiệu dùng để định dạng không xuất hiện như văn bản thông thường. Markdown cũng cho phép viết tiêu đề, danh sách và các cấu trúc phổ biến bằng ký hiệu dễ đọc trong tệp nguồn.

### 5.4. Tệp nguồn và báo cáo HTML khác vai trò

Tệp .Rmd là định dạng gốc có thể chỉnh sửa. Báo cáo HTML là một đầu ra dễ đọc và trực quan, kết hợp văn bản, mã được hiển thị theo lựa chọn, và kết quả phân tích. Người đọc không biết R vẫn có thể xem nội dung báo cáo HTML nếu báo cáo được trình bày rõ ràng.

| Đặc điểm | Tệp nguồn .Rmd | Báo cáo HTML |
|---|---|---|
| Vai trò | Tài liệu gốc để chỉnh sửa và kết xuất | Sản phẩm để đọc và chia sẻ |
| Thành phần | Metadata, mã, văn bản | Văn bản và kết quả; có thể hiển thị mã |
| Người đọc | Thường cần hiểu cấu trúc tệp và mã | Có thể đọc mà không biết R |
| Cập nhật | Sửa nguồn rồi kết xuất lại | Thường được tạo lại từ nguồn sau khi chỉnh sửa |

### 5.5. Quy trình kết nối mã với đầu ra

**Knit** là thao tác kết xuất tệp nguồn thành tài liệu đầu ra. Sơ đồ dưới đây cho thấy mối liên hệ cơ bản:

```mermaid
flowchart LR
A["Phân tích"] --> B["Tệp .Rmd"]
B --> C["Knit"]
C --> D["Báo cáo"]
```

Phân tích cung cấp mã và phát hiện; tệp .Rmd sắp xếp mã cùng phần giải thích; Knit chạy quy trình kết xuất; báo cáo được tạo theo định dạng chọn trước.

### 5.6. R Notebook và các định dạng đầu ra

**R Notebook** là một tùy chọn tương tác trong hệ sinh thái R Markdown. Notebook cho phép chạy mã và xem kết quả, chẳng hạn biểu đồ, trực tiếp trong quá trình làm việc. Cách này giúp người phân tích nhìn rõ mối liên hệ giữa câu lệnh, đầu ra và kết luận.

R Markdown hỗ trợ nhiều định dạng đầu ra như HTML, PDF, Word, bài thuyết trình và bảng điều khiển (dashboard). Có thể chọn định dạng phù hợp với người xem và mục đích. Một báo cáo cần đọc trên trình duyệt có thể dùng HTML; tài liệu cần chỉnh sửa trong trình xử lý văn bản có thể dùng Word; bài trình bày hoặc dashboard phục vụ cách truyền đạt khác.

Các lựa chọn notebook khác gồm Jupyter, Kaggle và Google Colab. Chúng cũng cho phép kết hợp mã với nội dung giải thích theo những cách riêng. Lựa chọn công cụ phụ thuộc vào ngôn ngữ, quy trình làm việc và môi trường cộng tác của bạn.

### 5.7. Tài nguyên học theo từng nhu cầu

Có thể tiếp tục học qua tài liệu RStudio về code chunks, định dạng đầu ra, notebooks và interactive documents; tài liệu học trực tuyến trên RStudio Cloud; tài liệu tham khảo về Markdown, knitr và Pandoc; cùng các bảng gian lận (cheat sheet) tóm tắt quy trình, tùy chọn knitr và Pandoc.

Sách *R for Data Science* có phần Communicate trình bày tính năng chính của R Markdown, định dạng đầu ra và cách kết hợp mã với văn bản. *R Markdown: The Definitive Guide* được chia thành bốn phần: cài đặt và cú pháp Markdown; định dạng đầu ra như tài liệu và trình bày; các gói mở rộng R Markdown; chủ đề nâng cao.

## 6. Giải thích chi tiết

R Markdown hữu ích khi kết quả cần được giải thích và xem lại. Nếu phân tích thay đổi, bạn có thể cập nhật mã trong tài liệu nguồn rồi tạo lại báo cáo. Điều này giảm nguy cơ số liệu trong phần chữ không khớp với kết quả mới do sao chép thủ công. Nó cũng giúp người khác lần theo các bước, đặt câu hỏi cụ thể và đề xuất cải thiện.

Khả năng tái hiện không có nghĩa là mọi máy tính sẽ tự động tạo báo cáo giống nhau trong mọi hoàn cảnh. Người chạy vẫn cần dữ liệu, gói R và môi trường phù hợp; đường dẫn dữ liệu hoặc phiên bản gói khác nhau có thể làm quy trình thất bại hoặc thay đổi kết quả. Tệp nguồn ghi lại cách phân tích, nhưng không tự giải quyết mọi vấn đề về quản lý dữ liệu hay môi trường.

> [!TIP] Chọn đầu ra
> Hãy bắt đầu từ người đọc và việc họ cần làm với báo cáo. Chọn định dạng giúp họ đọc, trình bày hoặc chỉnh sửa thuận tiện.

> [!WARNING] Kiểm tra kết xuất
> Có mã trong tệp không đảm bảo báo cáo đã chạy thành công. Hãy xem đầu ra sau khi kết xuất và kiểm tra rằng phần giải thích khớp với kết quả được tạo.

R Markdown cũng là một công cụ nghề nghiệp hữu ích trong phân tích. Thành thạo R có thể là lợi thế trong công việc; biết tạo báo cáo bằng R giúp thể hiện không chỉ khả năng tính toán mà cả khả năng giải thích và chia sẻ kết quả. Tuy nhiên, công cụ chỉ hỗ trợ truyền đạt: câu hỏi phân tích phù hợp, dữ liệu đáng tin và cách diễn giải thận trọng vẫn là trách nhiệm của người phân tích.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích dữ liệu bán hàng và muốn gửi kết quả cho quản lý, người không sử dụng R.

1. **Ghi câu hỏi và bối cảnh.** Trong tệp .Rmd, nhóm viết mục tiêu phân tích và giải thích dữ liệu đang được xem xét. Lý do: người đọc cần biết báo cáo đang trả lời vấn đề nào.
2. **Đặt mã gần phần giải thích.** Nhóm thêm code chunks để thực hiện các bước phân tích. Lý do: mã cho biết quy trình tạo kết quả, còn phần văn bản giúp người đọc hiểu ý nghĩa của từng bước.
3. **Tạo biểu đồ và kết luận.** Kết quả mã chạy được đưa vào tài liệu khi kết xuất. Nhóm viết kết luận dựa trên kết quả thực tế. Lý do: phát hiện không nên tách rời bằng chứng.
4. **Kết xuất báo cáo.** Nhóm dùng Knit để tạo HTML. Lý do: quản lý có thể mở báo cáo dễ đọc mà không cần chạy R.
5. **Lưu tệp nguồn và chia sẻ báo cáo.** Tệp .Rmd hỗ trợ chỉnh sửa và tái tạo; HTML thuận tiện để đọc. Lý do: hai tệp đáp ứng hai nhu cầu khác nhau.

Nếu quản lý muốn chỉnh sửa nội dung trong trình xử lý văn bản, nhóm có thể cân nhắc đầu ra Word. Nếu cần trình bày trực tiếp, có thể chọn định dạng bài thuyết trình. Dù chọn định dạng nào, cần kiểm tra báo cáo sau khi kết xuất.

## 8. Thực hành

**Đề bài:** Bạn có một phân tích về thời gian giao hàng. Hãy lên kế hoạch một báo cáo R Markdown ngắn cho trưởng nhóm, người không biết R. Chưa cần viết mã; hãy xác định phần nội dung, cách chia sẻ và tài nguyên cần tra cứu.

- [ ] Viết một câu nêu mục đích báo cáo.
- [ ] Liệt kê nội dung văn bản, mã và kết quả cần đặt trong tệp nguồn.
- [ ] Chọn đầu ra phù hợp và nêu lý do.
- [ ] Chọn một tài nguyên trong bài để tìm hiểu thêm.
- [ ] Giải thích tệp nguồn khác báo cáo đã xuất như thế nào.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một kế hoạch phù hợp có thể bắt đầu bằng câu hỏi báo cáo cần trả lời, sau đó đặt phần mô tả dữ liệu, mã phân tích, biểu đồ hoặc bảng kết quả, và phần diễn giải cạnh nhau trong tệp .Rmd. Có thể chọn HTML vì trưởng nhóm cần đọc báo cáo và không cần biết R. Tệp .Rmd là bản nguồn để chỉnh sửa, còn HTML là sản phẩm được kết xuất để chia sẻ. Nếu chưa biết cách tổ chức mã, hãy tra cứu tài liệu RStudio về code chunks; nếu cần chọn định dạng, xem phần output formats.

</details>

## 9. Những lỗi thường gặp

- **Nhầm .Rmd với HTML** — .Rmd là tệp nguồn có thể chỉnh sửa; HTML là một báo cáo đã kết xuất để đọc và chia sẻ.
- **Nhầm Markdown với mã R** — Markdown định dạng phần văn bản; mã R thực hiện phép tính và tạo kết quả.
- **Nhầm có mã là báo cáo đã tái hiện được** — vẫn cần dữ liệu, gói và môi trường phù hợp, đồng thời phải kết xuất và kiểm tra.
- **Nhầm R Notebook với lựa chọn notebook duy nhất** — Jupyter, Kaggle và Google Colab cũng là các lựa chọn notebook khác.

## 10. Giải thích bằng lời của bạn

1. R Markdown là gì, và vì sao có thể gọi tài liệu tạo ra là động?
2. Hãy giải thích bằng lời của bạn sự khác nhau giữa tệp .Rmd và báo cáo HTML.
3. R Notebook giúp người phân tích quan sát điều gì trong lúc làm việc?
4. Bạn sẽ chọn tài nguyên nào để học về định dạng đầu ra, và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Mô tả nào đúng nhất về R Markdown?

A. Một định dạng tệp để kết hợp văn bản, mã R và kết quả thành tài liệu động  
B. Một loại biểu đồ chuyên dùng để trình bày dữ liệu phân loại  
C. Một phần mềm bảng tính thay thế hoàn toàn RStudio  
D. Một ngôn ngữ truy vấn chỉ dùng để đọc dữ liệu  

**Đáp án:** A. **Giải thích:** R Markdown tạo tài liệu động từ văn bản, mã và kết quả. B mô tả biểu đồ, C và D không phải vai trò của R Markdown.

### Câu 2

Trong cấu trúc tệp R Markdown, metadata thường chứa nội dung nào?

A. Chỉ các biểu đồ cuối cùng  
B. Tên, tác giả và định dạng đầu ra  
C. Chỉ phần kết luận của báo cáo  
D. Danh sách người đã đọc báo cáo  

**Đáp án:** B. **Giải thích:** Metadata là thông tin ở đầu tệp, có thể gồm tên, tác giả và định dạng. Các nội dung còn lại không phải chức năng chính của metadata.

### Câu 3

Một quản lý không biết R cần đọc báo cáo dễ dàng. Lựa chọn nào phù hợp nhất trong các phương án dưới đây?

A. Chỉ gửi các code chunks  
B. Gửi tệp dữ liệu thô mà không giải thích  
C. Kết xuất báo cáo HTML có văn bản và kết quả  
D. Gửi ảnh chụp màn hình của mã  

**Đáp án:** C. **Giải thích:** HTML trình bày văn bản và kết quả theo dạng dễ đọc, có thể được người không biết R hiểu. Mã hoặc dữ liệu thô riêng lẻ không giải thích đầy đủ phát hiện.

### Câu 4

Phát biểu nào mô tả chính xác một lợi ích của R Markdown?

A. Loại bỏ nhu cầu kiểm tra dữ liệu  
B. Đảm bảo mọi phân tích đều chính xác  
C. Thay thế việc giải thích kết quả cho các bên liên quan  
D. Giúp phân tích nhất quán, dễ cộng tác và tái hiện hơn  

**Đáp án:** D. **Giải thích:** Tài liệu kết hợp mã và giải thích hỗ trợ cộng tác, tính nhất quán và khả năng tái hiện. Nó không tự bảo đảm dữ liệu hay kết luận chính xác và không thay thế việc diễn giải.

### Câu 5

Chọn tất cả các định dạng đầu ra mà R Markdown có thể hỗ trợ (chọn nhiều).

A. HTML  
B. PDF  
C. Word  
D. Bài thuyết trình hoặc dashboard  

**Đáp án:** A, B, C, D. **Giải thích:** R Markdown hỗ trợ HTML, PDF, Word, bài thuyết trình và dashboard. Cả bốn nhóm phương án đều là đầu ra được nêu.

### Câu 6

R Notebook cho phép chạy mã và xem kết quả, chẳng hạn biểu đồ, trực tiếp trong quá trình làm việc.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** R Notebook là tùy chọn tương tác cho phép chạy mã và hiển thị kết quả trực tiếp, giúp quan sát mối liên hệ giữa mã và phát hiện.

### Câu 7

Nêu ngắn gọn vì sao nên lưu cả tệp .Rmd và báo cáo đã kết xuất khi chia sẻ một phân tích.

**Đáp án:** Tệp .Rmd giữ phần nguồn có metadata, mã và văn bản để chỉnh sửa và kết xuất lại. Báo cáo đã xuất, chẳng hạn HTML, giúp người nhận đọc kết quả thuận tiện mà không cần làm việc trực tiếp với mã R.

## 12. Tóm tắt kiến thức

- R Markdown là định dạng tệp để tạo tài liệu động, kết hợp văn bản, mã R và kết quả.
- Tệp .Rmd giúp ghi lại các bước phân tích, chú thích và kết luận; báo cáo giúp lưu trữ và chia sẻ phát hiện.
- Markdown là cú pháp định dạng văn bản đơn giản; R Notebook hỗ trợ chạy mã và xem kết quả tương tác.
- Tệp .Rmd là nguồn có thể chỉnh sửa; HTML và các định dạng khác là đầu ra phù hợp với người đọc.
- R Markdown hỗ trợ cộng tác, tính nhất quán và tái hiện, nhưng vẫn cần dữ liệu, gói và môi trường phù hợp.
- Có thể học tiếp qua tài liệu RStudio, tài liệu về Markdown, knitr, Pandoc, bảng gian lận và hai sách được giới thiệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Học tiếp [Soạn tệp R Markdown: YAML, định dạng Markdown, mã in-line và Knit](./02-soan-tep-rmd-yaml-markdown-va-knit.md) để bắt đầu tạo tệp nguồn, định dạng nội dung và kết xuất báo cáo.
