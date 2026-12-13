---
id: "gda-rprog--37"
title: "Nhãn với labs() và chú thích với annotate()"
description: "Sau bài này, bạn có thể đặt nhãn ngoài vùng vẽ và thêm chú thích bên trong biểu đồ bằng ggplot2."
order: 7
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ggplot2", "truc-quan-hoa"]
objectives:
  - "Giải thích sự khác nhau giữa nhãn bên ngoài và chú thích bên trong biểu đồ."
  - "Liệt kê vai trò của title, subtitle và caption trong labs()."
  - "Vận dụng annotate() để đặt văn bản tại tọa độ dữ liệu và tùy chỉnh cách hiển thị."
  - "Kết hợp labs() và annotate() trong một biểu đồ ggplot2."
prerequisites:
  - "Chia nhỏ biểu đồ với facet_wrap và facet_grid"
assessment: true
---

# Nhãn với labs() và chú thích với annotate()

> [!SUMMARY] Tóm tắt nhanh
> Dùng `labs()` để đặt tiêu đề, phụ đề và chú thích bên ngoài vùng vẽ; dùng `annotate()` để chỉ ra dữ liệu cụ thể ngay trong biểu đồ. Chọn đúng vị trí giúp người đọc hiểu thông điệp mà không phải đoán ý nghĩa của hình.

## 1. Tổng quan

Một biểu đồ có thể đúng về mặt kỹ thuật nhưng vẫn khó hiểu nếu thiếu lời dẫn hoặc không cho biết điểm nào đáng chú ý. Trong ggplot2, nhãn văn bản thường nằm ngoài vùng vẽ, còn chú thích có thể được đặt tại tọa độ bên trong vùng dữ liệu. Bài này tiếp nối cách chia biểu đồ thành các ô bằng facet, tập trung vào việc giúp từng biểu đồ truyền đạt thông điệp rõ ràng hơn. Các thao tác này cũng hỗ trợ trình bày kết quả nhanh gọn trong báo cáo hoặc khi chia sẻ với nhóm.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa nhãn bên ngoài và chú thích bên trong biểu đồ.
- [ ] Liệt kê vai trò của `title`, `subtitle` và `caption` trong `labs()`.
- [ ] Vận dụng `annotate()` để đặt văn bản tại tọa độ dữ liệu và tùy chỉnh cách hiển thị.
- [ ] Kết hợp `labs()` và `annotate()` trong một biểu đồ ggplot2.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Chia nhỏ biểu đồ với facet_wrap và facet_grid](./06-facet-wrap-va-facet-grid.md). Biểu đồ ggplot2 được tạo bằng cách kết hợp dữ liệu, ánh xạ thẩm mỹ và lớp hình học; mỗi lớp bổ sung một phần vào hình. Bài này dùng các cột `flipper_length_mm` và `body_mass_g` trong bộ dữ liệu chim cánh cụt, với chiều dài vây làm trục x và khối lượng cơ thể làm trục y.

## 4. Thử đoán trước

1. Nếu muốn nói biểu đồ mô tả mối liên hệ giữa hai đại lượng, chữ nên đặt ở đâu?
2. Nếu muốn chỉ ra một vùng điểm cụ thể, dùng nhãn ngoài hay chú thích trong vùng vẽ?
3. Tọa độ truyền cho chú thích có đơn vị pixel hay đơn vị của các trục dữ liệu?

## 5. Kiến thức cốt lõi

### 5.1. Nhãn bên ngoài và chú thích bên trong

**Label** (nhãn) là chữ giúp người đọc định hướng biểu đồ, thường nằm ngoài vùng dữ liệu. **Annotation** (chú thích trên biểu đồ) là yếu tố được đặt vào vùng vẽ để làm nổi bật một điểm, vùng hoặc nhận xét cụ thể. Có thể nhớ: nhãn tạo bối cảnh; chú thích hướng ánh nhìn đến bằng chứng trong hình.

| Thành phần | Hàm | Vị trí | Dùng để làm gì |
|---|---|---|---|
| Tiêu đề | `labs(title = ...)` | Phía trên biểu đồ | Giới thiệu mục đích hoặc thông điệp chính |
| Phụ đề | `labs(subtitle = ...)` | Dưới tiêu đề | Cung cấp thông tin quan trọng bổ sung |
| Chú thích dưới biểu đồ | `labs(caption = ...)` | Mép dưới | Nêu nguồn dữ liệu hoặc ghi chú bổ sung |
| Văn bản, đường, mũi tên, hình | `annotate()` | Trong vùng vẽ | Nhấn mạnh chi tiết cụ thể |

### 5.2. Đặt nhãn bằng `labs()`

`labs()` nhận các đối số có tên. `title` là tiêu đề, `subtitle` là phụ đề, còn `caption` là dòng chú thích thường dùng để ghi nguồn dữ liệu. Ví dụ: tiêu đề “Khối lượng và chiều dài vây” giới thiệu chủ đề, phụ đề cho biết đó là dữ liệu chim cánh cụt, và caption ghi “Nguồn: Kristen Gorman”.

### 5.3. Thêm chú thích bằng `annotate()`

`annotate()` thêm một yếu tố có vị trí xác định. Với loại `"text"`, các đối số `x` và `y` đặt vị trí theo đơn vị dữ liệu của hai trục; `label` là nội dung chữ. Có thể chỉnh `color` (màu), `size` (kích thước) và `angle` (góc xoay). Ngoài văn bản, chú thích thường gồm đường kẻ, mũi tên và hình dạng nhấn mạnh một chi tiết.

### 5.4. Luồng tạo một biểu đồ có chú thích

```mermaid
flowchart LR
 A["Tạo biểu đồ cơ sở"] --> B["Đặt nhãn với labs"]
 B --> C["Chọn vị trí theo dữ liệu"]
 C --> D["Thêm chú thích bằng annotate"]
 D --> E["Kiểm tra độ dễ đọc"]
```

Lưu biểu đồ cơ sở vào biến giúp tái sử dụng: tạo `p` một lần, rồi thêm chú thích hoặc lớp khác vào `p`. Đây là cách gọn hơn so với chép lại toàn bộ biểu thức biểu đồ.

## 6. Giải thích chi tiết

Tiêu đề nên giới thiệu điều người đọc cần xem xét, thay vì chỉ lặp tên loại biểu đồ. Phụ đề có thể nêu phạm vi hoặc bối cảnh quan trọng. Caption thường đặt nguồn dữ liệu; nếu có giới hạn hoặc định nghĩa cần làm rõ, có thể ghi ngắn gọn ở đó. Cách này liên hệ với nguyên tắc tiêu đề và chú thích trong Khóa 6: văn bản quanh biểu đồ giúp người đọc hiểu thông tin được trình bày.

Chú thích nằm trong vùng vẽ nên phải dựa vào tọa độ trục. Nếu dữ liệu có giá trị x từ khoảng 170 đến 230, đặt `x = 220` có thể nằm gần phía phải; `x = 20` sẽ nằm ngoài phạm vi. Tương tự, tọa độ y cần phù hợp với thang đo. Tọa độ hợp lệ về cú pháp vẫn có thể khiến chữ đè lên điểm hoặc bị cắt khỏi vùng vẽ, vì vậy cần xem lại biểu đồ sau khi thêm chú thích.

> [!TIP] Chọn thông điệp
> Viết tiêu đề như một lời dẫn cho người đọc. Giữ chú thích ngắn và chỉ nêu điều được dữ liệu hỗ trợ.

> [!WARNING] Tránh gây hiểu lầm
> Một nhãn đặt cạnh nhóm điểm không chứng minh mọi điểm trong nhóm có cùng đặc điểm. Chỉ chú thích kết luận phù hợp với dữ liệu và vị trí được chỉ rõ.

`annotate()` cũng có thể tạo đường, mũi tên hoặc hình dạng thay vì chữ. Thêm các yếu tố đó trực tiếp trong ggplot2 giữ chúng gắn với biểu đồ khi biểu đồ được dựng lại. Một lựa chọn khác là chèn chú thích sau khi tạo biểu đồ bằng ứng dụng trình chiếu như PowerPoint. Cách trình chiếu thuận tiện cho một hình hoàn chỉnh, nhưng yếu tố thêm bên ngoài R không tự cập nhật nếu dữ liệu hay biểu đồ thay đổi.

> [!NOTE] Phạm vi hàm
> `labs()` đặt các nhãn mô tả biểu đồ. `annotate()` thêm yếu tố vào vùng vẽ; hai hàm giải quyết hai nhu cầu khác nhau và có thể dùng cùng nhau.

## 7. Ví dụ minh họa

Giả sử nhóm phân tích muốn xem mối liên hệ giữa chiều dài vây và khối lượng cơ thể của chim cánh cụt, đồng thời ghi nguồn dữ liệu và đánh dấu một vị trí cần chú ý. Đoạn mã dùng bộ `penguins` của gói `palmerpenguins`:

```r
library(ggplot2)
library(palmerpenguins)

p <- ggplot(data = penguins) +
  geom_point(
    mapping = aes(x = flipper_length_mm, y = body_mass_g),
    na.rm = TRUE
  ) +
  labs(
    title = "Khối lượng và chiều dài vây",
    subtitle = "Dữ liệu chim cánh cụt",
    caption = "Nguồn: Kristen Gorman",
    x = "Chiều dài vây (mm)",
    y = "Khối lượng cơ thể (g)"
  )

p + annotate(
  "text",
  x = 220,
  y = 3500,
  label = "Gentoos lớn nhất",
  color = "purple",
  size = 5,
  angle = 25
)
```

Bước một, `ggplot()` khai báo dữ liệu. `geom_point()` vẽ mỗi quan sát thành một điểm; `na.rm = TRUE` bỏ qua các hàng thiếu giá trị ở các biến cần vẽ để tránh cảnh báo về giá trị thiếu. Bước hai, `labs()` mô tả thông điệp, bối cảnh, nguồn và tên hai trục. Bước ba, biểu đồ được lưu trong `p`, nên có thể thêm lớp mới mà không phải viết lại phần nền. Cuối cùng, `annotate("text", ...)` đặt dòng chữ tại x = 220 và y = 3500 theo đơn vị trục, với màu tím, cỡ 5 và góc 25 độ. Tên chú thích là thông điệp minh họa; cần kiểm tra biểu đồ và dữ liệu trước khi khẳng định vị trí đó thực sự đại diện cho nhóm nào.

## 8. Thực hành

Tạo biểu đồ điểm với `penguins`, trục x là `flipper_length_mm`, trục y là `body_mass_g`. Đặt tiêu đề “Khối lượng và chiều dài vây”, phụ đề “Dữ liệu chim cánh cụt”, caption “Nguồn: Kristen Gorman”, rồi thêm chữ “Kiểm tra vùng này” tại x = 220, y = 3500. Thử đổi màu, cỡ chữ và góc xoay.

- [ ] Nạp `ggplot2` và `palmerpenguins`.
- [ ] Tạo biểu đồ điểm và đặt tên dễ hiểu cho hai trục.
- [ ] Dùng `labs()` cho title, subtitle và caption.
- [ ] Lưu biểu đồ gốc vào biến `p`, rồi dùng `p + annotate(...)`.
- [ ] Xem lại vị trí chữ và điều chỉnh nếu nó đè lên điểm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
library(ggplot2)
library(palmerpenguins)

p <- ggplot(data = penguins) +
  geom_point(
    mapping = aes(x = flipper_length_mm, y = body_mass_g),
    na.rm = TRUE
  ) +
  labs(
    title = "Khối lượng và chiều dài vây",
    subtitle = "Dữ liệu chim cánh cụt",
    caption = "Nguồn: Kristen Gorman",
    x = "Chiều dài vây (mm)",
    y = "Khối lượng cơ thể (g)"
  )

p + annotate(
  "text",
  x = 220,
  y = 3500,
  label = "Kiểm tra vùng này",
  color = "purple",
  size = 5,
  angle = 25
)
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm title với annotation** — title giới thiệu toàn biểu đồ ở bên ngoài vùng vẽ; annotation chỉ vị trí cụ thể bên trong.
- **Nhầm caption với subtitle** — subtitle nằm ngay dưới tiêu đề để bổ sung bối cảnh; caption thường ở mép dưới, hay dùng để ghi nguồn.
- **Nhầm tọa độ màn hình với tọa độ dữ liệu** — `x` và `y` của `annotate()` theo thang đo các trục, không phải pixel.
- **Nhầm việc thêm chú thích với kiểm chứng kết luận** — chú thích chỉ làm nổi bật điểm hoặc nhận xét; nó không thay thế việc kiểm tra dữ liệu.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích khi nào bạn chọn `labs()` và khi nào chọn `annotate()`.
2. Hãy mô tả vai trò khác nhau của `title`, `subtitle` và `caption`.
3. Hãy giải thích vì sao `x` và `y` trong `annotate()` phải dựa vào thang đo trục.
4. Hãy nêu một ưu điểm và một giới hạn khi thêm mũi tên trực tiếp trong ggplot2 so với ứng dụng trình chiếu.

## 11. Câu hỏi ôn tập

### Câu 1

Muốn giới thiệu mục đích của toàn biểu đồ, nên dùng thành phần nào?

A. `title` trong `labs()`  
B. `x` trong `annotate()`  
C. `color` trong `geom_point()`  
D. `angle` trong `annotate()`  

**Đáp án:** A. **Giải thích:** `title` giới thiệu biểu đồ; `x` là vị trí hoặc tên trục tùy hàm, còn `color` và `angle` không tạo tiêu đề.

### Câu 2

Muốn ghi nguồn dữ liệu ở mép dưới biểu đồ, lựa chọn phù hợp là gì?

A. `subtitle`  
B. `caption`  
C. `label` trong `annotate()`  
D. `y` trong `annotate()`  

**Đáp án:** B. **Giải thích:** `caption` thường dùng cho nguồn hoặc ghi chú dưới biểu đồ; các lựa chọn khác không đảm nhiệm vai trò này.

### Câu 3

Trong `annotate("text", x = 220, y = 3500, ...)`, hai tọa độ được tính theo gì?

A. Điểm ảnh của màn hình  
B. Số thứ tự của hàng dữ liệu  
C. Đơn vị dữ liệu trên hai trục  
D. Kích thước chữ  

**Đáp án:** C. **Giải thích:** tọa độ đặt chú thích theo thang đo của trục x và y; chúng không phải pixel, số hàng hay cỡ chữ.

### Câu 4

Bạn muốn ghi nguồn dưới biểu đồ và đặt mũi tên cạnh một cụm điểm. (Chọn nhiều.) Tổ hợp nào phù hợp?

A. Dùng `caption` trong `labs()` cho nguồn  
B. Dùng `annotate()` để thêm yếu tố chỉ vào cụm điểm  
C. Dùng `subtitle` để đặt mũi tên trong vùng vẽ  
D. Dùng `title` để thay đổi tọa độ của cụm điểm  

**Đáp án:** A, B. **Giải thích:** caption ghi nguồn ở ngoài vùng vẽ, còn annotation có thể thêm yếu tố trực tiếp vào vùng vẽ; subtitle và title không tạo mũi tên hay đổi tọa độ dữ liệu.

### Câu 5

Đúng hay sai: có thể dùng `labs()` và `annotate()` cùng trong một biểu đồ ggplot2.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** hai hàm có vai trò bổ sung nhau: `labs()` đặt nhãn mô tả và `annotate()` nhấn mạnh chi tiết trong vùng vẽ.

### Câu 6

Biểu đồ đã có title, subtitle và caption nhưng chưa chỉ ra một cụm điểm cụ thể. Bạn nên làm gì?

A. Thay caption bằng tên cột  
B. Thêm `annotate()` với tọa độ phù hợp trong vùng vẽ  
C. Xóa title để tạo chỗ cho điểm  
D. Đổi tên bộ dữ liệu thành `annotate`  

**Đáp án:** B. **Giải thích:** cần một yếu tố đặt bên trong biểu đồ để chỉ cụm điểm; `annotate()` làm việc đó, còn các lựa chọn khác không thêm chú thích vào vùng vẽ.

### Câu 7

Hãy giải thích ngắn gọn cách `labs()` và `annotate()` phối hợp để làm biểu đồ dễ hiểu hơn.

**Đáp án:** `labs()` cung cấp bối cảnh như mục đích, thông tin bổ sung và nguồn dữ liệu bên ngoài vùng vẽ. `annotate()` hướng sự chú ý vào điểm hoặc chi tiết cụ thể bên trong biểu đồ.

## 12. Tóm tắt kiến thức

- `labs()` đặt title, subtitle và caption để cung cấp bối cảnh cho biểu đồ.
- Caption thường ghi nguồn dữ liệu; title giới thiệu mục đích và subtitle bổ sung thông tin quan trọng.
- `annotate()` nhấn mạnh dữ liệu cụ thể bằng chữ, đường, mũi tên hoặc hình dạng.
- Tọa độ `x` và `y` trong annotation dùng đơn vị của trục dữ liệu.
- Lưu biểu đồ gốc vào biến như `p` giúp thêm lớp mới mà không phải viết lại mã.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics).

## 14. Bài học tiếp theo

Tiếp tục với [Lưu biểu đồ: Export, ggsave và thiết bị đồ họa](./08-luu-bieu-do-ggsave-va-thiet-bi-do-hoa.md) để đưa biểu đồ đã hoàn thiện ra tệp phù hợp cho báo cáo và chia sẻ.
