---
id: "gda-rprog--24"
title: "Các gói here, skimr, janitor; chọn và đổi tên cột"
description: "Dùng các gói here, skimr, janitor và dplyr để kiểm tra dữ liệu, chọn cột và chuẩn hóa tên cột trong R."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "lam-sach-du-lieu"]
objectives:
  - "Giải thích vai trò của here, skimr, janitor và dplyr trong quy trình làm việc với dữ liệu."
  - "So sánh skim_without_charts(), glimpse() và head() khi kiểm tra khung dữ liệu."
  - "Vận dụng select(), rename(), rename_with() và clean_names() để chọn, bỏ và đổi tên cột."
  - "Nhận biết cách cài đặt, nạp gói và quản lý đường dẫn tệp trong dự án R."
prerequisites:
  - "Khám phá khung dữ liệu và đọc tệp bằng readr, readxl"
assessment: true
---

# Các gói here, skimr, janitor; chọn và đổi tên cột

> [!SUMMARY] Tóm tắt nhanh
> Bài này giới thiệu các gói hỗ trợ định vị tệp, xem nhanh dữ liệu và chuẩn hóa cột. Bạn sẽ biết cách dùng các hàm chọn, bỏ và đổi tên cột để tạo khung dữ liệu thuận tiện cho những bước phân tích tiếp theo.

## 1. Tổng quan

Sau khi đọc một tệp vào R, nhà phân tích cần biết dữ liệu có hình dạng ra sao, cột nào cần dùng và tên cột có dễ thao tác hay không. Các gói **here** (tham chiếu đường dẫn tệp), **skimr** (tóm tắt dữ liệu), **janitor** (các tiện ích làm sạch) và **dplyr** (xử lý dữ liệu) hỗ trợ những việc khác nhau trong quy trình đó. Ta sẽ thực hành với dữ liệu chim cánh cụt Palmer, một bộ dữ liệu có thông tin về ba loài chim ở quần đảo Palmer. Bài này nối tiếp việc khám phá khung dữ liệu và đọc tệp bằng readr, readxl; bài kế tiếp sẽ tập trung sắp xếp, nhóm và lọc dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của here, skimr, janitor và dplyr.
- [ ] So sánh skim_without_charts(), glimpse() và head().
- [ ] Dùng select(), rename(), rename_with() và clean_names() với cột.
- [ ] Mô tả cách cài đặt, nạp gói và tham chiếu đường dẫn tệp.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Khám phá khung dữ liệu và đọc tệp bằng readr, readxl](./02-kham-pha-khung-du-lieu-va-doc-tep-voi-readr.md) nếu cần ôn cách nạp dữ liệu. Hai ý cần nhớ: khung dữ liệu gồm các hàng quan sát và cột biến; thao tác tạo ra một khung dữ liệu mới chỉ có tác dụng lâu dài nếu bạn lưu kết quả vào một đối tượng.

## 4. Thử đoán trước

1. Nếu muốn xem vài hàng đầu của một bảng, bạn sẽ chọn hàm nào?
2. Vì sao đường dẫn tương đối thường thuận tiện hơn đường dẫn tuyệt đối trên máy cá nhân?
3. Lệnh nào giữ lại `species`, còn lệnh nào loại cột `species`?

## 5. Kiến thức cốt lõi

### 5.1. Bốn gói, bốn vai trò

Trong R, gói là tập hợp mã bổ sung chức năng. Thông thường, cài một gói thực hiện một lần trên máy; mỗi phiên làm việc cần nạp gói trước khi gọi hàm của nó.

| Gói | Vai trò | Ví dụ trong bài |
|---|---|---|
| here | Tạo đường dẫn tệp dễ tham chiếu trong dự án | `here("data/sales.csv")` |
| skimr | Tóm tắt dữ liệu và duyệt nhanh | `skim_without_charts(penguins)` |
| janitor | Cung cấp hàm tiện ích làm sạch dữ liệu | `clean_names()` |
| dplyr | Xử lý khung dữ liệu bằng các động từ thao tác | `select()` và `rename()` |

`here` giúp mã ít phụ thuộc vào vị trí thư mục cá nhân. `skimr` giúp có cái nhìn tổng quát hơn việc chỉ mở bảng. `janitor` hỗ trợ quy chuẩn tên cột. `dplyr` cung cấp các hàm thao tác bảng có thể ghép với pipe.

### 5.2. Cài và nạp gói

Cài đặt dùng `install.packages()` với tên gói trong dấu nháy kép. Nạp gói dùng `library()` và viết tên gói không có dấu nháy.

```r
install.packages("here")
install.packages("skimr")
install.packages("janitor")
install.packages("dplyr")
install.packages("palmerpenguins")

library(here)
library(skimr)
library(janitor)
library(dplyr)
library(palmerpenguins)
```

Bộ dữ liệu `penguins` trong gói `palmerpenguins` mô tả ba loài chim cánh cụt ở quần đảo Palmer. Các biến gồm kích thước mỏ, kích thước vây, trọng lượng cơ thể, giới tính, năm ghi nhận và một số thông tin khác. Tên cột của bộ dữ liệu là `species`, `island`, `bill_length_mm`, `bill_depth_mm`, `flipper_length_mm`, `body_mass_g`, `sex`, `year`.

### 5.3. Xem tổng quan bằng ba hàm

Các hàm sau có mức độ chi tiết và mục đích khác nhau. Chúng giúp kiểm tra dữ liệu trước khi chọn hoặc đổi cột.

| Hàm | Dùng để | Thông tin/đầu ra cần chú ý |
|---|---|---|
| `skim_without_charts()` | Tóm tắt dataset tương đối đầy đủ | Thông tin theo biến như kiểu dữ liệu, giá trị thiếu và thống kê mô tả phù hợp; không tạo biểu đồ |
| `glimpse()` | Xem nhanh cấu trúc | Số hàng, số cột, tên cột, kiểu và một số giá trị mẫu |
| `head()` | Xem các hàng đầu tiên | Bản xem trước các dòng đầu, hữu ích để kiểm tra cách dữ liệu được ghi |

```r
skim_without_charts(penguins)
glimpse(penguins)
head(penguins)
```

### 5.4. Chọn và bỏ cột với select()

Hàm `select()` trong dplyr giữ lại các cột được nêu tên. Dấu trừ trước tên cột có nghĩa là loại cột đó khỏi kết quả.

```r
penguins %>% select(species)
penguins %>% select(-species)
```

Lệnh đầu trả về khung dữ liệu chỉ gồm cột `species`; lệnh sau trả về các cột còn lại, không có `species`. Nếu chỉ gọi biểu thức mà không gán, đối tượng `penguins` ban đầu không bị thay thế.

### 5.5. Đổi tên cột

`rename()` đổi tên cụ thể theo dạng `tên_mới = tên_cũ`. `rename_with()` áp dụng một hàm lên các tên cột, chẳng hạn đổi tất cả sang chữ thường hoặc chữ hoa. `clean_names()` của janitor chuẩn hóa tên để chỉ gồm ký tự, số và dấu gạch dưới.

```r
penguins <- penguins %>% rename(island_new = island)
penguins <- penguins %>% rename_with(tolower)
penguins <- penguins %>% rename_with(toupper)
penguins <- penguins %>% clean_names()
```

Ở ví dụ đầu, cột `island` được đổi thành `island_new`. Các lệnh `rename_with()` đổi kiểu chữ đồng loạt. `clean_names()` xử lý các tên không theo quy ước thông dụng; dạng chữ thường, gạch dưới thường dễ đọc và gọi trong R.

## 6. Giải thích chi tiết

### 6.1. Đường dẫn ổn định với here

Đường dẫn tuyệt đối thường chứa tên ổ đĩa hoặc thư mục riêng của máy. Khi chuyển dự án cho đồng nghiệp, cấu trúc đó có thể không tồn tại trên máy họ. `here()` giúp tham chiếu tệp từ gốc dự án, miễn là dự án được mở đúng cách và thư mục con tương ứng có mặt.

Ví dụ, `here("data/sales.csv")` diễn đạt rằng tệp `sales.csv` nằm trong thư mục `data` thuộc dự án. Kết quả là một đường dẫn để chuyển cho hàm đọc tệp. here không tự tạo tệp, không tự đọc dữ liệu và cũng không sửa dữ liệu bên trong.

> [!TIP] Mẹo đường dẫn
> Đặt dữ liệu trong thư mục dự án có cấu trúc rõ, rồi dùng `here("data/sales.csv")`. Cách này giúp mã dễ chạy lại trên máy khác hơn đường dẫn trỏ thẳng vào thư mục cá nhân.

### 6.2. Chọn công cụ xem phù hợp

`head()` trả lời câu hỏi “một số dòng đầu trông thế nào?”. `glimpse()` trả lời “bảng có những cột nào và mỗi cột thuộc kiểu gì?”. `skim_without_charts()` cho bản tổng quan sâu hơn để phát hiện cột thiếu dữ liệu hoặc phân bố đáng chú ý. Không hàm nào thay thế việc hiểu ý nghĩa nghiệp vụ của biến; một bảng có thể có kiểu dữ liệu hợp lệ nhưng vẫn sai về đơn vị hoặc cách ghi.

> [!WARNING] Không kết luận vội
> Bản xem trước vài hàng không chứng minh toàn bộ dữ liệu đều đúng. Hãy đối chiếu cấu trúc, giá trị thiếu và quy tắc nghiệp vụ trước khi phân tích.

### 6.3. Gán lại hay giữ bản gốc

Trong R, kết quả của `select()` hoặc `rename()` không tự động ghi vào đối tượng cũ. Dấu `<-` lưu kết quả vào một tên đối tượng. Vì thế, `penguins <- penguins %>% rename(island_new = island)` thay thế khung `penguins` trong phiên làm việc bằng kết quả đã đổi tên. Nếu muốn giữ nguyên bản gốc để so sánh, hãy lưu sang tên khác.

`rename_with(tolower)` và `rename_with(toupper)` chuyển chữ hoa/thường, nhưng không tự đảm bảo tên duy nhất hoặc có ý nghĩa nghiệp vụ. `clean_names()` tập trung chuẩn hóa hình thức tên; nó không thay thế bước xác nhận tên biến có diễn đạt đúng nội dung hay không.

### 6.4. Pipe và thứ tự làm việc

Pipe `%>%` chuyển kết quả bên trái làm dữ liệu đầu vào cho hàm bên phải. Ví dụ `penguins %>% select(species)` tương đương với việc truyền `penguins` vào `select()`. Một trình tự thực tế là nạp dữ liệu, kiểm tra nhanh cấu trúc, chuẩn hóa tên nếu cần, rồi chọn cột phục vụ câu hỏi phân tích. Việc lọc hàng, sắp xếp và nhóm sẽ được học trong bài tiếp theo.

## 7. Ví dụ minh họa

Giả sử bạn nhận dữ liệu chim cánh cụt và muốn chuẩn bị một bảng gọn để kiểm tra loài và hòn đảo ghi nhận. Bạn cũng muốn biết cấu trúc chung trước khi đổi tên.

Bước 1: nạp dữ liệu và xem cấu trúc. Không cần biết trước con số thống kê nào; mục đích là xác định tên cột và kiểu dữ liệu.

```r
library(palmerpenguins)
library(dplyr)
library(skimr)
library(janitor)

glimpse(penguins)
skim_without_charts(penguins)
```

Bước 2: chuẩn hóa tên cột nếu dữ liệu đầu vào có tên viết hoa, khoảng trắng hoặc dấu câu. Với `penguins`, tên đã dùng dạng chữ thường và gạch dưới cho các từ ghép; thao tác này minh họa cách đưa tên về quy ước nhất quán.

```r
penguins_clean <- penguins %>% clean_names()
```

Bước 3: đổi `island` thành tên diễn đạt rõ vai trò của cột trong bảng làm việc, sau đó chọn hai cột cần thiết. Ta lưu vào đối tượng mới để không ghi đè `penguins`.

```r
penguins_islands <- penguins_clean %>%
  rename(recorded_island = island) %>%
  select(species, recorded_island)
```

Kết quả là một khung dữ liệu chỉ chứa `species` và `recorded_island`. Không đưa ra con số thống kê hay số hàng cụ thể ở đây: mục tiêu là thực hành phép biến đổi và cách lưu kết quả. Nếu chỉ muốn loại một biến khỏi khung dữ liệu làm việc, có thể viết `select(-species)`; khi đó các cột khác vẫn được giữ.

## 8. Thực hành

Bạn muốn tạo một bản làm việc gồm loài, kích thước mỏ và trọng lượng cơ thể; đổi tên `body_mass_g` thành `body_mass_grams`. Không được ghi đè đối tượng `penguins`.

- [ ] Dùng `glimpse()` để xem tên và kiểu các cột.
- [ ] Dùng `rename()` để đổi tên biến trọng lượng.
- [ ] Dùng `select()` chỉ giữ ba cột cần thiết.
- [ ] Gán kết quả vào đối tượng mới `penguins_measurements`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
penguins_measurements <- penguins %>%
  rename(body_mass_grams = body_mass_g) %>%
  select(species, bill_length_mm, body_mass_grams)
```

Thứ tự tên trong `rename()` là tên mới bằng tên cũ. Việc gán vào `penguins_measurements` giữ nguyên đối tượng `penguins` ban đầu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm cài đặt với nạp gói** — `install.packages("skimr")` cài gói vào môi trường R; `library(skimr)` nạp gói cho phiên hiện tại.
- **Nhầm chọn với loại cột** — `select(species)` chỉ giữ `species`; `select(-species)` bỏ `species` và giữ các cột còn lại.
- **Nhầm tên mới với tên cũ trong rename()** — cú pháp là `rename(tên_mới = tên_cũ)`, không phải chiều ngược lại.
- **Nhầm đổi tên với ghi đè dữ liệu** — phép biến đổi không lưu nếu thiếu phép gán; dùng `<-` để lưu và chọn tên đối tượng phù hợp.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời ngắn cho các gợi ý sau:

1. `here()` giải quyết khó khăn nào khi dự án được chuyển giữa các máy?
2. Khi nào bạn chọn `head()`, khi nào chọn `glimpse()`?
3. `skim_without_charts()` cung cấp loại thông tin nào mà việc chỉ xem vài hàng đầu có thể bỏ qua?
4. Hãy giải thích bằng một ví dụ sự khác nhau giữa `rename()` và `rename_with()`.

## 11. Câu hỏi ôn tập

### Câu 1

Hàm nào giúp xem nhanh tên cột, kiểu dữ liệu và một số giá trị mẫu?

A. `head()`  
B. `glimpse()`  
C. `clean_names()`  
D. `rename()`  

**Đáp án:** B. **Giải thích:** `glimpse()` trình bày nhanh cấu trúc và giá trị mẫu; `head()` chủ yếu hiển thị các hàng đầu, còn hai hàm kia không có mục đích xem cấu trúc.

### Câu 2

Cách viết nào cài đặt gói janitor?

A. `library("janitor")`  
B. `install.packages(janitor)`  
C. `install.packages("janitor")`  
D. `require.packages("janitor")`  

**Đáp án:** C. **Giải thích:** `install.packages()` nhận tên gói dưới dạng chuỗi có dấu nháy kép. `library()` dùng để nạp gói.

### Câu 3

Bạn cần giữ lại đúng cột `species`. Lệnh nào phù hợp?

A. `penguins %>% select(species)`  
B. `penguins %>% select(-species)`  
C. `penguins %>% rename(species)`  
D. `penguins %>% clean_names(species)`  

**Đáp án:** A. **Giải thích:** `select(species)` chọn cột này; dấu trừ ở phương án B loại nó. Hai hàm còn lại không phải cú pháp chọn cột.

### Câu 4

Bạn muốn loại bỏ cột `species` khỏi kết quả. Lệnh nào làm đúng?

A. `select(species)`  
B. `rename(species = -species)`  
C. `select(-species)`  
D. `rename_with(species)`  

**Đáp án:** C. **Giải thích:** Trong `select()`, dấu trừ trước tên cột chỉ định bỏ cột đó. `select(species)` giữ lại nó; các lựa chọn rename không dùng để loại biến.

### Câu 5

Bạn muốn chuyển hàng loạt tên cột sang chữ thường. Chọn tất cả cách phù hợp (chọn nhiều).

A. `rename_with(tolower)`  
B. `rename_with(toupper)`  
C. `clean_names()`  
D. `head()`  

**Đáp án:** A, C. **Giải thích:** `rename_with(tolower)` đổi mọi tên cột thành chữ thường; `clean_names()` của janitor cũng chuẩn hóa tên theo dạng chữ thường và dấu gạch dưới. `toupper` tạo chữ hoa, còn `head()` chỉ hiển thị các hàng đầu.

### Câu 6

Đúng hay sai: `penguins %>% select(-species)` trả về khung dữ liệu không còn cột `species`.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dấu trừ trong lựa chọn cột yêu cầu loại `species` khỏi kết quả.

### Câu 7

Giải thích ngắn gọn vì sao dùng `penguins_new <- penguins %>% rename(island_new = island)` có thể an toàn hơn khi bạn muốn giữ bản ban đầu.

**Đáp án:** Phép gán lưu kết quả đã đổi tên vào đối tượng mới `penguins_new`, nên đối tượng `penguins` ban đầu vẫn có thể được dùng để đối chiếu.

### Câu 8

Một đồng nghiệp chỉ gửi đường dẫn tuyệt đối tới tệp trên máy họ. Hãy nêu cách here có thể giúp dự án dễ chia sẻ hơn.

**Đáp án:** Nếu tệp nằm trong thư mục con của dự án, có thể dùng `here("data/sales.csv")` để tạo đường dẫn từ gốc dự án thay vì phụ thuộc vào thư mục cá nhân của đồng nghiệp.

## 12. Tóm tắt kiến thức

- here giúp tham chiếu tệp trong dự án bằng đường dẫn dễ chuyển giữa các máy.
- skimr cung cấp `skim_without_charts()` để tóm tắt dữ liệu; `glimpse()` xem cấu trúc nhanh, `head()` xem các hàng đầu.
- janitor có `clean_names()` để chuẩn hóa tên cột; dplyr cung cấp các hàm thao tác bảng như `select()` và `rename()`.
- `select(cột)` giữ cột, còn `select(-cột)` loại cột.
- `rename(tên_mới = tên_cũ)` đổi tên cụ thể; `rename_with()` áp dụng một hàm cho nhiều tên cột.
- Dùng `<-` để lưu kết quả; gán lại vào cùng tên sẽ thay thế đối tượng đó trong phiên làm việc.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Tổ chức dữ liệu: quy ước tên tệp, arrange, group_by và filter](./04-to-chuc-du-lieu-ten-tep-arrange-group-by-filter.md) để sắp xếp, nhóm và lọc dữ liệu sau khi đã kiểm tra và chuẩn bị các cột.
