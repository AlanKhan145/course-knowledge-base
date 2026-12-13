---
id: "gda-rprog--18"
title: "Cài đặt và cập nhật tidyverse; xung đột giữa các gói"
description: "Giải thích cách cài, nạp và cập nhật tidyverse, đồng thời xử lý trường hợp nhiều gói có hàm trùng tên."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "tidyverse"]
objectives:
  - "Giải thích vai trò của tidyverse và lợi ích của các gói phối hợp theo cùng triết lý."
  - "Phân biệt cài đặt gói với nạp gói và chọn đúng lệnh cho từng việc."
  - "Liệt kê các cách kiểm tra, cập nhật gói tidyverse."
  - "Nhận diện xung đột tên hàm và gọi hàm bằng tên gói khi cần."
prerequisites:
  - "Gói R: nguồn gốc, CRAN và cách chọn gói phù hợp"
assessment: true
---

# Cài đặt và cập nhật tidyverse; xung đột giữa các gói

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn chuẩn bị tidyverse để dùng trong R, phân biệt cài đặt, nạp và cập nhật. Bạn cũng sẽ biết vì sao hai gói có thể dùng chung tên hàm và cách chỉ rõ hàm mong muốn.

## 1. Tổng quan

Sau khi biết gói R là gì và cách chọn gói, bước tiếp theo là cài một bộ công cụ thường dùng trong phân tích dữ liệu. **tidyverse** là tập hợp các gói R chia sẻ triết lý thiết kế, hỗ trợ làm sạch, tổ chức, khám phá và trực quan hóa dữ liệu. Các gói có thể phối hợp tự nhiên, giúp nối nhiều bước thành một quy trình. Tuy nhiên, cài một gói không đồng nghĩa với việc gói đã được nạp vào phiên làm việc hiện tại; phân biệt hai việc này giúp tránh lỗi và hiểu cách R chọn hàm khi có tên trùng.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của tidyverse và lợi ích của các gói phối hợp theo cùng triết lý.
- [ ] Phân biệt cài đặt gói với nạp gói và chọn đúng lệnh cho từng việc.
- [ ] Liệt kê các cách kiểm tra, cập nhật gói tidyverse.
- [ ] Nhận diện xung đột tên hàm và gọi hàm bằng tên gói khi cần.

## 3. Kiến thức cần chuẩn bị

Nên đọc [Gói R: nguồn gốc, CRAN và cách chọn gói phù hợp](./01-goi-r-cran-va-cach-chon-goi.md). Hai khái niệm cần nhớ: **package** (gói) là bộ mã và tài liệu có thể cài thêm vào R; CRAN là một kho lưu trữ phổ biến để phân phối gói R. Cài đặt chuẩn bị gói trên máy, còn nạp gói làm cho các hàm của nó sẵn dùng trong phiên làm việc.

## 4. Thử đoán trước

1. Nếu đã cài tidyverse hôm qua nhưng hôm nay mở phiên R mới, bạn có cần nạp lại không?
2. Lệnh nào thường dùng để cài gói, và lệnh nào để dùng gói trong phiên hiện tại?
3. Nếu hai gói cùng có hàm `filter()`, làm sao nói rõ bạn muốn dùng hàm nào?

## 5. Kiến thức cốt lõi

### 5.1. Tidyverse là một tập hợp gói có triết lý chung

**tidyverse** là một tập hợp các gói R được thiết kế để hỗ trợ phân tích dữ liệu. Triết lý chung bao phủ ba nhóm công việc: xử lý dữ liệu (làm sạch và tổ chức), khám phá dữ liệu (phân tích để tìm thông tin) và trực quan hóa (tạo biểu đồ). Nhờ tuân theo các quy ước tương thích, các gói phối hợp tự nhiên khi ta chuyển từ bước này sang bước khác.

Tidyverse được áp dụng rộng rãi trong cộng đồng R và có nhiều hướng dẫn, ví dụ trực tuyến. Đây là một phần công cụ quen thuộc trong công việc của nhiều người dùng R, nhưng không phải lựa chọn duy nhất cho mọi tác vụ.

### 5.2. Cài đặt và nạp gói là hai thao tác riêng

`install.packages("tidyverse")` tải và cài gói từ CRAN vào thư viện R trên máy. Tên gói trong lệnh này phải nằm trong dấu ngoặc kép. Lệnh thường chỉ cần chạy khi cài lần đầu hoặc khi muốn cài lại; quá trình có thể mất thời gian vì cần tải các gói phụ thuộc.

Sau đó, `library(tidyverse)` nạp gói vào phiên R đang mở. Tên trong `library()` thường không đặt trong dấu ngoặc kép. Mỗi phiên làm việc mới cần nạp lại gói nếu muốn sử dụng các hàm của nó. Khi cài xong, tidyverse cũng xuất hiện trong tab Packages của RStudio.

### 5.3. Tám gói cốt lõi

Khi nạp tidyverse, các gói cốt lõi được tải gồm **ggplot2** (trực quan hóa), **tibble** (bảng dữ liệu hiện đại), **tidyr** (tổ chức dữ liệu), **readr** (đọc dữ liệu dạng văn bản), **purrr** (lập trình hàm), **dplyr** (biến đổi dữ liệu), **stringr** (xử lý chuỗi) và **forcats** (xử lý biến phân loại). Mỗi gói có phạm vi riêng; các bài tiếp theo sẽ đi sâu vào vai trò của chúng.

| Lệnh | Tác dụng | Ví dụ |
|---|---|---|
| `install.packages()` | Cài một gói từ kho như CRAN; có thể dùng để cập nhật riêng gói đó | `install.packages("tidyverse")` |
| `library()` | Nạp gói đã cài vào phiên làm việc hiện tại | `library(tidyverse)` |
| `tidyverse_update()` | Kiểm tra các gói tidyverse để xem có bản cập nhật hay không | `tidyverse_update()` |
| `update.packages()` | Cập nhật các gói đã cài, có thể mất thời gian | `update.packages()` |

### 5.4. CRAN và cập nhật

**CRAN** (**Comprehensive R Archive Network**, Mạng Lưu trữ R Toàn diện) là nơi phổ biến để tìm và cài gói R. Việc gửi gói lên CRAN có quy trình kiểm tra và tiêu chuẩn chất lượng; điều đó giúp người dùng có cơ sở tin cậy hơn khi cài, nhưng không có nghĩa mọi gói đều hoàn toàn không có lỗi.

Có thể dùng `tidyverse_update()` để kiểm tra tình trạng cập nhật các gói thuộc tidyverse. Để cập nhật một gói riêng, dùng `install.packages("ten-goi")`; để cập nhật các gói đã cài nói chung, dùng `update.packages()`. Cập nhật giúp tiếp cận phiên bản mới hơn, nhưng nên lưu ý thay đổi phiên bản có thể ảnh hưởng đến mã đang chạy.

### 5.5. Xung đột tên hàm

Hai gói khác nhau đôi khi định nghĩa hàm cùng tên. Khi nạp thêm gói, hàm từ gói được nạp sau có thể được ưu tiên khi gọi bằng tên ngắn. Chẳng hạn, `filter()` trong dplyr dùng để chọn hàng theo điều kiện, còn `filter()` trong gói stats có ý nghĩa khác. Viết `dplyr::filter()` là cách chỉ rõ hàm thuộc gói dplyr.

## 6. Giải thích chi tiết

### Vì sao cần nạp gói mỗi phiên?

Cài đặt là thao tác lưu gói vào thư viện trên máy; nạp là đưa các hàm vào phạm vi sử dụng của phiên R hiện tại. Hãy hình dung cài đặt như đặt một cuốn sách lên kệ, còn nạp như mở cuốn sách trên bàn để tra cứu. Đóng phiên làm việc không xóa gói đã cài, nhưng phiên mới không mặc nhiên giữ trạng thái nạp gói của phiên cũ.

Các gói tidyverse được thiết kế để làm việc hài hòa qua những bước phân tích. Ví dụ, có thể đọc dữ liệu, biến đổi bảng và tạo biểu đồ bằng các gói khác nhau trong cùng bộ công cụ. Điều này hỗ trợ quy trình từ đầu đến cuối, dù mỗi thao tác vẫn do gói cụ thể đảm nhiệm.

### Cập nhật có chọn lọc

Nếu chỉ cần cập nhật tidyverse, kiểm tra bằng `tidyverse_update()` trước rồi xem các đề xuất cập nhật. Nếu muốn cập nhật một gói cụ thể, chỉ định tên gói với `install.packages()`. Lệnh `update.packages()` có phạm vi rộng hơn và có thể hỏi bạn có muốn cập nhật từng gói; với thư viện có nhiều gói, quá trình này có thể tốn thời gian.

> [!TIP] Chọn phạm vi
> Trước khi cập nhật, xác định bạn cần cập nhật một gói, các gói tidyverse hay nhiều gói trong thư viện. Phạm vi rõ giúp tránh chờ những cập nhật không cần thiết.

> [!WARNING] Kiểm tra sau cập nhật
> Phiên bản mới có thể thay đổi hành vi hoặc cách dùng. Nếu một dự án quan trọng chạy khác sau cập nhật, hãy đọc thông báo và kiểm tra mã trong môi trường dự án; đừng kết luận ngay rằng dữ liệu đã sai.

### Tên hàm trùng không đồng nghĩa gói bị hỏng

R có thể có nhiều hàm cùng tên mà không xóa hàm nào. Khi gọi tên ngắn, thứ tự nạp gói ảnh hưởng đến hàm được chọn. Để tránh mơ hồ, dùng cú pháp `package::function()`, ví dụ `dplyr::filter()`. Cách viết này nêu rõ cả gói lẫn hàm; nó hữu ích trong mã chia sẻ với người khác hoặc khi một hàm có tên phổ biến.

> [!NOTE] Phạm vi tidyverse
> Nạp tidyverse tải các gói cốt lõi, nhưng không tự động cài và nạp mọi gói R hiện có. Gói nằm ngoài bộ cốt lõi có thể cần được cài và nạp riêng.

## 7. Ví dụ minh họa

Giả sử bạn mở RStudio trên máy mới và muốn dùng tidyverse để làm việc với một bảng bán hàng. Mục tiêu trước mắt chỉ là chuẩn bị môi trường, chưa thực hiện biến đổi dữ liệu.

1. **Cài bộ gói.** Trong Console, chạy:
   ```r
   install.packages("tidyverse")
   ```
   Dấu ngoặc kép bao quanh tên gói. Chờ R hoàn tất tải và cài các phụ thuộc; không đóng phiên giữa chừng.

2. **Nạp bộ gói.** Khi cài xong, chạy:
   ```r
   library(tidyverse)
   ```
   Đây là thao tác cho phiên hiện tại. Bạn có thể xác nhận tidyverse xuất hiện trong tab Packages.

3. **Kiểm tra cập nhật.** Khi muốn biết các gói tidyverse có bản mới hay không, chạy:
   ```r
   tidyverse_update()
   ```
   Đọc thông tin mà R hiển thị rồi quyết định cập nhật. Nếu muốn cập nhật một gói cụ thể, thay tên gói trong ví dụ:
   ```r
   install.packages("dplyr")
   ```

4. **Gọi hàm rõ ràng khi trùng tên.** Nếu thao tác lọc hàng, viết:
   ```r
   dplyr::filter(sales, amount > 0)
   ```
   Cách viết cho biết dùng `filter()` của dplyr. Trong ví dụ này, `sales` là một đối tượng bảng đã có và `amount` là cột của bảng; câu lệnh chỉ chạy khi các điều kiện đó đúng.

Lý do tách thành các bước là mỗi lệnh có trách nhiệm khác nhau: cài, nạp, kiểm tra/cập nhật, rồi sử dụng hàm. Khi gặp lỗi “không tìm thấy hàm”, hãy kiểm tra xem gói đã được cài và nạp trong phiên hiện tại chưa.

## 8. Thực hành

Bạn vừa mở một phiên R mới. Hãy chuẩn bị tidyverse, kiểm tra cập nhật và viết một lệnh có thể chọn các hàng có giá trị dương từ bảng `sales`, cột `amount`.

- [ ] Viết lệnh cài tidyverse với tên gói trong dấu ngoặc kép.
- [ ] Viết lệnh nạp tidyverse vào phiên hiện tại.
- [ ] Viết lệnh kiểm tra cập nhật tidyverse.
- [ ] Gọi rõ `filter()` từ dplyr để lọc bảng `sales`.
- [ ] Nêu khác biệt giữa cài và nạp gói.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Lệnh cần dùng theo thứ tự:

```r
install.packages("tidyverse")
library(tidyverse)
tidyverse_update()
dplyr::filter(sales, amount > 0)
```

Lệnh cài đặt lưu gói vào thư viện trên máy. Lệnh nạp giúp dùng gói trong phiên đang mở. Lệnh lọc giả định đối tượng `sales` đã tồn tại và có cột `amount`; dùng tiền tố `dplyr::` để chọn đúng hàm khi có thể trùng tên.

</details>

## 9. Những lỗi thường gặp

- **Nhầm cài gói với nạp gói** — `install.packages()` cài vào thư viện trên máy; `library()` nạp vào phiên làm việc.
- **Nhầm tên gói với tên hàm** — tidyverse là bộ gói; `filter()` là một hàm có trong các gói khác nhau.
- **Nhầm kiểm tra cập nhật với cập nhật tất cả** — `tidyverse_update()` giúp kiểm tra các gói tidyverse; `update.packages()` có phạm vi rộng hơn.
- **Nhầm hàm trùng tên là lỗi cài đặt** — các hàm cùng tên có thể cùng tồn tại; dùng `package::function()` để chọn chính xác.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích sự khác nhau giữa cài một gói và nạp gói đó.
2. Tidyverse hỗ trợ những nhóm công việc phân tích dữ liệu nào?
3. Vì sao các gói trong tidyverse có thể phối hợp tự nhiên?
4. Hãy giải thích cách tiền tố `dplyr::` giúp xử lý tên hàm trùng.

## 11. Câu hỏi ôn tập

### Câu 1

Lệnh nào dùng để cài tidyverse từ CRAN?

A. `library(tidyverse)`  
B. `install.packages("tidyverse")`  
C. `update.packages(tidyverse)`  
D. `tidyverse_update("install")`  

**Đáp án:** B. **Giải thích:** `install.packages()` cài gói và tên gói được đặt trong dấu ngoặc kép. `library()` nạp gói; hai lệnh còn lại không phải cú pháp cài đặt này.

### Câu 2

Sau khi cài tidyverse, bạn muốn dùng các hàm trong phiên R hiện tại. Lệnh phù hợp là gì?

A. `library(tidyverse)`  
B. `install.packages("library")`  
C. `update.packages()`  
D. `CRAN(tidyverse)`  

**Đáp án:** A. **Giải thích:** `library()` nạp gói vào phiên hiện tại. Cài lại không thay cho việc nạp, còn các lựa chọn khác không thực hiện thao tác này.

### Câu 3

Lựa chọn nào mô tả đúng ba nhóm công việc tidyverse hướng đến?

A. Quản lý máy tính, thiết kế trang web, gửi thư điện tử  
B. Chỉ lưu trữ tệp và tạo bảng tính  
C. Làm sạch và tổ chức, khám phá, trực quan hóa dữ liệu  
D. Chỉ xây dựng mô hình dự báo  

**Đáp án:** C. **Giải thích:** Tidyverse tập hợp các gói phục vụ xử lý, khám phá và trực quan hóa dữ liệu. Các phương án khác thu hẹp hoặc gán cho bộ công cụ những mục đích không được nêu.

### Câu 4

Khi muốn gọi rõ hàm lọc hàng của dplyr dù các gói có thể có hàm trùng tên, bạn viết thế nào?

A. `filter::dplyr(sales)`  
B. `library::filter(dplyr)`  
C. `stats::dplyr(filter)`  
D. `dplyr::filter(sales, amount > 0)`  

**Đáp án:** D. **Giải thích:** Cú pháp `package::function()` đặt tên gói trước tên hàm. Do đó `dplyr::filter()` chỉ rõ hàm thuộc dplyr.

### Câu 5

Những phát biểu nào đúng về tidyverse? (Chọn nhiều)

A. Đây là tập hợp các gói R có chung triết lý thiết kế.  
B. Nạp tidyverse đồng nghĩa cài mọi gói R trên CRAN.  
C. Các gói được thiết kế để phối hợp tự nhiên trong quy trình phân tích.  
D. Bộ công cụ chỉ dùng cho trực quan hóa, không hỗ trợ xử lý dữ liệu.  

**Đáp án:** A, C. **Giải thích:** Tidyverse là tập hợp gói cùng triết lý, được thiết kế để phối hợp. Nó không cài mọi gói trên CRAN và cũng hỗ trợ xử lý, khám phá dữ liệu.

### Câu 6

Đúng hay sai: Khi một gói đã cài trên máy, mọi phiên R mở sau đó đều tự động nạp gói ấy.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cài đặt lưu gói trên máy. Muốn dùng hàm trong một phiên mới, thường cần nạp gói bằng `library()`.

### Câu 7

Hãy nêu hai cách cập nhật gói được trình bày ở đây và điểm khác nhau về phạm vi.

**Đáp án:** Có thể dùng `install.packages("ten-goi")` để cập nhật một gói cụ thể, hoặc `update.packages()` để cập nhật các gói đã cài nói chung. Cách thứ hai có phạm vi rộng hơn và có thể mất thời gian.

## 12. Tóm tắt kiến thức

- Tidyverse là tập hợp gói R dùng chung triết lý xử lý, khám phá và trực quan hóa dữ liệu.
- `install.packages("tidyverse")` cài bộ gói; `library(tidyverse)` nạp vào phiên hiện tại.
- Tidyverse cốt lõi gồm ggplot2, tibble, tidyr, readr, purrr, dplyr, stringr và forcats.
- Có thể kiểm tra bằng `tidyverse_update()`, cập nhật riêng bằng `install.packages()` hoặc cập nhật rộng bằng `update.packages()`.
- Tên hàm trùng có thể được giải quyết bằng cú pháp `package::function()`, chẳng hạn `dplyr::filter()`.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Tám gói cốt lõi của tidyverse](./03-tam-goi-cot-loi-cua-tidyverse.md) để hiểu rõ hơn nhiệm vụ của từng gói trong bộ công cụ.
