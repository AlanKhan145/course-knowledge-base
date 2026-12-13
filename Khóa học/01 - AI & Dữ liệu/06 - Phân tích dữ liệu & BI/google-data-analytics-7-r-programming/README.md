# Google Data Analytics — Khóa 7: Data Analysis with R Programming

Khóa thứ bảy của chứng chỉ Google Data Analytics (Coursera), biên soạn lại bằng tiếng Việt từ bản ghi học tập cá nhân. Khóa gồm 6 module, 44 bài (kèm 6 bài ôn tập), đưa nhà phân tích từ bảng tính và SQL sang ngôn ngữ lập trình R: làm quen RStudio, khái niệm lập trình, gói và tidyverse, làm sạch dữ liệu, trực quan hóa bằng ggplot2 và báo cáo bằng R Markdown.

## Mục tiêu

- Giải thích vì sao nhà phân tích dùng ngôn ngữ lập trình, so sánh R với bảng tính, SQL và Python, và làm quen bốn khung của RStudio
- Viết mã R cơ bản: hàm, biến, kiểu dữ liệu, vectơ, danh sách, khung dữ liệu, ngày giờ, toán tử và câu lệnh điều kiện
- Cài đặt, nạp và quản lý gói R; dùng tidyverse và pipe để viết mã dễ đọc
- Khám phá, làm sạch, tổ chức và biến đổi dữ liệu bằng dplyr, tidyr, readr, janitor, skimr; nhận diện thiên lệch bằng thống kê tóm tắt
- Tạo, tùy biến, chú thích và lưu trực quan hóa bằng ggplot2 (aesthetic, geom, facet, labs, annotate, ggsave)
- Soạn tài liệu R Markdown với YAML, code chunk và xuất báo cáo HTML, PDF, Word, bản trình bày hoặc bảng điều khiển

## Kiến thức cần có

- Nên đã học Khóa 1 đến Khóa 6 hoặc biết sáu bước Ask, Prepare, Process, Analyze, Share, Act; không cần kinh nghiệm lập trình
- Để làm theo các ví dụ mã: cài R và RStudio trên máy, hoặc dùng bản RStudio chạy trong trình duyệt; kết nối mạng để cài gói

## Nội dung

### Module 1: Làm quen với R và RStudio

Lập trình là gì, R so với Python, bộ dữ liệu Palmer Penguins, so sánh bảng tính–SQL–R, bốn khung của RStudio và cộng đồng R.

- [Lập trình, ngôn ngữ R và cuộc so sánh R với Python](./01-lam-quen-voi-r-va-rstudio/01-lap-trinh-ngon-ngu-r-va-so-sanh-r-voi-python.md)
- [Bộ dữ liệu Palmer Penguins và biểu đồ phân tán đầu tiên bằng R](./01-lam-quen-voi-r-va-rstudio/02-bo-du-lieu-palmer-penguins-va-bieu-do-phan-tan-dau-tien.md)
- [Lập trình là gì: cú pháp, lợi ích và các ngôn ngữ theo lĩnh vực](./01-lam-quen-voi-r-va-rstudio/03-lap-trinh-cu-phap-va-ngon-ngu-theo-linh-vuc.md)
- [So sánh bảng tính, SQL và R; nguồn gốc và đặc điểm của R](./01-lam-quen-voi-r-va-rstudio/04-so-sanh-bang-tinh-sql-va-r-nguon-goc-cua-r.md)
- [RStudio: bốn khung làm việc và khi nào nên dùng](./01-lam-quen-voi-r-va-rstudio/05-rstudio-bon-khung-lam-viec-va-khi-nao-nen-dung.md)
- [Cộng đồng R và các nguồn trợ giúp](./01-lam-quen-voi-r-va-rstudio/06-cong-dong-r-va-cac-nguon-tro-giup.md)
- [Ôn tập Module 1: thuật ngữ và đề kiểm tra](./01-lam-quen-voi-r-va-rstudio/07-on-tap-module-1.md)

### Module 2: Khái niệm lập trình cơ bản trong R

Hàm, biến, kiểu dữ liệu, vectơ, danh sách, ngày giờ với lubridate, khung dữ liệu, ma trận, toán tử và câu lệnh điều kiện.

- [Hàm, đối số và bình luận trong R](./02-khai-niem-lap-trinh-co-ban-trong-r/01-ham-doi-so-va-binh-luan-trong-r.md)
- [Biến, quy tắc đặt tên và kiểu dữ liệu](./02-khai-niem-lap-trinh-co-ban-trong-r/02-bien-quy-tac-dat-ten-va-kieu-du-lieu.md)
- [Vectơ, danh sách và cấu trúc dữ liệu trong R](./02-khai-niem-lap-trinh-co-ban-trong-r/03-vecto-danh-sach-va-cau-truc-du-lieu.md)
- [Ngày và giờ trong R với gói lubridate](./02-khai-niem-lap-trinh-co-ban-trong-r/04-ngay-gio-trong-r-voi-lubridate.md)
- [Khung dữ liệu, thao tác với tệp và ma trận](./02-khai-niem-lap-trinh-co-ban-trong-r/05-khung-du-lieu-tep-va-ma-tran.md)
- [Toán tử gán, số học và quan hệ trong R](./02-khai-niem-lap-trinh-co-ban-trong-r/06-toan-tu-gan-so-hoc-va-quan-he.md)
- [Toán tử logic AND, OR, NOT trong R](./02-khai-niem-lap-trinh-co-ban-trong-r/07-toan-tu-logic-and-or-not.md)
- [Câu lệnh điều kiện: if, else và else if](./02-khai-niem-lap-trinh-co-ban-trong-r/08-cau-lenh-dieu-kien-if-else.md)
- [Ôn tập Module 2: thuật ngữ và đề kiểm tra](./02-khai-niem-lap-trinh-co-ban-trong-r/09-on-tap-module-2.md)

### Module 3: Gói R, tidyverse và pipe

Gói R và CRAN, cài đặt và cập nhật tidyverse, tám gói cốt lõi, pipe và cách viết mã dễ đọc.

- [Gói R: nguồn gốc, CRAN và cách chọn gói phù hợp](./03-goi-r-tidyverse-va-pipe/01-goi-r-cran-va-cach-chon-goi.md)
- [Cài đặt và cập nhật tidyverse; xung đột giữa các gói](./03-goi-r-tidyverse-va-pipe/02-cai-dat-cap-nhat-tidyverse-va-xung-dot-ham.md)
- [Tám gói cốt lõi của tidyverse](./03-goi-r-tidyverse-va-pipe/03-tam-goi-cot-loi-cua-tidyverse.md)
- [Pipe và cách viết mã R dễ đọc](./03-goi-r-tidyverse-va-pipe/04-pipe-va-viet-ma-de-doc.md)
- [Ôn tập Module 3: thuật ngữ và đề kiểm tra](./03-goi-r-tidyverse-va-pipe/05-on-tap-module-3.md)

### Module 4: Làm việc với khung dữ liệu và làm sạch dữ liệu

Khung dữ liệu và tibble, đọc tệp, here–skimr–janitor, tổ chức và biến đổi dữ liệu, dạng rộng và dạng dài, thống kê tóm tắt, thiên lệch và hàm sample.

- [Khung dữ liệu, tibble và dữ liệu gọn gàng (tidy data)](./04-lam-viec-voi-khung-du-lieu-va-lam-sach/01-khung-du-lieu-tibble-va-du-lieu-gon-gang.md)
- [Khám phá khung dữ liệu và đọc tệp bằng readr, readxl](./04-lam-viec-voi-khung-du-lieu-va-lam-sach/02-kham-pha-khung-du-lieu-va-doc-tep-voi-readr.md)
- [Các gói here, skimr, janitor; chọn và đổi tên cột](./04-lam-viec-voi-khung-du-lieu-va-lam-sach/03-here-skimr-janitor-chon-va-doi-ten-cot.md)
- [Tổ chức dữ liệu: quy ước tên tệp, arrange, group_by và filter](./04-lam-viec-voi-khung-du-lieu-va-lam-sach/04-to-chuc-du-lieu-ten-tep-arrange-group-by-filter.md)
- [Biến đổi dữ liệu: separate, unite và mutate](./04-lam-viec-voi-khung-du-lieu-va-lam-sach/05-bien-doi-du-lieu-separate-unite-mutate.md)
- [Dữ liệu dạng rộng và dạng dài: pivot_longer và pivot_wider](./04-lam-viec-voi-khung-du-lieu-va-lam-sach/06-du-lieu-dang-rong-va-dang-dai-pivot.md)
- [Tóm tắt thống kê với summarize: trung bình, độ lệch chuẩn, tương quan](./04-lam-viec-voi-khung-du-lieu-va-lam-sach/07-tom-tat-thong-ke-voi-summarize.md)
- [Thiên lệch (bias) trong dữ liệu và hàm sample()](./04-lam-viec-voi-khung-du-lieu-va-lam-sach/08-thien-lech-bias-va-ham-sample.md)
- [Ôn tập Module 4: thuật ngữ và đề kiểm tra](./04-lam-viec-voi-khung-du-lieu-va-lam-sach/09-on-tap-module-4.md)

### Module 5: Trực quan hóa bằng ggplot2

Thành phần của ggplot2, aesthetic, geom, làm mịn, facet, nhãn và chú thích, lưu biểu đồ.

- [Vì sao dùng ggplot2: lợi ích, thư viện khác và nguồn gốc](./05-truc-quan-hoa-bang-ggplot2/01-vi-sao-dung-ggplot2-nguon-goc-va-loi-ich.md)
- [Các thành phần của ggplot2 và biểu đồ đầu tiên](./05-truc-quan-hoa-bang-ggplot2/02-thanh-phan-cua-ggplot2-va-bieu-do-dau-tien.md)
- [Lỗi thường gặp khi vẽ ggplot2 và cách tra cứu trợ giúp](./05-truc-quan-hoa-bang-ggplot2/03-loi-thuong-gap-va-cach-tra-cuu-tro-giup-ggplot2.md)
- [Aesthetic: màu sắc, hình dạng, kích thước và độ trong suốt](./05-truc-quan-hoa-bang-ggplot2/04-aesthetic-mau-hinh-dang-kich-thuoc-do-trong-suot.md)
- [Chọn geom: point, smooth, jitter, bar và làm mịn dữ liệu](./05-truc-quan-hoa-bang-ggplot2/05-chon-geom-point-smooth-jitter-bar.md)
- [Chia nhỏ biểu đồ với facet_wrap và facet_grid](./05-truc-quan-hoa-bang-ggplot2/06-facet-wrap-va-facet-grid.md)
- [Nhãn với labs() và chú thích với annotate()](./05-truc-quan-hoa-bang-ggplot2/07-nhan-labs-va-chu-thich-annotate.md)
- [Lưu biểu đồ: Export, ggsave và thiết bị đồ họa](./05-truc-quan-hoa-bang-ggplot2/08-luu-bieu-do-ggsave-va-thiet-bi-do-hoa.md)
- [Ôn tập Module 5: thuật ngữ và đề kiểm tra](./05-truc-quan-hoa-bang-ggplot2/09-on-tap-module-5.md)

### Module 6: Báo cáo bằng R Markdown

R Markdown là gì, tệp .Rmd với YAML và Markdown, code chunk, Knit và các định dạng đầu ra.

- [R Markdown là gì: lợi ích, thành phần và tài nguyên học](./06-bao-cao-bang-r-markdown/01-r-markdown-la-gi-loi-ich-va-tai-nguyen.md)
- [Soạn tệp R Markdown: YAML, định dạng Markdown, mã in-line và Knit](./06-bao-cao-bang-r-markdown/02-soan-tep-rmd-yaml-markdown-va-knit.md)
- [Code chunk và xuất báo cáo bằng nút Knit](./06-bao-cao-bang-r-markdown/03-code-chunk-va-xuat-bao-cao.md)
- [Định dạng đầu ra: HTML, PDF, Word, bản trình bày, bảng điều khiển và Shiny](./06-bao-cao-bang-r-markdown/04-dinh-dang-dau-ra-html-pdf-word-trinh-bay-shiny.md)
- [Ôn tập Module 6 và tổng kết khóa](./06-bao-cao-bang-r-markdown/05-on-tap-module-6-va-tong-ket-khoa.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi số của học viên về khóa Data Analysis with R Programming của Google Data Analytics Certificate trên Coursera.
- Khóa này là khóa 7 trong 8 khóa của chứng chỉ; học sau Khóa 6 (Share Data Through the Art of Visualization) và trước Khóa 8 (Complete a Case Study).
- Nhiều câu hỏi ôn tập do người biên soạn bổ sung hoặc viết lại để mỗi bài có đủ bộ đề tự kiểm tra.
- Tên hàm, gói và thông báo của R có thể thay đổi theo phiên bản; hãy đối chiếu với tài liệu hiện hành (gõ ? trước tên hàm) khi làm bài thực hành.
