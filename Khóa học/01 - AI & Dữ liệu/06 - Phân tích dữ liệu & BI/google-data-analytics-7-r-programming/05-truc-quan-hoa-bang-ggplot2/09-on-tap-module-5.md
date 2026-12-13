---
id: "gda-rprog--39"
title: "Ôn tập Module 5: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa các thành phần ggplot2, chọn cách biểu diễn phù hợp và vận dụng để đọc, sửa mã tạo biểu đồ."
order: 9
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "ggplot2"]
objectives:
  - "Giải thích vai trò của dữ liệu, geom và aesthetic trong một biểu đồ ggplot2."
  - "So sánh cách ánh xạ aesthetic, các geom, facet và phương thức lưu biểu đồ."
  - "Đọc, dự đoán và sửa các đoạn mã ggplot2 thường gặp."
  - "Chọn nhãn, chú thích và cách chia biểu đồ phù hợp với mục tiêu truyền đạt."
prerequisites:
  - "Lưu biểu đồ: Export, ggsave và thiết bị đồ họa"
assessment: true
---

# Ôn tập Module 5: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Module này giúp bạn xây dựng biểu đồ bằng cách kết hợp dữ liệu, lớp hình học và thuộc tính trực quan.
> Bài ôn tập giúp bạn chọn đúng cách biểu diễn, đọc mã ggplot2 và phát hiện lỗi trước khi chia sẻ biểu đồ.

## 1. Tổng quan

Trực quan hóa giúp biến các giá trị trong bảng thành hình ảnh dễ đọc, qua đó làm rõ mô hình, khác biệt giữa các nhóm và điểm đáng chú ý. Trong module này, bạn đã dùng **ggplot2** để tạo biểu đồ, ánh xạ biến vào màu sắc hay hình dạng, chọn cách biểu diễn bằng điểm, đường hoặc cột, chia biểu đồ theo nhóm, thêm nhãn và chú thích, rồi lưu kết quả.

Ý tưởng cốt lõi là lắp ráp biểu đồ từ những phần có vai trò riêng. Dữ liệu cung cấp các biến; lớp hình học quyết định hình ảnh biểu diễn; ánh xạ thẩm mỹ gắn biến với thuộc tính như vị trí, màu hoặc kích thước. Sau đó, bạn có thể thêm lớp xu hướng, chia biểu đồ thành ô nhỏ, ghi thông tin giải thích và xuất thành tệp.

Bài ôn tập này kết nối các khái niệm để bạn có thể đọc mã thay vì chỉ ghi nhớ tên hàm. Khi biểu đồ không như mong đợi, việc xác định lớp hoặc ánh xạ nào chịu trách nhiệm sẽ giúp sửa lỗi có hệ thống.

## 2. Mục tiêu học tập

- [ ] Giải thích được dữ liệu, geom và aesthetic đóng góp gì vào biểu đồ ggplot2.
- [ ] So sánh được ánh xạ biến với thiết lập cố định, cũng như facet_wrap với facet_grid.
- [ ] Chọn được geom, cách làm mịn, nhãn và chú thích phù hợp với tình huống.
- [ ] Đọc và sửa được lỗi cú pháp phổ biến, đồng thời chọn được cách lưu biểu đồ.

## 3. Kiến thức cần chuẩn bị

Nếu cần xem lại cách tạo biểu đồ từ dữ liệu, hãy đọc [Các thành phần của ggplot2 và biểu đồ đầu tiên](./02-thanh-phan-cua-ggplot2-va-bieu-do-dau-tien.md). Phần ánh xạ màu, hình dạng, kích thước và độ trong suốt được trình bày trong [Aesthetic: màu sắc, hình dạng, kích thước và độ trong suốt](./04-aesthetic-mau-hinh-dang-kich-thuoc-do-trong-suot.md). Bạn cũng có thể xem [Chọn geom: point, smooth, jitter, bar và làm mịn dữ liệu](./05-chon-geom-point-smooth-jitter-bar.md), [Chia nhỏ biểu đồ với facet_wrap và facet_grid](./06-facet-wrap-va-facet-grid.md), và [Nhãn với labs() và chú thích với annotate()](./07-nhan-labs-va-chu-thich-annotate.md).

Bài liền trước là [Lưu biểu đồ: Export, ggsave và thiết bị đồ họa](./08-luu-bieu-do-ggsave-va-thiet-bi-do-hoa.md). Bài đó cung cấp phần nền về xuất hình và thiết bị đồ họa.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Dữ liệu"] --> B["ggplot và aes"]
B --> C["Geom"]
B --> D["Aesthetic"]
C --> E["Biểu đồ"]
D --> E
E --> F["Smooth và facet"]
E --> G["Labs và annotate"]
G --> H["Lưu biểu đồ"]
F --> H
```

Bắt đầu bằng cách xác định dữ liệu và các biến muốn so sánh. Dùng `aes()` để ánh xạ biến vào vị trí, màu, hình dạng hoặc kích thước; dùng geom để chọn hình thức biểu diễn. Có thể bổ sung đường xu hướng hoặc facet để phân tích nhóm. Cuối cùng, thêm thông tin giải thích và lưu biểu đồ ở định dạng phù hợp.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **ggplot2** (gói ggplot2) | Gói R thuộc tidyverse, dùng để tạo biểu đồ từ đơn giản đến phức tạp bằng cách kết hợp các thành phần. | `ggplot(data = penguins)` khởi tạo biểu đồ với dữ liệu chim cánh cụt. |
| **grammar of graphics** (ngữ pháp đồ họa) | Cách mô tả biểu đồ bằng các thành phần có vai trò riêng, tương tự cách quy tắc ngôn ngữ giúp kết hợp từ thành câu. ggplot2 lấy cảm hứng từ ý tưởng này. | Kết hợp dữ liệu, ánh xạ và geom để tạo biểu đồ điểm. |
| **aesthetic** (thuộc tính trực quan) | Đặc điểm thị giác của dữ liệu trong biểu đồ, như vị trí, màu sắc, hình dạng, kích thước hoặc độ trong suốt. | Dùng màu để phân biệt loài chim. |
| **aes()** (hàm ánh xạ thẩm mỹ) | Hàm liên kết biến dữ liệu với thuộc tính trực quan. | `aes(color = species)` ánh xạ loài vào màu. |
| **geom** (đối tượng hình học) | Lớp xác định dữ liệu được vẽ bằng hình thức nào, chẳng hạn điểm, thanh hoặc đường. | `geom_point()` tạo điểm cho biểu đồ phân tán. |
| **facet** (chia ô biểu đồ) | Chia dữ liệu thành nhóm và hiển thị mỗi nhóm trong một ô biểu đồ riêng. | `facet_wrap(~species)` tạo ô riêng theo loài. |
| **labs()** (hàm đặt nhãn) | Hàm đặt tiêu đề, phụ đề và chú thích dưới biểu đồ. | `labs(title = "Khối lượng và chiều dài vây")`. |
| **annotate()** (hàm thêm chú thích trực tiếp) | Hàm đặt văn bản hoặc yếu tố chú thích tại vị trí xác định trên biểu đồ. | `annotate("text", x = 220, y = 3500, label = "Điểm cần chú ý")`. |
| **over-plotting** (chồng lấp điểm) | Tình trạng nhiều điểm vẽ đè lên nhau khiến khó nhận ra số lượng hay mật độ điểm. | Dùng `geom_jitter()` để tách nhẹ các điểm. |
| **loess** (làm mịn cục bộ) | Phương pháp làm mịn thường phù hợp với tập dữ liệu nhỏ; tài liệu khóa học gợi ý dưới 1000 điểm. | `geom_smooth(method = "loess")`. |
| **gam** (mô hình cộng tổng quát) | Phương pháp mô hình hóa đường xu hướng, thường dùng cho dữ liệu lớn hơn trong phần làm mịn của module. | `geom_smooth(method = "gam", formula = y ~ s(x))`. |
| **ggsave()** (hàm lưu biểu đồ) | Hàm của ggplot2 dùng để lưu biểu đồ thành tệp. | `ggsave("bieudo.png")`. |
| **graphics device** (thiết bị đồ họa) | Nơi R gửi hình ảnh đầu ra, có thể là màn hình hoặc thiết bị ghi tệp như PNG, PDF, JPEG hay SVG. | Mở `png()`, vẽ, rồi gọi `dev.off()`. |

Một điểm quan trọng: nếu đặt `color = "purple"` bên ngoài `aes()`, đó là màu cố định cho mọi điểm. Nếu viết `aes(color = species)`, màu được ánh xạ theo biến loài và biểu đồ tạo chú giải tương ứng. `fill` thường điều khiển phần bên trong của cột, còn `color` điều khiển đường viền.

`geom_point()` phù hợp để xem quan hệ giữa hai biến số; `geom_smooth()` giúp làm rõ xu hướng tổng quát. Khi điểm bị đè lên nhau, jitter thêm dịch chuyển nhỏ để dễ quan sát. Với nhóm, `facet_wrap()` chia theo một biến, còn `facet_grid()` bố trí theo hai biến hàng và cột.

`labs()` đặt thông tin ở vùng nhãn của biểu đồ. `annotate()` thêm nội dung ngay tại tọa độ bên trong. Để lưu, `ggsave()` là cách trực tiếp thường dùng với biểu đồ ggplot; thiết bị như `png()` hoặc `pdf()` cho phép ghi hình qua `dev.off()`.

## 6. Ví dụ minh họa

**Tình huống 1: đọc ánh xạ và hình dạng**

```r
ggplot(data = penguins) +
  geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g, color = species))
```

Dòng đầu chọn bảng dữ liệu. Lớp `geom_point()` vẽ mỗi quan sát thành một điểm. Trục ngang biểu diễn chiều dài vây, trục dọc biểu diễn khối lượng cơ thể; màu phân biệt loài. Không nên chuyển `color = species` ra ngoài `aes()`, vì khi đó R sẽ hiểu đó là một giá trị màu cố định chứ không phải biến nhóm.

**Tình huống 2: điểm và xu hướng**

```r
ggplot(data = penguins) +
  geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g)) +
  geom_smooth(mapping = aes(x = flipper_length_mm, y = body_mass_g), method = "loess")
```

Lớp điểm cho thấy từng quan sát; lớp smooth ước lượng một đường xu hướng mượt. Dấu `+` nối các lớp của một biểu đồ. Không dùng `%>%` để nối geom với biểu đồ. Đường làm mịn tóm tắt xu hướng và không thay thế các điểm hay chứng minh quan hệ nhân quả.

**Tình huống 3: chia theo hai biến và chú thích**

```r
ggplot(data = penguins) +
  geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g)) +
  facet_grid(sex ~ species) +
  labs(title = "Chiều dài vây và khối lượng", subtitle = "So sánh theo nhóm") +
  annotate("text", x = 220, y = 3500, label = "Vị trí chú thích")
```

`facet_grid(sex ~ species)` sắp xếp ô theo giới tính ở hàng và loài ở cột. `labs()` đặt tiêu đề và phụ đề bên ngoài vùng dữ liệu. `annotate()` đặt văn bản tại tọa độ đã chỉ định bên trong vùng vẽ. Hãy cân nhắc vị trí để nội dung không che khuất điểm.

## 7. Những lỗi thường gặp

- **Ánh xạ biến và đặt giá trị cố định:** `aes(color = species)` ánh xạ màu theo loài; `color = "purple"` đặt một màu cố định. Không đặt tên biến trong ngoặc kép như một giá trị màu.
- **Geom và aesthetic:** geom quyết định hình thức như điểm hay cột; aesthetic quyết định thuộc tính như màu và vị trí. Đổi màu không biến biểu đồ điểm thành biểu đồ cột.
- **`color` và `fill`:** với cột, `color` thường là màu viền, `fill` là màu phần bên trong. Ánh xạ `fill` theo nhóm có thể tạo cột chồng.
- **`facet_wrap()` và `facet_grid()`:** wrap thường chia theo một biến; grid dùng cấu trúc hàng và cột cho hai biến.
- **`labs()` và `annotate()`:** labs đặt nhãn chung như tiêu đề, phụ đề, caption; annotate đặt nội dung ở vị trí cụ thể trong biểu đồ.
- **`+` và `%>%`:** dùng `+` để thêm lớp ggplot. Đặt dấu cộng ở cuối dòng trước; để dấu cộng đầu dòng dễ khiến R hiểu sai biểu thức.
- **Tên hàm và tên cột:** R phân biệt chữ hoa chữ thường. `geom_point()` không giống `Geom_Point()`; hãy kiểm tra tên biến như `flipper_length_mm`.
- **Dấu ngoặc:** mỗi dấu mở phải có dấu đóng. Khi báo lỗi phân tích cú pháp, hãy dò từ lời gọi hàm ngoài vào trong.
- **Làm mịn và dữ liệu gốc:** đường smooth giúp nhìn xu hướng, nhưng không hiển thị từng quan sát thay cho geom điểm.
- **Lưu qua thiết bị:** sau khi mở `png()` hoặc `pdf()`, cần vẽ biểu đồ rồi đóng thiết bị bằng `dev.off()`; quên bước này có thể khiến tệp chưa được hoàn tất.

## 8. Câu hỏi ôn tập

### Câu 1

Trong ggplot2, thành phần nào quyết định dữ liệu được biểu diễn bằng điểm, thanh hay đường?

A. Aesthetic  
B. Geom  
C. Facet  
D. Caption  

**Đáp án:** B. **Giải thích:** Geom chọn hình thức hình học. Aesthetic ánh xạ thuộc tính trực quan; facet chia ô; caption là nhãn dưới biểu đồ.

### Câu 2

Đoạn mã sau sẽ làm gì?

```r
ggplot(data = penguins) +
  geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g, color = species))
```

A. Vẽ biểu đồ cột về số loài  
B. Vẽ điểm với màu được ánh xạ theo loài  
C. Tô mọi điểm cùng một màu cố định  
D. Chia thành ô theo loài  

**Đáp án:** B. **Giải thích:** `geom_point()` vẽ điểm, còn `aes(color = species)` ánh xạ biến loài vào màu. Không có geom cột hay facet; màu không phải giá trị cố định.

### Câu 3

Trong mã ggplot2 nào dưới đây, mọi điểm được đặt cùng màu tím cố định?

A. `geom_point(mapping = aes(color = species))`  
B. `geom_point(aes(color = body_mass_g))`  
C. `geom_point(color = "purple")`  
D. `geom_point(mapping = aes(fill = species))`  

**Đáp án:** C. **Giải thích:** Giá trị màu nằm ngoài `aes()`, nên áp dụng đồng nhất. Các lựa chọn khác ánh xạ màu hoặc fill với biến dữ liệu.

### Câu 4

Bạn muốn phân biệt loài trong biểu đồ cột bằng màu tô bên trong cột. Ánh xạ nào phù hợp?

A. `aes(fill = species)`  
B. `aes(color = species)`  
C. `aes(shape = species)`  
D. `aes(alpha = species)`  

**Đáp án:** A. **Giải thích:** `fill` điều khiển phần bên trong cột. `color` thường điều khiển viền; shape và alpha không phải màu tô cột.

### Câu 5

(Chọn nhiều) Hai lựa chọn nào phù hợp để giảm hiện tượng các điểm dữ liệu chồng lên nhau?

A. Dùng `geom_jitter()`  
B. Đổi tiêu đề bằng `labs()`  
C. Dùng facet để tách nhóm thành các ô  
D. Lưu tệp bằng `ggsave()`  

**Đáp án:** A, C. **Giải thích:** Jitter dịch chuyển điểm nhẹ; facet chia nhóm ra ô riêng. Tiêu đề và thao tác lưu không trực tiếp giảm chồng lấp điểm.

### Câu 6

Chọn cách chia phù hợp nếu muốn tạo ô biểu đồ riêng cho từng loài chim cánh cụt.

A. `facet_grid(sex ~ species)`  
B. `facet_wrap(~species)`  
C. `labs(species = "Loài")`  
D. `annotate("text", label = "species")`  

**Đáp án:** B. **Giải thích:** `facet_wrap(~species)` chia theo một biến. Grid ở A dùng hai chiều; labs và annotate thêm chữ chứ không phân ô.

### Câu 7

Muốn sắp xếp biểu đồ theo hàng là giới tính và cột là loài, nên dùng lựa chọn nào?

A. `facet_wrap(~sex + species)`  
B. `facet_grid(species ~ sex)`  
C. `facet_grid(sex ~ species)`  
D. `labs(title = "sex ~ species")`  

**Đáp án:** C. **Giải thích:** Trong `facet_grid(rows ~ columns)`, biến trước dấu ngã là hàng và biến sau là cột. B đảo vị trí; A và D không diễn tả đúng bố cục yêu cầu.

### Câu 8

Nhận định nào đúng về `geom_smooth()`?

A. Luôn vẽ từng quan sát thành một điểm  
B. Có thể thêm đường xu hướng mượt; loess thường dùng cho dữ liệu ít và gam cho dữ liệu nhiều  
C. Chia biểu đồ theo một biến  
D. Lưu biểu đồ thành tệp PNG  

**Đáp án:** B. **Giải thích:** Smooth thêm đường xu hướng; loess và gam là hai phương pháp được đề cập. Điểm thuộc geom_point, chia ô là facet, lưu PNG có thể dùng thiết bị hoặc ggsave.

### Câu 9

Điền phương thức làm mịn thường được gợi ý cho tập dữ liệu lớn trong module: `geom_smooth(method = "_____")`.

A. `point`  
B. `jitter`  
C. `gam`  
D. `facet`  

**Đáp án:** C. **Giải thích:** Gam được gợi ý cho dữ liệu nhiều; loess thường dùng cho ít điểm. Các đáp án khác không phải phương thức làm mịn này.

### Câu 10

Câu nào mô tả đúng sự khác nhau giữa `labs()` và `annotate()`?

A. Labs đặt nhãn chung; annotate đặt nội dung tại tọa độ trong biểu đồ  
B. Labs tạo điểm; annotate tạo cột  
C. Labs lưu tệp; annotate mở thiết bị đồ họa  
D. Hai hàm đều chỉ dùng để ánh xạ màu  

**Đáp án:** A. **Giải thích:** `labs()` đặt title, subtitle, caption; `annotate()` có thể thêm văn bản hoặc yếu tố tại tọa độ cụ thể.

### Câu 11

Đoạn mã nào lưu biểu đồ ggplot có tên `p` thành tệp PNG bằng `ggsave()`?

A. `ggsave("bieudo.png", plot = p)`  
B. `png(p, "bieudo.png")`  
C. `dev.off("bieudo.png")`  
D. `labs("bieudo.png", plot = p)`  

**Đáp án:** A. **Giải thích:** `ggsave()` nhận tên tệp và biểu đồ để lưu. `png()` mở thiết bị; `dev.off()` đóng thiết bị; labs đặt nhãn.

### Câu 12

Hoàn thiện quy trình lưu biểu đồ bằng thiết bị PNG: mở thiết bị, vẽ biểu đồ R, rồi gọi hàm nào để hoàn tất và đóng thiết bị?

A. `ggplot()`  
B. `aes()`  
C. `dev.off()`  
D. `facet_wrap()`  

**Đáp án:** C. **Giải thích:** Sau khi gọi `png("bieudo.png")` và vẽ, `dev.off()` đóng thiết bị và hoàn tất tệp. Các lựa chọn khác không đóng thiết bị.

### Câu 13

Đúng hay sai: `ggplot(data = penguins) %>% geom_point()` là cách chuẩn để nối lớp geom vào biểu đồ ggplot2.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Các lớp ggplot được nối bằng dấu `+`. Pipe có thể dùng trong quy trình xử lý dữ liệu, nhưng không thay dấu cộng để thêm geom.

### Câu 14

Đoạn mã sau có lỗi gì? Hãy nêu cách sửa.

```r
ggplot(data = penguins) +
  geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g)
```

**Đáp án:** Thiếu dấu ngoặc đóng cho lời gọi `geom_point()`. Sửa bằng cách thêm `)` ở cuối để đóng `aes()` và `geom_point()`: `geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g))`. **Giải thích:** Mỗi dấu ngoặc mở phải có dấu đóng tương ứng.

### Câu 15

Đoạn mã có `Geom_Point()` thay vì `geom_point()`. Vì sao R báo không tìm thấy hàm, và cách sửa là gì?

**Đáp án:** R phân biệt chữ hoa chữ thường; viết đúng tên hàm là `geom_point()`. **Giải thích:** Tên hàm phải khớp chính xác cả chữ hoa lẫn chữ thường.

### Câu 16

Hãy viết một câu lệnh ggplot2 dùng `geom_point()` để biểu diễn chiều dài vây trên trục x và khối lượng cơ thể trên trục y từ bảng `penguins`.

**Đáp án:** `ggplot(data = penguins) + geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g))`. **Giải thích:** Câu lệnh chọn bảng, chọn geom điểm và ánh xạ đúng hai cột vào trục.

### Câu 17

Đúng hay sai: `facet_wrap(~species)` và `facet_grid(sex ~ species)` đều tạo biểu đồ con; cách thứ hai bố trí theo hai biến hàng và cột.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cả hai cách đều chia nhỏ biểu đồ. Wrap ở ví dụ chia theo một biến; grid dùng công thức hàng ~ cột với hai biến.

### Câu 18

Nêu một khác biệt giữa biểu đồ dùng `geom_point()` và biểu đồ dùng `geom_bar()`, đồng thời cho biết mỗi geom phù hợp với kiểu biểu diễn nào.

**Đáp án:** `geom_point()` biểu diễn quan sát bằng điểm, thường dùng xem quan hệ giữa các biến số; `geom_bar()` biểu diễn dữ liệu bằng thanh để so sánh hoặc thể hiện số lượng. **Giải thích:** Chọn geom theo câu hỏi và kiểu dữ liệu cần truyền đạt.

## 9. Tóm tắt kiến thức

- ggplot2 xây dựng biểu đồ bằng cách kết hợp dữ liệu, ánh xạ thẩm mỹ và geom.
- `aes()` ánh xạ biến vào vị trí, màu, kích thước, hình dạng hoặc độ trong suốt; thiết lập ngoài `aes()` thường là giá trị cố định.
- Point thể hiện quan sát, smooth làm nổi bật xu hướng, jitter giúp giảm chồng lấp; bar dùng để biểu diễn bằng thanh.
- Facet chia dữ liệu thành biểu đồ con: wrap thường theo một biến, grid theo cấu trúc hàng và cột.
- `labs()` đặt nhãn chung; `annotate()` đặt chú thích trực tiếp tại vị trí trên biểu đồ.
- Dùng `+` để nối lớp ggplot; kiểm tra tên hàm, tên cột và dấu ngoặc khi sửa lỗi.
- `ggsave()` lưu biểu đồ; thiết bị PNG hoặc PDF cần được đóng bằng `dev.off()`.

## 10. Bài học tiếp theo

Tiếp tục với [R Markdown là gì: lợi ích, thành phần và tài nguyên học](../06-bao-cao-bang-r-markdown/01-r-markdown-la-gi-loi-ich-va-tai-nguyen.md), nơi bạn sẽ tìm hiểu cách kết hợp mã R, văn bản và kết quả để tạo báo cáo.
