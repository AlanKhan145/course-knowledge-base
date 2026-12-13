---
id: "gda-rprog--41"
title: "Soạn tệp R Markdown: YAML, định dạng Markdown, mã in-line và Knit"
description: "Sau bài này, bạn có thể soạn phần YAML, định dạng nội dung Markdown, chèn mã in-line và Knit báo cáo HTML từ tệp R Markdown."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r-markdown", "markdown"]
objectives:
  - "Giải thích vai trò của YAML header và metadata trong tệp R Markdown."
  - "Vận dụng cú pháp Markdown để định dạng tiêu đề, liên kết, chữ nhấn mạnh và danh sách."
  - "Phân biệt mã in-line với văn bản thông thường và giải thích cách Knit xử lý mã."
  - "Soạn một tệp R Markdown nhỏ có YAML, nội dung định dạng và mã in-line."
prerequisites:
  - "R Markdown là gì: lợi ích, thành phần và tài nguyên học"
assessment: true
---

# Soạn tệp R Markdown: YAML, định dạng Markdown, mã in-line và Knit
> [!SUMMARY] Tóm tắt nhanh
> YAML mô tả báo cáo, còn Markdown định dạng phần nội dung để người đọc dễ theo dõi. Bạn sẽ kết hợp văn bản với mã in-line và dùng Knit để xem báo cáo HTML được tạo ra như thế nào.

## 1. Tổng quan
Một tệp R Markdown (`.Rmd`) có thể chứa văn bản giải thích, định dạng Markdown và mã R. Bài này tập trung vào lớp vỏ và cách trình bày của báo cáo: metadata nằm ở đầu tệp, nội dung được chia thành các phần dễ đọc, và một biểu thức R ngắn có thể xuất hiện ngay trong câu văn. Cuối cùng, thao tác Knit chuyển tệp thành báo cáo HTML để bạn kiểm tra cấu trúc và cách trình bày. Đây là bước chuẩn bị cho bài kế tiếp, nơi trọng tâm là code chunk và xuất báo cáo.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của YAML header và metadata trong tệp R Markdown.
- [ ] Vận dụng cú pháp Markdown để định dạng tiêu đề, liên kết, chữ nhấn mạnh và danh sách.
- [ ] Phân biệt mã in-line với văn bản thông thường và giải thích cách Knit xử lý mã.
- [ ] Soạn một tệp R Markdown nhỏ có YAML, nội dung định dạng và mã in-line.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [R Markdown là gì: lợi ích, thành phần và tài nguyên học](./01-r-markdown-la-gi-loi-ich-va-tai-nguyen.md). Hãy nhớ rằng một báo cáo tốt cần kết hợp kết quả phân tích với lời giải thích để người đọc hiểu kết quả có ý nghĩa gì. R Markdown hỗ trợ đưa hai phần đó vào cùng một tài liệu.

## 4. Thử đoán trước
1. Nếu muốn đổi tiêu đề báo cáo mà không sửa phần nội dung, bạn sẽ tìm thông tin đó ở đâu?
2. Dấu `#` và `##` tạo ra cùng cấp tiêu đề hay khác cấp?
3. Khi Knit một đoạn mã in-line như `` `r 1 + 1` ``, người đọc sẽ thấy biểu thức hay kết quả?

## 5. Kiến thức cốt lõi

### 5.1. YAML header mô tả báo cáo
**YAML** (ngôn ngữ dữ liệu dễ đọc) là định dạng văn bản dùng để tổ chức thông tin có cấu trúc. Trong R Markdown, phần **YAML header** (đầu trang YAML) chứa **metadata** (siêu dữ liệu), tức thông tin về chính tệp báo cáo, chẳng hạn tiêu đề, tác giả, ngày tháng và kiểu đầu ra.

Header bắt đầu và kết thúc bằng một dòng gồm ba dấu gạch ngang (`---`). RStudio có thể tạo mẫu mặc định khi bạn mở một tệp R Markdown mới; bạn có thể sửa các trường trong mẫu đó trực tiếp cho phù hợp. Metadata giúp công cụ biết báo cáo được đặt tên ra sao và cần tạo loại tệp nào.

### 5.2. Markdown định dạng phần nội dung
Phần thân tệp `.Rmd` là nơi giải thích mã, trình bày phân tích và minh họa bằng hình ảnh. Bạn dùng cú pháp **Markdown** để tạo tiêu đề, liên kết, danh sách, phương trình và chữ nhấn mạnh. Markdown giúp tổ chức nội dung mà không cần viết nhiều lệnh định dạng phức tạp.

| Cú pháp Markdown | Kết quả |
|---|---|
| `# Tiêu đề lớn nhất` | Tiêu đề cấp lớn nhất trong các ví dụ này |
| `## Tiêu đề nhỏ hơn` | Tiêu đề cấp nhỏ hơn `#` |
| `**in đậm**` | **in đậm** |
| `*in nghiêng*` | *in nghiêng* |
| `* Mục thứ nhất` | Một mục trong danh sách gạch đầu dòng |
| `1. Mục thứ nhất` | Một mục trong danh sách có thứ tự |
| `<địa-chỉ-dài>` | Liên kết có thể nhấp tới địa chỉ được nêu |

Số lượng dấu `#` tăng thì cấp tiêu đề nhỏ hơn: `#` là lớn nhất, `##` nhỏ hơn. Địa chỉ trong ngoặc nhọn như `<địa-chỉ-dài>` có thể trở thành liên kết nhấp được. Khi viết báo cáo thật, bạn có thể đặt chữ mô tả làm liên kết để nhúng địa chỉ dài gọn hơn.

### 5.3. Mã in-line đưa phép tính vào câu
**Mã in-line** là một biểu thức mã ngắn nằm ngay trong dòng văn bản, thay vì đứng thành một khối riêng. Trong R Markdown, phần `` `r 1 + 1` `` được tính khi Knit; kết quả được chèn vào câu văn. Vì vậy, người đọc thấy giá trị đã tính chứ không chỉ thấy lệnh.

Cách này phù hợp với giá trị ngắn cần giải thích tại chỗ, như số nhóm trong phân tích hoặc một con số tóm tắt. Nó làm rõ nguồn gốc của con số và giúp báo cáo cập nhật theo dữ liệu khi chạy lại. Để diễn đạt biểu thức, đặt dấu huyền bao quanh, bắt đầu bằng chữ `r`, rồi viết biểu thức R.

### 5.4. Knit tạo báo cáo để xem
**Knit** là thao tác kết xuất tệp `.Rmd`: công cụ xử lý phần YAML, nội dung Markdown và mã R để tạo đầu ra. Trong phạm vi bài này, đích đến là HTML dễ đọc. Xem bản HTML giúp bạn kiểm tra tiêu đề, danh sách, liên kết, kết quả mã in-line và tổng thể cấu trúc báo cáo.

```mermaid
flowchart LR
A["YAML header"] --> B["Thân Markdown"]
B --> C["Mã in-line được tính"]
C --> D["Knit"]
D --> E["Báo cáo HTML"]
```

### 5.5. Danh sách, liên kết và hình ảnh làm báo cáo dễ dùng
Danh sách gạch đầu dòng giúp nhóm các ý có cùng vai trò. Trong R Markdown, dấu sao (`*`) ở đầu dòng tạo một mục gạch đầu dòng; danh sách có thứ tự dùng số và dấu chấm. Ví dụ, khi liệt kê các loại đầu ra, mỗi loại nên nằm trên một dòng riêng để người đọc quét nhanh.

Liên kết nhúng vào chữ giúp tiết kiệm không gian, nhất là khi địa chỉ dài. Hình ảnh có thể minh họa quy trình làm việc hoặc trực quan hóa dữ liệu; hình GIF cũng có thể diễn tả một chuỗi thay đổi. Những thành phần này hỗ trợ báo cáo, nhưng nên dùng khi chúng giúp người đọc hiểu nhanh hơn.

## 6. Giải thích chi tiết

### Phân biệt metadata và nội dung
YAML ở đầu tệp trả lời câu hỏi “đây là báo cáo gì?”; phần thân trả lời “báo cáo muốn nói gì?”. Chẳng hạn, tiêu đề và tác giả thuộc metadata, còn đoạn diễn giải một biểu đồ thuộc nội dung. Đặt metadata đúng khu vực giúp cấu hình được tách khỏi phần phân tích.

YAML không tự viết lời giải thích thay bạn. Nó lưu thông tin có cấu trúc để công cụ xử lý khi tạo đầu ra. Ngược lại, Markdown làm cho lời giải thích có tiêu đề, danh sách hay liên kết. RStudio tạo sẵn mẫu để bắt đầu, nhưng bạn vẫn cần đọc và chỉnh giá trị mặc định trước khi Knit.

> [!TIP] Viết dễ quét
> Dùng tiêu đề để chia ý, danh sách khi liệt kê các mục ngang hàng, và liên kết gắn vào chữ mô tả khi địa chỉ dài. Mỗi định dạng nên làm rõ mối quan hệ giữa các thông tin.

### Chọn đúng cách đặt mã
Mã in-line phù hợp với biểu thức nhỏ gắn chặt với câu văn. Nếu cần nhiều dòng mã hoặc muốn trình bày một quy trình, hãy dùng code chunk; đó là nội dung trọng tâm của bài tiếp theo. Không nên nhồi một đoạn mã dài vào giữa câu vì người đọc khó tách lời giải thích khỏi lệnh.

Kết quả in-line sẽ được tính lại khi Knit. Điều này hữu ích khi dữ liệu hoặc tham số thay đổi, nhưng cũng có nghĩa là đầu ra phụ thuộc vào việc mã chạy thành công và môi trường R có những thành phần cần thiết. Một con số được chèn tự động minh bạch hơn khi câu văn cho biết con số đó đang mô tả điều gì.

> [!WARNING] Kiểm tra trước khi gửi
> Knit thử và đọc HTML đầu ra. Một tệp trông có vẻ đúng trong trình soạn thảo vẫn có thể có tiêu đề sai cấp, danh sách dính dòng hoặc biểu thức không chạy được.

### Tổ chức phần thân có chủ đích
Danh sách gạch đầu dòng có ích khi các ý không cần thứ tự; danh sách đánh số phù hợp với các bước phải làm lần lượt. Liên kết giúp giữ văn bản gọn và cho phép người đọc mở tài nguyên liên quan. Hình ảnh có thể trình bày quy trình hoặc biểu đồ, nhưng nên có vai trò rõ ràng trong việc giải thích.

> [!NOTE] Chọn nội dung
> R Markdown cho phép kết hợp ghi chú, liên kết tài nguyên trực tuyến, hình ảnh minh họa và danh sách. Một báo cáo hoàn chỉnh, có tổ chức sẽ hiệu quả hơn khi mỗi thành phần phục vụ một mục đích đọc cụ thể.

## 7. Ví dụ minh họa
Giả sử bạn viết báo cáo ngắn giới thiệu kết quả phân tích doanh số. Bạn muốn có tiêu đề, tác giả, ngày, đầu ra HTML, lời mở đầu, danh sách hạng mục, một liên kết và phép tính số mục trong danh sách. Mẫu sau cho thấy một tệp `.Rmd` nhỏ hoàn chỉnh:

~~~markdown
---
title: "Tóm tắt phân tích doanh số"
author: "Nhóm phân tích"
date: "2026-12-13"
output: html_document
---

Kết quả tổng quan

Báo cáo này trình bày **các bước phân tích** và một *nhận xét ngắn*.

Các hạng mục được xem xét:

* Doanh thu
* Số đơn hàng
* Khu vực bán hàng

Có `r 3` hạng mục trong danh sách. Tài liệu tham khảo: <địa-chỉ-dài>.
~~~

Làm lần lượt như sau:

1. **Tạo header.** Ba dấu gạch ngang mở đầu và kết thúc YAML. `title`, `author`, `date` và `output` là metadata. `html_document` chỉ định kiểu đầu ra HTML.
2. **Tạo cấu trúc.** `Kết quả tổng quan` là tiêu đề lớn. Đoạn văn có chữ đậm và nghiêng giúp nhấn mạnh đúng cụm từ.
3. **Liệt kê.** Mỗi dòng bắt đầu bằng `*` tạo một gạch đầu dòng. Ở ví dụ này có ba mục do người viết khai báo; mã in-line `r 3` minh họa việc chèn một giá trị ngắn vào câu.
4. **Thêm liên kết.** Địa chỉ minh họa dùng đúng dạng ngoặc nhọn. Trong báo cáo có URL dài, có thể gắn liên kết vào cụm từ mô tả để văn bản gọn hơn.
5. **Knit và đọc kết quả.** Chọn Knit để tạo HTML rồi kiểm tra cách hiển thị tiêu đề, chữ nhấn mạnh, danh sách và liên kết.

Ở ví dụ này, số `3` là giá trị minh họa được viết trực tiếp, không phải kết quả tính từ dữ liệu. Nếu muốn số mục tự cập nhật, có thể dùng biểu thức R tính độ dài một vectơ trong mã in-line; bài kế tiếp sẽ đi sâu hơn vào các khối mã.

## 8. Thực hành
Tạo một tệp `.Rmd` có tiêu đề “Kế hoạch phân tích”, tác giả “Người học”, ngày `2026-12-13` và đầu ra HTML. Phần thân cần có một tiêu đề, một câu chứa chữ đậm và nghiêng, danh sách gạch đầu dòng ba mục, danh sách đánh số hai bước, liên kết `<địa-chỉ-dài>` và một mã in-line `` `r 1 + 1` ``. Sau đó Knit và quan sát báo cáo.

- [ ] Mở mẫu R Markdown mới trong RStudio và chỉnh bốn trường YAML.
- [ ] Dùng `#` cho tiêu đề và định dạng chữ theo yêu cầu.
- [ ] Viết hai loại danh sách, mỗi mục một dòng.
- [ ] Thêm liên kết và mã in-line đúng cú pháp.
- [ ] Knit, rồi đối chiếu HTML với các yêu cầu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```yaml
title: "Kế hoạch phân tích"
author: "Người học"
date: "2026-12-13"
output: html_document
```

Phần thân có thể viết như sau:

```text
Kế hoạch

Báo cáo **tóm tắt** một *quy trình*.

* Chuẩn bị dữ liệu
* Phân tích
* Trình bày kết quả

1. Kiểm tra dữ liệu
2. Viết kết luận

Tài liệu: <địa-chỉ-dài>. Một cộng một bằng `r 1 + 1`.
```

Khi Knit thành công, biểu thức in-line được tính và HTML hiển thị kết quả trong câu. Các danh sách và chữ nhấn mạnh được trình bày theo định dạng tương ứng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm YAML với Markdown** — YAML đặt metadata ở đầu tệp giữa hai dòng `---`; Markdown định dạng phần thân.
- **Nhầm `#` với `##`** — cả hai tạo tiêu đề, nhưng `#` là cấp lớn hơn và `##` là cấp nhỏ hơn.
- **Nhầm mã in-line với code chunk** — mã in-line nằm trong câu và phù hợp với biểu thức ngắn; code chunk là khối riêng cho đoạn mã dài hơn.
- **Nhầm tệp `.Rmd` với báo cáo HTML** — `.Rmd` là tệp nguồn có nội dung và mã; Knit xử lý nó để tạo bản HTML có thể đọc.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích YAML header lưu loại thông tin nào và được nhận biết bằng cấu trúc gì.
2. Vì sao tiêu đề và danh sách Markdown giúp người đọc quét báo cáo nhanh hơn?
3. Mã in-line hoạt động ra sao khi bạn Knit tệp?
4. Bạn sẽ kiểm tra những gì trong HTML sau khi Knit?

## 11. Câu hỏi ôn tập

### Câu 1

Phần nào của tệp R Markdown thường chứa tiêu đề, tác giả và kiểu đầu ra?

A. YAML header  
B. Đoạn văn Markdown  
C. Mã in-line  
D. Danh sách gạch đầu dòng  

**Đáp án:** A. **Giải thích:** YAML header lưu metadata; các phần còn lại chủ yếu trình bày nội dung hoặc biểu thức trong thân tệp.

### Câu 2

Dòng nào tạo tiêu đề cấp lớn nhất trong các lựa chọn sau?

A. `### Phân tích`  
B. `# Phân tích`  
C. `## Phân tích`  
D. `* Phân tích`  

**Đáp án:** B. **Giải thích:** Một dấu `#` tạo tiêu đề lớn nhất trong các ví dụ; thêm dấu `#` làm cấp tiêu đề nhỏ hơn. Dấu `*` tạo mục danh sách.

### Câu 3

Cú pháp nào chèn một biểu thức R để được tính khi Knit?

A. `**r 1 + 1**`  
B. `<r 1 + 1>`  
C. `` `r 1 + 1` ``  
D. `# r 1 + 1`  

**Đáp án:** C. **Giải thích:** Mã in-line dùng dấu huyền bao quanh biểu thức và bắt đầu bằng `r`; các cách khác không phải cú pháp đó.

### Câu 4

Một người muốn liệt kê các loại tệp mà báo cáo có thể tạo. Cách nào phù hợp để các mục dễ quét?

A. Viết tất cả trong một câu dài  
B. Đặt mỗi mục trên một dòng, bắt đầu bằng `*`  
C. Đặt mỗi mục trong YAML title  
D. Chuyển mọi mục thành mã in-line  

**Đáp án:** B. **Giải thích:** Dấu sao đầu dòng tạo danh sách gạch đầu dòng có tổ chức; YAML title chỉ dành cho tiêu đề và mã in-line không phù hợp để liệt kê nội dung dài.

### Câu 5

(Chọn nhiều) Những thành phần nào có thể được dùng trong phần thân R Markdown để hỗ trợ người đọc?

A. Danh sách gạch đầu dòng  
B. Hình ảnh minh họa quy trình hoặc trực quan hóa  
C. Liên kết nhúng trong văn bản  
D. Metadata tác giả thay cho mọi nội dung giải thích  

**Đáp án:** A, B, C. **Giải thích:** Danh sách, hình ảnh và liên kết đều có thể làm nội dung rõ, hữu ích hơn. Metadata tác giả không thay thế phần giải thích.

### Câu 6

Khi Knit, mã in-line `` `r 1 + 1` `` được xử lý như thế nào?

A. Được biến thành tiêu đề cấp hai  
B. Được giữ nguyên như một URL  
C. Được bỏ khỏi báo cáo mà không xử lý  
D. Biểu thức được tính và kết quả được chèn vào văn bản  

**Đáp án:** D. **Giải thích:** R Markdown tính biểu thức in-line khi kết xuất, rồi đưa kết quả vào câu văn.

### Câu 7

Đúng hay sai: Thêm dấu `#` vào đầu tiêu đề Markdown làm tiêu đề lớn hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nhiều dấu `#` hơn tạo cấp nhỏ hơn; `#` là cấp lớn nhất trong các ví dụ.

### Câu 8

Hãy nêu sự khác nhau giữa YAML header và Markdown trong một tệp `.Rmd`.

**Đáp án:** YAML header chứa metadata như tiêu đề, tác giả, ngày và kiểu đầu ra, được giới hạn bởi hai dòng ba dấu gạch ngang. Markdown định dạng nội dung thân tệp như tiêu đề, liên kết, chữ nhấn mạnh và danh sách.

## 12. Tóm tắt kiến thức
- YAML là ngôn ngữ dữ liệu dễ đọc; header giữa hai dòng `---` lưu metadata như tiêu đề, tác giả, ngày và kiểu đầu ra.
- Mẫu RStudio có thể cung cấp header mặc định để chỉnh trực tiếp.
- Markdown định dạng nội dung `.Rmd`: tiêu đề, liên kết, chữ đậm/nghiêng, danh sách, phương trình và hình ảnh.
- Mã in-line như `` `r 1 + 1` `` chèn biểu thức R vào câu và được tính khi Knit.
- Knit tạo báo cáo HTML dễ đọc để kiểm tra cách định dạng và cấu trúc.
- Danh sách, liên kết và hình ảnh hỗ trợ tổ chức, rút gọn và minh họa báo cáo.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Code chunk và xuất báo cáo bằng nút Knit](./03-code-chunk-va-xuat-bao-cao.md) để học cách đặt mã thành các khối riêng và dùng chúng trong báo cáo.
