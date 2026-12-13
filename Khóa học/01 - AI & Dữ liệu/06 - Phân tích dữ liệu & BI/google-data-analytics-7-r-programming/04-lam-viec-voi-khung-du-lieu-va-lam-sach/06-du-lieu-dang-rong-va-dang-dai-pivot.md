---
id: "gda-rprog--27"
title: "Dữ liệu dạng rộng và dạng dài: pivot_longer và pivot_wider"
description: "Nhận biết dữ liệu dạng rộng và dạng dài, rồi dùng pivot_longer() và pivot_wider() để đổi cấu trúc bảng phù hợp với phân tích và trực quan hóa."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "tidyr", "lam-sach-du-lieu"]
objectives:
  - "Giải thích sự khác nhau giữa dữ liệu dạng rộng và dạng dài."
  - "Mô tả cách pivot_longer() và pivot_wider() thay đổi cấu trúc bảng."
  - "Vận dụng hai hàm pivot để chuyển đổi dữ liệu doanh số giữa hai dạng."
  - "Giải thích vì sao dữ liệu dạng dài thường thuận tiện khi vẽ nhiều biến bằng ggplot2."
prerequisites:
  - "Biến đổi dữ liệu: separate, unite và mutate"
assessment: true
---

# Dữ liệu dạng rộng và dạng dài: pivot_longer và pivot_wider

> [!SUMMARY] Tóm tắt nhanh
> Một bảng có thể trình bày cùng dữ liệu theo dạng rộng hoặc dạng dài. Biết đổi giữa hai dạng giúp chuẩn bị bảng cho phân tích và biểu đồ mà không làm thay đổi ý nghĩa của các quan sát.

## 1. Tổng quan

Trong công việc phân tích, bảng được nhận từ nhiều nguồn có thể đặt các điều kiện ở cột hoặc ở hàng. Cấu trúc thuận tiện để con người xem nhanh chưa chắc thuận tiện cho thao tác tiếp theo. Bài này nối tiếp việc biến đổi cột bằng `separate()`, `unite()` và `mutate()`, tập trung vào cách xoay cấu trúc bằng hai hàm của tidyr. Bạn sẽ thực hành đổi dữ liệu doanh số theo năm sang dạng dài và đưa nó trở lại dạng rộng.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa dữ liệu dạng rộng và dạng dài.
- [ ] Mô tả cách `pivot_longer()` và `pivot_wider()` thay đổi cấu trúc bảng.
- [ ] Vận dụng hai hàm pivot để chuyển đổi dữ liệu doanh số giữa hai dạng.
- [ ] Giải thích vì sao dữ liệu dạng dài thường thuận tiện khi vẽ nhiều biến bằng ggplot2.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Biến đổi dữ liệu: separate, unite và mutate](./05-bien-doi-du-lieu-separate-unite-mutate.md). Bạn cần nhớ một khung dữ liệu gồm các hàng và cột, trong đó mỗi hàng thường mô tả một đơn vị quan sát và mỗi cột lưu một biến. Pipe `|>` có thể chuyển kết quả của bước trước làm đầu vào cho bước sau.

## 4. Thử đoán trước

1. Nếu mỗi năm doanh số là một cột riêng, bảng đang ở dạng rộng hay dài?
2. Sau khi gom các cột năm vào một cột giá trị, số hàng và số cột thay đổi theo hướng nào?
3. Vì sao một bảng có cột riêng cho tên biến và cột cho giá trị có thể dễ vẽ nhiều đường hơn?

## 5. Kiến thức cốt lõi

### 5.1. Dạng rộng và dạng dài

**Wide data** (dữ liệu dạng rộng) trải các quan sát hoặc điều kiện của một biến qua nhiều cột. Ví dụ, mỗi cột là doanh số của một năm. **Long data** (dữ liệu dạng dài) gom các giá trị vào một cột; điều kiện tương ứng như năm được ghi thành các hàng riêng.

| Đặc điểm | Dạng rộng | Dạng dài |
|---|---|---|
| Cách trình bày điều kiện | Nhiều cột, mỗi cột là một điều kiện | Điều kiện được ghi ở các hàng |
| Ví dụ doanh số | `sales_2020`, `sales_2021` | `year`, `sales` |
| Số hàng tương đối | Thường ít hơn | Thường nhiều hơn |
| Số cột tương đối | Thường nhiều hơn | Thường ít hơn |

Tên “rộng” và “dài” mô tả hình dạng bảng, không nói dữ liệu nào tốt hơn. Chọn dạng phù hợp với câu hỏi và công cụ sắp dùng.

### 5.2. Kéo dài bằng pivot_longer()

**pivoting** (chuyển dạng bảng) là việc chuyển giữa dạng rộng và dạng dài để chuẩn bị dữ liệu. Hàm `pivot_longer()` trong gói tidyr gom các cột được chọn thành ít cột hơn, thường làm tăng số hàng. Đối số `cols` chọn cột cần gom; `names_to` đặt tên cột nhận tên cột cũ; `values_to` đặt tên cột nhận giá trị.

Ví dụ, hai cột `sales_2020` và `sales_2021` có thể trở thành cột `year` và `sales`. Lưu ý ở ví dụ này tên cột đầy đủ, chẳng hạn `sales_2020`, trở thành giá trị trong `year`; hàm không tự tách tiền tố và năm.

### 5.3. Mở rộng bằng pivot_wider()

Hàm `pivot_wider()` làm chiều ngược lại: các giá trị trong một cột trở thành tên nhiều cột. Đối số `names_from` chỉ cột cung cấp tên cột mới; `values_from` chỉ cột chứa giá trị sẽ điền vào đó. Số cột thường tăng và số hàng giảm khi mỗi tổ hợp định danh có một hàng cho mỗi điều kiện.

### 5.4. Sơ đồ chuyển đổi

```mermaid
flowchart LR
    A["Dạng rộng"] --> B["pivot_longer"]
    B --> C["Dạng dài"]
    C --> D["Phân tích hoặc vẽ"]
    C --> E["pivot_wider"]
    E --> A
```

## 6. Giải thích chi tiết

Chuyển dạng không phải là tính toán lại doanh số. Nó thay cách đặt thông tin vào ô. Trong bảng rộng, năm nằm trong tên cột; trong bảng dài, năm được ghi như dữ liệu ở một cột. Nhờ đó, ta có thể lọc theo năm hoặc nhóm theo năm bằng cùng một cột thay vì viết thao tác riêng cho từng cột.

Dữ liệu dài thường tiện cho ggplot2 khi cần vẽ nhiều biến cùng lúc. Chẳng hạn, một cột tên biến có thể ánh xạ vào màu và một cột giá trị vào trục tung; mỗi biến được phân biệt theo nhãn. Đây là quy ước hữu ích, không phải yêu cầu rằng mọi biểu đồ hay mọi phân tích đều phải dùng dữ liệu dài. Bảng rộng vẫn hữu ích khi cần báo cáo dạng ma trận hoặc khi mỗi điều kiện cần nằm cạnh nhau để so sánh.

> [!TIP] Chọn cột rõ
> Dùng `cols = -country` khi `country` là cột định danh cần giữ lại và mọi cột còn lại đều cần gom. Nếu bảng có cột phụ khác, hãy chọn đích danh các cột cần pivot để tránh gom nhầm.

> [!WARNING] Kiểm tra khóa
> Khi dùng `pivot_wider()`, mỗi tổ hợp cột định danh và giá trị trong `names_from` nên xác định được một ô duy nhất. Nếu có nhiều giá trị cho cùng một ô, hàm có thể tạo cột-list hoặc cần quy tắc tổng hợp; hãy kiểm tra dữ liệu trước khi gộp.

> [!NOTE] Tên cột và giá trị
> `names_to = "year"` chỉ đổi tên cột nhận tên cột cũ. Nó không tự biến `sales_2020` thành `2020`; có thể làm sạch tên cột trước hoặc tách phần năm ở một bước khác nếu cần.

Tài nguyên được nhắc đến cho việc học thêm gồm trang “Pivoting” của tidyr trên trang tidyverse; buổi chia sẻ “CleanItUp 5: R-Ladies Sydney: Wide to Long to…PIVOT”; và bài hướng dẫn “Plotting multiple variables”, trình bày việc dùng `pivot_longer()` để cấu trúc dữ liệu trước khi vẽ nhiều biến bằng ggplot2.

## 7. Ví dụ minh họa

Giả sử bảng doanh số dưới đây là dữ liệu giả định. Mỗi hàng là một quốc gia, còn mỗi cột năm là một điều kiện của biến doanh số.

Bảng dạng rộng ban đầu:

| country | sales_2020 | sales_2021 |
|---|---:|---:|
| A | 10 | 12 |
| B | 20 | 22 |

Hai con số cho mỗi quốc gia giúp nhìn nhanh theo năm, nhưng tên năm đang nằm trong tên cột. Ta chuyển sang dạng dài để mỗi dòng là một cặp quốc gia-năm.

```r
library(tidyr)
library(tibble)

wide_data <- tibble(
  country = c("A", "B"),
  sales_2020 = c(10, 20),
  sales_2021 = c(12, 22)
)

long_data <- pivot_longer(
  wide_data,
  cols = -country,
  names_to = "year",
  values_to = "sales"
)

long_data
```

Bảng dạng dài sau chuyển đổi có bốn dòng. Thứ tự hàng theo thứ tự dữ liệu: quốc gia A với cột 2020 rồi 2021, sau đó quốc gia B với cột 2020 rồi 2021.

| country | year | sales |
|---|---|---:|
| A | sales_2020 | 10 |
| A | sales_2021 | 12 |
| B | sales_2020 | 20 |
| B | sales_2021 | 22 |

Tiếp theo, ta đưa bảng về dạng rộng. Dùng `country` làm định danh, tên từ `year` tạo cột và giá trị từ `sales` điền vào các ô.

```r
wide_again <- pivot_wider(
  long_data,
  id_cols = country,
  names_from = year,
  values_from = sales
)

wide_again
```

Kết quả trở lại cấu trúc ban đầu:

| country | sales_2020 | sales_2021 |
|---|---:|---:|
| A | 10 | 12 |
| B | 20 | 22 |

Số giả định không thay đổi qua hai bước. `pivot_longer()` tạo bốn hàng từ hai hàng ban đầu vì mỗi quốc gia có hai giá trị; `pivot_wider()` ghép hai hàng mỗi quốc gia thành một hàng. Khi chạy, thứ tự cột của kết quả rộng phụ thuộc cách sắp xếp tên; nội dung các ô vẫn tương ứng với bảng trên.

## 8. Thực hành

Giả sử bảng rộng chứa điểm giả định của hai lớp ở hai kỳ:

| class | score_term1 | score_term2 |
|---|---:|---:|
| A | 70 | 74 |
| B | 80 | 82 |

Hãy viết mã R để chuyển bảng sang dạng dài, giữ cột `class`, đặt cột tên điều kiện là `term` và cột giá trị là `score`. Sau đó chuyển bảng dài trở lại dạng rộng.

- [ ] Tạo tibble tên `scores_wide` với đúng dữ liệu trong đề.
- [ ] Dùng `pivot_longer()` với `cols = -class`.
- [ ] Dùng `pivot_wider()` với `names_from = term` và `values_from = score`.
- [ ] Đối chiếu số dòng và các điểm trước/sau chuyển đổi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
scores_wide <- tibble(
  class = c("A", "B"),
  score_term1 = c(70, 80),
  score_term2 = c(74, 82)
)

scores_long <- pivot_longer(
  scores_wide,
  cols = -class,
  names_to = "term",
  values_to = "score"
)

scores_again <- pivot_wider(
  scores_long,
  id_cols = class,
  names_from = term,
  values_from = score
)
```

Bảng dài có bốn dòng: A-score_term1-70, A-score_term2-74, B-score_term1-80 và B-score_term2-82. Bảng rộng cuối cùng có hai dòng, với các cột `score_term1` và `score_term2`; các điểm giữ nguyên.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dạng dài với bảng có nhiều hàng bất kỳ** — dạng dài có các điều kiện được đặt thành hàng và thường có cột giá trị cùng cột mô tả điều kiện.
- **Nhầm tên cột cũ với giá trị đã được tách** — `pivot_longer()` giữ nguyên tên như `sales_2020`; nó không tự tách thành `sales` và `2020`.
- **Nhầm pivot với tổng hợp** — hai hàm chủ yếu đổi bố cục; chúng không tự tính trung bình hay tổng.
- **Nhầm mọi lần pivot_wider() đều giảm số hàng** — kết quả phụ thuộc các khóa định danh và tính duy nhất của tổ hợp; dữ liệu trùng có thể cần xử lý.

## 10. Giải thích bằng lời của bạn

1. Viết bằng lời bạn hiểu thế nào là dữ liệu dạng rộng.
2. Mô tả dữ liệu dạng dài và vị trí của điều kiện trong bảng.
3. Nêu vai trò của `names_to`, `values_to`, `names_from` và `values_from`.
4. Giải thích một trường hợp mà dữ liệu dài giúp vẽ nhiều biến bằng ggplot2 thuận tiện hơn.

## 11. Câu hỏi ôn tập

### Câu 1

Bảng có cột `country`, `sales_2020` và `sales_2021`, trong đó mỗi năm là một cột riêng. Bảng này thuộc dạng nào?

A. Dạng dài  
B. Dạng rộng  
C. Dạng chuẩn hóa bằng khóa ngoại  
D. Dạng ma trận không có biến  

**Đáp án:** B. **Giải thích:** Các điều kiện năm nằm ở nhiều cột nên đây là dạng rộng; dạng dài ghi điều kiện thành các hàng.

### Câu 2

Hàm nào trong tidyr thường chuyển bảng từ dạng rộng sang dạng dài?

A. `pivot_longer()`  
B. `pivot_wider()`  
C. `separate()`  
D. `summarize()`  

**Đáp án:** A. **Giải thích:** `pivot_longer()` gom nhiều cột thành ít cột hơn và thường làm tăng số hàng.

### Câu 3

Trong `pivot_longer(wide_data, cols = -country, names_to = "year", values_to = "sales")`, `values_to` chỉ điều gì?

A. Cột định danh cần giữ  
B. Các cột bị loại bỏ  
C. Tên cột mới nhận các giá trị ô  
D. Tên hàm biến đổi  

**Đáp án:** C. **Giải thích:** `values_to` đặt tên cho cột chứa giá trị lấy từ các ô của những cột được gom.

### Câu 4

Mục tiêu là chuyển bảng dài về rộng, trong đó `year` chứa tên cột cần tạo và `sales` chứa giá trị. Cách hiểu nào đúng?

A. `names_from = sales`, `values_from = year`  
B. Chỉ cần `pivot_longer()`  
C. `names_to = year`, `values_to = sales`  
D. `names_from = year`, `values_from = sales`  

**Đáp án:** D. **Giải thích:** `pivot_wider()` dùng `names_from` để lấy tên cột mới và `values_from` để lấy giá trị điền vào các cột ấy.

### Câu 5

Khi cần chọn tất cả cột trừ cột `country` trong `pivot_longer()`, biểu thức nào phù hợp?

A. `cols = country`  
B. `cols = -country`  
C. `names_to = -country`  
D. `values_to = country`  

**Đáp án:** B. **Giải thích:** Dấu trừ trong lựa chọn cột của tidyselect loại cột `country` khỏi các cột được gom.

### Câu 6

Đúng hay sai: `pivot_longer()` tự động tách tên `sales_2020` thành tiền tố `sales` và năm `2020`.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hàm đưa nguyên tên cột vào cột nhận tên; muốn tách tên thành phần riêng cần thêm bước xử lý.

### Câu 7

Chọn nhiều đáp án. Những nhận định nào đúng về dữ liệu dài và ggplot2?

A. Dữ liệu dài thường cho phép giữ tên biến trong một cột và giá trị trong cột khác.  
B. Dữ liệu dài luôn là lựa chọn duy nhất để vẽ mọi biểu đồ.  
C. Dữ liệu dài có thể giúp ánh xạ biến vào màu để vẽ nhiều chuỗi.  
D. Chuyển sang dạng dài tự động tính trung bình cho từng nhóm.  

**Đáp án:** A, C. **Giải thích:** Cấu trúc tên-biến và giá trị thường thuận tiện cho ánh xạ trong ggplot2; chuyển dạng không tự tổng hợp và không bắt buộc cho mọi biểu đồ.

### Câu 8

Với dữ liệu giả định gồm hai quốc gia và hai cột năm, `pivot_longer()` tạo bảng bốn dòng. Hãy giải thích vì sao, và nêu điều kiện để `pivot_wider()` đưa bảng trở lại hai dòng.

**Đáp án:** Mỗi quốc gia có hai giá trị năm nên khi gom hai cột thành hàng sẽ có hai dòng cho mỗi quốc gia, tổng cộng bốn dòng. Để đưa về hai dòng, mỗi cặp quốc gia-năm cần xác định một giá trị duy nhất để điền vào ô.

## 12. Tóm tắt kiến thức

- Dạng rộng đặt các điều kiện của biến ở nhiều cột; dạng dài ghi điều kiện theo hàng và gom giá trị vào cột.
- `pivot_longer()` chuyển rộng sang dài, thường tăng hàng và giảm cột.
- `pivot_wider()` chuyển dài sang rộng, dùng `names_from` và `values_from` để tạo cột và điền giá trị.
- Pivot đổi cách bố trí; cần kiểm tra khóa và dữ liệu trùng trước khi mở rộng.
- Dạng dài thường thuận tiện cho ggplot2 khi vẽ nhiều biến theo một cấu trúc chung.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics).

## 14. Bài học tiếp theo

Tiếp tục với [Tóm tắt thống kê với summarize: trung bình, độ lệch chuẩn, tương quan](./07-tom-tat-thong-ke-voi-summarize.md) để học cách cô đọng dữ liệu thành thống kê phục vụ phân tích.
