---
id: "gda-rprog--21"
title: "Ôn tập Module 3: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa cách chọn và nạp gói R, vai trò tidyverse và cách dùng pipe để đọc chuỗi thao tác dữ liệu."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "tidyverse"]
objectives:
  - "Giải thích vai trò của gói R, CRAN, Base và Recommended."
  - "Liệt kê tám gói cốt lõi của tidyverse và nêu chức năng chính."
  - "So sánh pipe với hàm lồng nhau và giải thích lợi ích của mã dễ đọc."
  - "Vận dụng đúng thứ tự thao tác khi viết chuỗi xử lý dữ liệu trong R."
prerequisites:
  - "Pipe và cách viết mã R dễ đọc"
assessment: true
---

# Ôn tập Module 3: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối kiến thức về gói R, tidyverse và pipe thành một bản đồ ôn tập. Nắm được mối quan hệ giữa các công cụ giúp bạn chọn đúng gói và đọc, sửa chuỗi thao tác dữ liệu chính xác.

## 1. Tổng quan

Module này giới thiệu cách mở rộng R bằng các gói, nơi tìm và cách nạp gói, các gói trong tidyverse, cùng cách dùng pipe để nối các bước xử lý. Bài ôn giúp bạn kiểm tra cả khái niệm lẫn khả năng đọc mã theo trình tự.

Một gói thường đóng gói các hàm có thể tái sử dụng, tài liệu, dữ liệu mẫu và bài kiểm tra. CRAN là kho lưu trữ phổ biến để tìm và cài gói. Tidyverse tập hợp những gói cùng triết lý thiết kế cho thao tác, khám phá và trực quan hóa dữ liệu. Pipe truyền kết quả của một bước sang bước kế tiếp, làm cho trình tự xử lý hiện rõ.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa Base và Recommended.
- [ ] Nhận diện vai trò của CRAN, tidyverse và tám gói cốt lõi.
- [ ] Mô tả cách pipe truyền dữ liệu qua chuỗi hàm.
- [ ] Xác định đúng thứ tự lọc, sắp xếp và nhóm dữ liệu.

## 3. Kiến thức cần chuẩn bị

Nếu cần xem lại cách chọn gói, hãy đọc [Gói R: nguồn gốc, CRAN và cách chọn gói phù hợp](./01-goi-r-cran-va-cach-chon-goi.md). Phần về hệ sinh thái gói nằm trong [Tám gói cốt lõi của tidyverse](./03-tam-goi-cot-loi-cua-tidyverse.md), còn cách nối thao tác được trình bày trong [Pipe và cách viết mã R dễ đọc](./04-pipe-va-viet-ma-de-doc.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Gói R"] --> B["Kho lưu trữ CRAN"]
 B --> C["Cài đặt rồi nạp gói"]
 C --> D["Tidyverse"]
 D --> E["Tám gói cốt lõi"]
 E --> F["Hàm thao tác dữ liệu"]
 F --> G["Pipe nối các bước"]
 G --> H["Mã tuần tự, dễ đọc"]
```

Gói R là đơn vị mã có thể tái sử dụng và mở rộng chức năng của R. CRAN cung cấp nơi lưu trữ mã nguồn, tài liệu và các gói để người dùng cài đặt. Sau khi cài đặt, `library()` nạp gói vào phiên làm việc hiện tại.

Tidyverse là một tập hợp các gói phối hợp theo triết lý chung. Mỗi gói đảm nhiệm một nhóm công việc như nhập, biến đổi hay trực quan hóa dữ liệu. Pipe đặt kết quả của bước trước vào bước sau, giúp người đọc theo dõi luồng xử lý từ trên xuống dưới.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **package** (gói R) | Đơn vị mã tái sử dụng giúp mở rộng R; thường gồm hàm, tài liệu, dữ liệu mẫu và bài kiểm tra. | Một gói cung cấp hàm để đọc tệp. |
| **CRAN** | Mạng lưu trữ chính để phân phối gói R, mã nguồn và tài liệu. | Cài gói từ CRAN bằng `install.packages()`. |
| **repository** (kho lưu trữ) | Nơi lưu và phân phối các gói để người dùng tìm, tải và cài đặt. | CRAN là một kho lưu trữ gói. |
| **Base R** (R cơ bản) | Các gói nền tảng được cài sẵn và nạp mặc định cùng R. | Có thể dùng chức năng cơ bản ngay khi mở R. |
| **Recommended packages** (gói khuyến nghị) | Các gói đi kèm bản cài R nhưng cần nạp bằng `library()` khi muốn sử dụng. | Nạp một gói khuyến nghị bằng tên gói. |
| **tidyverse** | Tập hợp gói R có thiết kế phối hợp, hỗ trợ thao tác, khám phá và trực quan hóa dữ liệu. | `library(tidyverse)` nạp bộ gói cốt lõi. |
| **ggplot2** | Gói tạo biểu đồ và trực quan hóa dữ liệu. | Dùng để xây dựng biểu đồ từ biến dữ liệu. |
| **tidyr** | Gói làm sạch, tổ chức dữ liệu theo dạng gọn gàng; hỗ trợ dữ liệu rộng và dài. | Đưa dữ liệu về cấu trúc phù hợp cho phân tích. |
| **readr** | Gói nhập dữ liệu dạng văn bản như CSV. | `read_csv()` đọc tệp CSV. |
| **dplyr** | Gói thao tác dữ liệu với các hàm nhất quán như chọn, lọc và sắp xếp. | `filter()` giữ các hàng thỏa điều kiện. |
| **tibble** | Gói cung cấp cách làm việc với khung dữ liệu dạng tibble. | Hiển thị bảng dữ liệu gọn trong R. |
| **purrr** | Gói hỗ trợ thao tác với hàm và vector. | Áp dụng cùng một thao tác cho các phần tử. |
| **stringr** | Gói cung cấp công cụ làm việc với chuỗi ký tự. | Tìm hoặc biến đổi văn bản trong cột. |
| **forcats** | Gói hỗ trợ làm việc với biến phân loại dạng factor. | Sắp xếp mức của nhóm quốc gia. |
| **pipe** (toán tử pipe) | Công cụ đưa đầu ra của một biểu thức làm đầu vào cho biểu thức kế tiếp. | `data %>% filter(...)` |
| **nested functions** (hàm lồng nhau) | Cách đặt một hàm bên trong hàm khác; thường phải đọc từ trong ra ngoài. | `f(g(data))` chạy `g` trước rồi đưa kết quả vào `f`. |

## 6. Ví dụ minh họa

### Ví dụ 1: Phân biệt Base và Recommended

Cả hai nhóm đều được cài cùng môi trường R, nhưng cách bắt đầu dùng chúng khác nhau. Base R được nạp mặc định. Gói Recommended có sẵn nhưng cần gọi `library(ten_gói)` để nạp vào phiên làm việc. Vì thế, phát biểu rằng gói khuyến nghị không được cài sẵn là không chính xác; điều cần phân biệt là việc cài đặt và việc nạp.

### Ví dụ 2: Chuyển thứ tự thao tác sang hàm lồng

Giả sử cần lọc hàng có `age == 10`, sau đó sắp xếp theo `height`, rồi nhóm theo `gender`. Với pipe, thứ tự đọc cũng là thứ tự thao tác:

```r
people %>%
  filter(age == 10) %>%
  arrange(height) %>%
  group_by(gender)
```

Nếu viết lồng, hàm thực hiện sau cùng nằm ngoài cùng. Do đó, viết `group_by(arrange(filter(people, age == 10), height), gender)` mới giữ được trình tự lọc → sắp xếp → nhóm. Một biểu thức như `filter(arrange(group_by(people, gender), height), age == 10)` đọc từ trong ra cho thấy nhóm và sắp xếp xảy ra trước khi lọc, sai thứ tự yêu cầu.

### Ví dụ 3: Vì sao pipe hữu ích

Pipe không thay thế hay làm cho hàm lồng nhau ngừng được hỗ trợ. Nó giúp viết chuỗi thao tác theo trình tự, dễ đọc hơn khi có nhiều bước và dễ thêm hoặc bỏ một bước. Khi một biểu thức dài, người phân tích có thể kiểm tra từng dòng để tìm chỗ sai.

## 7. Những lỗi thường gặp

- **Cài đặt và nạp gói:** `install.packages()` cài gói; `library()` nạp gói cho phiên làm việc. Có gói sẵn không đồng nghĩa mọi gói đều tự nạp.
- **CRAN và RStudio:** CRAN là kho lưu trữ gói. RStudio là môi trường làm việc; nó có thể hỗ trợ cài gói từ CRAN, nhưng không phải kho dữ liệu phân tích.
- **Tidyverse và một gói đơn lẻ:** tidyverse là tập hợp nhiều gói liên kết. `dplyr` hay `ggplot2` là từng gói có chức năng cụ thể.
- **Pipe và dấu cộng:** `%>%` truyền kết quả giữa các thao tác. Dấu `+` không nối các bước `dplyr` trong chuỗi xử lý dữ liệu.
- **Thứ tự hàm lồng:** hàm trong cùng chạy trước. Khi đổi thứ tự bao hàm, trình tự xử lý cũng đổi.
- **Tên hàm trùng nhau:** nhiều gói có thể định nghĩa hàm cùng tên. Khi nạp gói sau, hàm trùng tên của gói đó thường được ưu tiên; cần chú ý hàm nào đang được gọi.
- **Mã viết được và mã dễ đọc:** hàm lồng nhau vẫn hợp lệ, nhưng chuỗi dài có thể khó theo dõi. Pipe thường giúp thấy rõ từng bước hơn.

## 8. Câu hỏi ôn tập

### Câu 1

Các gói cơ bản khác các gói khuyến nghị trong hệ sinh thái gói R như thế nào?

A. Gói cơ bản mất nhiều thời gian tải hơn gói khuyến nghị.  
B. Gói khuyến nghị được thiết kế chuyên nghiệp hơn.  
C. Gói khuyến nghị do cộng đồng tạo ra, còn gói cơ bản thì không.  
D. Gói cơ bản được cài và nạp mặc định; gói khuyến nghị có sẵn nhưng cần được nạp khi dùng.  

**Đáp án:** D. **Giải thích:** Base R được cài và nạp mặc định. Gói Recommended đi kèm bản cài đặt nhưng cần nạp bằng `library()`. Thời gian tải và mức độ chuyên nghiệp không phải điểm phân biệt; nguồn gốc cộng đồng cũng không mô tả đúng khác biệt này.

### Câu 2

Mối quan hệ giữa RStudio và CRAN là gì?

A. RStudio tạo các gói được CRAN lưu trữ.  
B. RStudio có thể cài từ CRAN các gói không có trong Base R.  
C. RStudio và CRAN đều là môi trường để lập trình bằng R.  
D. CRAN chứa toàn bộ dữ liệu mà người dùng RStudio cần phân tích.  

**Đáp án:** B. **Giải thích:** RStudio là môi trường làm việc, còn CRAN là mạng lưu trữ gói. Người dùng có thể cài gói từ CRAN khi chúng không thuộc Base R. CRAN không tạo biểu đồ thay nhà phân tích, cũng không chứa tất cả dữ liệu cần dùng.

### Câu 3

Tại sao nên dùng pipe thay cho hàm lồng nhau? Chọn tất cả đáp án đúng.

A. Hàm lồng nhau không còn được R hỗ trợ.  
B. Pipe kết hợp nhiều thao tác thành một chuỗi.  
C. Pipe giúp thêm hoặc bỏ thao tác thuận tiện hơn.  
D. Pipe làm chuỗi hàm dài dễ đọc hơn.  

**Đáp án:** B, C, D. **Giải thích:** Pipe làm luồng xử lý tuần tự, dễ chỉnh sửa và theo dõi. Hàm lồng nhau vẫn được R hỗ trợ; pipe là một cách viết khác, không vô hiệu hóa cách viết đó.

### Câu 4

Gói R có thể bao gồm những thành phần nào? Chọn tất cả đáp án đúng.

A. Các bài kiểm tra để kiểm tra mã.  
B. Quy tắc đặt tên biến R bắt buộc cho mọi người dùng.  
C. Dữ liệu mẫu.  
D. Hàm R có thể tái sử dụng.  

**Đáp án:** A, C, D. **Giải thích:** Gói thường chứa hàm tái sử dụng, dữ liệu mẫu, tài liệu và bài kiểm tra. Quy tắc đặt tên biến không phải thành phần mặc định của một gói.

### Câu 5

Nhà phân tích cần một hệ thống gói cùng triết lý thiết kế để thao tác, khám phá và trực quan hóa dữ liệu. Họ nên chọn bộ nào?

A. CRAN  
B. Base  
C. Recommended  
D. tidyverse  

**Đáp án:** D. **Giải thích:** Tidyverse là tập hợp các gói phối hợp theo một triết lý thiết kế cho quy trình dữ liệu. CRAN là kho lưu trữ; Base và Recommended là nhóm gói đi kèm R, không phải bộ công cụ được mô tả trong tình huống.

### Câu 6

Muốn lọc `people` theo `age == 10`, sắp xếp theo `height`, rồi nhóm theo `gender`, biểu thức nào thực hiện đúng thứ tự? Chọn một.

A. `people %>% filter(age == 10) + arrange(height) + group_by(gender)`  
B. `people %>% group_by(gender) %>% arrange(height) %>% filter(age == 10)`  
C. `filter(arrange(group_by(people, gender), height), age == 10)`  
D. `group_by(arrange(filter(people, age == 10), height), gender)`  

**Đáp án:** D. **Giải thích:** Hàm trong cùng chạy trước: lọc, rồi kết quả được sắp xếp, sau đó mới nhóm. A dùng dấu `+` thay cho pipe nên không nối các thao tác `dplyr`. B và C thực hiện nhóm hoặc sắp xếp trước khi lọc, không theo thứ tự yêu cầu.

### Câu 7

Lệnh nào cài đặt gói `tidyverse` từ kho mặc định đã cấu hình?

A. `library("tidyverse")`  
B. `install.packages("tidyverse")`  
C. `installed.packages("tidyverse")`  
D. `tidyverse_update("tidyverse")`  

**Đáp án:** B. **Giải thích:** `install.packages()` tải và cài gói. `library()` nạp gói đã cài, `installed.packages()` liệt kê thông tin gói, còn `tidyverse_update()` dùng để kiểm tra cập nhật.

### Câu 8

Sau khi cài một gói R, lệnh nào thường dùng để nạp gói đó vào phiên hiện tại?

A. `library(ten_goi)`  
B. `install.packages(ten_goi)`  
C. `repositories(ten_goi)`  
D. `installed.packages(ten_goi)`  

**Đáp án:** A. **Giải thích:** `library()` nạp gói đã cài. `install.packages()` thực hiện cài đặt, còn `installed.packages()` phục vụ kiểm tra các gói hiện có.

### Câu 9

Gói nào trong tidyverse chủ yếu dùng để nhập tệp CSV?

A. `forcats`  
B. `ggplot2`  
C. `readr`  
D. `stringr`  

**Đáp án:** C. **Giải thích:** `readr` cung cấp hàm như `read_csv()` để nhập dữ liệu dạng văn bản. `ggplot2` trực quan hóa, `forcats` xử lý biến phân loại, còn `stringr` làm việc với chuỗi ký tự.

### Câu 10

Đúng hay sai: `tidyr` hỗ trợ làm sạch dữ liệu và tổ chức dữ liệu theo dạng gọn gàng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `tidyr` giúp tổ chức dữ liệu, bao gồm chuyển đổi giữa dạng rộng và dạng dài để mỗi giá trị, biến và quan sát có vị trí phù hợp.

### Câu 11

Khi hai gói đã nạp có hàm cùng tên, điều gì thường xảy ra?

A. R tự xóa một hàm khỏi các gói.  
B. Hàm trùng tên thuộc gói được nạp sau thường được ưu tiên.  
C. R luôn chọn hàm của gói có tên ngắn hơn.  
D. R dừng phiên làm việc ngay lập tức.  

**Đáp án:** B. **Giải thích:** Tên hàm trùng nhau có thể gây xung đột. Thông thường, hàm của gói được nạp sau được tìm thấy trước theo thứ tự tìm kiếm; người dùng có thể chỉ rõ gói khi cần tránh nhầm lẫn.

### Câu 12

Trả lời ngắn: Nêu điểm khác nhau giữa `install.packages()` và `library()`.

**Đáp án:** `install.packages()` cài gói vào thư viện của R. `library()` nạp gói đã cài vào phiên làm việc hiện tại để dùng các hàm của gói.

### Câu 13

Trả lời ngắn: Kể tên bốn gói cốt lõi thuộc nhóm thường được xem là quan trọng cho trực quan hóa, làm sạch, nhập và thao tác dữ liệu; nêu ngắn chức năng của mỗi gói.

**Đáp án:** `ggplot2` tạo biểu đồ; `tidyr` làm sạch và tổ chức dữ liệu; `readr` nhập dữ liệu; `dplyr` thao tác dữ liệu như chọn và lọc hàng, cột.

### Câu 14

Trả lời ngắn: Vì sao mã pipe nhiều dòng thường thuận tiện hơn một biểu thức lồng dài khi cần sửa chuỗi xử lý?

**Đáp án:** Mỗi bước nằm trên một dòng theo thứ tự thực hiện, nên dễ đọc, thêm hoặc bỏ thao tác và xác định bước gây lỗi hơn.

## 9. Tóm tắt kiến thức

- Gói R gom mã có thể tái sử dụng cùng tài liệu, dữ liệu mẫu và bài kiểm tra.
- CRAN là mạng lưu trữ gói; RStudio là môi trường làm việc có thể hỗ trợ cài gói từ CRAN.
- Base R được nạp mặc định; gói Recommended có sẵn nhưng cần nạp để dùng.
- Tidyverse phối hợp các gói cho thao tác, khám phá và trực quan hóa dữ liệu.
- Tám gói cốt lõi là `ggplot2`, `tibble`, `tidyr`, `readr`, `purrr`, `dplyr`, `stringr` và `forcats`.
- Pipe truyền đầu ra sang thao tác kế tiếp, giúp đọc chuỗi xử lý theo trình tự.
- Hàm lồng nhau vẫn hợp lệ; khi dùng chúng, đọc từ trong ra ngoài để xác định thứ tự thực hiện.

## 10. Bài học tiếp theo

Tiếp theo, học cách tổ chức dữ liệu trong khung dữ liệu và tibble qua bài [Khung dữ liệu, tibble và dữ liệu gọn gàng (tidy data)](../04-lam-viec-voi-khung-du-lieu-va-lam-sach/01-khung-du-lieu-tibble-va-du-lieu-gon-gang.md).
