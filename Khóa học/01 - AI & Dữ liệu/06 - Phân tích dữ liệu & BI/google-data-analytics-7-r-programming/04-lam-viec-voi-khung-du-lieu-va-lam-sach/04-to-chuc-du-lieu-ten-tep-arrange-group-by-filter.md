---
id: "gda-rprog--25"
title: "Tổ chức dữ liệu: quy ước tên tệp, arrange, group_by và filter"
description: "Bạn sẽ biết đặt tên tệp dễ tìm, sắp xếp và lọc hàng, cũng như nhóm dữ liệu để chuẩn bị phân tích trong R."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "lam-sach-du-lieu"]
objectives:
  - "Giải thích vì sao tổ chức dữ liệu và tên tệp nhất quán hỗ trợ phân tích."
  - "Liệt kê quy tắc đặt tên tệp dễ tìm, dễ đọc và thuận tiện tự động hóa."
  - "Vận dụng arrange(), group_by() và filter() để sắp xếp, nhóm và lọc dữ liệu."
  - "Phân biệt vai trò của drop_na(), summarize() và điều kiện lọc trong một quy trình R."
prerequisites:
  - "Các gói here, skimr, janitor; chọn và đổi tên cột"
assessment: true
---

# Tổ chức dữ liệu: quy ước tên tệp, arrange, group_by và filter

> [!SUMMARY] Tóm tắt nhanh
> Tổ chức dữ liệu giúp thông tin dễ tìm, dễ so sánh và có thể trở thành tri thức hữu ích. Bài này hướng dẫn quy ước tên tệp cùng ba thao tác trong R: sắp xếp hàng, nhóm hàng và lọc hàng.

## 1. Tổng quan

Một thư mục chứa nhiều tệp tên như `final.csv`, `final_new.csv` và `final2.csv` khiến cả nhóm khó biết nên dùng tệp nào. Ngay cả khi đã đọc được dữ liệu vào R, bảng chưa được sắp xếp hoặc lọc cũng có thể làm câu hỏi phân tích khó trả lời. Bài này nằm sau phần đọc và kiểm tra dữ liệu, chọn và đổi tên cột. Bạn sẽ tổ chức cả tệp lẫn các hàng trong khung dữ liệu trước khi học cách tạo và biến đổi cột ở bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao tổ chức dữ liệu và tên tệp nhất quán hỗ trợ phân tích.
- [ ] Liệt kê quy tắc đặt tên tệp dễ tìm, dễ đọc và thuận tiện tự động hóa.
- [ ] Vận dụng `arrange()`, `group_by()` và `filter()` để sắp xếp, nhóm và lọc dữ liệu.
- [ ] Phân biệt vai trò của `drop_na()`, `summarize()` và điều kiện lọc trong một quy trình R.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Các gói here, skimr, janitor; chọn và đổi tên cột](./03-here-skimr-janitor-chon-va-doi-ten-cot.md). Bạn đã làm quen với khung dữ liệu và việc chọn cột cần dùng. Trong R, khung dữ liệu gồm các hàng quan sát và các cột biến; dấu `%>%` chuyển kết quả của bước trước làm đầu vào cho bước sau.

## 4. Thử đoán trước

1. Nếu muốn xem các quan sát có chiều dài mỏ lớn nhất trước, thao tác nào cần dùng?
2. `group_by(island)` có tự tính trung bình cho từng đảo không?
3. Vì sao tên tệp `2021-03-20_report.csv` dễ dùng hơn một tên chỉ ghi `report mới`?

## 5. Kiến thức cốt lõi

### 5.1. Tổ chức dữ liệu tạo điều kiện để tìm hiểu

Thông tin rời rạc chưa tự động trở thành tri thức. Khi dữ liệu được tổ chức, nhà phân tích có thể tìm một quan sát, so sánh các nhóm và phát hiện điều mới. Dữ liệu có cấu trúc rõ cũng dễ sử dụng trong các bước phân tích tiếp theo. Vì vậy, tổ chức và làm sạch là nền tảng của quy trình phân tích; biết chọn công cụ phù hợp giúp công việc hiệu quả hơn.

### 5.2. Đặt tên tệp như đặt nhãn cho hồ sơ

Tên tệp tốt cần chính xác, nhất quán và dễ đọc. Quy ước tên rõ ràng giúp tìm và nhận diện tệp nhanh, hỗ trợ làm việc nhóm, đồng thời giúp mã xử lý tự động xác định đúng tệp. Một tên có thể nêu ngày, nội dung và thứ tự xử lý, miễn là nhóm thống nhất cách viết.

| Nên làm | Tránh làm |
|---|---|
| Giữ tên có độ dài hợp lý; dùng dấu gạch dưới `_` hoặc gạch nối `-` để tách từ. | Tên quá dài, khó đọc hoặc dùng ký tự lạ như `&`, `%`, `#`. |
| Bắt đầu và kết thúc bằng chữ hoặc số. | Bắt đầu bằng dấu gạch dưới hoặc ký tự đặc biệt. |
| Viết ngày theo dạng `YYYY-MM-DD` để sắp xếp theo thời gian. | Viết ngày kiểu `M-D-YY` không nhất quán, khó xác định thứ tự. |
| Đánh số thứ tự theo logic, chẳng hạn `01_data`, `02_data`. | Đặt số và tên ngẫu nhiên, không thể hiện thứ tự. |
| Ví dụ tốt: `2021-03-20_report.csv`, `01_sales_data.html`. | Ví dụ xấu: `_202103data*.csv`, `1-25-2020report.html`. |

### 5.3. Ba thao tác trên hàng

Trong **dplyr**, các hàm **arrange()** (sắp xếp), **group_by()** (nhóm) và **filter()** (lọc) giải quyết những việc khác nhau. `arrange()` đổi thứ tự hàng; `group_by()` gắn cách phân nhóm để thao tác sau tính riêng theo nhóm; `filter()` giữ lại những hàng thỏa điều kiện. `summarize()` (tóm tắt) tính kết quả tổng hợp, thường sau khi nhóm.

| Hàm | Tác dụng | Ví dụ câu hỏi |
|---|---|---|
| `arrange()` | Sắp hàng tăng hoặc giảm theo biến. | Quan sát nào có chiều dài mỏ thấp hơn? |
| `group_by()` | Chia các hàng thành nhóm theo một hay nhiều biến. | Mỗi đảo có những loài nào? |
| `filter()` | Chỉ giữ hàng thỏa điều kiện. | Chỉ xem chim Adelie. |
| `summarize()` | Tạo kết quả tóm tắt, chẳng hạn trung bình hoặc cực đại. | Trung bình theo từng đảo và loài là bao nhiêu? |

### 5.4. Hình dung quy trình

```mermaid
flowchart LR
 A["Khung dữ liệu"] --> B["Lọc hàng cần phân tích"]
 B --> C["Loại hàng thiếu nếu phù hợp"]
 C --> D["Nhóm theo biến"]
 D --> E["Tóm tắt từng nhóm"]
```

Đây là một chuỗi thường gặp, không phải quy tắc bắt buộc cho mọi câu hỏi. Có thể sắp xếp trước hoặc sau khi tóm tắt, tùy mục tiêu.

## 6. Giải thích chi tiết

### Sắp xếp với `arrange()`

Với dữ liệu `penguins` từ gói `palmerpenguins`, `arrange(penguins, bill_length_mm)` sắp xếp `bill_length_mm` theo thứ tự tăng dần. Để sắp giảm dần cho cột số, có thể dùng dấu trừ trước tên cột: `arrange(penguins, -bill_length_mm)`. Cách khác là `arrange(penguins, desc(bill_length_mm))`. Kết quả là một bảng có cùng các hàng, chỉ thay đổi thứ tự. Gán kết quả vào tên mới giúp giữ phiên bản đã sắp xếp để dùng tiếp: `penguins2 <- arrange(penguins, bill_length_mm)`.

### Nhóm và tóm tắt

`group_by()` tự nó không tính trung bình hay cực đại; nó xác định các nhóm cho phép bước tiếp theo làm việc riêng trên từng nhóm. Ví dụ, `group_by(island, species)` tạo nhóm theo từng cặp đảo và loài. Sau đó `summarize()` có thể tạo trung bình chiều dài mỏ và giá trị lớn nhất trong mỗi nhóm.

Giá trị thiếu cần được xử lý có chủ đích. Nếu một cột đưa vào `mean()` có ít nhất một `NA`, kết quả mặc định thường là `NA`. Có thể bỏ các hàng thiếu bằng `drop_na()` trước khi nhóm, hoặc yêu cầu phép tính bỏ qua giá trị thiếu bằng `na.rm = TRUE`. Hai cách này không hoàn toàn giống nhau: bỏ hàng có thể loại cả quan sát còn dữ liệu ở cột khác; `na.rm = TRUE` chỉ bỏ giá trị thiếu khỏi phép tính đang thực hiện.

### Lọc với `filter()`

Điều kiện `species == "Adelie"` so sánh giá trị của cột `species` với chuỗi `Adelie`. `filter()` giữ các hàng mà điều kiện đúng. Dấu `==` dùng để so sánh bằng; dấu `=` thường dùng để đặt tên đối số hoặc gán trong những ngữ cảnh khác.

> [!TIP] Mẹo
> Đặt tên kết quả theo nội dung để người đọc hiểu bảng chứa gì, chẳng hạn `adelie_penguins`. Tên rõ ràng giảm nhầm lẫn khi có nhiều bước xử lý.

> [!WARNING] Cảnh báo
> `arrange()` không loại hàng, còn `filter()` không chỉ đổi thứ tự. Nếu cần tính thống kê theo nhóm, nhớ nối `group_by()` với một hàm tóm tắt như `summarize()`.

> [!NOTE] Ghi chú
> Sau `summarize()`, dữ liệu thường còn được nhóm theo các biến nhóm trừ khi dùng `.groups` để chỉ định cách xử lý. Khi chuỗi xử lý về sau không cần trạng thái nhóm, hãy xem thông báo của R hoặc dùng `ungroup()` một cách có chủ đích.

## 7. Ví dụ minh họa

Giả sử cần xem chiều dài mỏ trung bình và lớn nhất theo đảo và loài trong dữ liệu `penguins`, đồng thời không muốn giá trị thiếu làm hỏng phép tính trung bình. Ta loại hàng thiếu, nhóm theo hai biến, rồi tóm tắt:

```r
library(dplyr)
library(tidyr)

penguins_by_island_species <- penguins %>%
  drop_na(bill_length_mm) %>%
  group_by(island, species) %>%
  summarize(
    mean_bill_length_mm = mean(bill_length_mm),
    max_bill_length_mm = max(bill_length_mm),
    .groups = "drop"
  )
```

1. `drop_na(bill_length_mm)` bỏ các hàng thiếu chiều dài mỏ, là cột được dùng trong hai phép tính.
2. `group_by(island, species)` xác định từng nhóm theo cặp đảo và loài.
3. `summarize()` tạo một hàng cho mỗi nhóm, với trung bình và cực đại. Đoạn mã không cần dự đoán trước giá trị thật; hãy xem bảng `penguins_by_island_species` trong RStudio.
4. Nếu chỉ muốn xem chim Adelie, có thể lọc riêng: `adelie_penguins <- filter(penguins, species == "Adelie")`.
5. Muốn xem các hàng đã lọc theo chiều dài mỏ tăng dần, dùng `arrange(adelie_penguins, bill_length_mm)`.

## 8. Thực hành

Giả sử có sẵn `penguins` và đã cài các gói cần thiết. Tạo bảng gồm trung bình chiều dài mỏ theo từng đảo sau khi bỏ hàng thiếu chiều dài mỏ. Sau đó tạo một bảng riêng chỉ gồm chim Adelie, sắp theo chiều dài mỏ giảm dần.

- [ ] Nạp `dplyr` và `tidyr`.
- [ ] Dùng `drop_na()` trên cột `bill_length_mm`.
- [ ] Nhóm bảng theo `island` và tính trung bình bằng `summarize()`.
- [ ] Lọc `species == "Adelie"` và sắp giảm dần bằng `arrange()`.
- [ ] Gán hai kết quả vào tên biến dễ hiểu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
library(dplyr)
library(tidyr)

mean_bill_by_island <- penguins %>%
  drop_na(bill_length_mm) %>%
  group_by(island) %>%
  summarize(mean_bill_length_mm = mean(bill_length_mm), .groups = "drop")

adelie_sorted <- penguins %>%
  filter(species == "Adelie") %>%
  arrange(desc(bill_length_mm))
```

Bảng thứ nhất chỉ loại hàng thiếu ở cột cần tính, rồi tóm tắt riêng từng đảo. Bảng thứ hai giữ lại loài Adelie và sắp giá trị chiều dài mỏ giảm dần.
</details>

## 9. Những lỗi thường gặp

- **Nhầm `arrange()` với `filter()`** — `arrange()` giữ các hàng và đổi thứ tự; `filter()` giữ lại hàng thỏa điều kiện.
- **Nhầm `group_by()` với `summarize()`** — nhóm chỉ xác định các nhóm; hàm tóm tắt mới tạo kết quả như trung bình hoặc cực đại.
- **Nhầm `=` với `==`** — dùng `==` để so sánh trong điều kiện lọc; `=` thường đặt giá trị cho một đối số.
- **Nhầm bỏ mọi hàng thiếu với bỏ giá trị thiếu khi tính** — `drop_na()` loại hàng được chỉ định; `na.rm = TRUE` bỏ giá trị thiếu khỏi phép tính cụ thể.

## 10. Giải thích bằng lời của bạn

1. Vì sao tên tệp nhất quán giúp làm việc nhóm và tự động hóa?
2. Hãy mô tả sự khác nhau giữa sắp xếp, nhóm và lọc bằng một tình huống dữ liệu.
3. Vì sao `group_by()` thường đi cùng `summarize()` khi muốn so sánh nhóm?
4. Khi nào bạn chọn `drop_na()` và khi nào chọn `na.rm = TRUE`?

## 11. Câu hỏi ôn tập

### Câu 1

Bạn muốn sắp các hàng trong `penguins` theo `bill_length_mm` từ nhỏ đến lớn. Mã nào phù hợp?

A. `arrange(penguins, bill_length_mm)`  
B. `filter(penguins, bill_length_mm)`  
C. `group_by(penguins, bill_length_mm)`  
D. `summarize(penguins, bill_length_mm)`  

**Đáp án:** A. **Giải thích:** `arrange()` sắp thứ tự hàng; `filter()` cần điều kiện giữ hàng, `group_by()` tạo nhóm, còn `summarize()` tạo kết quả tóm tắt.

### Câu 2

Bạn cần chỉ giữ các hàng có `species` bằng `"Adelie"`. Cách viết nào đúng?

A. `arrange(penguins, species == "Adelie")`  
B. `filter(penguins, species == "Adelie")`  
C. `group_by(penguins, species = "Adelie")`  
D. `summarize(penguins, species == "Adelie")`  

**Đáp án:** B. **Giải thích:** `filter()` nhận điều kiện logic để giữ hàng phù hợp. Các hàm còn lại không dùng để lọc hàng theo cách này.

### Câu 3

Phát biểu nào mô tả đúng `group_by(island)`?

A. Sắp các đảo theo thứ tự chữ cái.  
B. Xóa các hàng không có tên đảo.  
C. Xác định nhóm theo đảo để bước sau có thể tính riêng từng nhóm.  
D. Tự tính trung bình chiều dài mỏ cho mỗi đảo.  

**Đáp án:** C. **Giải thích:** `group_by()` xác định nhóm, không tự sắp xếp, xóa hàng hay tính trung bình.

### Câu 4

Bạn muốn tạo trung bình và giá trị lớn nhất của chiều dài mỏ cho từng cặp đảo và loài. (Chọn nhiều.) Những thao tác nào cần có?

A. `group_by(island, species)`  
B. `arrange(island, species)`  
C. `summarize(mean_bill_length_mm = mean(bill_length_mm), max_bill_length_mm = max(bill_length_mm))`  
D. `filter(species == "Adelie")`  

**Đáp án:** A, C. **Giải thích:** Cần nhóm theo hai biến rồi tóm tắt từng nhóm. Sắp xếp không thay thế việc nhóm; lọc Adelie sẽ loại các loài khác.

### Câu 5

Đúng hay sai: `drop_na(bill_length_mm)` loại các hàng thiếu giá trị ở cột chiều dài mỏ trước khi tính trung bình cột đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `drop_na(bill_length_mm)` bỏ hàng có `NA` ở cột được nêu, giúp phép tính sau đó không nhận kết quả thiếu do `NA`.

### Câu 6

Tên tệp nào tuân theo quy ước ngày rõ ràng và dễ đọc?

A. `_202103data*.csv`  
B. `1-25-2020report.html`  
C. `report mới.csv`  
D. `2021-03-20_report.csv`  

**Đáp án:** D. **Giải thích:** Tên này dùng ngày dạng `YYYY-MM-DD` và dấu gạch dưới để tách phần ngày với nội dung. Các lựa chọn khác có ký tự đặc biệt, định dạng ngày khó nhất quán hoặc khoảng trắng.

### Câu 7

Hãy nêu một lý do vì sao tổ chức dữ liệu có ích cho phân tích và giải thích cách đặt tên tệp chuẩn hỗ trợ công việc.

**Đáp án:** Tổ chức dữ liệu giúp tìm, so sánh các quan sát để phát hiện thông tin mới và sử dụng dữ liệu hiệu quả. Tên tệp nhất quán giúp nhận diện nhanh, phối hợp trong nhóm và để quy trình tự động chọn đúng tệp.

## 12. Tóm tắt kiến thức

- Tổ chức dữ liệu giúp biến thông tin thành tri thức, tìm thông tin mới khi so sánh và làm dữ liệu dễ phân tích.
- Tên tệp nên chính xác, nhất quán, dễ đọc; dùng ngày `YYYY-MM-DD`, dấu phân tách rõ và thứ tự logic.
- `arrange()` sắp hàng; có thể sắp tăng dần hoặc dùng `desc()` để giảm dần.
- `group_by()` xác định nhóm, `summarize()` tính kết quả theo nhóm, còn `filter()` chọn hàng theo điều kiện.
- Xử lý `NA` có chủ đích bằng `drop_na()` hoặc `na.rm = TRUE`, tùy phạm vi muốn loại giá trị thiếu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo: [Biến đổi dữ liệu: separate, unite và mutate](./05-bien-doi-du-lieu-separate-unite-mutate.md). Bài đó hướng dẫn tách, kết hợp và tạo cột để chuẩn bị dữ liệu phù hợp hơn cho phân tích.
