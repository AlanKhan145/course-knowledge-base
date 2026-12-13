---
id: "gda-rprog--05"
title: "RStudio: bốn khung làm việc và khi nào nên dùng"
description: "Nhận diện bốn khung RStudio, chọn nơi viết và chạy mã, và giải thích khi nào môi trường này hữu ích."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "rstudio", "r-programming"]
objectives:
  - "Liệt kê bốn khung chính của RStudio và mô tả công dụng của từng khung."
  - "Phân biệt việc chạy lệnh nhanh trong Console với việc viết và lưu mã trong Source Editor."
  - "Giải thích khi nào RStudio phù hợp, đặc biệt với dữ liệu phức tạp hoặc có nhiều nhóm."
  - "Vận dụng các khung RStudio để hình dung quy trình phân tích và trực quan hóa dữ liệu."
prerequisites:
  - "So sánh bảng tính, SQL và R; nguồn gốc và đặc điểm của R"
assessment: true
---

# RStudio: bốn khung làm việc và khi nào nên dùng
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn nhận diện bốn khung của RStudio và biết nên dùng khung nào khi viết mã, xem dữ liệu, quản lý tệp hoặc đọc biểu đồ. Hiểu cách phối hợp các khung giúp bạn làm việc có tổ chức và chạy lại phân tích dễ dàng.

## 1. Tổng quan

R là ngôn ngữ dùng để phân tích dữ liệu; RStudio là môi trường giúp bạn viết và chạy R thuận tiện hơn. Giao diện RStudio được chia thành các khu vực, mỗi khu vực hỗ trợ một phần công việc. Bạn có thể nhập lệnh nhanh, lưu kịch bản, kiểm tra đối tượng dữ liệu, xem biểu đồ và mở tài liệu trợ giúp mà không phải chuyển liên tục giữa nhiều công cụ. Bài này nối tiếp chủ đề chọn công cụ phân tích và chuẩn bị cho các bài thực hành R trong khóa.

## 2. Mục tiêu học tập

- [ ] Liệt kê bốn khung chính của RStudio và mô tả công dụng của từng khung.
- [ ] Phân biệt việc chạy lệnh nhanh trong Console với việc viết và lưu mã trong Source Editor.
- [ ] Giải thích khi nào RStudio phù hợp, đặc biệt với dữ liệu phức tạp hoặc có nhiều nhóm.
- [ ] Vận dụng các khung RStudio để hình dung quy trình phân tích và trực quan hóa dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [So sánh bảng tính, SQL và R; nguồn gốc và đặc điểm của R](./04-so-sanh-bang-tinh-sql-va-r-nguon-goc-cua-r.md). Hai ý cần nhớ: R thực thi các lệnh phân tích; môi trường phát triển tích hợp **IDE** (môi trường phát triển tích hợp) gom các công cụ viết, chạy và quản lý mã vào một giao diện. RStudio là IDE được tối ưu hóa cho R.

## 4. Thử đoán trước

1. Nếu muốn thử một phép tính R rất ngắn, bạn sẽ gõ lệnh ở khung nào?
2. Nếu muốn lưu các bước để tuần sau chạy lại, bạn nên dùng khung nào?
3. Khi tạo biểu đồ trong R, bạn sẽ tìm kết quả ở khu vực nào?

## 5. Kiến thức cốt lõi

### 5.1. RStudio là gì?

**RStudio** là môi trường làm việc tích hợp cho R. Có thể hình dung R là động cơ thực hiện phép tính, còn RStudio là vô lăng và bảng điều khiển giúp bạn ra lệnh, theo dõi kết quả và quản lý quá trình làm việc. RStudio không thay thế R; nó giúp điều khiển R thuận tiện hơn.

RStudio tập hợp một **Console** (bảng điều khiển lệnh), nơi nhập lệnh trực tiếp; nơi soạn mã; vùng quản lý dữ liệu và lịch sử; cùng các tab để xem tệp, đồ thị, gói và trợ giúp. Bốn khu vực lớn này thường được gọi là **panes** (khung).

### 5.2. Bốn khung và công dụng

| Khung | Vị trí thường thấy | Công dụng chính |
|---|---|---|
| Console | Dưới trái | Nhập và chạy lệnh R nhanh; xem kết quả hoặc thông báo. |
| Source Editor | Trên trái | Viết, chỉnh sửa và lưu mã R Script; gửi mã xuống Console để chạy. |
| Environment | Trên phải | Theo dõi các đối tượng dữ liệu đang có; xem dạng List hoặc Grid; mở History để tìm lệnh đã chạy. |
| Files/Plots/Packages/Help | Dưới phải | Chuyển giữa quản lý tệp, xem đồ thị, cài và quản lý thư viện, và đọc tài liệu trợ giúp. |

Khi mới mở RStudio, giao diện có thể chỉ hiển thị ba khung. Mở khung soạn thảo thứ tư bằng **File → New File → R Script**. Bạn có thể đổi kích thước khung bằng cách kéo đường phân cách hoặc dùng nút bố cục ở góc giao diện.

### 5.3. Một lệnh đi qua giao diện

```mermaid
flowchart LR
    A["Viết mã trong Source Editor"] --> B["Gửi mã xuống Console"]
    B --> C["R thực thi lệnh"]
    C --> D["Xem đối tượng trong Environment"]
    C --> E["Xem biểu đồ trong Plots"]
```

Sơ đồ cho thấy RStudio kết nối các bước: mã được soạn, gửi đến nơi thực thi, rồi kết quả có thể xuất hiện trong Console, Environment hoặc Plots tùy loại kết quả.

## 6. Giải thích chi tiết

### Console: thử nhanh và kiểm tra lệnh

Console phù hợp khi bạn muốn chạy một lệnh ngắn ngay lập tức. Chẳng hạn, gõ lệnh sau để in lời chào:

```r
print("Hello, R!")
```

Bạn cũng có thể dùng Console để xem dữ liệu chim cánh cụt sau khi dữ liệu đã được nạp vào phiên làm việc. Console phản hồi nhanh, nhưng lệnh gõ trực tiếp không tự trở thành một kịch bản được lưu. Nếu cần giữ lại các bước, hãy đưa chúng vào Source Editor.

### Source Editor: lưu quy trình

**Source Editor** (khung soạn thảo mã) là nơi viết một **R Script** (tệp kịch bản R). Bạn có thể đặt nhiều lệnh theo thứ tự, lưu thành tệp rồi chạy từng dòng hoặc một đoạn. Khi gửi lệnh từ đây, mã được chuyển xuống Console để R thực thi. Vì script được lưu trên máy, bạn vẫn có thể mở lại sau khi tắt RStudio.

Điểm quan trọng là phân biệt tệp mã với kết quả đang nằm trong phiên làm việc. Lưu script giữ lại các chỉ dẫn; dữ liệu và đối tượng đang có trong Environment không nhất thiết được lưu cùng script. Khi mở lại dự án, bạn có thể cần nạp dữ liệu và chạy lại mã.

> [!TIP] Mẹo
> Dùng Console để thử một lệnh ngắn. Khi lệnh trở thành một bước cần tái sử dụng, chuyển nó vào Source Editor và lưu script.

### Environment: xem phiên làm việc

**Environment** (khung môi trường) liệt kê các đối tượng hiện có trong phiên R, chẳng hạn một bảng dữ liệu đã đọc hoặc một kết quả tính toán. Chế độ List và Grid giúp bạn xem danh sách đối tượng hoặc quan sát nội dung dạng bảng. Tab **History** (lịch sử) lưu các lệnh đã chạy để bạn tìm và dùng lại chúng.

History hữu ích khi nhớ mình đã thử lệnh nào, nhưng không nên xem lịch sử là bản lưu quy trình đáng tin cậy. Các lệnh cần lặp lại nên được ghi thành script có thứ tự rõ ràng.

### Các tab dưới phải

- **Files** (tệp): duyệt và quản lý tệp trong thư mục làm việc.
- **Plots** (đồ thị): hiển thị biểu đồ vừa được tạo.
- **Packages** (gói): xem, cài đặt hoặc quản lý các gói R.
- **Help** (trợ giúp): tra tài liệu hướng dẫn về hàm và tính năng.

> [!WARNING] Cảnh báo
> Một biểu đồ đang hiển thị trong Plots không có nghĩa là nó đã được lưu thành tệp. Nếu cần dùng biểu đồ trong báo cáo hoặc chia sẻ, bạn phải thực hiện thao tác lưu hoặc xuất phù hợp.

### Khi nào nên dùng RStudio?

RStudio hữu ích khi công việc có nhiều bước, dữ liệu phức tạp hoặc lớn đến mức bảng tính trở nên khó quản lý. Nó hỗ trợ chuyển dữ liệu thô thành thông tin có thể diễn giải bằng cách tổ chức thao tác trong script, kiểm tra dữ liệu và tạo hình ảnh trực quan.

Một lợi thế lớn là khả năng tái tạo. Khi có bộ dữ liệu mới cùng cấu trúc, bạn có thể nạp dữ liệu rồi chạy lại script thay vì làm lại từng thao tác thủ công. Kết quả vẫn cần được kiểm tra: script chạy được không bảo đảm dữ liệu mới phù hợp, phép tính đúng hoặc cách trình bày thích hợp.

RStudio cũng nổi bật khi dữ liệu có nhiều nhóm hoặc danh mục. Có thể phân tích từng nhóm, so sánh bằng biểu đồ có các ô nhỏ (**facets**, các ô biểu đồ theo nhóm), rồi tạo bảng tóm tắt hoặc biểu đồ tự động cho từng nhóm. Càng nhiều nhóm, thao tác thủ công càng dễ mất thời gian và không nhất quán.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích có dữ liệu bán hàng của nhiều thành phố và muốn so sánh doanh thu trung bình theo thành phố, rồi tạo kết quả cho từng nhóm. Đây là quy trình định tính; chưa có số liệu cụ thể nên không thể kết luận thành phố nào cao hơn.

1. **Mở dữ liệu và kiểm tra.** Dùng Files để tìm tệp dữ liệu, sau đó nạp dữ liệu bằng lệnh phù hợp trong Console hoặc script. Kiểm tra đối tượng vừa tạo trong Environment để xác nhận dữ liệu đã xuất hiện.
2. **Ghi các bước phân tích.** Trong Source Editor, viết các lệnh cần thiết để nhóm bản ghi theo thành phố và tính doanh thu trung bình. Lưu script để có thể xem lại và chạy trên dữ liệu mới.
3. **Chạy và kiểm tra.** Gửi lệnh xuống Console. Xem kết quả tóm tắt trong Console hoặc Environment, rồi kiểm tra xem mỗi thành phố có được xử lý như dự kiến hay không.
4. **So sánh bằng hình ảnh.** Tạo biểu đồ thể hiện doanh thu trung bình theo thành phố. Xem biểu đồ trong Plots; nếu muốn trình bày từng nhóm riêng, có thể dùng facets khi viết mã biểu đồ.
5. **Tự động hóa kết quả theo nhóm.** Khi quy trình đã đúng, script có thể tạo lại bảng tóm tắt hoặc đồ thị cho từng nhóm mỗi lần dữ liệu cập nhật. Trước khi chia sẻ, cần rà soát dữ liệu đầu vào và kết quả.

Lý do dùng RStudio ở đây là các bước có thể được lưu, kiểm tra và chạy lại. Giao diện cũng giúp chuyển qua lại giữa mã, đối tượng dữ liệu và đồ thị trong cùng một môi trường.

## 8. Thực hành

**Đề bài:** Hãy mô tả cách bạn dùng bốn khung RStudio để làm việc với một tệp bán hàng theo thành phố. Chưa cần viết phép tính cụ thể. Ghi một mục đích cho từng khung và giải thích cách bạn giữ quy trình có thể chạy lại.

- [ ] Nêu nơi thử một lệnh R ngắn.
- [ ] Nêu nơi viết và lưu các bước phân tích.
- [ ] Nêu nơi kiểm tra đối tượng dữ liệu và tìm lệnh đã chạy.
- [ ] Nêu tab để kiểm tra tệp và tab để xem biểu đồ.
- [ ] Giải thích vì sao script hữu ích khi dữ liệu được cập nhật.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể dùng Console để thử lệnh ngắn, Source Editor để viết và lưu script, Environment để kiểm tra đối tượng và History để tìm lệnh cũ. Dùng Files để tìm tệp đầu vào, rồi xem biểu đồ trong Plots. Lưu script giúp chạy lại các bước trên dữ liệu mới và giảm thao tác thủ công; kết quả vẫn cần được kiểm tra.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Console với Source Editor** — Console chạy lệnh nhanh; Source Editor giữ mã trong script để chỉnh sửa và chạy lại.
- **Nhầm Environment với nơi lưu dữ liệu lâu dài** — Environment cho biết đối tượng đang có trong phiên làm việc; hãy lưu tệp dữ liệu hoặc script riêng khi cần giữ lại.
- **Nhầm History với quy trình đã được ghi chép** — History giúp tìm lệnh cũ, còn script sắp xếp các bước theo thứ tự để tái sử dụng.
- **Nhầm Plots với tệp biểu đồ đã xuất** — Plots chỉ là nơi xem đồ thị trong giao diện; muốn dùng bên ngoài, cần lưu hoặc xuất biểu đồ.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời cho bốn gợi ý sau vào ghi chú cá nhân:

1. RStudio hỗ trợ R như thế nào? Hãy dùng phép so sánh động cơ và vô lăng.
2. Khi nào bạn chọn Console, khi nào chọn Source Editor?
3. Bạn có thể tìm thấy thông tin gì trong Environment và các tab Files, Plots, Packages, Help?
4. Vì sao script và biểu đồ theo nhóm hữu ích khi dữ liệu có nhiều thành phố?

## 11. Câu hỏi ôn tập

### Câu 1

Bạn muốn thử ngay một lệnh R ngắn và xem phản hồi. Nên bắt đầu ở đâu?

A. Console  
B. Files  
C. Packages  
D. Plots  

**Đáp án:** A. **Giải thích:** Console nhận lệnh và hiển thị phản hồi; Files quản lý tệp, Packages quản lý gói, còn Plots hiển thị đồ thị.

### Câu 2

Bạn muốn giữ các bước phân tích để mở lại và chạy trên dữ liệu mới. Khung nào phù hợp nhất?

A. Help  
B. Source Editor  
C. History  
D. Plots  

**Đáp án:** B. **Giải thích:** Source Editor cho phép viết và lưu script. History hỗ trợ tìm lại lệnh đã chạy nhưng không thay thế một script được tổ chức và lưu chủ động.

### Câu 3

Trong Environment, bạn thường kiểm tra điều gì?

A. Các trang web đã truy cập  
B. Những tệp đã xuất từ mọi ứng dụng  
C. Các đối tượng đang có trong phiên R  
D. Các biểu đồ đã gửi qua email  

**Đáp án:** C. **Giải thích:** Environment liệt kê đối tượng của phiên làm việc, như bảng dữ liệu hoặc kết quả tính toán.

### Câu 4

Bạn muốn xem biểu đồ vừa tạo và tra tài liệu của một hàm. Chọn các tab nào? (chọn nhiều)

A. Files để xem biểu đồ  
B. Plots để xem biểu đồ  
C. Help để tra tài liệu  
D. Environment để cài gói  

**Đáp án:** B, C. **Giải thích:** Plots hiển thị đồ thị; Help cung cấp tài liệu trợ giúp. Files quản lý tệp, còn Environment theo dõi đối tượng trong phiên R.

### Câu 5

Đúng hay sai: Khi lưu một R Script, mọi đối tượng đang có trong Environment tự động được lưu cùng tệp mã.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Script lưu các chỉ dẫn bằng mã. Đối tượng dữ liệu trong phiên làm việc là nội dung riêng và có thể cần được nạp lại khi mở phiên mới.

### Câu 6

Tại sao RStudio có thể hữu ích khi phân tích dữ liệu bán hàng của nhiều thành phố?

A. Vì giao diện tự xác nhận mọi kết quả đều đúng  
B. Vì có thể tổ chức phép phân tích theo nhóm, tạo biểu đồ và chạy lại script  
C. Vì nó thay thế dữ liệu đầu vào bằng dữ liệu mẫu  
D. Vì mọi thao tác trong Console đều tự lưu thành báo cáo  

**Đáp án:** B. **Giải thích:** Script có thể chạy lại, còn mã phân tích và biểu đồ có thể xử lý nhiều nhóm. Người phân tích vẫn cần kiểm tra dữ liệu và kết quả.

### Câu 7

Giải thích ngắn gọn vì sao cần phân biệt R với RStudio.

**Đáp án:** R thực thi các lệnh và phép phân tích; RStudio là môi trường giúp viết, chạy và quản lý công việc với R thuận tiện hơn. Có thể hình dung R là động cơ còn RStudio là vô lăng và bảng điều khiển.

## 12. Tóm tắt kiến thức

- RStudio là IDE giúp điều khiển R; R thực thi lệnh còn RStudio cung cấp giao diện làm việc.
- Bốn khung gồm Console, Source Editor, Environment và khu vực Files/Plots/Packages/Help.
- Console phù hợp để thử lệnh nhanh; Source Editor phù hợp để viết, lưu và chạy lại script.
- Environment theo dõi đối tượng đang có; History giúp tìm lệnh cũ; các tab dưới phải hỗ trợ tệp, đồ thị, gói và trợ giúp.
- RStudio hữu ích với phân tích nhiều bước, dữ liệu phức tạp hoặc có nhiều nhóm, nhưng kết quả vẫn cần được kiểm tra.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo, hãy học [Cộng đồng R và các nguồn trợ giúp](./06-cong-dong-r-va-cac-nguon-tro-giup.md) để biết cách tìm lời giải và tài liệu khi gặp câu hỏi trong quá trình làm việc với R.
