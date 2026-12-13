---
id: "gda-rprog--09"
title: "Biến, quy tắc đặt tên và kiểu dữ liệu"
description: "Giải thích cách lưu giá trị bằng biến, đặt tên dễ đọc và nhận biết các kiểu dữ liệu phổ biến trong R."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bien-r", "kieu-du-lieu"]
objectives:
  - "Giải thích biến và toán tử gán trong R."
  - "Phân biệt tên biến hợp lệ và không hợp lệ theo quy tắc cơ bản."
  - "Nhận diện character, numeric, logical, date và datetime."
  - "Vận dụng tên biến và kiểu dữ liệu phù hợp trong một ví dụ R."
prerequisites:
  - "Hàm, đối số và bình luận trong R"
assessment: true
---

# Biến, quy tắc đặt tên và kiểu dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Biến lưu một giá trị để ta có thể gọi lại và dùng trong các phép tính hoặc bước phân tích. Đặt tên rõ ràng và hiểu kiểu dữ liệu giúp mã R dễ đọc, đồng thời tránh thao tác sai với văn bản, số, logic hay ngày giờ.

## 1. Tổng quan

Khi phân tích dữ liệu, ta thường cần giữ lại một giá trị để dùng nhiều lần, chẳng hạn tên một nhóm hoặc một ngưỡng cần kiểm tra. Trong R, giá trị được gán cho một tên và tên đó trở thành cách tham chiếu tới giá trị. Tên có quy tắc riêng, còn dữ liệu có kiểu riêng; hai điều này ảnh hưởng đến việc viết và đọc mã. Bài này nối tiếp bài [Hàm, đối số và bình luận trong R](./01-ham-doi-so-va-binh-luan-trong-r.md), trước khi chuyển sang các cấu trúc chứa nhiều giá trị ở bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích biến và toán tử gán trong R.
- [ ] Phân biệt tên biến hợp lệ và không hợp lệ theo quy tắc cơ bản.
- [ ] Nhận diện character, numeric, logical, date và datetime.
- [ ] Vận dụng tên biến và kiểu dữ liệu phù hợp trong một ví dụ R.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ cách gọi hàm, truyền đối số và dùng bình luận từ bài [Hàm, đối số và bình luận trong R](./01-ham-doi-so-va-binh-luan-trong-r.md). Hàm nhận đầu vào và thực hiện một thao tác; biến giúp đặt tên cho giá trị đầu vào hoặc kết quả để dùng lại. Nếu phần này còn mới, ví dụ trong bài sẽ nhắc lại đủ những thao tác cần thiết.

## 4. Thử đoán trước

1. Trong dòng `count <- 12`, dấu `<-` đang làm gì?
2. `Sales` và `sales` có phải cùng một tên trong R không?
3. Kiểu nào phù hợp để lưu trạng thái `TRUE` hoặc `FALSE`?

## 5. Kiến thức cốt lõi

### 5.1. Biến là tên gắn với giá trị

**Variable** (biến) đại diện cho một giá trị được lưu để có thể tái sử dụng. Trong R, biến cũng được gọi là **object** (đối tượng). Ví dụ, khi gán một chuỗi cho `first_variable`, ta có thể dùng tên đó thay vì gõ lại nội dung chuỗi ở mọi chỗ.

```r
first_variable <- "This is my variable"
first_variable
```

Gõ tên biến trong Console rồi nhấn Enter sẽ yêu cầu R hiển thị giá trị hiện đang được gắn với tên đó. Biến không phải chiếc hộp theo nghĩa vật lý; có thể hiểu đơn giản đó là một nhãn để tham chiếu tới một đối tượng trong môi trường R.

### 5.2. Quy tắc và phong cách đặt tên

Tên theo quy tắc cơ bản của khóa học bắt đầu bằng chữ cái, sau đó có thể chứa chữ cái, số và dấu gạch dưới. Tên không được bắt đầu bằng số. Tên phân biệt chữ hoa với chữ thường, vì vậy `Sales` và `sales` là hai tên khác nhau. Khóa học khuyến nghị dùng chữ thường để tên nhất quán.

| Tên | Hợp lệ? | Lý do |
|---|---|---|
| `autos_5` | Có | Bắt đầu bằng chữ; có số và gạch dưới ở sau |
| `utility2` | Có | Bắt đầu bằng chữ; số đứng ở cuối |
| `total_plums` | Có | Chữ và gạch dưới |
| `5penguin` | Không | Bắt đầu bằng số |
| `3_sales` | Không | Bắt đầu bằng số |
| `_red_1` | Không | Bắt đầu bằng dấu gạch dưới |
| `21_alpha` | Không | Bắt đầu bằng số |

R cho phép một số tên có dấu chấm, nhưng để thống nhất phong cách trong khóa học, nên ưu tiên chữ thường và dấu gạch dưới. Tên như `body_mass_g` gợi rõ đơn vị và nội dung hơn một tên ngắn như `x`.

### 5.3. Gán và gọi lại giá trị

Toán tử `<-` gán giá trị ở bên phải cho tên ở bên trái. Cách đọc tự nhiên là “đặt giá trị này vào tên kia”. Ví dụ `first_variable <- "This is my variable"` tạo một đối tượng có tên `first_variable`. Ta có thể dùng nó trực tiếp hoặc truyền nó vào hàm sau này.

Gán không giống việc so sánh hai giá trị. Dấu `<-` cập nhật đối tượng; còn các toán tử so sánh được học riêng trong phần về toán tử. Khi một tên đã có giá trị, gán giá trị mới cho cùng tên sẽ thay nội dung hiện tại.

### 5.4. Các kiểu dữ liệu phổ biến

**Data type** (kiểu dữ liệu) mô tả loại giá trị mà một đối tượng chứa. Trong R thường gặp các kiểu sau:

| Kiểu | Tên R | Dùng cho | Ví dụ |
|---|---|---|---|
| Chuỗi ký tự | `character` | Văn bản, nhãn, mã dạng chữ | `"north"` |
| Số | `numeric` | Đại lượng có thể tính toán | `18.5` |
| Logic | `logical` | Giá trị đúng hoặc sai | `TRUE`, `FALSE` |
| Ngày | `Date` | Một ngày trên lịch | `as.Date("2026-12-13")` |
| Ngày giờ | `POSIXct` hoặc `POSIXlt` | Thời điểm có ngày và giờ | `as.POSIXct("2026-12-13 09:30:00")` |

Ngày và ngày giờ thường được gom chung khi nói về dữ liệu thời gian, nhưng chúng không hoàn toàn giống nhau: ngày chỉ biểu diễn ngày trên lịch, còn ngày giờ biểu diễn một thời điểm. Mỗi kiểu có công cụ và hàm phù hợp để xử lý. Ví dụ, cộng hai số có ý nghĩa số học; còn văn bản thường cần nối, tìm hoặc thay thế ký tự.

### 5.5. Kiểm tra kiểu của một giá trị

Có thể dùng `class()` để xem lớp mà R trình bày cho đối tượng, hoặc `typeof()` để xem kiểu lưu trữ bên trong. Chẳng hạn `class()` có thể cho biết một đối tượng ngày thuộc lớp `Date`. `typeof()` sẽ được tìm hiểu kỹ hơn ở bài [Vectơ, danh sách và cấu trúc dữ liệu trong R](./03-vecto-danh-sach-va-cau-truc-du-lieu.md).

## 6. Giải thích chi tiết

Tên biến tốt giúp người đọc hiểu vai trò của giá trị mà không phải lần ngược toàn bộ mã. Với phân tích dữ liệu, `target_mass_g` dễ hiểu hơn `a` nếu giá trị đại diện cho một ngưỡng khối lượng. Tên càng cụ thể càng giảm nguy cơ dùng nhầm, đặc biệt khi nhiều biến cùng kiểu số.

Kiểu dữ liệu quyết định những thao tác nào hợp lý. Một con số lưu dưới dạng văn bản có thể trông giống số nhưng không tự động tham gia phép tính như mong đợi. Tương tự, ngày giờ cần được nhận diện là dữ liệu thời gian để sắp xếp hoặc tính khoảng cách chính xác, thay vì chỉ so sánh các ký tự.

> [!TIP] Mẹo
> Dùng tên ngắn vừa đủ nhưng có ý nghĩa. Dấu gạch dưới giúp tách từ, chẳng hạn `total_sales` hoặc `first_variable`, và cách viết chữ thường tránh nhầm lẫn giữa tên gần giống.

> [!WARNING] Cảnh báo
> R phân biệt chữ hoa và chữ thường. Nếu tạo `sales` rồi gọi `Sales`, R xem đó là một tên khác; lỗi thường xuất hiện dưới dạng không tìm thấy đối tượng.

> [!NOTE] Quy tắc tên
> R linh hoạt hơn quy tắc phong cách đơn giản của khóa học và còn chấp nhận dấu chấm trong tên. Tuy vậy, hãy áp dụng nhất quán chữ thường và dấu gạch dưới để mã dễ đọc và dễ phối hợp.

Các tên hợp lệ theo cú pháp vẫn có thể khó hiểu. Chẳng hạn một chữ cái đơn thường thiếu ngữ cảnh; ngược lại, tên dài lặp lại cả câu cũng gây rối. Hãy chọn tên diễn tả nội dung hoặc vai trò, rồi giữ một kiểu viết thống nhất trong toàn bộ phân tích.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích muốn lưu tên khu vực, ngưỡng đơn hàng cần xem xét và trạng thái đã đủ điều kiện hay chưa. Đây là ví dụ minh họa với các giá trị tự đặt, không phải số liệu từ một bộ dữ liệu thật.

Bước 1: chọn tên bắt đầu bằng chữ và dùng chữ thường cùng dấu gạch dưới. Bước 2: gán chuỗi, số và giá trị logic. Bước 3: xem lại giá trị và kiểu để biết R đang lưu chúng thế nào.

```r
region_name <- "north"
minimum_orders <- 12
meets_threshold <- TRUE

region_name
minimum_orders
meets_threshold

class(region_name)
class(minimum_orders)
class(meets_threshold)
```

`region_name` lưu văn bản nên có kiểu `character`; `minimum_orders` là số nên có kiểu `numeric`; `meets_threshold` là giá trị đúng/sai nên có kiểu `logical`. Các tên đều bắt đầu bằng chữ cái và mô tả tương đối rõ vai trò của giá trị. Nếu sau này ngưỡng đổi, có thể gán giá trị mới cho `minimum_orders` rồi dùng cùng tên đó trong các bước tiếp theo.

## 8. Thực hành

Tạo ba biến: tên cửa hàng là văn bản, số lượng mặt hàng là một số tự chọn, và trạng thái còn hàng là `TRUE` hoặc `FALSE`. Dùng tên biến chữ thường, có thể dùng dấu gạch dưới. Sau đó in từng giá trị và kiểm tra lớp bằng `class()`.

- [ ] Tên mỗi biến bắt đầu bằng chữ cái.
- [ ] Chuỗi được đặt trong dấu nháy kép.
- [ ] Giá trị logic viết là `TRUE` hoặc `FALSE` không có dấu nháy.
- [ ] Mỗi biến được gọi riêng để xem giá trị.
- [ ] Dùng `class()` để kiểm tra kiểu của từng biến.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải mẫu với dữ liệu tự đặt:

```r
store_name <- "Cua hang An"
item_count <- 8
is_in_stock <- TRUE

store_name
item_count
is_in_stock

class(store_name)
class(item_count)
class(is_in_stock)
```

Tên cửa hàng là `character`, số lượng là `numeric`, còn trạng thái là `logical`. Có thể chọn giá trị khác miễn là giữ đúng kiểu và cú pháp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm `Sales` với `sales`** — R phân biệt hoa thường, nên đây là hai tên riêng.
- **Nhầm `5penguin` là tên hợp lệ** — tên bắt đầu bằng chữ số; dùng `penguin5` nếu cần giữ số.
- **Nhầm số viết trong dấu nháy với kiểu số** — `"12"` là văn bản, còn `12` là số.
- **Nhầm giá trị logic với chuỗi chữ** — `TRUE` là logic; `"TRUE"` là văn bản.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích biến là gì bằng một ví dụ ngoài máy tính.
2. Vì sao tên `body_mass_g` thường hữu ích hơn `x`?
3. Bạn sẽ phân biệt `12` và `"12"` như thế nào?
4. Vì sao cần biết một giá trị là `character`, `numeric` hay `logical` trước khi xử lý?

## 11. Câu hỏi ôn tập

### Câu 1

Dòng lệnh nào gán chuỗi vào biến `first_variable`?

A. `first_variable = "This is my variable"`  
B. `first_variable <- "This is my variable"`  
C. `"This is my variable" <- first_variable`  
D. `first_variable == "This is my variable"`  

**Đáp án:** B. **Giải thích:** `<-` gán giá trị bên phải cho tên bên trái. Dấu `==` dùng để so sánh; A có thể gán trong R nhưng bài học dùng `<-` làm quy ước rõ ràng; C đảo vị trí tên và giá trị.

### Câu 2

Tên nào không hợp lệ theo quy tắc đặt tên cơ bản trong bài?

A. `autos_5`  
B. `utility2`  
C. `total_plums`  
D. `5penguin`  

**Đáp án:** D. **Giải thích:** Tên biến theo quy tắc cơ bản phải bắt đầu bằng chữ cái. Ba tên còn lại đều bắt đầu bằng chữ.

### Câu 3

Điều nào đúng về `Sales` và `sales` trong R?

A. R xem chúng là hai tên khác nhau.  
B. R tự đổi cả hai thành chữ thường.  
C. Chúng chỉ khác nhau khi có dấu gạch dưới.  
D. R không cho phép tên có chữ hoa.  

**Đáp án:** A. **Giải thích:** R phân biệt chữ hoa và chữ thường. Việc dùng chữ thường là khuyến nghị về phong cách, không phải lệnh cấm chữ hoa.

### Câu 4

(chọn nhiều) Những tên nào hợp lệ theo quy tắc cơ bản?

A. `3_sales`  
B. `utility2`  
C. `total_plums`  
D. `_red_1`  

**Đáp án:** B, C. **Giải thích:** `utility2` và `total_plums` đều bắt đầu bằng chữ cái. `3_sales` bắt đầu bằng số, còn `_red_1` bắt đầu bằng dấu gạch dưới.

### Câu 5

Kiểu dữ liệu nào phù hợp nhất để lưu trạng thái “đạt ngưỡng hay chưa” với hai khả năng đúng/sai?

A. `character`  
B. `Date`  
C. `logical`  
D. `numeric`  

**Đáp án:** C. **Giải thích:** `logical` biểu diễn `TRUE` hoặc `FALSE`. Văn bản, ngày và số có mục đích khác.

### Câu 6

Trong R, giá trị `"12"` là kiểu số vì bên trong có chữ số. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dấu nháy kép cho biết đây là chuỗi ký tự; `12` không có dấu nháy mới là giá trị số.

### Câu 7

Nêu hai lý do nên đặt tên biến có ý nghĩa và kiểm tra kiểu dữ liệu trước khi thao tác.

**Đáp án:** Tên có ý nghĩa giúp người đọc hiểu vai trò của giá trị và giảm dùng nhầm biến. Biết kiểu dữ liệu giúp chọn phép xử lý phù hợp, chẳng hạn tính toán với số hoặc thao tác ngày giờ bằng công cụ thời gian.

## 12. Tóm tắt kiến thức

- Biến, hay đối tượng trong R, gắn tên với một giá trị để gọi lại và tái sử dụng.
- Toán tử `<-` gán giá trị; gõ tên biến trong Console rồi nhấn Enter để xem giá trị.
- Tên theo quy tắc cơ bản bắt đầu bằng chữ cái; có thể chứa số và dấu gạch dưới, đồng thời phân biệt chữ hoa và chữ thường.
- `character`, `numeric`, `logical`, `Date` và kiểu ngày giờ phục vụ các loại giá trị và thao tác khác nhau.
- `class()` giúp kiểm tra lớp; `typeof()` xem kiểu lưu trữ và sẽ được học kỹ hơn ở bài về cấu trúc dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Vectơ, danh sách và cấu trúc dữ liệu trong R](./03-vecto-danh-sach-va-cau-truc-du-lieu.md) để học cách tổ chức nhiều giá trị thay vì chỉ làm việc với một giá trị đơn lẻ.
