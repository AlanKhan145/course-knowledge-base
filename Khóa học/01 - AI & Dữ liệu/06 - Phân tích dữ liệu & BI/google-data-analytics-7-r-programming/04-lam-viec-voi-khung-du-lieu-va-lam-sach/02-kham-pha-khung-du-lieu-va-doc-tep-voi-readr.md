---
id: "gda-rprog--23"
title: "Khám phá khung dữ liệu và đọc tệp bằng readr, readxl"
description: "Bạn sẽ biết cách xem cấu trúc dữ liệu trong R, đọc tệp CSV và Excel, và giữ lại kết quả biến đổi để tiếp tục phân tích."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "readr"]
objectives:
  - "Giải thích vai trò của khung dữ liệu và tibble trong quy trình phân tích."
  - "Vận dụng data(), head(), str(), colnames() và View() để khám phá dữ liệu."
  - "Phân biệt readr và readxl, đồng thời chọn hàm đọc tệp phù hợp."
  - "Tạo cột bằng mutate() và lưu kết quả bằng phép gán."
prerequisites:
  - "Khung dữ liệu, tibble và dữ liệu gọn gàng (tidy data)"
assessment: true
---

# Khám phá khung dữ liệu và đọc tệp bằng readr, readxl

> [!SUMMARY] Tóm tắt nhanh
> Trước khi phân tích, bạn cần biết dữ liệu có những cột nào, mỗi cột mang kiểu gì và tệp đã được đọc đúng chưa. Bài này giới thiệu các thao tác xem nhanh trong R cùng những hàm phổ biến để nhập CSV, TSV và Excel.

## 1. Tổng quan

Sau khi hiểu khung dữ liệu, tibble và dữ liệu gọn gàng trong [Khung dữ liệu, tibble và dữ liệu gọn gàng (tidy data)](./01-khung-du-lieu-tibble-va-du-lieu-gon-gang.md), bước tiếp theo là mở và kiểm tra dữ liệu thực tế. Dữ liệu có thể đã được tích hợp trong R hoặc nằm trong tệp do nhóm cung cấp. Một vài lệnh phù hợp giúp phát hiện sớm tên cột sai, kiểu dữ liệu bất ngờ và vấn đề khi đọc tệp. Bài này tập trung vào thao tác khám phá và nhập dữ liệu; việc chọn, đổi tên, làm sạch và tổ chức cột sẽ được học tiếp ở các phần sau.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của khung dữ liệu và tibble trong quy trình phân tích.
- [ ] Vận dụng `data()`, `head()`, `str()`, `colnames()` và `View()` để khám phá dữ liệu.
- [ ] Phân biệt `readr` và `readxl`, đồng thời chọn hàm đọc tệp phù hợp.
- [ ] Tạo cột bằng `mutate()` và lưu kết quả bằng phép gán.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ khung dữ liệu là bảng gồm các hàng quan sát và các cột biến. Mỗi hàng thường đại diện cho một đối tượng hoặc một lần ghi nhận; mỗi cột chứa một thuộc tính. Tibble là một dạng khung dữ liệu được tidyverse sử dụng, với cách hiển thị gọn và dễ đọc hơn trong bảng điều khiển.

Trong bài trước, dữ liệu gọn gàng được mô tả bằng cấu trúc mỗi biến một cột, mỗi quan sát một hàng và mỗi giá trị một ô. Cấu trúc đó giúp các hàm xử lý dữ liệu hoạt động nhất quán.

## 4. Thử đoán trước

1. Nếu bạn chỉ cần biết kiểu dữ liệu của từng cột, nên dùng `head()` hay `str()`?
2. Tệp có phần mở rộng `.xlsx` thì nên đọc bằng `read_csv()` hay `read_excel()`?
3. Sau khi tạo cột mới bằng `mutate()`, điều gì cần làm để lưu kết quả vào một tên đối tượng khác?

## 5. Kiến thức cốt lõi

### 5.1. Khám phá trước khi phân tích

Khung dữ liệu là điểm bắt đầu của phần lớn phân tích trong R. Kiểm tra cấu trúc giúp bạn hiểu mã hiện có, xác nhận định nghĩa cột và quyết định bước xử lý tiếp theo. Khi dữ liệu có cấu trúc rõ ràng, người khác cũng dễ xem lại và tái tạo phân tích hơn.

Một bộ dữ liệu có sẵn có thể được nạp bằng **data()** (hàm tải bộ dữ liệu tích hợp hoặc được cung cấp bởi gói đã nạp). Ví dụ `data(mtcars)` tải bộ `mtcars`; sau đó có thể gõ tên đối tượng `mtcars` để xem. Bộ `diamonds` thuộc gói `ggplot2`, vì vậy cần nạp tidyverse trước khi gọi `data(diamonds)`.

### 5.2. Các hàm xem dữ liệu

| Hàm | Công dụng | Gói hoặc nơi cung cấp |
|---|---|---|
| `data()` | Tải bộ dữ liệu có sẵn, ví dụ `data(mtcars)` | R hoặc gói chứa dữ liệu |
| `head()` | Xem sáu hàng đầu theo mặc định | R cơ bản |
| `str()` | Xem cấu trúc và kiểu dữ liệu các cột | R cơ bản |
| `colnames()` | Xem tên các cột | R cơ bản |
| `View()` | Mở bảng dữ liệu dạng lưới trong RStudio | RStudio |
| `as_tibble()` | Chuyển một khung dữ liệu thành tibble | tibble/tidyverse |

`head(diamonds)` cho bạn cái nhìn về các hàng đầu. `str(diamonds)` cho biết kiểu của các cột. `colnames(diamonds)` chỉ tập trung vào tên cột. `View(diamonds)` mở bảng để dò từng ô trong RStudio; hàm này phục vụ xem tương tác, không thay đổi dữ liệu.

### 5.3. Tạo và thay đổi cột với mutate()

**mutate()** (hàm tạo hoặc cập nhật cột của gói `dplyr`) có thể tính một cột mới dựa trên cột hiện có. Ví dụ `mutate(diamonds, carat_2 = carat * 100)` tạo `carat_2` từ `carat`; các cột cũ vẫn được giữ trong kết quả.

Hàm trả về một khung dữ liệu mới. Nếu không gán kết quả, đối tượng ban đầu không được thay thế. Dùng phép gán để lưu phiên bản mới, chẳng hạn `diamonds_new <- mutate(...)`.

### 5.4. Chọn công cụ đọc theo loại tệp

**readr** (gói đọc dữ liệu dạng văn bản) xử lý các định dạng như CSV, TSV, FWF (độ rộng trường cố định) và LOG. **readxl** (gói đọc bảng tính Excel) xử lý tệp `.xls` và `.xlsx`.

| Hàm | Công dụng | Gói |
|---|---|---|
| `read_csv()` | Đọc tệp CSV, thường dùng dấu phẩy | `readr` |
| `read_tsv()` | Đọc tệp TSV, dùng tab phân cách | `readr` |
| `read_delim()` | Đọc tệp văn bản có dấu phân cách tùy chỉnh | `readr` |
| `read_fwf()` | Đọc tệp có trường rộng cố định | `readr` |
| `read_log()` | Đọc một số dạng tệp nhật ký | `readr` |
| `read_excel()` | Đọc tệp Excel `.xls` hoặc `.xlsx` | `readxl` |

Kết quả của các hàm `readr` là tibble. `read_excel()` cũng trả về bảng dữ liệu dạng tibble. Đường dẫn tệp trong ví dụ bên dưới là đường dẫn tương đối từ thư mục dự án.

## 6. Giải thích chi tiết

Một quy trình đơn giản là nạp hoặc đọc dữ liệu, xem vài hàng, kiểm tra cấu trúc rồi mới biến đổi. Mỗi hàm trả lời một câu hỏi khác nhau: `head()` cho biết giá trị mẫu trông ra sao; `str()` cho biết cột là số, ký tự hay kiểu khác; `colnames()` giúp kiểm tra tên; `View()` hỗ trợ duyệt bảng trực quan. Không hàm nào trong số này tự chứng minh dữ liệu đã sạch hoặc đúng về mặt nghiệp vụ.

```mermaid
flowchart LR
    A["Chọn dữ liệu"] --> B["Nạp hoặc đọc tệp"]
    B --> C["Xem hàng đầu"]
    C --> D["Kiểm tra cấu trúc"]
    D --> E["Tạo bản biến đổi"]
```

Để dùng các bộ dữ liệu đi kèm, cài gói cần thiết nếu chưa có, sau đó nạp gói và gọi `data()`. Cài đặt là việc thường chỉ cần làm một lần cho mỗi môi trường R; `library()` nạp gói cho phiên làm việc hiện tại. `diamonds` đi cùng `ggplot2`, được nạp khi dùng tidyverse.

```r
library(tidyverse)
data(diamonds)
head(diamonds)
str(diamonds)
colnames(diamonds)
View(diamonds)
diamonds_tbl <- as_tibble(diamonds)
```

`as_tibble()` tạo phiên bản tibble. Trong RStudio, khi in tibble ra bảng điều khiển, phần hiển thị được giới hạn để dễ đọc; ghi chú khóa học nêu ví dụ hiển thị 10 hàng đầu. Điều này là cách trình bày, không có nghĩa dữ liệu chỉ còn 10 hàng. Bạn vẫn có thể dùng `View()` để xem bảng trong cửa sổ riêng.

Để dùng `readr`, có thể nạp tidyverse bằng `library(tidyverse)` hoặc nạp riêng `library(readr)`. Đọc CSV như sau:

```r
sales <- read_csv("data/sales.csv")
```

Nếu tệp thực tế dùng tab hoặc dấu phân cách khác, chọn `read_tsv()` hoặc `read_delim()`. Tên hàm cần khớp với cấu trúc tệp; đổi phần mở rộng tệp không làm thay đổi dấu phân cách bên trong.

Đối với Excel, cài `readxl` nếu máy chưa có rồi nạp bằng `library(readxl)`. `readxl` có thể đi kèm quá trình cài tidyverse nhưng không tự động được nạp chỉ vì tidyverse đã được nạp.

```r
install.packages("readxl")
library(readxl)
sales_excel <- read_excel("data/sales.xlsx")
```

Chỉ cần chạy `install.packages()` khi gói chưa được cài. Khi gói đã có, trong phiên làm việc mới chỉ cần `library(readxl)`. `read_excel()` có thể đọc một trang tính cụ thể bằng đối số `sheet`; nếu không chỉ định, hàm đọc trang tính đầu tiên.

> [!TIP] Kiểm tra theo lớp
> Bắt đầu bằng tên cột, xem vài giá trị mẫu, rồi kiểm tra kiểu dữ liệu. Trình tự này giúp bạn phát hiện vấn đề mà không phải đọc toàn bộ bảng bằng mắt.

> [!WARNING] Cảnh báo khi lưu
> `mutate()` không tự sửa đối tượng ban đầu. Hãy gán kết quả cho tên mới hoặc gán trở lại tên cũ nếu muốn giữ thay đổi.

> [!NOTE] Kiểu cột
> Nếu một cột số bị đọc thành văn bản, hãy kiểm tra ký hiệu thập phân, dấu phân cách và các giá trị chữ lẫn trong cột. Đừng ép kiểu ngay trước khi hiểu nguyên nhân.

Khung dữ liệu quan trọng vì nó tạo ra hình thức rõ ràng để kiểm tra mã và định nghĩa cột, chia sẻ công việc và tái tạo kết quả. Tuy vậy, việc đọc thành công không đồng nghĩa mọi giá trị đều hợp lệ. Cần xác nhận phạm vi, ý nghĩa và chất lượng dữ liệu với bối cảnh phân tích.

## 7. Ví dụ minh họa

Giả sử bạn nhận tệp CSV doanh số và muốn kiểm tra cấu trúc trước khi tính thêm một cột.

1. Nạp công cụ đọc và mở tệp. Dùng `read_csv()` vì phần mở rộng là CSV và các trường được phân cách bằng dấu phẩy.
2. Xem tên cột bằng `colnames(sales)`, xem vài hàng bằng `head(sales)` và kiểu cột bằng `str(sales)`. Lý do là bạn cần xác nhận tệp đã vào đúng cột và trường cần tính có kiểu số.
3. Tạo cột phần trăm quy đổi bằng `mutate()`. Ví dụ minh họa này giả định `carat` là số; phép nhân 100 chỉ để minh họa cách tạo cột, không phải một quy tắc phân tích thực tế.

```r
library(readr)
sales <- read_csv("data/sales.csv")
colnames(sales)
head(sales)
str(sales)
sales_new <- mutate(sales, carat_2 = carat * 100)
```

Trong ví dụ này, `sales_new` chứa các cột ban đầu cùng cột `carat_2`. `sales` vẫn giữ nguyên. Nếu tên cột trong tệp không phải `carat`, hãy thay bằng tên cột phù hợp sau khi kiểm tra, không chạy nguyên dòng mã một cách máy móc.

## 8. Thực hành

Bạn có sẵn gói tidyverse và muốn kiểm tra `diamonds`, tạo `carat_2`, đồng thời đọc tệp văn bản và Excel. Hãy tự viết mã thực hiện các việc sau:

- [ ] Nạp tidyverse và tải `diamonds` bằng `data()`.
- [ ] Hiển thị sáu hàng đầu, kiểu dữ liệu và tên cột.
- [ ] Chuyển `diamonds` thành tibble và mở bảng bằng `View()`.
- [ ] Tạo `diamonds_new` với cột `carat_2 = carat * 100`.
- [ ] Đọc `data/sales.csv` bằng `read_csv()` và `data/sales.xlsx` bằng `read_excel()`.
- [ ] Ghi nhớ nạp `readxl` trước khi gọi `read_excel()`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
library(tidyverse)
data(diamonds)
head(diamonds)
str(diamonds)
colnames(diamonds)
diamonds_tbl <- as_tibble(diamonds)
View(diamonds_tbl)
diamonds_new <- mutate(diamonds, carat_2 = carat * 100)
sales <- read_csv("data/sales.csv")
library(readxl)
sales_excel <- read_excel("data/sales.xlsx")
```

Hai dòng đọc tệp chỉ chạy được nếu các tệp nằm đúng vị trí trong dự án. Dòng tạo `diamonds_new` lưu kết quả ở đối tượng mới nên `diamonds` vẫn nguyên trạng.
</details>

## 9. Những lỗi thường gặp

- **Nhầm `head()` với `str()`** — `head()` xem hàng mẫu và giá trị; `str()` tóm tắt cấu trúc cùng kiểu dữ liệu.
- **Nhầm `read_excel()` với `read_csv()`** — chọn hàm theo định dạng và dấu phân cách của tệp, không chỉ theo tên muốn dùng.
- **Nhầm `library()` với cài đặt gói** — `install.packages()` cài gói; `library()` nạp gói đã cài vào phiên hiện tại.
- **Nhầm kết quả của `mutate()` với thay đổi tại chỗ** — kết quả phải được gán thì mới lưu vào đối tượng mong muốn.

## 10. Giải thích bằng lời của bạn

1. Vì sao nên xem `str()` trước khi tính toán trên một cột?
2. `head()` và `View()` khác nhau thế nào về cách xem dữ liệu?
3. Tình huống nào phù hợp với `read_tsv()` thay vì `read_csv()`?
4. Vì sao cần phép gán sau khi dùng `mutate()`?

## 11. Câu hỏi ôn tập

### Câu 1

Bạn cần xem kiểu dữ liệu của từng cột trong `diamonds`. Nên dùng hàm nào?

A. `View(diamonds)`  
B. `str(diamonds)`  
C. `head(diamonds)`  
D. `data(diamonds)`  

**Đáp án:** B. **Giải thích:** `str()` tóm tắt cấu trúc và kiểu cột; `View()` mở bảng, `head()` xem hàng đầu, còn `data()` tải bộ dữ liệu.

### Câu 2

Bạn muốn đọc tệp Excel có tên `data/sales.xlsx`. Hàm nào phù hợp?

A. `read_csv()`  
B. `read_delim()`  
C. `read_excel()`  
D. `read_tsv()`  

**Đáp án:** C. **Giải thích:** `read_excel()` thuộc gói `readxl` và đọc tệp `.xls` hoặc `.xlsx`; các hàm còn lại của `readr` dành cho dữ liệu văn bản phân cách.

### Câu 3

Bạn muốn thêm `carat_2` mà vẫn giữ các cột hiện có. Câu nào phù hợp?

A. `mutate(diamonds, carat_2 = carat * 100)`  
B. `colnames(diamonds, carat_2 = carat * 100)`  
C. `head(diamonds, carat_2 = carat * 100)`  
D. `data(diamonds, carat_2 = carat * 100)`  

**Đáp án:** A. **Giải thích:** `mutate()` tạo cột mới và giữ các cột hiện có trong kết quả. Các hàm còn lại không dùng để tạo cột.

### Câu 4

Bạn có tệp `.tsv` với các trường được phân cách bằng tab. Chọn nhiều hàm/cặp mô tả đúng.

A. `read_tsv()` thuộc `readr`  
B. `read_excel()` thuộc `readxl`  
C. `read_csv()` là lựa chọn chuyên biệt cho tab  
D. `read_delim()` có thể đọc dấu phân cách tùy chỉnh  

**Đáp án:** A, B, D. **Giải thích:** `read_tsv()` dành cho TSV, `read_excel()` đọc Excel và `read_delim()` nhận dấu phân cách tùy chỉnh. `read_csv()` dùng cho CSV.

### Câu 5

Đúng hay sai: sau khi chạy `mutate(diamonds, carat_2 = carat * 100)` mà không gán kết quả, đối tượng `diamonds` tự được thay đổi.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `mutate()` trả về khung dữ liệu mới; cần gán kết quả để lưu thay đổi.

### Câu 6

Bạn đã cài `readxl` nhưng chưa nạp trong phiên R hiện tại. Cần làm gì trước khi gọi `read_excel()`?

A. Chạy `data(readxl)`  
B. Chạy `head(readxl)`  
C. Chạy `library(readxl)`  
D. Chạy `colnames(readxl)`  

**Đáp án:** C. **Giải thích:** `library(readxl)` nạp gói vào phiên đang làm việc. `data()` tải dữ liệu, còn `head()` và `colnames()` không nạp gói.

### Câu 7

Nêu một quy trình ngắn để đọc CSV và kiểm tra dữ liệu trước khi biến đổi.

**Đáp án:** Đọc tệp bằng `read_csv()`, xem tên cột và một số hàng bằng `colnames()` cùng `head()`, rồi dùng `str()` kiểm tra kiểu dữ liệu. Sau đó mới chọn phép biến đổi phù hợp và gán kết quả để lưu.

## 12. Tóm tắt kiến thức

- `data()` tải bộ dữ liệu có sẵn; `head()`, `str()`, `colnames()` và `View()` giúp xem các khía cạnh khác nhau của bảng.
- `as_tibble()` chuyển khung dữ liệu thành tibble; cách hiển thị gọn không làm giảm số hàng thật.
- `mutate()` tạo hoặc cập nhật cột trong kết quả mới; cần phép gán để giữ kết quả.
- `readr` đọc tệp văn bản như CSV, TSV và dữ liệu phân cách tùy chỉnh; `readxl` đọc Excel.
- Đọc tệp thành công mới là bước đầu; hãy xác nhận cột, kiểu dữ liệu và ý nghĩa trước khi phân tích.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Các gói here, skimr, janitor; chọn và đổi tên cột](./03-here-skimr-janitor-chon-va-doi-ten-cot.md) để học cách quản lý đường dẫn và kiểm tra, chọn, đổi tên cột hiệu quả hơn.
