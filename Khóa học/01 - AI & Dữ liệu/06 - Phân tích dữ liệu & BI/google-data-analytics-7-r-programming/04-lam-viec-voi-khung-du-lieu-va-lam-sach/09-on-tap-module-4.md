---
id: "gda-rprog--30"
title: "Ôn tập Module 4: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa thao tác với khung dữ liệu trong R và vận dụng chúng để đọc, biến đổi, tóm tắt, làm sạch dữ liệu."
order: 9
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "lam-sach-du-lieu"]
objectives:
  - "Giải thích các thuật ngữ và hàm cốt lõi khi làm việc với khung dữ liệu."
  - "So sánh tibble với data frame và dữ liệu dạng rộng với dạng dài."
  - "Chọn hàm phù hợp để lọc, biến đổi, sắp xếp và tóm tắt dữ liệu."
  - "Vận dụng cú pháp R để giải quyết các tình huống ôn tập."
prerequisites:
  - "Thiên lệch (bias) trong dữ liệu và hàm sample()"
assessment: true
---

# Ôn tập Module 4: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Module này giúp bạn tổ chức, khám phá, làm sạch và tóm tắt dữ liệu dạng bảng bằng R. Ôn lại các hàm theo mục đích sẽ giúp bạn chọn đúng thao tác và tránh lỗi khi phân tích.

## 1. Tổng quan

Module 4 đi từ cấu trúc dữ liệu đến cách chuẩn bị dữ liệu cho phân tích. Bạn đã gặp khung dữ liệu và tibble, cách đọc tệp, kiểm tra cột, đổi tên, lọc và sắp xếp hàng. Sau đó, bạn thực hành tạo hoặc tách cột, chuyển đổi dữ liệu dạng rộng và dạng dài, rồi tính thống kê tóm tắt.

Các thao tác này thường kết hợp thành một quy trình. Chẳng hạn, nhà phân tích có thể đọc dữ liệu, xem cấu trúc, loại bỏ hàng thiếu, chia nhóm rồi tính một giá trị tóm tắt cho từng nhóm. Cuối module, bạn cũng xem xét thiên lệch và việc lấy mẫu ngẫu nhiên. Bài này hệ thống thuật ngữ và giúp bạn tự kiểm tra khả năng chọn hàm cũng như đọc cú pháp R.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của khung dữ liệu, tibble và dữ liệu gọn gàng.
- [ ] Phân biệt các hàm khám phá, chọn, lọc, đổi tên và biến đổi dữ liệu.
- [ ] Viết hoặc hoàn thiện mã R để tóm tắt dữ liệu theo yêu cầu.
- [ ] Nhận diện cách chuyển dạng dữ liệu và giảm thiên lệch khi lấy mẫu.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Khung dữ liệu, tibble và dữ liệu gọn gàng (tidy data)](./01-khung-du-lieu-tibble-va-du-lieu-gon-gang.md), [Khám phá khung dữ liệu và đọc tệp bằng readr, readxl](./02-kham-pha-khung-du-lieu-va-doc-tep-voi-readr.md), [Biến đổi dữ liệu: separate, unite và mutate](./05-bien-doi-du-lieu-separate-unite-mutate.md) và [Tóm tắt thống kê với summarize: trung bình, độ lệch chuẩn, tương quan](./07-tom-tat-thong-ke-voi-summarize.md). Bài ngay trước là [Thiên lệch (bias) trong dữ liệu và hàm sample()](./08-thien-lech-bias-va-ham-sample.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Đọc dữ liệu"] --> B["Khám phá cấu trúc"]
B --> C["Làm sạch và chọn cột"]
C --> D["Lọc và tổ chức hàng"]
D --> E["Biến đổi cột"]
E --> F["Chuyển dạng rộng dài"]
F --> G["Tóm tắt theo nhóm"]
G --> H["Xem xét bias và lấy mẫu"]
```

Bắt đầu bằng việc đưa dữ liệu vào R, rồi kiểm tra tên cột, kiểu dữ liệu và các giá trị thiếu. Các hàm chọn, lọc và sắp xếp giúp đưa dữ liệu về phạm vi cần phân tích. Khi cấu trúc chưa phù hợp, ta có thể tạo, ghép, tách hoặc xoay cột và hàng. Cuối cùng, thống kê tóm tắt giúp mô tả dữ liệu; kiểm tra cách thu thập và lấy mẫu giúp nhận ra nguy cơ thiên lệch.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **data frame** (khung dữ liệu) | Cấu trúc dạng bảng gồm cột và hàng; các cột có thể lưu kiểu dữ liệu khác nhau nhưng có cùng số phần tử. | Bảng có cột tên loài, giới tính và chiều dài vây. |
| **tibble** | Kiểu khung dữ liệu của tidyverse, giữ kiểu dữ liệu đầu vào và in gọn trong console; thường chỉ hiện 10 hàng đầu cùng các cột vừa màn hình. | `as_tibble(diamonds)` |
| **tidy data** (dữ liệu gọn gàng) | Cách tổ chức trong đó mỗi biến là một cột, mỗi quan sát là một hàng và mỗi giá trị nằm trong ô riêng. | Mỗi hàng là một chim cánh cụt, mỗi cột là một phép đo. |
| **readr** | Gói đọc dữ liệu dạng văn bản phân cách, gồm CSV và TSV. | `read_csv("data.csv")` |
| **readxl** | Gói đọc tệp bảng tính Excel. | `read_excel("data.xlsx")` |
| **here** | Gói hỗ trợ tham chiếu đường dẫn tệp trong dự án. | Dùng đường dẫn dự án thay cho đường dẫn tuyệt đối khó chia sẻ. |
| **skimr** | Gói cung cấp tóm tắt nhanh về các biến trong dữ liệu. | `skim_without_charts(penguins)` |
| **janitor** | Gói có tiện ích làm sạch dữ liệu và tên cột. | `clean_names()` |
| **select** | Chọn hoặc bỏ các cột trong bảng. | `penguins %>% select(species)` |
| **rename** | Đổi tên một hay nhiều cột bằng cách ánh xạ tên mới sang tên cũ. | `rename(island_new = island)` |
| **rename_with** | Áp dụng một hàm lên tên cột, chẳng hạn đổi toàn bộ sang chữ thường. | `rename_with(tolower)` |
| **clean_names** | Chuẩn hóa tên cột thành dạng nhất quán, thường là chữ thường và dấu gạch dưới. | `clean_names(penguins)` |
| **arrange** | Sắp xếp các hàng theo một hay nhiều cột. | `arrange(penguins, bill_length_mm)` |
| **group_by** | Chia dữ liệu thành nhóm để thao tác hoặc tóm tắt trong từng nhóm. | `group_by(species, sex)` |
| **filter** | Giữ các hàng thỏa điều kiện logic. | `filter(species == "Adelie")` |
| **summarize** | Tạo các thống kê tóm tắt, thường sau khi đã nhóm dữ liệu. | `summarize(mean_bill = mean(bill_length_mm))` |
| **mutate** | Tạo cột mới hoặc tính lại cột dựa trên cột hiện có. | `mutate(carat_2 = carat * 100)` |
| **separate** | Chia một cột thành nhiều cột theo dấu phân cách. | Tách tên đầy đủ thành tên và họ. |
| **unite** | Ghép nhiều cột thành một cột, có thể chèn dấu phân cách. | Ghép thành phố và bang vào `location`. |
| **pivot_longer** | Chuyển dữ liệu rộng sang dài; thường tăng số hàng và giảm số cột. | Gom các cột năm vào một cột năm và một cột giá trị. |
| **pivot_wider** | Chuyển dữ liệu dài sang rộng; thường tăng số cột và giảm số hàng. | Tạo một cột riêng cho mỗi năm. |
| **bias** (thiên lệch) | Sai lệch có hệ thống giữa kết quả dự đoán và giá trị thực tế, hoặc sự lệch trong cách thu thập và chọn dữ liệu. | Thứ tự quảng cáo khiến quảng cáo xuất hiện trước được chọn nhiều hơn. |
| **sample** | Hàm R lấy mẫu ngẫu nhiên từ một tập hợp; có thể dùng để xáo trộn thứ tự. | Chọn ngẫu nhiên thứ tự hiển thị quảng cáo. |

Một số hàm dùng trong đề không tạo dữ liệu mới mà giúp hiểu dữ liệu: `head()` xem các hàng đầu, `colnames()` lấy tên cột, `str()` cho biết cấu trúc và kiểu cột, còn `glimpse()` in thông tin gọn theo cột. `drop_na()` loại hàng có giá trị thiếu ở các cột liên quan. `sd()` tính độ lệch chuẩn, còn `cor()` đo tương quan giữa hai biến. Tóm tắt thống kê hữu ích nhưng không thay thế việc xem xét dữ liệu và cách thu thập.

## 6. Ví dụ minh họa

**Ví dụ minh họa: lọc đúng giá trị.** Muốn lấy chim Adelie, điều kiện phải so sánh giá trị trong cột với chuỗi ký tự: `filter(species == "Adelie")`. Toán tử `==` hỏi hai vế có bằng nhau không. Dùng `<-` là phép gán, không phải phép so sánh; đảo vế thành `"Adelie" == species` có thể là biểu thức so sánh hợp lệ, nhưng phương án dùng `<-` ở vế trái là không phù hợp. Chỉ viết `filter("Adelie")` cũng sai vì filter cần điều kiện logic theo từng hàng.

**Ví dụ minh họa: nhóm rồi tóm tắt.** Nếu cần giá trị vây nhỏ nhất theo từng loài và giới tính, chuỗi thao tác đã nhóm theo hai cột và bỏ hàng thiếu. Bước cuối là:
```r
summarize(min_flipper_length_mm = min(flipper_length_mm))
```
Tên bên trái dấu bằng là tên cột kết quả; biểu thức bên phải tính giá trị nhỏ nhất trong mỗi nhóm. Không thay `min()` bằng `mean()`, vì đề yêu cầu cực tiểu. Nếu bỏ `group_by()`, kết quả chỉ là một giá trị chung thay vì một giá trị cho mỗi nhóm.

**Ví dụ minh họa: tạo cột từ cột cũ.** Muốn tính wages bằng rate nhân 40, tên cột mới phải ở bên trái phép gán trong `mutate()`: `mutate(salary_data, wages = rate * 40)`. Đảo thành `rate = wages * 40` sẽ ghi vào cột rate và đòi hỏi wages đã tồn tại; cộng 40 cũng không thực hiện phép nhân được yêu cầu.

## 7. Những lỗi thường gặp

- **Khung dữ liệu và tibble:** cả hai đều là bảng dữ liệu. Tibble in gọn 10 hàng đầu và các cột vừa màn hình; điều đó không có nghĩa là các hàng còn lại bị xóa. Tibble cũng không tự đổi kiểu, tên biến hay tạo tên hàng.
- **Gán và so sánh:** `<-` gán một giá trị cho đối tượng; `==` so sánh hai giá trị. Trong `filter()`, điều kiện thường cần phép so sánh.
- **Xem dữ liệu và xem tên cột:** `head()` cho một số hàng, `str()` cho cấu trúc và tên cột, `colnames()` trả về tên cột. `library()` nạp gói, không liệt kê cột.
- **Đổi tên và đổi chữ hoa/thường:** `rename()` đổi tên được chỉ định; `rename_with(tolower)` áp dụng hàm lên mọi tên cột.
- **Thêm cột và sửa cột:** trong `mutate(data, new = expression)`, tên mới đứng bên trái dấu bằng. Kiểm tra đúng phép toán cần dùng, chẳng hạn nhân với 40 khác cộng 40.
- **Tóm tắt chung và theo nhóm:** `group_by()` xác định nhóm; `summarize()` tính kết quả. Bỏ nhóm sẽ làm thay đổi mức độ chi tiết của kết quả.
- **Dạng rộng và dạng dài:** `pivot_longer()` gom các cột thành hàng; `pivot_wider()` trải giá trị thành nhiều cột. Đừng chọn hàm chỉ dựa trên tên.
- **Độ lệch chuẩn và tương quan:** độ lệch chuẩn mô tả độ phân tán của một biến quanh trung bình; tương quan mô tả mức độ liên hệ giữa hai biến. Bias gần 0 biểu thị ít sai lệch trung bình hơn trong cách tính đã dùng, nhưng không tự chứng minh mô hình tốt trên mọi khía cạnh.

## 8. Câu hỏi ôn tập

### Câu 1

Một nhà phân tích có bộ dữ liệu R với hơn 50.000 quan sát. Vì sao việc in tibble có thể thuận tiện hơn data frame tiêu chuẩn? (Chọn nhiều.)

A. Tibble tự động đổi tên các biến.  
B. Tibble tự tạo tên hàng.  
C. Tibble chỉ hiển thị các cột vừa màn hình.  
D. Tibble chỉ hiển thị 10 hàng đầu tiên.  

**Đáp án:** C, D. **Giải thích:** Tibble giới hạn phần in trong console theo chiều rộng màn hình và hiển thị 10 hàng đầu. Nó không tự đổi tên biến hay tạo tên hàng.

### Câu 2

Một nhà phân tích muốn tìm hiểu data frame mới và xem tên các cột. Những hàm nào có thể giúp hiển thị tên cột? (Chọn nhiều.)

A. `colnames()`  
B. `head()`  
C. `library()`  
D. `str()`  

**Đáp án:** A, B, D. **Giải thích:** `colnames()` trả về tên cột; `head()` in dữ liệu đầu bảng kèm tiêu đề cột; `str()` cho cấu trúc có tên cột. `library()` nạp gói.

### Câu 3

Bạn đang làm việc với bộ dữ liệu `ToothGrowth`. Viết một dòng mã dùng `glimpse()` để xem tóm tắt nhanh bộ dữ liệu.

**Đáp án:** Mã R để xem nhanh cấu trúc của bộ dữ liệu:
```r
glimpse(ToothGrowth)
```

### Câu 4

Các tên cột trong data frame `cars` đang viết hoa. Mã nào đổi tất cả tên cột sang chữ thường?

A. `rename_with(tolower, cars)`  
B. `rename_with(cars, tolower)`  
C. `rename_with(toupper, cars)`  
D. `rename_with(cars, toupper)`  

**Đáp án:** B. **Giải thích:** Cú pháp là `rename_with(.data, .fn)`, nên data frame `cars` đứng trước và hàm `tolower` đứng sau. `toupper` đổi sang chữ hoa; hai phương án còn lại đặt đối số sai vị trí.

### Câu 5

Bạn muốn tạo bảng chỉ gồm loài Adelie từ `penguins`. Mã sau dùng phép gán nên gây lỗi:

```r
penguins %>%
  filter(species <- "Adelie")
```

Dòng `filter()` nào sửa đúng lỗi?

A. `filter("Adelie" <- species)`  
B. `filter(Adelie == species)`  
C. `filter(species == "Adelie")`  
D. `filter("Adelie")`  

**Đáp án:** C. **Giải thích:** Dùng `==` để giữ hàng có `species` bằng chuỗi `"Adelie"`. Dấu `<-` là gán, `Adelie` không đặt trong dấu nháy nên bị hiểu như tên đối tượng, còn chuỗi đơn lẻ không phải điều kiện lọc theo hàng.

### Câu 6

Đoạn mã đã bỏ hàng thiếu và chia `penguins` theo loài và giới tính. Viết dòng mã tiếp theo để tính giá trị nhỏ nhất của `flipper_length_mm` cho mỗi nhóm, đặt tên cột kết quả là `min_flipper_length_mm`.

```r
penguins %>%
  drop_na() %>%
  group_by(species, sex) %>%
```

**Đáp án:** Thêm bước tóm tắt theo nhóm:
```r
summarize(min_flipper_length_mm = min(flipper_length_mm))
```
`group_by()` giữ các nhóm loài và giới tính; `summarize()` tính cực tiểu trong từng nhóm.

### Câu 7

Nhà phân tích muốn tạo cột `wages` trong `salary_data`, bằng giá trị ở `rate` nhân với 40. Mã nào đúng?

A. `mutate(salary_data, rate = wages * 40)`  
B. `mutate(salary_data, wages = rate * 40)`  
C. `mutate(wages = rate * 40)`  
D. `mutate(salary_data, wages = rate + 40)`  

**Đáp án:** B. **Giải thích:** `mutate()` nhận bảng dữ liệu rồi biểu thức tạo cột mới. B dùng đúng bảng, tên cột và phép nhân. A ghi kết quả vào rate, C thiếu bảng dữ liệu, D dùng phép cộng.

### Câu 8

Bảng `stores` có cột `city` và `state`. Muốn ghép chúng thành cột `location`, ngăn cách bằng dấu phẩy, mã nào đúng?

A. `unite(stores, city, state, sep = ",")`  
B. `unite(stores, "location", city, state, sep = ",")`  
C. `unite(stores, "location", city, sep = ",")`  
D. `unite(stores, "location", city, state)`  

**Đáp án:** B. **Giải thích:** Sau bảng là tên cột mới, các cột cần ghép và dấu phân cách. A không chỉ định tên cột mới, C bỏ sót `state), D không đặt dấu phân cách là dấu phẩy.

### Câu 9

Chỉ số nào mô tả mức độ phân tán của các giá trị quanh trung bình?

A. Tương quan  
B. Trung bình  
C. Giá trị lớn nhất  
D. Độ lệch chuẩn  

**Đáp án:** D. **Giải thích:** Độ lệch chuẩn đo độ phân tán của giá trị quanh trung bình. Tương quan xét liên hệ giữa hai biến; trung bình là số đo trung tâm; cực đại là giá trị lớn nhất.

### Câu 10

Hai mô hình dự đoán trên cùng bộ dữ liệu có bias lần lượt là 20 và 0,1. Theo độ lớn tuyệt đối của bias, mô hình nào ít thiên lệch hơn?

A. Không thể xác định từ thông tin này.  
B. Mô hình thứ hai.  
C. Mô hình thứ nhất.  

**Đáp án:** B. **Giải thích:** 0,1 gần 0 hơn 20 nên độ lệch trung bình có dấu của mô hình thứ hai nhỏ hơn. Đây chỉ là so sánh bias theo tiêu chí nêu trong câu hỏi, không đủ để kết luận mô hình tốt hơn về mọi mặt.

### Câu 11

Một bảng có các cột riêng cho từng năm. Bạn muốn gom các cột năm thành một cột `year` và một cột giá trị để mỗi quan sát-năm nằm trên một hàng. Nên dùng hàm nào?

A. `pivot_wider()`  
B. `separate()`  
C. `pivot_longer()`  
D. `unite()`  

**Đáp án:** C. **Giải thích:** `pivot_longer()` chuyển dạng rộng sang dài bằng cách gom các cột. `pivot_wider()` làm chiều ngược lại; hai hàm còn lại tách hoặc ghép cột.

### Câu 12

Một cột chứa họ tên dạng `Lan Nguyen`. Bạn muốn tách thành hai cột theo khoảng trắng. Hàm nào phù hợp?

A. `separate()`  
B. `unite()`  
C. `mutate()`  
D. `arrange()`  

**Đáp án:** A. **Giải thích:** `separate()` chia một cột thành nhiều cột theo dấu phân cách. `unite()` ghép cột; `mutate()` tạo hoặc tính cột; `arrange()` sắp xếp hàng.

### Câu 13

Tên tệp nào phù hợp nhất với quy ước dễ đọc, có ngày theo dạng năm-tháng-ngày và mô tả nội dung?

A. `_202103data*.csv`  
B. `1-25-2020report.html`  
C. `2021-03-20_report.csv`  
D. `final latest report.csv`  

**Đáp án:** C. **Giải thích:** Tên này dùng ngày theo thứ tự YYYY-MM-DD, phần mô tả ngắn và dấu gạch dưới. Các lựa chọn khác có ký tự đặc biệt, định dạng ngày không nhất quán hoặc khoảng trắng và tên mơ hồ.

### Câu 14

Đúng hay sai: `drop_na()` có thể được dùng trước khi tính thống kê để loại các hàng có giá trị thiếu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `drop_na()` loại hàng có giá trị thiếu theo phạm vi áp dụng. Cần cân nhắc biến nào có giá trị thiếu và liệu việc loại hàng có phù hợp với mục đích phân tích hay không.

### Câu 15

Đúng hay sai: `arrange()` sắp xếp các hàng, còn `group_by()` chia dữ liệu thành nhóm để các phép tóm tắt có thể tính riêng theo nhóm.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Hai hàm đảm nhiệm việc khác nhau: `arrange()` đổi thứ tự hàng; `group_by()` thiết lập nhóm, thường kết hợp với `summarize()`.

## 9. Tóm tắt kiến thức

- Khung dữ liệu và tibble biểu diễn dữ liệu dạng bảng; tibble in gọn mà không cắt bỏ dữ liệu.
- Dữ liệu gọn gàng đặt biến ở cột, quan sát ở hàng và mỗi giá trị trong ô riêng.
- Dùng `head()`, `str()`, `colnames()` và `glimpse()` để khám phá dữ liệu theo các góc nhìn khác nhau.
- `filter()`, `arrange()`, `group_by()` và `summarize()` lần lượt hỗ trợ lọc, sắp xếp, nhóm và tóm tắt.
- `mutate()`, `separate()`, `unite()`, `pivot_longer()` và `pivot_wider()` thay đổi hoặc tái cấu trúc dữ liệu.
- Độ lệch chuẩn mô tả phân tán; tương quan mô tả liên hệ giữa hai biến; bias gần 0 biểu thị độ lệch trung bình nhỏ hơn theo cách tính đang xét.
- `sample()` hỗ trợ chọn hoặc xáo trộn ngẫu nhiên, giúp giảm một số thiên lệch do thứ tự hay cách lấy mẫu.

## 10. Bài học tiếp theo

Tiếp tục với [Vì sao dùng ggplot2: lợi ích, thư viện khác và nguồn gốc](../05-truc-quan-hoa-bang-ggplot2/01-vi-sao-dung-ggplot2-nguon-goc-va-loi-ich.md) để bắt đầu Module 5 về trực quan hóa dữ liệu.
