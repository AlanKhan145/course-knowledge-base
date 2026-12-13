---
id: "gda-rprog--38"
title: "Lưu biểu đồ: Export, ggsave và thiết bị đồ họa"
description: "Chọn cách xuất biểu đồ phù hợp, lưu bằng RStudio, ggsave() hoặc thiết bị đồ họa trong R."
order: 8
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ggplot2", "truc-quan-hoa"]
objectives:
  - "Giải thích vì sao cần lưu và chia sẻ biểu đồ."
  - "So sánh Export trong RStudio, ggsave() và thiết bị đồ họa."
  - "Vận dụng ggsave() để lưu biểu đồ với định dạng và kích thước phù hợp."
  - "Mô tả quy trình mở, vẽ và đóng thiết bị PNG hoặc PDF."
prerequisites:
  - "Nhãn với labs() và chú thích với annotate()"
assessment: true
---

# Lưu biểu đồ: Export, ggsave và thiết bị đồ họa

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn biến biểu đồ trong R thành tệp có thể dùng lại, chia sẻ và đưa vào báo cáo. Bạn sẽ chọn giữa Export, ggsave() và thiết bị đồ họa như png() hoặc pdf().

## 1. Tổng quan

Tạo biểu đồ mới chỉ là một phần của công việc phân tích. Bạn còn cần lưu biểu đồ để tiếp tục công việc sau này, chia sẻ với đồng nghiệp và nhận phản hồi. Trong Module 5, bạn đã xây dựng biểu đồ, chọn hình thức, chia ô và thêm nhãn; bài này hoàn tất quy trình bằng cách xuất biểu đồ ra tệp. Cách phù hợp phụ thuộc vào việc bạn cần thao tác nhanh hay muốn kiểm soát quy trình bằng mã.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao cần lưu và chia sẻ biểu đồ.
- [ ] So sánh Export trong RStudio, ggsave() và thiết bị đồ họa.
- [ ] Vận dụng ggsave() để lưu biểu đồ với định dạng và kích thước phù hợp.
- [ ] Mô tả quy trình mở, vẽ và đóng thiết bị PNG hoặc PDF.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Nhãn với labs() và chú thích với annotate()](./07-nhan-labs-va-chu-thich-annotate.md). Hai ý cần nhớ: biểu đồ là kết quả trực quan của dữ liệu; nhãn rõ ràng giúp người đọc hiểu biểu đồ khi xem độc lập ngoài RStudio.

## 4. Thử đoán trước

1. Bạn có thể lưu biểu đồ trực tiếp từ cửa sổ Plots bằng thao tác nào?
2. Vì sao lưu biểu đồ bằng mã thường thuận tiện khi cần chạy lại phân tích?
3. Điều gì có thể xảy ra nếu quên gọi dev.off() sau khi vẽ vào tệp?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao lưu biểu đồ?

Lưu biểu đồ giúp bạn tiếp tục công việc mà không cần dựng lại kết quả từ đầu. Tệp đã lưu có thể được chia sẻ để đồng nghiệp xem và góp ý. Khi cả nhóm sử dụng cùng một kết quả trực quan, việc cộng tác cũng hiệu quả hơn.

### 5.2. Ba cách lưu thường gặp

**Export** (xuất tệp) là thao tác trong giao diện RStudio. **ggsave()** là hàm của ggplot2 để lưu biểu đồ từ mã R. **Thiết bị đồ họa** (graphics device) là đích nhận hình vẽ; có thiết bị hiển thị trên màn hình và thiết bị ghi vào tệp.

| Cách lưu | Khi nào dùng | Ưu điểm | Hạn chế |
|---|---|---|---|
| Export trong RStudio | Cần lưu nhanh biểu đồ đang xem | Dễ thao tác, chọn định dạng bằng giao diện | Khó tái lập thao tác bằng mã |
| ggsave() | Làm việc với biểu đồ ggplot2 và muốn lưu bằng mã | Có thể chạy lại, đặt tên và kích thước | Cần chỉ đúng biểu đồ và đường dẫn |
| png() hoặc pdf() rồi dev.off() | Cần ghi trực tiếp vào thiết bị hoặc chọn thiết bị cụ thể | Kiểm soát trực tiếp thiết bị | Phải đóng thiết bị; nếu quên, tệp có thể chưa hoàn tất |

### 5.3. Chọn cách lưu

Sơ đồ dưới đây giúp chọn đường đi theo nhu cầu:

```mermaid
flowchart TD
    A["Cần lưu biểu đồ"] --> B["Lưu nhanh trong RStudio"]
    A --> C["Muốn lưu bằng mã"]
    C --> D["Biểu đồ ggplot2"]
    C --> E["Cần thiết bị cụ thể"]
    B --> F["Plots rồi Export"]
    D --> G["Dùng ggsave"]
    E --> H["Mở thiết bị rồi dev.off"]
```

## 6. Giải thích chi tiết

### 6.1. Export từ RStudio

Khi biểu đồ hiện trong tab Plots, chọn Export, sau đó chọn định dạng như PNG hoặc PDF. Đặt tên tệp, chọn vị trí lưu và xác nhận. Cách này phù hợp khi bạn đang khám phá dữ liệu và cần nhanh chóng gửi một hình xem trước.

### 6.2. Lưu với ggsave()

Hàm ggsave() thuộc ggplot2. Nếu không truyền biểu đồ vào đối số plot, hàm thường lấy biểu đồ ggplot2 vừa được vẽ gần nhất. Bạn có thể chỉ định rõ đối tượng, tên tệp và kích thước. Phần mở rộng thường xác định định dạng đầu ra, chẳng hạn .png hoặc .pdf.

```r
library(ggplot2)

p <- ggplot(mtcars, aes(x = wt, y = mpg)) +
  geom_point()

ggsave("mtcars_scatterplot.png", plot = p, width = 7, height = 5)
```

width và height đặt kích thước hình; đơn vị mặc định thường là inch. Có thể đặt units rõ ràng. Sau khi chạy, kiểm tra thư mục đích trong tab Files hoặc thư mục làm việc. Đường dẫn tương đối được tính từ thư mục làm việc hiện tại.

> [!TIP] Mẹo
> Gán biểu đồ vào đối tượng p rồi truyền plot = p giúp tránh lưu nhầm biểu đồ khác vừa được tạo trước đó.

### 6.3. Thiết bị màn hình và thiết bị tệp

R gửi hình vẽ tới một thiết bị đồ họa đang hoạt động. Thiết bị màn hình thường là cửa sổ trên máy tính. Thiết bị tệp ghi hình ra PDF, PNG, JPEG hoặc SVG; SVG là đồ họa vectơ, có thể phóng to mà vẫn giữ đường nét sắc.

Khi dùng ggsave(), việc mở và đóng thiết bị thường được hàm xử lý. Nếu muốn ghi trực tiếp lên thiết bị cụ thể, bạn mở thiết bị, vẽ rồi đóng bằng dev.off().

### 6.4. Ghi trực tiếp bằng png() hoặc pdf()

Quy trình gồm mở thiết bị đầu ra, vẽ biểu đồ, rồi đóng thiết bị. dev.off() hoàn tất việc ghi và đóng thiết bị hiện hành.

```r
png("exampleplot.png")
plot(1:10)
dev.off()
```

```r
pdf("example.pdf")
plot(1:10)
dev.off()
```

Hai ví dụ vẽ biểu đồ đơn giản từ các số từ 1 đến 10. Trong thực tế, thay plot() bằng lệnh tạo biểu đồ bạn cần xuất.

> [!WARNING] Đóng thiết bị
> Nếu quên dev.off(), thiết bị vẫn mở và tệp có thể chưa được hoàn tất hoặc không hiển thị đầy đủ. Hãy đóng thiết bị sau khi vẽ xong.

> [!NOTE] Chọn định dạng
> PNG phù hợp với hình ảnh raster thường dùng trên màn hình. PDF và SVG là định dạng vectơ hữu ích khi cần phóng to hoặc đưa vào tài liệu. JPEG cũng là một lựa chọn đầu ra; định dạng nên theo yêu cầu nơi bạn dùng hình.

## 7. Ví dụ minh họa

Giả sử bạn phân tích dữ liệu xe trong bộ mtcars và muốn gửi biểu đồ mối liên hệ giữa trọng lượng và mức tiêu thụ nhiên liệu cho nhóm. Bạn muốn lưu bằng mã để có thể tạo lại sau khi cập nhật phân tích.

1. Tạo biểu đồ và gán vào p để xác định rõ biểu đồ cần xuất.
2. Gọi ggsave() với tên có đuôi .png để chọn định dạng.
3. Chỉ định plot = p cùng width và height để chọn biểu đồ và kiểm soát kích thước.
4. Chạy mã, rồi kiểm tra tệp trong tab Files để xác nhận vị trí lưu.

```r
library(ggplot2)

p <- ggplot(mtcars, aes(x = wt, y = mpg)) +
  geom_point() +
  labs(
    title = "Trọng lượng và mức tiêu thụ nhiên liệu",
    x = "Trọng lượng",
    y = "Dặm trên mỗi gallon"
  )

ggsave("mtcars_scatterplot.png", plot = p, width = 7, height = 5)
```

Nếu chỉ muốn lưu nhanh biểu đồ đang hiện trên Plots, chọn Export, chọn PNG, nhập tên tệp rồi xác nhận. Nếu cần ghi trực tiếp ra PDF bằng thiết bị, dùng pdf(), vẽ biểu đồ và gọi dev.off().

## 8. Thực hành

Bạn cần lưu biểu đồ phân tán từ mtcars, với wt trên trục ngang và mpg trên trục dọc, thành PNG. Sau đó, thử cách thiết bị đồ họa để tạo PDF đơn giản.

- [ ] Tạo đối tượng ggplot2 có các điểm dữ liệu.
- [ ] Lưu đối tượng bằng ggsave() vào mtcars_scatterplot.png.
- [ ] Tạo PDF bằng pdf(), plot(1:10) và dev.off().
- [ ] Nêu nơi sẽ kiểm tra để xác nhận tệp đã được tạo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
library(ggplot2)

p <- ggplot(mtcars, aes(x = wt, y = mpg)) +
  geom_point()

ggsave("mtcars_scatterplot.png", plot = p, width = 7, height = 5)

pdf("example.pdf")
plot(1:10)
dev.off()
```

Tệp được lưu vào thư mục làm việc hiện tại vì tên tệp không chỉ định thư mục khác. Kiểm tra thư mục đó trong tab Files. dev.off() đóng thiết bị PDF và hoàn tất quá trình ghi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Export với ggsave()** — Export là thao tác trên giao diện RStudio; ggsave() là lệnh R có thể chạy lại.
- **Nhầm thiết bị màn hình với thiết bị tệp** — thiết bị màn hình hiển thị hình; thiết bị tệp ghi đầu ra như PNG hoặc PDF.
- **Nhầm mở thiết bị với lưu xong tệp** — png() hoặc pdf() mở thiết bị; cần vẽ rồi gọi dev.off() để đóng và hoàn tất.
- **Nhầm biểu đồ gần nhất với biểu đồ mong muốn** — ggsave() không có plot có thể lấy biểu đồ gần nhất; truyền plot = p để nêu rõ đối tượng.

## 10. Giải thích bằng lời của bạn

1. Vì sao lưu biểu đồ hỗ trợ tiếp tục công việc, chia sẻ phản hồi và cộng tác?
2. Mô tả các bước Export một biểu đồ từ RStudio.
3. Khi nào bạn chọn ggsave() và khi nào chọn thiết bị đồ họa?
4. Vai trò của dev.off() trong quy trình lưu bằng png() hoặc pdf() là gì?

## 11. Câu hỏi ôn tập

### Câu 1

Bạn đang xem biểu đồ trong RStudio và muốn lưu nhanh bằng giao diện. Bạn nên làm gì?

A. Chọn Export trong tab Plots  
B. Gọi dev.off() trước khi đặt tên  
C. Chạy install.packages("PNG")  
D. Chọn tab Console rồi đóng RStudio  

**Đáp án:** A. **Giải thích:** Export trong Plots mở lựa chọn xuất tệp; dev.off() đóng thiết bị đồ họa, không mở hộp xuất; PNG là định dạng chứ không phải gói cần cài theo cách nêu ở C; đóng RStudio không lưu biểu đồ.

### Câu 2

Bạn muốn lưu đối tượng ggplot2 tên p vào PDF với kích thước chỉ định trong mã. Hàm nào phù hợp nhất?

A. plot(p, "report.pdf")  
B. dev.off(p, "report.pdf")  
C. ggsave("report.pdf", plot = p, width = 7, height = 5)  
D. library("report.pdf")  

**Đáp án:** C. **Giải thích:** ggsave() nhận tên tệp, đối tượng biểu đồ và kích thước; các cách gọi còn lại không phù hợp với mục đích đó.

### Câu 3

Bạn mở thiết bị bằng png(), vẽ xong nhưng chưa gọi dev.off(). Nhận định nào phù hợp nhất?

A. R tự chuyển hình thành PDF  
B. Tệp có thể chưa được hoàn tất  
C. Hình được gửi vào tab Plots thay vì tệp  
D. Tên tệp tự được đổi theo ngày  

**Đáp án:** B. **Giải thích:** dev.off() đóng thiết bị và hoàn tất việc ghi; nếu bỏ qua, tệp có thể chưa hoàn chỉnh.

### Câu 4

(Chọn nhiều) Lý do nào khiến nhà phân tích lưu biểu đồ?

A. Tiếp tục công việc về sau  
B. Đảm bảo dữ liệu không bao giờ có lỗi  
C. Chia sẻ để nhận phản hồi  
D. Hỗ trợ cộng tác trong nhóm  

**Đáp án:** A, C, D. **Giải thích:** Lưu biểu đồ hỗ trợ tiếp tục, chia sẻ và cộng tác; việc lưu không đảm bảo dữ liệu không có lỗi.

### Câu 5

Đúng hay sai: ggsave() chỉ dùng được khi người dùng bấm nút Export trong RStudio.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** ggsave() là hàm có thể gọi trực tiếp trong mã R; Export trên RStudio là cách riêng.

### Câu 6

Bạn muốn ghi trực tiếp biểu đồ vào thiết bị PDF. Thứ tự ba thao tác chính nào đúng?

A. Vẽ, gọi dev.off(), rồi mới mở pdf()  
B. Mở pdf(), vẽ biểu đồ, rồi gọi dev.off()  
C. Mở png(), gọi ggsave(), rồi đóng RStudio  
D. Mở tab Files, vẽ biểu đồ, rồi gọi library()  

**Đáp án:** B. **Giải thích:** Mở thiết bị đích trước khi vẽ, sau đó đóng thiết bị để hoàn tất tệp.

### Câu 7

Nêu một khác biệt thực tế giữa ggsave() và gọi png() hoặc pdf() trực tiếp.

**Đáp án:** ggsave() là cách thuận tiện để lưu biểu đồ ggplot2 bằng mã và có thể chỉ định tên, định dạng, kích thước. Gọi png() hoặc pdf() trực tiếp mở thiết bị cụ thể; sau khi vẽ, cần gọi dev.off() để đóng thiết bị.

## 12. Tóm tắt kiến thức

- Lưu biểu đồ giúp tiếp tục công việc, chia sẻ và nhận phản hồi, đồng thời hỗ trợ cộng tác.
- Trong RStudio, chọn Plots → Export, định dạng, đặt tên và lưu.
- ggsave() lưu biểu đồ bằng mã; nên chỉ rõ đối tượng, tên tệp và kích thước khi cần.
- R có thiết bị màn hình và thiết bị tệp; định dạng tệp gồm PDF, PNG, JPEG và SVG.
- Quy trình lưu trực tiếp gồm mở thiết bị, vẽ, rồi gọi dev.off() để hoàn tất tệp.

## 13. Tài liệu tham khảo

- Ghi chú học tập của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 5: thuật ngữ và đề kiểm tra](./09-on-tap-module-5.md) để củng cố các khái niệm trực quan hóa và tự kiểm tra mức độ nắm bài.
