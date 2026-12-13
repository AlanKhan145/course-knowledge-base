---
id: "gda-rprog--17"
title: "Gói R: nguồn gốc, CRAN và cách chọn gói phù hợp"
description: "Giải thích cấu trúc gói R, các kho lưu trữ phổ biến và cách tìm gói phù hợp với một nhiệm vụ phân tích."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "goi-r", "cran"]
objectives:
  - "Giải thích gói R là gì, được tạo ra để làm gì và thường chứa những thành phần nào."
  - "Phân biệt Base R, Recommended và các gói mở rộng; kiểm tra và nạp gói đã cài."
  - "So sánh CRAN với một số kho lưu trữ R phổ biến theo mục đích."
  - "Vận dụng các nguồn tham khảo để chọn gói R phù hợp với nhiệm vụ."
prerequisites:
  - "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
assessment: true
---

# Gói R: nguồn gốc, CRAN và cách chọn gói phù hợp

> [!SUMMARY] Tóm tắt nhanh
> Gói R gom mã có thể tái sử dụng cùng tài liệu và tài nguyên liên quan để mở rộng khả năng của R. Bài này giúp bạn hiểu nơi tìm gói và cách cân nhắc gói phù hợp trước khi sử dụng.

## 1. Tổng quan

Khi phân tích dữ liệu, một nhiệm vụ có thể cần nhiều thao tác hơn những gì R cung cấp sẵn. Cộng đồng R phát triển và chia sẻ các gói để người dùng có thể dùng lại hàm thay vì tự viết mọi thứ từ đầu. Các gói được phân phối qua những kho lưu trữ khác nhau, trong đó CRAN là mạng lưu trữ chính. Bài này thuộc Module 3, đặt nền tảng để bạn tìm hiểu tidyverse, cách cài đặt và cách dùng pipe ở các bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích gói R là gì và nêu các thành phần thường có trong một gói.
- [ ] Phân biệt Base R, Recommended và gói mở rộng; kiểm tra, nạp gói đã cài.
- [ ] So sánh mục đích của CRAN, Bioconductor, R-Forge, rOpenSci và GitHub.
- [ ] Chọn nguồn tham khảo để tìm gói theo một nhiệm vụ phân tích cụ thể.

## 3. Kiến thức cần chuẩn bị

Bạn nên ôn lại [Ôn tập Module 2: thuật ngữ và đề kiểm tra](../02-khai-niem-lap-trinh-co-ban-trong-r/09-on-tap-module-2.md). Hãy nhớ rằng hàm là đoạn mã thực hiện một tác vụ và có thể nhận đối số; gói giúp tổ chức, phân phối nhiều thành phần mã và tài nguyên cùng nhau. Nếu chưa nhớ hết, các khái niệm cần thiết sẽ được nhắc lại ở đây.

## 4. Thử đoán trước

1. Nếu một đồng nghiệp gửi tên gói R, bạn cần làm gì để dùng các hàm của gói đó trong phiên làm việc?
2. Vì sao có nhiều gói không đồng nghĩa với việc gói đầu tiên tìm thấy luôn là lựa chọn tốt nhất?
3. Kho nào có thể là điểm bắt đầu hợp lý nếu nhiệm vụ của bạn là phân tích dữ liệu sinh học?

## 5. Kiến thức cốt lõi

### 5.1. Gói R là gì?

**R package** (gói R) là một đơn vị mã R có thể tái sử dụng, giúp quản lý mã nguồn và mở rộng chức năng của R. Cộng đồng tạo ra các gói để lưu trữ, chia sẻ hàm R. Nhờ đó, người làm phân tích có thể dùng công cụ đã được đóng gói cho một nhiệm vụ thay vì viết lại từ đầu. Người dùng cũng có thể tự tạo gói và chia sẻ với cộng đồng.

### 5.2. Một gói thường chứa gì?

Gói không chỉ là một tập hợp hàm. Nó thường có mã nguồn và các tập lệnh R, những hàm có thể tái sử dụng, tài liệu mô tả, dữ liệu mẫu để thử nghiệm và học tập, cùng bài kiểm tra để đánh giá khả năng hoạt động, tính chính xác hoặc hiệu suất. Tài liệu thường mô tả tác giả, chức năng chính và các gói liên quan.

### 5.3. Gói mặc định và gói mở rộng

R có hai nhóm gói mặc định cần nhận biết:

- **Base R** (các gói nền tảng): được cài sẵn và tự tải khi R khởi động.
- **Recommended packages** (các gói được khuyến nghị): cũng được cài sẵn, nhưng cần nạp khi muốn dùng trong phiên làm việc.

Các gói mở rộng bổ sung khả năng ngoài phần mặc định. Có hàng ngàn gói trên CRAN cùng hướng dẫn và tài liệu. Bạn có thể xem các gói đã cài bằng `installed.packages()`, rồi nạp một gói bằng `library()`.

```r
installed.packages()
library(stats)
```

`installed.packages()` trả về thông tin về các gói đã cài, trong đó có tên và loại gói, chẳng hạn Base hoặc Recommended. Kết quả có thể dài; trong RStudio thường thuận tiện hơn khi xem bảng này trong Viewer. Lệnh `library(stats)` nạp gói Recommended `stats` vào phiên hiện tại.

### 5.4. Kho lưu trữ là nơi phân phối gói

**Repository** (kho lưu trữ) là nơi lưu trữ và phân phối gói để người dùng tìm, tải và cài đặt. CRAN là mạng lưu trữ chính của hệ sinh thái R, lưu mã nguồn và tài liệu, đồng thời là nguồn cài đặt phổ biến. Những kho khác tập trung vào nhóm nhiệm vụ hoặc hoạt động phát triển nhất định.

| Kho lưu trữ | Mục đích thường gặp |
|---|---|
| CRAN | Mạng lưu trữ chính; cung cấp mã nguồn và tài liệu, dùng để cài đặt gói R. |
| Bioconductor | Gói phục vụ phân tích sinh học. |
| R-Forge | Hỗ trợ phát triển gói R. |
| rOpenSci | Các công cụ cho khoa học dữ liệu và nghiên cứu mở. |
| GitHub | Lưu trữ dự án mã nguồn mở; một số dự án R phân phối gói tại đây. |

Quy trình khái quát khi làm việc với gói là tìm gói trong kho, cài đặt, nạp gói vào phiên R, rồi gọi hàm cần dùng:

```mermaid
flowchart LR
A["Kho lưu trữ"] --> B["Cài gói"]
B --> C["Nạp gói"]
C --> D["Dùng hàm"]
```

### 5.5. Tìm gói theo nhiệm vụ

Số lượng gói lớn khiến việc chọn lựa có thể khó. Một số điểm bắt đầu hữu ích là trang và tài liệu của tidyverse, danh sách gói từ RStudio Support, và **CRAN Task Views** (các danh mục gói CRAN theo nhiệm vụ). Các nguồn này giúp thu hẹp tìm kiếm theo lĩnh vực hoặc công việc thay vì phải đọc từng gói.

## 6. Giải thích chi tiết

Việc cài đặt và nạp gói là hai việc khác nhau. Cài đặt đưa gói từ kho lưu trữ về máy; nạp gói khiến các hàm của nó sẵn sàng trong phiên R hiện tại. Vì vậy, một gói đã cài có thể chưa được nạp sau khi bạn mở phiên R mới. Lệnh `library(tên_gói)` nạp gói đã cài; tên gói trong ngoặc không đặt trong dấu nháy.

Base R tự tải các gói nền tảng, còn các gói Recommended được cài sẵn nhưng phải nạp bằng `library()` khi cần. Khi làm việc với gói mở rộng, bạn cũng cần bảo đảm gói đã được cài trước khi nạp. Bài tiếp theo sẽ hướng dẫn cài và cập nhật tidyverse, đồng thời bàn về xung đột giữa các gói.

> [!TIP] Tìm theo nhiệm vụ
> Hãy mô tả trước việc cần làm, chẳng hạn “đọc và làm sạch dữ liệu bảng” hoặc “phân tích dữ liệu sinh học”. Sau đó tra CRAN Task Views hoặc tài liệu chuyên môn để tìm nhóm gói liên quan.

> [!WARNING] Kiểm tra mức phù hợp
> Một gói xuất hiện trong kết quả tìm kiếm chưa chắc phù hợp với công việc. Đọc mô tả chức năng, tài liệu, tác giả, các gói liên quan và bài kiểm tra của gói trước khi dựa vào nó trong một quy trình phân tích.

Khi chọn gói, hãy cân nhắc gói giải quyết đúng nhiệm vụ không, tài liệu có giúp bạn hiểu cách dùng không, và gói có những phụ thuộc nào. Những tiêu chí này không tạo ra một đáp án duy nhất cho mọi tình huống; chúng giúp bạn đưa ra lựa chọn có căn cứ. Nếu một gói chưa phù hợp, có thể xem gói liên quan được tài liệu giới thiệu hoặc thử nguồn khác.

## 7. Ví dụ minh họa

Giả sử bạn cần chọn công cụ cho một dự án phân tích dữ liệu sinh học.

1. **Xác định nhiệm vụ:** bạn cần một gói hỗ trợ xử lý dữ liệu sinh học, không chỉ một công cụ vẽ biểu đồ chung.
2. **Chọn nơi tìm:** Bioconductor tập trung vào phân tích sinh học nên là điểm bắt đầu hợp lý. Bạn cũng có thể tra CRAN Task Views để xem các gói được nhóm theo nhiệm vụ.
3. **Đọc thông tin gói:** xem chức năng chính, tài liệu hướng dẫn, tác giả, các gói liên quan và bài kiểm tra. Xác nhận chức năng có khớp với dữ liệu và câu hỏi phân tích của bạn.
4. **Cài rồi nạp:** khi đã chọn gói và cài đặt theo hướng dẫn của kho tương ứng, nạp gói vào phiên R bằng `library(tên_gói)`. Sau đó mới gọi các hàm của gói.

Lý do không chọn ngay một gói chỉ vì tên nghe phù hợp là tên gọi không đảm bảo gói giải quyết đúng nhu cầu. Tài liệu và chức năng thực tế mới giúp bạn kiểm tra điều đó.

## 8. Thực hành

Bạn cần tìm gói cho một dự án phân tích dữ liệu sinh học. Hãy viết ra nơi sẽ tìm trước tiên và các thông tin sẽ kiểm tra trước khi dùng gói. Sau đó trả lời cách nạp một gói đã cài.

- [ ] Chọn một nguồn tham khảo phù hợp và giải thích ngắn gọn lý do.
- [ ] Nêu ít nhất ba loại thông tin trong tài liệu gói cần xem.
- [ ] Viết cú pháp nạp gói đã cài.
- [ ] Phân biệt việc cài gói với việc nạp gói.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bioconductor là điểm bắt đầu hợp lý vì tập trung vào phân tích sinh học; CRAN Task Views cũng có thể giúp tìm gói theo nhiệm vụ. Trước khi dùng, hãy kiểm tra chức năng chính, tài liệu, tác giả, gói liên quan và thông tin bài kiểm tra. Cú pháp nạp gói là `library(ten_gói)` với tên gói thay cho `ten_gói`; việc này đưa các hàm vào phiên hiện tại, còn cài đặt là lấy gói về máy từ kho lưu trữ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm cài gói với nạp gói** — cài đặt đưa gói về máy; `library()` nạp gói đã cài vào phiên hiện tại.
- **Nhầm kho lưu trữ với gói** — kho là nơi lưu và phân phối; gói là đơn vị mã và tài nguyên được lấy từ kho.
- **Nhầm Base R với Recommended** — Base R tự tải; Recommended được cài sẵn nhưng cần nạp khi dùng.
- **Nhầm tên gói với bằng chứng phù hợp** — tên gọi chưa đủ; cần đọc chức năng, tài liệu và thông tin liên quan.

## 10. Giải thích bằng lời của bạn

1. Gói R là gì, và nó giúp ích thế nào khi làm phân tích?
2. Một gói có thể chứa những thành phần nào ngoài hàm R?
3. CRAN, Bioconductor và GitHub khác nhau thế nào về vai trò thường gặp?
4. Bạn sẽ dựa vào tiêu chí nào để quyết định một gói có phù hợp với nhiệm vụ?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của một gói R là gì?

A. Thay thế hoàn toàn ngôn ngữ R  
B. Gom mã có thể tái sử dụng để quản lý và mở rộng chức năng R  
C. Chỉ lưu bảng tính của người dùng  
D. Tự động trả lời câu hỏi phân tích mà không cần dữ liệu  

**Đáp án:** B. **Giải thích:** Gói là đơn vị mã có thể tái sử dụng, thường gồm hàm và tài nguyên liên quan. A, C và D mô tả những việc không phải mục đích chính của gói.

### Câu 2

Lệnh nào xem thông tin các gói đã cài trong R?

A. `library()`  
B. `package.list()`  
C. `installed.packages()`  
D. `cran()`  

**Đáp án:** C. **Giải thích:** `installed.packages()` trả về thông tin về các gói đã cài. `library()` dùng để nạp gói; hai lệnh còn lại không phải cú pháp chuẩn để xem danh sách đó.

### Câu 3

Phát biểu nào mô tả đúng CRAN?

A. Mạng lưu trữ chính, cung cấp mã nguồn và tài liệu, thường dùng để cài gói  
B. Ngôn ngữ thay thế R dành riêng cho sinh học  
C. Một hàm mặc định để vẽ mọi loại biểu đồ  
D. Một trình soạn thảo chỉ dùng để viết tài liệu  

**Đáp án:** A. **Giải thích:** CRAN là mạng lưu trữ chính của gói R và là nguồn cài đặt phổ biến. Các mô tả B, C và D không đúng với vai trò của CRAN.

### Câu 4

Những nhận định nào đúng về thành phần có thể có trong gói R? (chọn nhiều)

A. Hàm có thể tái sử dụng  
B. Tài liệu mô tả cách dùng  
C. Dữ liệu mẫu để học tập hoặc thử nghiệm  
D. Bài kiểm tra khả năng hoạt động  

**Đáp án:** A, B, C, D. **Giải thích:** Gói có thể chứa cả hàm, tài liệu, dữ liệu mẫu và bài kiểm tra; ngoài ra còn có mã nguồn và tập lệnh R.

### Câu 5

Base R và Recommended khác nhau thế nào? (chọn một)

A. Cả hai đều phải tải từ GitHub trước mỗi phiên  
B. Recommended tự tải, còn Base R cần `library()`  
C. Base R cài sẵn và tự tải; Recommended cài sẵn nhưng cần nạp khi dùng  
D. Base R chỉ có tài liệu, Recommended chỉ có dữ liệu mẫu  

**Đáp án:** C. **Giải thích:** Đây là điểm khác biệt quan trọng giữa hai nhóm gói mặc định. A, B và D đảo ngược hoặc mô tả sai đặc điểm của chúng.

### Câu 6

Đúng hay sai: sau khi cài một gói mở rộng, các hàm của gói luôn sẵn sàng trong mọi phiên R mới mà không cần nạp lại.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cài đặt đưa gói về máy; để dùng các hàm trong phiên, thường cần nạp gói bằng `library(tên_gói)`.

### Câu 7

Bạn cần tìm gói cho phân tích sinh học. Nêu một kho lưu trữ hoặc nguồn tham khảo phù hợp và giải thích ngắn gọn lý do. (tự luận ngắn)

**Đáp án:** Bioconductor là một điểm bắt đầu phù hợp vì tập trung vào các gói phân tích sinh học. Tôi sẽ đọc tài liệu của gói để xác nhận chức năng đáp ứng nhiệm vụ.

## 12. Tóm tắt kiến thức

- Gói R là đơn vị mã có thể tái sử dụng, do cộng đồng phát triển và chia sẻ để mở rộng khả năng của R.
- Một gói có thể gồm mã nguồn, hàm, tài liệu, dữ liệu mẫu và bài kiểm tra.
- Base R tự tải; gói Recommended được cài sẵn nhưng cần nạp khi dùng. `installed.packages()` xem gói đã cài, còn `library()` nạp gói.
- Repository là nơi phân phối gói; CRAN là mạng lưu trữ chính, bên cạnh Bioconductor, R-Forge, rOpenSci và GitHub.
- Có hàng ngàn gói nên hãy tìm theo nhiệm vụ và đọc tài liệu, chức năng cùng thông tin liên quan trước khi chọn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Cài đặt và cập nhật tidyverse; xung đột giữa các gói](./02-cai-dat-cap-nhat-tidyverse-va-xung-dot-ham.md) để thực hành đưa gói tidyverse vào môi trường R và hiểu các tình huống có thể xảy ra khi nhiều gói cùng được nạp.
