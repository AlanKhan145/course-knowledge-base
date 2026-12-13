---
id: "gda-rprog--19"
title: "Tám gói cốt lõi của tidyverse"
description: "Nhận diện tám gói cốt lõi của tidyverse và chọn gói phù hợp cho từng bước phân tích dữ liệu."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "tidyverse"]
objectives:
  - "Liệt kê và phân nhóm tám gói cốt lõi của tidyverse."
  - "Giải thích vai trò của bốn gói Fab Four và bốn gói bổ trợ."
  - "Chọn gói phù hợp cho việc nhập, làm gọn, thao tác và trực quan hóa dữ liệu."
  - "Nhận diện cách nạp tidyverse và đọc một ví dụ mã R ngắn."
prerequisites:
  - "Cài đặt và cập nhật tidyverse; xung đột giữa các gói"
assessment: true
---

# Tám gói cốt lõi của tidyverse

> [!SUMMARY] Tóm tắt nhanh
> Tidyverse gồm tám gói cốt lõi phối hợp để nhập, tổ chức, thao tác và trực quan hóa dữ liệu. Hiểu vai trò từng gói giúp bạn chọn đúng công cụ thay vì dò tên hàm một cách ngẫu nhiên.

## 1. Tổng quan

Khi phân tích dữ liệu, ta thường phải đọc tệp, sắp xếp dữ liệu, chọn phần cần dùng rồi trình bày kết quả. Trong R, **package** (gói) tập hợp các hàm và công cụ phục vụ một nhóm công việc. Tidyverse là một nhóm gói có quy ước tương thích, thường được dùng trong quy trình phân tích. Bài này nối tiếp phần cài đặt tidyverse và chuẩn bị cho bài tiếp theo về pipe, vốn giúp nối các bước xử lý thành chuỗi dễ đọc.

## 2. Mục tiêu học tập

- [ ] Liệt kê và phân nhóm tám gói cốt lõi của tidyverse.
- [ ] Giải thích vai trò của bốn gói Fab Four và bốn gói bổ trợ.
- [ ] Chọn gói phù hợp cho việc nhập, làm gọn, thao tác và trực quan hóa dữ liệu.
- [ ] Nhận diện cách nạp tidyverse và đọc một ví dụ mã R ngắn.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Cài đặt và cập nhật tidyverse; xung đột giữa các gói](./02-cai-dat-cap-nhat-tidyverse-va-xung-dot-ham.md). Gói có thể được cài đặt một lần, sau đó nạp vào phiên R để sử dụng. Hãy nhớ rằng khung dữ liệu lưu dữ liệu theo hàng và cột; cột thường đại diện cho biến, còn hàng đại diện cho quan sát.

## 4. Thử đoán trước

1. Nếu cần đọc một tệp CSV, bạn sẽ tìm đến gói nào?
2. Gói nào giúp chọn một số cột và lọc các hàng theo điều kiện?
3. Theo bạn, vì sao tidyverse có nhiều gói thay vì dồn mọi chức năng vào một gói?

## 5. Kiến thức cốt lõi

### 5.1. Tám gói tạo thành một bộ công cụ

**Tidyverse** là hệ sinh thái các gói R cùng hướng tới cách làm việc nhất quán với dữ liệu. Tám gói cốt lõi là **ggplot2**, **tidyr**, **readr**, **dplyr**, **tibble**, **purrr**, **stringr** và **forcats**. Bốn gói đầu thường được gọi là **Fab Four** (bốn gói quan trọng nhất trong phần giới thiệu); bốn gói còn lại là các gói bổ trợ.

| Gói | Mục đích | Hàm tiêu biểu nhắc trong khóa |
|---|---|---|
| ggplot2 | Trực quan hóa dữ liệu và tạo biểu đồ | — |
| tidyr | Làm sạch, sắp xếp dữ liệu theo cấu trúc gọn gàng; hỗ trợ dạng rộng và dạng dài | — |
| readr | Nhập dữ liệu, chẳng hạn từ CSV | `read_csv()` |
| dplyr | Thao tác dữ liệu: chọn biến và lọc quan sát | `select()`, `filter()` |
| tibble | Làm việc với khung dữ liệu kiểu tibble | — |
| purrr | Làm việc với hàm và vectơ; hỗ trợ mã gọn, dễ hiểu | — |
| stringr | Làm việc với chuỗi ký tự | — |
| forcats | Làm việc với yếu tố, tức dữ liệu phân loại | — |

Sơ đồ dưới đây cho thấy cách chia nhóm dùng trong bài:

```mermaid
flowchart LR
    A["Tidyverse"] --> B["Fab Four"]
    A --> C["Bốn gói bổ trợ"]
    B --> D["ggplot2"]
    B --> E["tidyr"]
    B --> F["readr"]
    B --> G["dplyr"]
    C --> H["tibble"]
    C --> I["purrr"]
    C --> J["stringr"]
    C --> K["forcats"]
```

### 5.2. Fab Four bao quát các bước chính

**ggplot2** dùng để trực quan hóa dữ liệu, đặc biệt là tạo biểu đồ. Ta có thể tạo nhiều loại biểu đồ bằng cách ánh xạ biến dữ liệu vào thuộc tính trực quan như vị trí, màu hoặc hình dạng. Cách chọn biểu đồ và thiết kế sẽ được học kỹ hơn ở module trực quan hóa.

**tidyr** hỗ trợ làm sạch và tạo **tidy data** (dữ liệu gọn gàng): mỗi biến nằm ở vị trí phù hợp, mỗi quan sát được biểu diễn nhất quán. Gói này cũng hỗ trợ chuyển đổi giữa dữ liệu dạng rộng và dạng dài. Đây là việc tổ chức cấu trúc; nó không tự xác định dữ liệu nào đúng về mặt nghiệp vụ.

**readr** chuyên nhập dữ liệu dạng văn bản. Hàm `read_csv()` đọc một tệp CSV vào R. Khi nhập, **column specification** (quy định kiểu cột) xác định mỗi cột là kiểu dữ liệu nào, ví dụ số hay văn bản. Trong phần lớn trường hợp, readr tự suy đoán kiểu cột; bạn vẫn nên kiểm tra vì suy đoán có thể không khớp ý nghĩa dữ liệu.

**dplyr** cung cấp các hàm nhất quán để thao tác dữ liệu. `select()` chọn biến dựa trên tên cột; `filter()` giữ lại các hàng đáp ứng điều kiện. Chọn cột và lọc hàng là hai việc khác nhau, dù cả hai đều làm thay đổi phần dữ liệu bạn đang xem.

### 5.3. Bốn gói bổ trợ xử lý kiểu dữ liệu cụ thể

**tibble** tập trung vào làm việc với khung dữ liệu dạng tibble. Tibble là một kiểu khung dữ liệu thường dùng trong tidyverse, với cách hiển thị thân thiện khi xem trong RStudio.

**purrr** hỗ trợ làm việc với hàm và vectơ. Khi cần áp dụng cùng một thao tác cho nhiều phần tử, công cụ trong purrr có thể giúp mã ngắn và dễ theo dõi hơn. Bài này chỉ cần nhớ phạm vi công việc của gói; chưa cần học cách viết hàm nâng cao.

**stringr** làm cho thao tác với chuỗi ký tự thuận tiện và nhất quán hơn. Chuỗi có thể là tên, mã hoặc nhãn dạng văn bản. **forcats** cung cấp công cụ cho **factor** (yếu tố), kiểu dữ liệu thường dùng cho nhóm phân loại có tập mức xác định, chẳng hạn quốc gia hoặc năm được lưu như nhóm.

### 5.4. Sử dụng các gói trong RStudio

Sau khi cài tidyverse, có thể nạp nhóm gói bằng `library(tidyverse)`. Sau khi nạp, các gói liên quan được đưa vào phiên làm việc, nên có thể gọi hàm khi viết mã. Việc nạp không có nghĩa mọi hàm tự chạy; bạn vẫn phải gọi hàm và cung cấp dữ liệu, đối số phù hợp.

```r
library(tidyverse)

select(penguins, species)
```

Trong ví dụ này, `select()` lấy cột `species` từ đối tượng `penguins`. Dữ liệu `penguins` được cung cấp bởi gói `palmerpenguins`; nếu chưa có hoặc chưa nạp dữ liệu, ví dụ cần chuẩn bị đối tượng ấy trước.

## 6. Giải thích chi tiết

Có thể hình dung tám gói như các bộ phận trong một quy trình. `readr` đưa dữ liệu từ tệp vào R; `tidyr` giúp tổ chức lại hình dạng bảng; `dplyr` chọn, lọc và biến đổi dữ liệu; `ggplot2` trình bày dữ liệu dưới dạng biểu đồ. Bốn gói bổ trợ giúp xử lý khung dữ liệu, lặp thao tác trên vectơ, chuỗi và nhóm phân loại.

Việc chia nhóm Fab Four và gói bổ trợ có ích khi mới học, nhưng không phải bảng xếp hạng chất lượng. Một dự án có thể cần stringr thường xuyên hơn ggplot2, tùy câu hỏi phân tích. Hãy xác định công việc trước, rồi chọn gói theo chức năng.

> [!NOTE] Phiên bản tidyverse
> Từ tidyverse 2.0.0, `library(tidyverse)` còn nạp thêm `lubridate`. Phần giới thiệu của khóa học vẫn tập trung vào tám gói cốt lõi được liệt kê trong bài này.

> [!TIP] Chọn theo việc
> Tự hỏi “mình đang nhập tệp, đổi cấu trúc, thao tác bảng, xử lý chuỗi hay vẽ biểu đồ?” Câu trả lời thường chỉ ra gói nên tra cứu trước.

> [!WARNING] Kiểm tra kiểu cột
> readr thường tự suy đoán kiểu dữ liệu, nhưng cần kiểm tra kết quả nhập. Ví dụ, một cột mã có các chữ số vẫn có thể cần được giữ như văn bản, không phải số để tính toán.

Một điểm quan trọng khác là gói và hàm không đồng nghĩa. `dplyr` là gói; `filter()` là hàm thuộc gói đó. Khi đã nạp tidyverse, nhiều hàm có thể gọi trực tiếp theo tên. Nếu hàm trùng tên giữa các gói, quy tắc ưu tiên và xung đột đã được đề cập trong bài trước.

## 7. Ví dụ minh họa

Giả sử bạn nhận một tệp `data/sales.csv` gồm thông tin bán hàng và muốn xem dữ liệu của một nhóm sản phẩm. Quy trình ban đầu có thể phân vai như sau:

1. Dùng `readr` với `read_csv()` để nhập CSV. Sau đó xem kiểu cột mà readr nhận diện.
2. Nếu bảng đang ở dạng rộng, trong đó mỗi tháng nằm ở một cột, cân nhắc `tidyr` để chuyển sang dạng phù hợp cho phân tích.
3. Dùng `dplyr::select()` để chỉ giữ cột cần thiết, chẳng hạn tên nhóm và doanh thu; dùng `dplyr::filter()` để giữ hàng thỏa điều kiện.
4. Khi muốn thể hiện xu hướng hoặc so sánh, dùng `ggplot2` để tạo biểu đồ phù hợp.
5. Nếu tên nhóm có ký tự cần chuẩn hóa, tra công cụ `stringr`; nếu nhóm được lưu thành factor, dùng `forcats` để xử lý mức nhóm. Tibble là dạng khung dữ liệu thường gặp trong quá trình này; purrr có thể giúp áp dụng cùng một hàm cho nhiều đối tượng.

Ví dụ mã sau minh họa lọc bộ dữ liệu penguins để chỉ giữ loài Adelie:

```r
library(tidyverse)

penguins %>%
  filter(species == "Adelie")
```

`filter()` giữ lại các hàng có `species` bằng chuỗi `"Adelie"`; các hàng khác không nằm trong kết quả. Dữ liệu `penguins` cần có sẵn, chẳng hạn từ gói `palmerpenguins`. Dấu `%>%` nối các bước xử lý và sẽ được giải thích trong [Pipe và cách viết mã R dễ đọc](./04-pipe-va-viet-ma-de-doc.md).

## 8. Thực hành

Một bảng khảo sát được lưu trong CSV. Bạn cần đọc tệp, chỉ giữ cột `country` và `year`, lọc các hàng của một quốc gia, rồi chuẩn bị biểu đồ. Hãy tự ghi tên gói phù hợp cho từng phần việc. Không cần tính kết quả dữ liệu.

- [ ] Ghi gói dùng để đọc CSV và hàm tiêu biểu.
- [ ] Ghi gói dùng để chọn cột và lọc hàng, kèm tên hai hàm.
- [ ] Ghi gói phù hợp nếu cần đổi bảng giữa dạng rộng và dạng dài.
- [ ] Ghi gói phù hợp để tạo biểu đồ.
- [ ] Ghi gói nên tra cứu nếu cần xử lý tên quốc gia dạng văn bản và nếu cột quốc gia là factor.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Đọc CSV: `readr`, dùng `read_csv()`.
- Chọn cột và lọc hàng: `dplyr`, dùng `select()` và `filter()`.
- Chuyển giữa dạng rộng và dạng dài: `tidyr`.
- Tạo biểu đồ: `ggplot2`.
- Xử lý chuỗi tên quốc gia: `stringr`; xử lý cột quốc gia dạng factor: `forcats`.

</details>

## 9. Những lỗi thường gặp

- **Nhầm gói với hàm** — `dplyr` là gói, còn `select()` và `filter()` là hàm.
- **Nhầm chọn cột với lọc hàng** — `select()` quyết định biến nào còn lại; `filter()` quyết định quan sát nào còn lại.
- **Nhầm readr tự suy đoán với suy đoán luôn đúng** — readr thường nhận diện kiểu cột tự động, nhưng bạn vẫn cần kiểm tra.
- **Nhầm tám gói cốt lõi với mọi gói được nạp** — tám gói là phạm vi nội dung trọng tâm ở đây; tidyverse 2.0.0 còn nạp thêm lubridate.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả vai trò của Fab Four bằng một câu cho từng gói.
2. Vì sao cần xem lại kiểu cột sau khi nhập CSV?
3. Hãy nêu điểm khác nhau giữa `tidyr` và `dplyr`.
4. Tạo một ví dụ công việc phân tích và giải thích bạn sẽ dùng hai gói bổ trợ nào.

## 11. Câu hỏi ôn tập

### Câu 1

Gói nào thường được dùng để nhập tệp CSV vào R?

A. readr  
B. forcats  
C. ggplot2  
D. purrr  

**Đáp án:** A. **Giải thích:** readr có hàm `read_csv()` để nhập CSV; forcats xử lý factor, ggplot2 vẽ biểu đồ, purrr làm việc với hàm và vectơ.

### Câu 2

Bạn muốn giữ lại một số cột theo tên và bỏ các hàng không thỏa điều kiện. Cặp hàm nào phù hợp?

A. `read_csv()` và `ggplot()`  
B. `select()` và `filter()`  
C. `filter()` và `select()` theo thứ tự trên  
D. `mutate()` và `read_csv()`  

**Đáp án:** B. **Giải thích:** `select()` chọn cột theo tên, còn `filter()` lọc hàng theo điều kiện; thứ tự sử dụng tùy quy trình. Phương án C nêu đúng hai hàm nhưng đảo thứ tự so với yêu cầu.

### Câu 3

Gói nào tập trung hỗ trợ dữ liệu dạng rộng, dạng dài và cấu trúc tidy data?

A. tibble  
B. stringr  
C. tidyr  
D. dplyr  

**Đáp án:** C. **Giải thích:** tidyr hỗ trợ tổ chức và chuyển đổi cấu trúc dữ liệu; tibble làm việc với khung dữ liệu, stringr với chuỗi, dplyr với thao tác bảng.

### Câu 4

Chọn nhiều: Những gói nào thuộc nhóm Fab Four?

A. ggplot2  
B. purrr  
C. readr  
D. dplyr  

**Đáp án:** A, C, D. **Giải thích:** Fab Four gồm ggplot2, tidyr, readr và dplyr. purrr nằm trong nhóm bốn gói bổ trợ.

### Câu 5

Đúng hay sai: Sau khi chạy `library(tidyverse)`, các hàm sẽ tự thực hiện trên dữ liệu mà không cần gọi hàm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nạp gói khiến các hàm sẵn dùng trong phiên R; người viết vẫn phải gọi hàm và truyền dữ liệu cùng đối số thích hợp.

### Câu 6

Gói nào cung cấp công cụ làm việc với factor, thường dùng cho dữ liệu phân loại như quốc gia?

A. readr  
B. forcats  
C. ggplot2  
D. tidyr  

**Đáp án:** B. **Giải thích:** forcats chuyên hỗ trợ factor; ba gói còn lại tập trung lần lượt vào nhập dữ liệu, biểu đồ và tổ chức cấu trúc bảng.

### Câu 7

Nêu cách phân biệt vai trò của `readr`, `tidyr` và `dplyr` trong một quy trình dữ liệu.

**Đáp án:** `readr` nhập dữ liệu từ tệp, `tidyr` giúp tổ chức hoặc chuyển đổi cấu trúc dữ liệu, còn `dplyr` thao tác bảng như chọn cột và lọc hàng.

## 12. Tóm tắt kiến thức

- Tám gói cốt lõi là ggplot2, tidyr, readr, dplyr, tibble, purrr, stringr và forcats.
- Fab Four gồm ggplot2 để trực quan hóa, tidyr để tổ chức cấu trúc, readr để nhập dữ liệu và dplyr để thao tác bảng.
- Bốn gói bổ trợ lần lượt hỗ trợ khung dữ liệu, hàm và vectơ, chuỗi ký tự, và factor.
- `read_csv()` đọc CSV; readr thường suy đoán kiểu cột nhưng kết quả vẫn cần kiểm tra.
- Nạp tidyverse giúp dùng các hàm trong phiên R; hàm không tự chạy nếu bạn chưa gọi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Pipe và cách viết mã R dễ đọc](./04-pipe-va-viet-ma-de-doc.md) để học cách nối nhiều bước xử lý thành một luồng dễ theo dõi.
