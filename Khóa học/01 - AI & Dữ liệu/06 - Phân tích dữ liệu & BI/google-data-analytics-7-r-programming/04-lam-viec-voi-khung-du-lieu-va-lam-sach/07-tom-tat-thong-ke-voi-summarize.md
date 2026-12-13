---
id: "gda-rprog--28"
title: "Tóm tắt thống kê với summarize: trung bình, độ lệch chuẩn, tương quan"
description: "Vận dụng summarize() để tính trung bình, độ lệch chuẩn và tương quan theo nhóm, rồi nhận ra giới hạn của các thống kê tóm tắt."
order: 7
duration: 25
difficulty: "beginner"
language: "vi"
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "thong-ke"]
objectives:
  - "Giải thích ý nghĩa của trung bình, độ lệch chuẩn và hệ số tương quan."
  - "Vận dụng summarize() cùng group_by() để tính thống kê theo nhóm."
  - "So sánh thông tin từ thống kê tóm tắt với thông tin từ biểu đồ."
  - "Nhận diện ảnh hưởng của giá trị thiếu đến sd() và cor()."
prerequisites:
  - "Dữ liệu dạng rộng và dạng dài: pivot_longer và pivot_wider"
assessment: true
---

# Tóm tắt thống kê với summarize: trung bình, độ lệch chuẩn, tương quan
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn tính và diễn giải các thống kê cơ bản theo từng nhóm. Các con số tóm tắt hữu ích, nhưng cần xem biểu đồ để nhận ra hình dạng dữ liệu mà chúng có thể che khuất.

## 1. Tổng quan
Sau khi tổ chức và biến đổi dữ liệu, nhà phân tích thường cần rút gọn nhiều hàng thành vài con số dễ đọc. Trong R, `summarize()` tạo ra các giá trị tóm tắt như trung bình, độ lệch chuẩn và hệ số tương quan. Kết hợp `group_by()`, ta có thể tính riêng các giá trị này cho từng nhóm. Đây là bước tiếp nối việc định hình dữ liệu trong bài [Dữ liệu dạng rộng và dạng dài: pivot_longer và pivot_wider](./06-du-lieu-dang-rong-va-dang-dai-pivot.md). Tuy vậy, cùng một bộ thống kê không đảm bảo hai nhóm dữ liệu có cùng hình dạng.

## 2. Mục tiêu học tập
- [ ] Giải thích ý nghĩa của trung bình, độ lệch chuẩn và hệ số tương quan.
- [ ] Vận dụng `summarize()` cùng `group_by()` để tính thống kê theo nhóm.
- [ ] So sánh thông tin từ thống kê tóm tắt với thông tin từ biểu đồ.
- [ ] Nhận diện ảnh hưởng của giá trị thiếu đến `sd()` và `cor()`.

## 3. Kiến thức cần chuẩn bị
Bài trước, [Dữ liệu dạng rộng và dạng dài: pivot_longer và pivot_wider](./06-du-lieu-dang-rong-va-dang-dai-pivot.md), giúp bạn nhận biết cách bố trí hàng và cột phù hợp cho phân tích. Hãy nhớ rằng `group_by()` chia dữ liệu thành các nhóm để thao tác; pipe `%>%` chuyển kết quả từ bước trước sang bước sau.

## 4. Thử đoán trước
1. Nếu trung bình của hai nhóm bằng nhau, các điểm dữ liệu của chúng có nhất thiết phân bố giống nhau không?
2. Độ lệch chuẩn nhỏ gợi ý điều gì về khoảng cách giữa các giá trị và trung bình?
3. Vì sao nên vẽ biểu đồ sau khi tính các thống kê tóm tắt?

## 5. Kiến thức cốt lõi

### 5.1. Tóm tắt nhiều hàng thành vài con số
Hàm **`summarize()`** (tóm tắt dữ liệu) tạo một hàng kết quả cho mỗi nhóm đang hoạt động, hoặc một hàng cho toàn bộ dữ liệu nếu không nhóm. Mỗi biểu thức bên trong hàm tạo một cột mới. Tên bên trái dấu `=` là tên cột kết quả; biểu thức bên phải là phép tính.

### 5.2. Ba thống kê cơ bản
**Mean** (trung bình) là tổng các giá trị chia cho số giá trị. Nó mô tả tâm của dữ liệu, nhưng có thể bị kéo bởi giá trị rất lớn hoặc rất nhỏ.

**Standard deviation** (độ lệch chuẩn) đo mức phân tán của dữ liệu quanh trung bình. Giá trị nhỏ cho thấy các điểm thường gần trung bình; giá trị lớn cho thấy chúng trải rộng hơn. Trong R, dùng `sd()`.

**Correlation** (hệ số tương quan) đo mức liên hệ tuyến tính giữa hai biến số. Trong R, `cor(x, y)` trả về một hệ số; dấu cho biết chiều liên hệ, còn độ lớn phản ánh mức tuyến tính. Tương quan không tự chứng minh quan hệ nhân quả.

| Thống kê | Hàm R | Ý nghĩa |
|---|---|---|
| Trung bình | `mean(x)` | Giá trị trung tâm theo phép tính trung bình cộng |
| Độ lệch chuẩn | `sd(x)` | Mức phân tán quanh trung bình |
| Hệ số tương quan | `cor(x, y)` | Mức liên hệ tuyến tính giữa hai biến số |

### 5.3. Tính theo nhóm với `group_by()`
`group_by(set)` đánh dấu các hàng thuộc cùng giá trị của cột `set`. Sau đó `summarize()` tính riêng các thống kê cho mỗi nhóm. Trong ví dụ dưới đây, `data` là khung dữ liệu giả định có ba cột `set`, `x`, `y`; `set` chứa bốn nhóm. Mã chỉ mô tả phép tính, không giả định kết quả cụ thể.

```r
library(dplyr)

data %>%
  group_by(set) %>%
  summarize(
    mean_x = mean(x),
    mean_y = mean(y),
    sd_x = sd(x),
    sd_y = sd(y),
    correlation = cor(x, y)
  )
```

Kết quả có một hàng cho mỗi nhóm, với trung bình của `x` và `y`, độ lệch chuẩn của mỗi biến và tương quan giữa `x` với `y`.

### 5.4. Thống kê không cho thấy toàn bộ hình dạng
Bốn nhóm có thể có cùng trung bình, độ lệch chuẩn và hệ số tương quan nhưng khi vẽ biểu đồ lại trông rất khác nhau. Thống kê thu gọn dữ liệu thành vài đặc điểm; chúng không cho biết mọi điểm được sắp xếp ra sao, có ngoại lệ hay có dạng cong hay không. Biểu đồ phân tán giúp nhìn thấy những khác biệt ấy.

## 6. Giải thích chi tiết

### Trung bình và độ lệch chuẩn: tâm và độ trải rộng
Giả sử các giá trị của biến `x` là 2, 4 và 6. Trung bình bằng `(2 + 4 + 6) / 3 = 4`. Độ lệch của từng giá trị so với trung bình là `-2`, `0` và `2`. Với độ lệch chuẩn mẫu mà `sd()` dùng, bình phương các độ lệch có tổng là 8; chia cho `n - 1 = 2` được phương sai 4, rồi lấy căn bậc hai được độ lệch chuẩn 2. Cách tính này cho thấy trung bình xác định tâm, còn độ lệch chuẩn cho biết mức phân tán quanh tâm.

> [!TIP] Đọc cùng đơn vị
> Độ lệch chuẩn có cùng đơn vị với biến ban đầu. Nếu `x` đo bằng centimet, độ lệch chuẩn của `x` cũng tính bằng centimet. Vì vậy, hãy xem con số cùng tên biến và đơn vị trước khi diễn giải.

### Tương quan: liên hệ tuyến tính
Ví dụ minh họa: nếu các cặp `(x, y)` lần lượt là `(1, 2)`, `(2, 4)`, `(3, 6)`, thì `y` tăng đều theo `x` trên một đường thẳng. Hệ số tương quan trong trường hợp này là 1. Nếu chiều biến đổi ngược hoàn toàn theo đường thẳng, hệ số là -1; nếu không có xu hướng tuyến tính rõ, hệ số có thể gần 0. Hệ số gần 0 không loại trừ một quan hệ phi tuyến.

> [!WARNING] Không kết luận nhân quả
> Tương quan cho biết hai biến thay đổi cùng nhau theo mức độ tuyến tính. Nó không cho biết biến này gây ra biến kia; có thể còn yếu tố thứ ba hoặc cấu trúc khác trong dữ liệu.

### Nhóm và giá trị thiếu
Khi có `group_by(set)`, các phép tính được thực hiện riêng trong từng nhóm thay vì trên toàn bảng. Mặc định, `mean()`, `sd()` và `cor()` thường trả về `NA` khi đầu vào liên quan có giá trị thiếu. Cần xem xét và xử lý dữ liệu thiếu phù hợp trước khi báo cáo; không nên tự động bỏ qua chúng mà không hiểu lý do.

> [!NOTE] Thiếu dữ liệu
> `sd()` và `cor()` cũng trả về `NA` nếu cột cần tính có giá trị thiếu. Với tương quan, một cặp thiếu ở `x` hoặc `y` có thể khiến phép tính không cho ra hệ số. Chọn cách xử lý theo câu hỏi phân tích và ghi lại quyết định.

### Vì sao cần trực quan hóa
Các thống kê giống nhau không đảm bảo các phân bố giống nhau. Chẳng hạn, một nhóm có thể có điểm tập trung thành đường thẳng, nhóm khác có một điểm ngoại lệ chi phối xu hướng, còn nhóm khác có dạng cong. Bảng số không kể được các hình dạng này. Biểu đồ giúp kiểm tra liệu giả định về quan hệ tuyến tính và phân bố có hợp lý hay không.

## 7. Ví dụ minh họa
Giả sử `data` có các cột `set`, `x`, `y`, với bốn giá trị nhóm. Mục tiêu là so sánh quan hệ giữa `x` và `y` trong từng nhóm.

1. **Chọn đơn vị nhóm.** `group_by(set)` để không gộp bốn nhóm thành một kết quả chung.
2. **Tính tâm.** `mean_x` và `mean_y` cho biết giá trị trung bình của hai biến trong từng nhóm.
3. **Tính độ trải rộng.** `sd_x` và `sd_y` cho biết mỗi biến phân tán quanh trung bình đến mức nào.
4. **Tính liên hệ.** `correlation = cor(x, y)` tóm tắt mức liên hệ tuyến tính trong nhóm.
5. **Kiểm tra hình dạng.** Vẽ điểm của từng nhóm để tìm ngoại lệ hoặc quan hệ phi tuyến mà các con số có thể che khuất.

```r
ggplot(data, aes(x = x, y = y)) +
  geom_point() +
  facet_wrap(~set)
```

`ggplot2` sẽ được học kỹ ở Module 5. Ở đây, điều quan trọng là so sánh biểu đồ phân tán theo nhóm với bảng thống kê: bốn nhóm có thể có cùng các giá trị tóm tắt nhưng hình dạng quan sát được rất khác nhau. Vì vậy, chỉ dựa vào thống kê có thể dẫn đến kết luận gây hiểu lầm.

## 8. Thực hành
Giả sử một bảng dữ liệu có tên `data`, gồm các cột `set`, `x`, `y` và bốn nhóm trong `set`. Hãy viết mã R để tính trung bình, độ lệch chuẩn của mỗi biến và tương quan giữa hai biến theo từng nhóm. Sau đó nêu một lý do cần vẽ biểu đồ.

- [ ] Nạp gói `dplyr`.
- [ ] Nhóm dữ liệu bằng `set`.
- [ ] Tạo năm cột tóm tắt: `mean_x`, `mean_y`, `sd_x`, `sd_y`, `correlation`.
- [ ] Nêu giới hạn của bảng thống kê và một cách kiểm tra bổ sung.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
library(dplyr)

data %>%
  group_by(set) %>%
  summarize(
    mean_x = mean(x),
    mean_y = mean(y),
    sd_x = sd(x),
    sd_y = sd(y),
    correlation = cor(x, y)
  )
```

Biểu đồ phân tán theo nhóm có thể cho thấy ngoại lệ hoặc hình dạng phi tuyến. Thống kê tóm tắt không mô tả đầy đủ vị trí của mọi điểm.

</details>

## 9. Những lỗi thường gặp
- **Nhầm trung bình với độ phân tán** — trung bình mô tả tâm; độ lệch chuẩn mô tả mức trải rộng quanh tâm.
- **Nhầm tương quan với nhân quả** — `cor()` đo liên hệ tuyến tính, không xác lập nguyên nhân.
- **Nhầm thống kê giống nhau với dữ liệu giống nhau** — cùng trung bình, độ lệch chuẩn và tương quan vẫn có thể đi kèm các hình dạng biểu đồ khác nhau.
- **Bỏ qua giá trị thiếu** — `sd()` và `cor()` có thể trả `NA`; kiểm tra dữ liệu thiếu và quyết định cách xử lý trước khi diễn giải.

## 10. Giải thích bằng lời của bạn
Hãy viết câu trả lời ngắn cho các gợi ý sau vào ghi chú cá nhân:

1. Trung bình cho tôi biết điều gì về một biến?
2. Độ lệch chuẩn bổ sung thông tin gì mà trung bình không thể hiện?
3. Hệ số tương quan mô tả loại liên hệ nào, và không chứng minh điều gì?
4. Vì sao tôi cần xem biểu đồ sau khi tính thống kê theo nhóm?

## 11. Câu hỏi ôn tập

### Câu 1

Hàm nào trong R tính giá trị trung bình của biến `x`?

A. `sd(x)`  
B. `cor(x, y)`  
C. `mean(x)`  
D. `group_by(x)`  

**Đáp án:** C. **Giải thích:** `mean(x)` tính trung bình; `sd()` tính độ lệch chuẩn, `cor()` tính tương quan, còn `group_by()` chia dữ liệu thành nhóm.

### Câu 2

Trong `summarize(sd_x = sd(x))`, `sd_x` có ý nghĩa gì?

A. Tên cột kết quả chứa độ lệch chuẩn của `x`  
B. Tên nhóm được tạo từ `x`  
C. Giá trị trung bình của `x`  
D. Hệ số tương quan giữa `x` và `y`  

**Đáp án:** A. **Giải thích:** Vế trái đặt tên cột kết quả; `sd(x)` ở vế phải tính độ lệch chuẩn.

### Câu 3

Chọn tất cả phát biểu đúng về hệ số tương quan (chọn nhiều).

A. Đo mức liên hệ tuyến tính giữa hai biến số  
B. Tự nó chứng minh biến này gây ra biến kia  
C. Có thể bỏ qua hình dạng dữ liệu khi đã biết hệ số  
D. Có thể không phát hiện rõ quan hệ phi tuyến  

**Đáp án:** A, D. **Giải thích:** Tương quan đo liên hệ tuyến tính và có thể bỏ sót dạng phi tuyến. Nó không chứng minh nhân quả, và vẫn cần kiểm tra biểu đồ.

### Câu 4

Sau `group_by(set)`, `summarize()` trong ví dụ tạo kết quả như thế nào?

A. Một hàng cho mỗi giá trị `x`  
B. Một hàng cho mỗi nhóm `set`  
C. Một hàng cho mỗi cột của bảng  
D. Chỉ một hàng cho toàn bộ dữ liệu  

**Đáp án:** B. **Giải thích:** Việc nhóm theo `set` khiến các thống kê được tính riêng cho mỗi nhóm.

### Câu 5

Đúng hay sai: Nếu hai nhóm có cùng trung bình, độ lệch chuẩn và tương quan, biểu đồ của chúng chắc chắn giống nhau.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Các thống kê tóm tắt giống nhau không đảm bảo hình dạng điểm giống nhau; cần vẽ để kiểm tra.

### Câu 6

Điều gì có thể xảy ra khi dữ liệu đầu vào của `sd()` hoặc `cor()` có giá trị thiếu?

A. Hàm tự động thay mọi giá trị thiếu bằng 0  
B. Kết quả luôn bằng 0  
C. Hàm đổi dữ liệu thành văn bản  
D. Hàm có thể trả về `NA`  

**Đáp án:** D. **Giải thích:** Giá trị thiếu có thể khiến `sd()` hoặc `cor()` trả về `NA`; cần xử lý có chủ đích.

### Câu 7

Vì sao nhà phân tích nên vẽ biểu đồ sau khi tính thống kê tóm tắt theo nhóm?

**Đáp án:** Biểu đồ cho thấy cách các điểm phân bố và giúp nhận ra ngoại lệ hoặc quan hệ phi tuyến. Những đặc điểm đó có thể bị che khuất khi chỉ xem trung bình, độ lệch chuẩn và tương quan.

## 12. Tóm tắt kiến thức
- `summarize()` rút gọn dữ liệu thành các cột thống kê; kết hợp `group_by()` để tính riêng theo nhóm.
- `mean()` đo trung bình, `sd()` đo phân tán quanh trung bình, còn `cor()` đo liên hệ tuyến tính giữa hai biến.
- Tương quan không chứng minh quan hệ nhân quả và có thể không phản ánh quan hệ phi tuyến.
- Các nhóm có thể có cùng thống kê tóm tắt nhưng hình dạng dữ liệu khác nhau; hãy xem biểu đồ.
- Giá trị thiếu có thể làm `sd()` và `cor()` trả về `NA`; cần kiểm tra trước khi diễn giải.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Thiên lệch (bias) trong dữ liệu và hàm sample()](./08-thien-lech-bias-va-ham-sample.md) để tìm hiểu cách dữ liệu được chọn có thể ảnh hưởng đến kết luận phân tích.
