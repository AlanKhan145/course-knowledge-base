---
id: "gda-rprog--33"
title: "Lỗi thường gặp khi vẽ ggplot2 và cách tra cứu trợ giúp"
description: "Nhận diện lỗi cú pháp thường gặp trong ggplot2, sửa biểu đồ và tra cứu trợ giúp phù hợp."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "ggplot2"]
objectives:
  - "Liệt kê các lỗi cú pháp phổ biến khi tạo biểu đồ bằng ggplot2."
  - "Phân biệt cách nối lớp ggplot2 bằng dấu cộng với pipe trong quy trình xử lý dữ liệu."
  - "Vận dụng quy trình kiểm tra lỗi về tên hàm, biến, dấu ngoặc và dấu cộng."
  - "Tra cứu trợ giúp tích hợp, tài liệu trực tuyến và cộng đồng R."
prerequisites:
  - "Các thành phần của ggplot2 và biểu đồ đầu tiên"
assessment: true
---

# Lỗi thường gặp khi vẽ ggplot2 và cách tra cứu trợ giúp

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn lần theo lỗi khiến biểu đồ ggplot2 không chạy hoặc không như mong đợi. Biết cách đọc thông báo lỗi và tra cứu đúng chỗ giúp bạn sửa mã có căn cứ thay vì thử ngẫu nhiên.

## 1. Tổng quan

Một biểu đồ ggplot2 được tạo bằng cách kết hợp dữ liệu, ánh xạ biến vào thuộc tính thẩm mỹ và một hay nhiều lớp hình học. Chỉ cần sai một chữ hoa, thiếu dấu ngoặc hoặc đặt dấu cộng sai vị trí, R có thể dừng trước khi vẽ. Bài này nằm sau phần giới thiệu các thành phần ggplot2 và tập trung vào cách phát hiện, sửa lỗi thường gặp. Bạn cũng sẽ học cách dùng trợ giúp trong R và tìm hỗ trợ từ tài liệu, diễn đàn khi lỗi chưa rõ.

## 2. Mục tiêu học tập

- [ ] Liệt kê các lỗi cú pháp phổ biến khi tạo biểu đồ bằng ggplot2.
- [ ] Phân biệt cách nối lớp ggplot2 bằng dấu cộng với pipe trong quy trình xử lý dữ liệu.
- [ ] Vận dụng quy trình kiểm tra lỗi về tên hàm, biến, dấu ngoặc và dấu cộng.
- [ ] Tra cứu trợ giúp tích hợp, tài liệu trực tuyến và cộng đồng R.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết cấu trúc cơ bản của ggplot2 trong [Các thành phần của ggplot2 và biểu đồ đầu tiên](./02-thanh-phan-cua-ggplot2-va-bieu-do-dau-tien.md): chỉ định dữ liệu trong `ggplot()`, ánh xạ biến bằng `aes()` và thêm lớp như `geom_point()`. Hãy nhớ rằng tên cột phải khớp chính xác với dữ liệu, còn dấu ngoặc bao quanh các đối số. Các lớp của biểu đồ ggplot2 được nối bằng dấu cộng `+`.

## 4. Thử đoán trước

1. Nếu R báo không tìm thấy hàm `Glimpse()`, bạn sẽ kiểm tra điều gì trước?
2. Trong mã ggplot2 nhiều dòng, dấu `+` nên ở cuối dòng nào?
3. Khi chưa biết `geom_point()` nhận đối số nào, bạn có thể tra cứu ngay trong R bằng cách nào?

## 5. Kiến thức cốt lõi

### 5.1. Đọc lỗi theo từng lớp

**Cú pháp** (syntax) là quy tắc viết mã mà R có thể phân tích. Một dòng mã có thể chứa tên hàm sai, tên biến không tồn tại hoặc dấu ngoặc chưa khép kín. Hãy xem thông báo lỗi như manh mối: lỗi xuất hiện ở đâu, tên nào bị nhắc tới và R đã đọc được đến phần nào. Vị trí được báo đôi khi nằm sau chỗ sai thật sự, nhất là khi thiếu dấu đóng.

**Aesthetic** (thuộc tính thẩm mỹ) là cách dữ liệu được ánh xạ vào đặc điểm nhìn thấy như trục x, trục y, màu hay hình dạng. Trong bài này, điều cần kiểm tra là tên biến viết trong `aes()` có đúng tên cột trong dữ liệu hay không. Ví dụ, `flipper_length_mm` khác với `flipper_length`.

### 5.2. Bốn cặp sai và đúng cần nhớ

| Tình huống | Cách sai | Cách đúng | Vì sao |
|---|---|---|---|
| Sai chữ hoa/thường | `Glimpse(penguins)` | `glimpse(penguins)` | R phân biệt chữ hoa và chữ thường; tên hàm phải khớp. |
| Thiếu ngoặc đóng | `geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g)` | Thêm một `)` ở cuối để đóng `geom_point()` | Một ngoặc đóng còn thiếu. |
| Đặt dấu cộng đầu dòng | `ggplot(data = penguins)` rồi dòng sau bắt đầu `+ geom_point(...)` | Đặt `+` cuối dòng `ggplot(...)` | Dấu cộng nối biểu thức ggplot2 với lớp tiếp theo. |
| Dùng pipe để thêm lớp | `ggplot(data = penguins) %>% geom_point(...)` | `ggplot(data = penguins) + geom_point(...)` | Pipe dùng trong quy trình truyền dữ liệu; lớp biểu đồ dùng `+`. |

### 5.3. Vị trí dấu cộng trong biểu đồ

Khi viết biểu đồ trên nhiều dòng, đặt dấu `+` ở cuối dòng của thành phần trước. Cách này giúp R hiểu biểu thức chưa kết thúc và lớp tiếp theo thuộc cùng biểu đồ.

```r
ggplot(data = penguins) +
  geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g))
```

Không đặt dấu cộng ở đầu dòng mới sau khi biểu thức trước đã kết thúc. Nếu muốn dùng pipe để chuẩn bị dữ liệu, hãy hoàn thành bước xử lý dữ liệu trước; sau đó xây dựng biểu đồ bằng cú pháp ggplot2.

### 5.4. Trợ giúp và cộng đồng

**Trợ giúp tích hợp** (built-in help) mở được bằng dấu hỏi trước tên hàm. Chẳng hạn, nhập `?geom_point` để xem mô tả, đối số và ví dụ của hàm. Có thể tra cứu `?geom_bar` theo cách tương tự. Tài liệu trực tuyến gồm RDocumentation và tài liệu ggplot2 trên trang tidyverse. Nếu vẫn mắc, bạn có thể tìm trong RStudio Community, Stack Overflow hoặc hashtag `#rstats`; khi hỏi, hãy cung cấp đoạn mã tối thiểu, thông báo lỗi và cấu trúc dữ liệu liên quan.

## 6. Giải thích chi tiết

### Kiểm tra từ ngoài vào trong

Một cách sửa lỗi hiệu quả là kiểm tra theo thứ tự. Trước hết, xác nhận đúng đối tượng dữ liệu và đúng tên hàm. Sau đó kiểm tra biến trong `aes()` có tồn tại trong dữ liệu không. Tiếp theo, đếm các dấu ngoặc mở và đóng, rồi xem vị trí dấu cộng giữa các lớp. Cách kiểm tra có thứ tự giảm khả năng thay đổi nhiều thứ cùng lúc và khó biết điều gì đã sửa được lỗi.

Ví dụ, `Glimpse(penguins)` gây lỗi dù tên gần giống hàm cần dùng: sửa chữ hoa thành chữ thường để thành `glimpse(penguins)`. Với ggplot2, tên `geom_point` đúng, còn `Geom_Point` sai vì cách viết hoa/thường khác. Tương tự, cột `body_mass_g` không thể được thay bằng `body_mass` nếu dữ liệu không có cột đó.

> [!TIP] Sửa từng bước
> Sau mỗi lần sửa một lỗi, chạy lại biểu thức để xem thông báo thay đổi ra sao. Nếu sửa đồng thời dấu ngoặc, tên hàm và tên cột, bạn sẽ khó xác định nguyên nhân nào giải quyết vấn đề.

### Dấu ngoặc, dấu nháy và biểu thức chưa hoàn tất

Mỗi dấu ngoặc mở `(` cần dấu đóng `)` tương ứng. Dấu nháy đơn hoặc kép cũng cần được đóng đúng loại. Khi viết biểu đồ, các hàm thường lồng nhau: `ggplot()` nhận dữ liệu, `geom_point()` nhận `mapping`, và `aes()` chứa các ánh xạ. Vì thế một lời gọi hoàn chỉnh có thể cần nhiều dấu đóng liên tiếp. Hãy kiểm tra từ hàm trong cùng ra ngoài cùng.

Nếu biểu thức chưa khép kín, R có thể chờ bạn nhập tiếp hoặc báo lỗi ở dòng sau. Đừng kết luận ngay dòng được báo là nơi phát sinh lỗi. Hãy xem lại vài dòng phía trên, nhất là nơi bắt đầu hàm hoặc mở chuỗi ký tự. Nếu bạn đang làm việc trong RStudio, tô vùng mã nhỏ cần chạy cũng giúp khoanh phạm vi vấn đề.

> [!WARNING] Phân biệt dấu nối
> `+` là toán tử nối các thành phần của biểu đồ ggplot2. `%>%` là pipe thường dùng để chuyển kết quả giữa các bước xử lý dữ liệu. Thay pipe vào vị trí nối lớp sẽ không xây dựng biểu đồ theo cú pháp ggplot2.

### Tra cứu có mục tiêu

Khi tra `?geom_point`, hãy tìm phần mô tả hàm, đối số và ví dụ. So sánh tên đối số trong ví dụ với mã của bạn; không cần hiểu mọi mục trong trang trợ giúp ngay từ đầu. Nếu chưa chắc một biến có tên gì, hãy kiểm tra tên cột của dữ liệu trong RStudio thay vì đoán. Tài liệu ggplot2 trên trang tidyverse giúp tra cứu cách hoạt động của hàm; RDocumentation là một nguồn tra cứu trực tuyến khác.

Khi đăng câu hỏi lên cộng đồng, hãy bỏ các phần dữ liệu riêng tư hoặc không liên quan. Giữ lại đoạn mã ngắn nhất vẫn tái hiện lỗi, nêu thông báo lỗi nguyên văn và cho biết hàm nào bạn đã tra. Người khác có thể hỗ trợ nhanh hơn khi biết bạn mong đợi điều gì và thực tế xảy ra điều gì. Hashtag `#rstats` cũng là một cách nhận diện trao đổi về R trên Twitter.

## 7. Ví dụ minh họa

Giả sử bạn muốn vẽ mối quan hệ giữa chiều dài vây và khối lượng cơ thể trong dữ liệu `penguins`, nhưng mã ban đầu không chạy:

```r
ggplot(data = penguins)
+ geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g
```

Sửa từng bước:

1. **Đóng lời gọi hàm.** Trong `aes(...)` có dấu mở nhưng chưa có dấu đóng. Thêm dấu đóng cho `aes()` và `geom_point()`.
2. **Đặt dấu cộng đúng chỗ.** Chuyển `+` lên cuối dòng `ggplot(data = penguins)`.
3. **Kiểm tra tên cột.** `flipper_length_mm` và `body_mass_g` là tên cột của bộ dữ liệu penguins.
4. **Chạy lại mã hoàn chỉnh.**

```r
ggplot(data = penguins) +
  geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g))
```

Mã này dùng dấu cộng để thêm lớp điểm vào biểu đồ nền. Nếu R báo không tìm thấy `ggplot()` hoặc `geom_point()`, hãy kiểm tra ggplot2 đã được nạp trong phiên làm việc chưa. Nếu báo không tìm thấy cột, kiểm tra tên cột trong dữ liệu. Không nên thay đổi loại biểu đồ trước khi xác định lỗi thuộc cú pháp, tên hàm hay dữ liệu.

## 8. Thực hành

Bạn nhận được đoạn mã sau và muốn vẽ điểm từ `penguins`. Hãy tự sửa nó, sau đó tra cứu trợ giúp của lớp điểm.

```r
ggplot(data = penguins)
%>% Geom_Point(mapping = aes(x = flipper_length_mm, y = body_mass_g)
```

Checklist:

- [ ] Đặt dấu nối lớp ggplot2 ở cuối dòng phù hợp.
- [ ] Sửa cách viết hoa/thường của tên hàm hình học.
- [ ] Kiểm tra và đóng mọi dấu ngoặc.
- [ ] Mở trợ giúp tích hợp của `geom_point()`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đổi `%>%` thành `+`, viết `Geom_Point` thành `geom_point`, và thêm dấu ngoặc đóng còn thiếu:

```r
ggplot(data = penguins) +
  geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g))
```

Để đọc trợ giúp, nhập `?geom_point` trong bảng điều khiển R. Dấu cộng nối lớp hình học với biểu đồ; chữ thường trong tên hàm phải khớp chính xác; hai lời gọi `aes()` và `geom_point()` đều được đóng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm lỗi cú pháp với lỗi dữ liệu** — Cú pháp là cách viết biểu thức; lỗi dữ liệu thường liên quan đến tên cột hoặc đối tượng không có mặt. Xác nhận lỗi đang nhắc tên nào.
- **Nhầm `+` với `%>%`** — Pipe truyền dữ liệu qua các bước xử lý; dấu cộng nối lớp trong ggplot2.
- **Nhầm chữ hoa/thường là không quan trọng** — R phân biệt chúng, nên `glimpse()` và `Glimpse()` là hai tên khác nhau.
- **Nhầm vị trí báo lỗi với nguyên nhân chắc chắn** — Dấu ngoặc thiếu ở dòng trước có thể khiến R báo lỗi khi đọc dòng sau; kiểm tra biểu thức từ chỗ mở gần nhất.

## 10. Giải thích bằng lời của bạn

Hãy viết câu trả lời ngắn vào ghi chú cá nhân:

1. Vì sao `Glimpse(penguins)` có thể không chạy dù trông gần giống tên hàm đúng?
2. Dấu cộng làm nhiệm vụ gì khi bạn tạo biểu đồ ggplot2 nhiều lớp?
3. Bạn sẽ kiểm tra những gì khi R báo không tìm thấy biến dùng trong `aes()`?
4. Nếu `?geom_point` chưa giải quyết được vấn đề, bạn sẽ chuẩn bị thông tin nào để hỏi cộng đồng?

## 11. Câu hỏi ôn tập

### Câu 1

R phân biệt chữ hoa và chữ thường. Tên nào dưới đây viết đúng để gọi hàm xem nhanh cấu trúc dữ liệu?

A. `Glimpse(penguins)`  
B. `glimpse(penguins)`  
C. `GLIMPSE(penguins)`  
D. `glimpse(Penguins)`  

**Đáp án:** B. **Giải thích:** Tên hàm là `glimpse` viết thường và đối tượng ví dụ là `penguins`; các cách còn lại làm thay đổi chữ hoa/thường.

### Câu 2

Trong biểu thức ggplot2 nhiều dòng, dấu nào nối biểu đồ với lớp `geom_point()`?

A. `+`  
B. `%>%`  
C. `=`  
D. `::`  

**Đáp án:** A. **Giải thích:** Dấu cộng nối các thành phần của biểu đồ ggplot2; pipe không thay thế dấu cộng ở vị trí này.

### Câu 3

Bạn muốn xem trợ giúp tích hợp về `geom_bar()`. Cú pháp nào phù hợp?

A. `help geom_bar`  
B. `geom_bar?`  
C. `?geom_bar`  
D. `??(geom_bar)`  

**Đáp án:** C. **Giải thích:** Dấu hỏi đứng trước tên hàm là cú pháp tra cứu trợ giúp tích hợp được dùng trong bài.

### Câu 4

Cách nào sau đây nối lớp điểm vào biểu đồ đúng cú pháp?

A. `ggplot(data = penguins) %>% geom_point(...)`  
B. `ggplot(data = penguins)` rồi xuống dòng mới bắt đầu bằng `+ geom_point(...)`  
C. `ggplot(data = penguins) + geom_point(...)`  
D. `ggplot(data = penguins) = geom_point(...)`  

**Đáp án:** C. **Giải thích:** Dấu cộng được đặt ở cuối biểu thức trước để nối lớp. Pipe và dấu bằng không dùng để nối lớp, còn đặt dấu cộng đầu dòng như ví dụ không phải cách viết được hướng dẫn ở đây.

### Câu 5

Chọn nhiều: Khi biểu đồ không chạy, những việc nào nên kiểm tra?

A. Tên hàm có đúng chữ hoa/thường không  
B. Dấu ngoặc và dấu nháy đã đóng đủ chưa  
C. Tên biến trong `aes()` có khớp tên cột không  
D. Thay mọi dấu cộng bằng pipe  

**Đáp án:** A, B, C. **Giải thích:** Tên hàm, dấu đóng và tên biến đều có thể gây lỗi. Thay dấu cộng bằng pipe không sửa được lỗi nối lớp ggplot2.

### Câu 6

Đúng hay sai: Có thể đặt `%>%` giữa `ggplot()` và `geom_point()` để nối lớp điểm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lớp của biểu đồ ggplot2 được nối bằng dấu cộng; pipe dành cho việc truyền kết quả giữa các bước xử lý dữ liệu.

### Câu 7

Bạn đã sửa tên hàm nhưng R vẫn báo lỗi ở một dòng sau. Hãy nêu cách kiểm tra tiếp theo và một nơi có thể tra cứu hoặc hỏi hỗ trợ.

**Đáp án:** Tôi sẽ kiểm tra các dấu ngoặc và dấu nháy đã mở/đóng đầy đủ chưa, rồi xác nhận tên biến trong `aes()` khớp với cột dữ liệu. Tôi có thể tra `?geom_point`, đọc tài liệu ggplot2 trên trang tidyverse, hoặc hỏi RStudio Community hay Stack Overflow kèm mã tối thiểu và thông báo lỗi.

## 12. Tóm tắt kiến thức

- R phân biệt chữ hoa và chữ thường trong tên hàm, đối tượng và cột dữ liệu.
- Kiểm tra dấu ngoặc, dấu nháy và tên biến khi mã ggplot2 không chạy.
- Đặt dấu cộng ở cuối dòng thành phần trước để nối lớp; không dùng pipe thay dấu cộng.
- Dùng `?tên_hàm` để mở trợ giúp tích hợp, chẳng hạn `?geom_bar`.
- Có thể tìm tài liệu tại RDocumentation, trang ggplot2 của tidyverse và cộng đồng RStudio Community, Stack Overflow, `#rstats`.

### Danh sách kiểm tra khi biểu đồ không hiện

- [ ] Đúng tên dữ liệu, hàm và cột chưa?
- [ ] Chữ hoa/thường đã khớp chưa?
- [ ] Ngoặc và nháy đã đóng đầy đủ chưa?
- [ ] Dấu cộng nối lớp có ở cuối dòng trước không?
- [ ] Đã đọc thông báo lỗi và tra trợ giúp hàm liên quan chưa?

## 13. Tài liệu tham khảo

1. Ghi chú học của khóa Google Data Analytics Certificate — Khóa 7: Data Analysis with R Programming.
2. [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics).

## 14. Bài học tiếp theo

Tiếp tục với [Aesthetic: màu sắc, hình dạng, kích thước và độ trong suốt](./04-aesthetic-mau-hinh-dang-kich-thuoc-do-trong-suot.md) để học cách ánh xạ dữ liệu vào những đặc điểm trực quan của biểu đồ.
