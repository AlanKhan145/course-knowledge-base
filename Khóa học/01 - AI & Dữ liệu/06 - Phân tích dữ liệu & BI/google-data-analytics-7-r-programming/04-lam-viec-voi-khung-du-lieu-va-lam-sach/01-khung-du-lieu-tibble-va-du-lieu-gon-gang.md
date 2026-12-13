---
id: "gda-rprog--22"
title: "Khung dữ liệu, tibble và dữ liệu gọn gàng (tidy data)"
description: "Giải thích cấu trúc khung dữ liệu, so sánh data frame với tibble và tổ chức bảng theo nguyên tắc dữ liệu gọn gàng."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "tidy-data"]
objectives:
  - "Giải thích cấu trúc khung dữ liệu và các kiểu dữ liệu thường gặp trong cột."
  - "So sánh cách hiển thị và đặc điểm của data frame chuẩn với tibble."
  - "Nêu ba nguyên tắc của dữ liệu gọn gàng và lợi ích của chúng."
  - "Vận dụng nguyên tắc dữ liệu gọn gàng để đánh giá một bảng đơn giản."
prerequisites:
  - "Ôn tập Module 3: thuật ngữ và đề kiểm tra"
assessment: true
---

# Khung dữ liệu, tibble và dữ liệu gọn gàng (tidy data)

> [!SUMMARY] Tóm tắt nhanh
> Khung dữ liệu và tibble đưa dữ liệu về dạng bảng có cấu trúc để dễ đọc, kiểm tra và thao tác trong R. Nguyên tắc dữ liệu gọn gàng giúp mỗi biến, quan sát và giá trị có vị trí nhất quán.

## 1. Tổng quan

Trong phân tích, dữ liệu thường được lưu thành các cột và hàng. R cung cấp khung dữ liệu để biểu diễn dạng bảng quen thuộc như bảng tính hoặc bảng SQL. Từ nền tảng này, tibble của tidyverse giúp xem dữ liệu thuận tiện trong Console, còn nguyên tắc dữ liệu gọn gàng hướng dẫn cách sắp xếp nội dung trong bảng. Đây là bài mở đầu Module 4; các bài tiếp theo sẽ tập trung đọc tệp, kiểm tra, làm sạch và biến đổi dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích cấu trúc khung dữ liệu và các kiểu dữ liệu thường gặp trong cột.
- [ ] So sánh cách hiển thị và đặc điểm của data frame chuẩn với tibble.
- [ ] Nêu ba nguyên tắc của dữ liệu gọn gàng và lợi ích của chúng.
- [ ] Vận dụng nguyên tắc dữ liệu gọn gàng để đánh giá một bảng đơn giản.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Ôn tập Module 3: thuật ngữ và đề kiểm tra](../03-goi-r-tidyverse-va-pipe/05-on-tap-module-3.md). Hai ý hữu ích: trong R, một đối tượng có thể lưu dữ liệu để các hàm tiếp tục xử lý; pipe `%>%` hoặc `|>` giúp nối các bước thao tác. Bài này nhắc lại đủ khái niệm cần thiết, không đòi hỏi bạn phải nhớ cú pháp phức tạp.

## 4. Thử đoán trước

1. Nếu mỗi hàng là một khách hàng, thông tin tuổi của khách hàng nên nằm ở hàng hay cột?
2. Một bảng có cột số và cột văn bản có thể cùng là khung dữ liệu không?
3. Khi in bảng lớn ra Console, có lợi ích gì nếu chỉ hiện một phần?

## 5. Kiến thức cốt lõi

### 5.1. Khung dữ liệu biểu diễn bảng

**Data frame** (khung dữ liệu) là cấu trúc dạng bảng gồm các cột. Nó giống bảng tính hoặc bảng SQL: cột biểu diễn loại thông tin, hàng thường biểu diễn từng trường hợp được ghi nhận. Khung dữ liệu giúp tóm tắt dữ liệu thành định dạng dễ đọc, dễ sử dụng và là công cụ chính cho nhiều thao tác phân tích trong R.

Mỗi cột nên có tên có ý nghĩa. Cột không tên hoặc tên trùng, khó hiểu có thể làm việc tham chiếu và kiểm tra mã về sau trở nên rắc rối. Chẳng hạn, bảng đặc điểm kim cương có thể có các cột `carat`, `cut`, `color`, `clarity` và `depth`. Tên cột gợi rõ mỗi cột mô tả điều gì.

### 5.2. Các cột có thể chứa nhiều kiểu dữ liệu

Một khung dữ liệu có thể chứa các cột thuộc kiểu khác nhau. Cột số lưu đại lượng có thể tính toán; cột **factor** (yếu tố phân loại) lưu các mức phân loại; cột **character** (ký tự) lưu văn bản. Dữ liệu ngày tháng, dấu thời gian (timestamps) và vectơ logic TRUE/FALSE cũng thường xuất hiện.

Một ràng buộc quan trọng là các cột phải có cùng số phần tử. Mỗi hàng cần có một vị trí tương ứng trong từng cột. Nếu một giá trị chưa được ghi nhận, vị trí đó vẫn tồn tại dưới dạng thiếu, thường được biểu diễn bằng `NA` trong R. Thiếu dữ liệu không làm cột ngắn đi.

### 5.3. Tibble giúp làm việc trong R

**Tibble** (khung dữ liệu tinh giản) là một dạng khung dữ liệu được dùng rộng rãi trong tidyverse. Tibble giữ nguyên kiểu dữ liệu đầu vào: chuỗi không tự chuyển thành factor và tên biến không tự bị đổi. Nó cũng không tạo tên hàng mặc định như một số cách hiển thị bảng tính.

Khi in một tibble, R thường chỉ hiển thị tối đa 10 hàng đầu và các cột vừa với chiều rộng màn hình. Dữ liệu vẫn đầy đủ trong bộ nhớ; phần hiển thị gọn giúp Console không bị tràn bởi bảng lớn. Tibble có quy tắc chặt chẽ hơn về một số chuyển đổi, nên đôi khi bạn cần chủ động chuyển kiểu dữ liệu theo mục đích.

### 5.4. So sánh data frame chuẩn và tibble

| Đặc điểm | Data frame chuẩn | Tibble |
|---|---|---|
| Cấu trúc | Bảng cột, mỗi cột cùng số phần tử | Bảng cột, mỗi cột cùng số phần tử |
| Kiểu dữ liệu đầu vào | Một số thao tác hoặc cách tạo có thể tự chuyển đổi tùy phiên bản/cách gọi | Giữ kiểu đầu vào, không tự đổi chuỗi thành factor |
| Tên biến | Một số hàm có thể tự sửa tên không hợp lệ | Không tự sửa tên biến |
| Tên hàng | Có thể có tên hàng | Không tạo tên hàng mặc định |
| In ra Console | Data frame cơ bản thường in nhiều hoặc toàn bộ dòng | Tối đa 10 dòng đầu và các cột vừa màn hình |
| Khi nào tiện | Đối tượng cơ bản, tương thích với hàm base R | Xem bảng lớn gọn hơn và làm việc trong tidyverse |

Lưu ý rằng việc chuyển đổi kiểu không phải hành vi cố định của mọi data frame trong mọi phiên bản R. Cách tạo và hàm sử dụng quyết định việc chuyển đổi; tibble đặt trọng tâm vào việc giữ nguyên đầu vào và hiển thị gọn.

### 5.5. Dữ liệu gọn gàng có ba nguyên tắc

**Tidy data** (dữ liệu gọn gàng) là cách tổ chức dữ liệu nhất quán để mỗi thành phần có vị trí rõ ràng:

- Mỗi biến được tổ chức thành một cột.
- Mỗi quan sát được tổ chức thành một hàng.
- Mỗi giá trị nằm trong một ô riêng.

**Variable** (biến) là đặc điểm được đo hoặc ghi nhận, ví dụ màu sắc hoặc khối lượng. **Observation** (quan sát) là một đơn vị được ghi nhận, như một viên kim cương hoặc một lần đo. Khi mỗi hàng là một quan sát và mỗi cột là một biến, việc đọc, kiểm tra và đưa dữ liệu vào hàm thường dễ hơn.

### 5.6. Chuỗi từ dữ liệu đến thao tác

Khung dữ liệu hay tibble cung cấp cấu trúc để thao tác trên dữ liệu; chúng không tự đảm bảo rằng dữ liệu đã sạch hoặc câu hỏi phân tích đã đúng.

```mermaid
flowchart LR
    A["Dữ liệu"] --> B["Khung dữ liệu hoặc tibble"] --> C["Thao tác phân tích"]
```

## 6. Giải thích chi tiết

Khung dữ liệu là nền tảng vì nhiều hàm R kỳ vọng dữ liệu có cột được định nghĩa rõ ràng. Tên dễ hiểu cho phép bạn và người khác biết cột nào cần dùng, đồng thời làm mã dễ kiểm tra hơn. Cấu trúc nhất quán cũng giúp chia sẻ dữ liệu và tái tạo phân tích: người khác có thể lần theo hàng, cột và kiểu dữ liệu thay vì đoán ý nghĩa của từng ô.

Tibble cải thiện trải nghiệm khi xem dữ liệu lớn. Giới hạn phần in ra không xóa các dòng còn lại; nó chỉ điều chỉnh cách trình bày trên màn hình. Khi cần nhìn sâu hơn, có thể dùng các hàm xem trước hoặc chọn cột ở những bài sau. Điều quan trọng là phân biệt số dòng đang được in với số dòng thật trong đối tượng.

> [!TIP] Kiểm tra cấu trúc
> Khi nhận một bảng, hãy xem tên cột, kiểu của từng cột, số hàng và vị trí thiếu trước khi bắt đầu phân tích. Đây là bước định hướng, chưa thay thế việc làm sạch.

Nguyên tắc tidy data giúp giảm sự mơ hồ. Nếu một biến bị tách thành nhiều cột, hoặc một ô chứa nhiều giá trị, các phép lọc và tóm tắt có thể trở nên khó viết. Tổ chức gọn gàng thường làm thao tác nhất quán hơn, nhưng không đồng nghĩa dữ liệu đã chính xác: giá trị sai, trùng lặp hoặc thiếu vẫn cần được xử lý riêng.

> [!WARNING] Hiển thị không phải dữ liệu
> Tibble chỉ in một phần bảng khi bảng dài. Đừng kết luận rằng các dòng sau không tồn tại chỉ vì chúng không xuất hiện trong Console.

> [!NOTE] Tên cột có ý nghĩa
> Ưu tiên tên ngắn, mô tả đúng nội dung và dùng nhất quán. Tên trống khiến việc chọn cột và đọc mã kém rõ ràng.

## 7. Ví dụ minh họa

Giả sử nhóm nghiên cứu ghi nhận ba viên kim cương. Mỗi hàng là một viên; các cột mô tả đặc điểm:

| carat | cut | color | clarity | depth |
|---:|---|---|---|---:|
| 0.50 | Ideal | E | VS1 | 61.5 |
| 0.72 | Good | H | SI1 | 63.0 |
| 0.61 | Very Good | G | VS2 | 60.8 |

Các giá trị trên chỉ là ví dụ giả định để minh họa cách tổ chức, không phải số liệu của một bộ dữ liệu thực tế.

**Bước 1: Xác định quan sát.** Mỗi hàng mô tả một viên kim cương, nên hàng là quan sát.

**Bước 2: Xác định biến.** `carat`, `cut`, `color`, `clarity` và `depth` là các biến; mỗi biến có cột riêng. Cột số và cột phân loại có thể cùng nằm trong một bảng.

**Bước 3: Kiểm tra số phần tử.** Bảng có ba hàng dữ liệu. Mỗi cột có ba vị trí. Nếu chưa biết độ sâu của viên thứ hai, ô `depth` ở hàng đó sẽ để thiếu, nhưng cột vẫn có ba vị trí.

**Bước 4: Chọn cách xem.** Nếu lưu thành tibble, Console sẽ trình bày gọn; khi bảng có nhiều dòng, vẫn có thể xem thêm bằng công cụ phù hợp. Dạng bảng này đáp ứng nguyên tắc tidy data vì mỗi biến là cột, mỗi viên là hàng, mỗi giá trị có ô riêng.

## 8. Thực hành

Giả sử bạn lập bảng theo dõi các chuyến đi với các cột `trip_id`, `date`, `distance_km`, `mode` và `on_time`. Mỗi hàng là một chuyến đi. Hãy tự trả lời:

- [ ] Nêu đơn vị quan sát của bảng.
- [ ] Chỉ ra hai biến dạng số và hai biến có thể là phân loại hoặc logic.
- [ ] Nếu một chuyến chưa ghi `distance_km`, giải thích vì sao cột vẫn cần đủ số vị trí.
- [ ] Nêu một lợi ích khi bảng được lưu và xem dưới dạng tibble.
- [ ] Đánh giá bảng có gọn gàng không nếu mỗi hàng là chuyến đi, mỗi biến là cột và mỗi giá trị ở ô riêng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đơn vị quan sát là một chuyến đi. `trip_id` và `distance_km` có thể được lưu dạng ký tự/mã và số; `mode` là phân loại, còn `on_time` có thể là logic TRUE/FALSE. Ô khoảng cách chưa ghi nhận là giá trị thiếu, nhưng vị trí của chuyến đó vẫn thuộc cột. Tibble in gọn khi bảng lớn và giữ kiểu đầu vào. Theo mô tả, bảng đáp ứng ba nguyên tắc tidy data.

</details>

## 9. Những lỗi thường gặp

- **Nhầm số dòng được in với số dòng dữ liệu** — tibble có thể chỉ hiển thị tối đa 10 dòng đầu; dữ liệu còn lại vẫn nằm trong đối tượng.
- **Nhầm khung dữ liệu với bảng chỉ có một kiểu dữ liệu** — mỗi cột có kiểu phù hợp riêng, còn các cột cùng tạo thành bảng.
- **Nhầm ô thiếu với việc cột có ít phần tử** — ô thiếu vẫn chiếm vị trí ở hàng đó; mọi cột phải cùng số phần tử.
- **Nhầm dữ liệu gọn gàng với dữ liệu đã sạch hoàn toàn** — tidy mô tả cách tổ chức; nó không tự phát hiện giá trị sai hay bản ghi trùng.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích khung dữ liệu bằng cách liên hệ với bảng tính mà bạn từng dùng.
2. Bạn sẽ mô tả điểm khác nhau quan trọng nhất giữa data frame chuẩn và tibble thế nào?
3. Hãy viết lại ba nguyên tắc của tidy data bằng ví dụ về một bảng bạn quen thuộc.
4. Vì sao một bảng có cấu trúc nhất quán giúp người khác tái tạo phân tích?

## 11. Câu hỏi ôn tập

### Câu 1

Trong một bảng ghi nhận từng chuyến đi, cấu trúc nào phù hợp nhất với nguyên tắc tidy data?

A. Mỗi hàng là một chuyến đi, mỗi cột là một biến  
B. Mỗi cột là một chuyến đi, mỗi hàng là một biến  
C. Mỗi hàng chứa nhiều chuyến đi trong một ô  
D. Tên cột để trống để tiết kiệm chỗ  

**Đáp án:** A. **Giải thích:** Mỗi quan sát nên là một hàng và mỗi biến là một cột; B đảo ngược hai vai trò, C gộp nhiều quan sát trong một ô, D làm mất thông tin nhận diện cột.

### Câu 2

Một tibble có nhiều hơn 10 hàng nhưng Console chỉ hiện 10 hàng đầu. Điều gì đúng?

A. Các hàng sau đã bị xóa  
B. Tibble chỉ lưu tối đa 10 hàng  
C. Đây là cách hiển thị gọn; các hàng khác vẫn có thể còn trong đối tượng  
D. R đã tự chuyển các hàng sau thành factor  

**Đáp án:** C. **Giải thích:** Giới hạn là ở phần in mặc định, không phải số hàng được lưu; A và B nhầm hiển thị với dữ liệu, D không liên quan.

### Câu 3

Phát biểu nào mô tả đúng khung dữ liệu?

A. Một tập hợp cột có thể chứa kiểu dữ liệu khác nhau theo từng cột  
B. Một cấu trúc chỉ lưu số  
C. Một biểu đồ có trục ngang và trục dọc  
D. Một danh sách mà mọi cột được phép dài tùy ý  

**Đáp án:** A. **Giải thích:** Khung dữ liệu là bảng các cột có cùng số phần tử; các cột có thể có kiểu khác nhau. B giới hạn sai, C là biểu đồ, D vi phạm số phần tử bằng nhau.

### Câu 4

Chọn các phát biểu đúng về tibble (chọn nhiều).

A. Không tự đổi chuỗi thành factor  
B. Mặc định luôn in toàn bộ dòng ra Console  
C. Không tự sửa tên biến  
D. Tạo số hàng làm tên hàng mặc định  

**Đáp án:** A, C. **Giải thích:** Tibble giữ kiểu và tên đầu vào, đồng thời in gọn. B trái với cách hiển thị thường gặp; D không đúng vì tibble không tạo tên hàng mặc định.

### Câu 5

Mỗi cột trong khung dữ liệu phải có cùng số phần tử, kể cả khi một số giá trị bị thiếu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Giá trị thiếu vẫn chiếm vị trí tương ứng với hàng, nên độ dài các cột vẫn bằng nhau.

### Câu 6

Một bảng có hàng là từng khách hàng, nhưng cột `measurements` chứa cả chiều cao và cân nặng chung trong một ô. Bảng đã gọn gàng chưa? Nêu lý do.

**Đáp án:** Chưa. Chiều cao và cân nặng là hai biến khác nhau nên cần có cột riêng; mỗi ô nên biểu diễn một giá trị của một biến cho một khách hàng.

### Câu 7

Vì sao tên cột rõ ràng và cấu trúc nhất quán có ích khi phân tích bằng R?

A. Chúng khiến mọi giá trị thiếu tự biến mất  
B. Chúng giúp định nghĩa cột, kiểm tra mã, chia sẻ và tái tạo phân tích  
C. Chúng đảm bảo kết quả phân tích luôn chính xác  
D. Chúng làm mọi cột có cùng kiểu dữ liệu  

**Đáp án:** B. **Giải thích:** Tên và cấu trúc rõ giúp người đọc hiểu, kiểm tra và lặp lại thao tác. Chúng không tự xử lý thiếu, không bảo đảm kết luận đúng và cũng không buộc mọi cột cùng kiểu.

## 12. Tóm tắt kiến thức

- Khung dữ liệu là bảng gồm các cột có tên; các cột cùng số phần tử và có thể mang kiểu khác nhau.
- Tibble là dạng khung dữ liệu tinh giản, giữ kiểu và tên đầu vào, không tạo tên hàng mặc định, đồng thời in gọn.
- Phần tibble hiển thị trong Console không nhất thiết là toàn bộ dữ liệu.
- Tidy data đặt biến ở cột, quan sát ở hàng và mỗi giá trị trong một ô.
- Cấu trúc rõ ràng giúp kiểm tra mã, chia sẻ, tái tạo và thao tác hiệu quả hơn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Khám phá khung dữ liệu và đọc tệp bằng readr, readxl](./02-kham-pha-khung-du-lieu-va-doc-tep-voi-readr.md) để học cách xem cấu trúc dữ liệu và đưa tệp vào R.
