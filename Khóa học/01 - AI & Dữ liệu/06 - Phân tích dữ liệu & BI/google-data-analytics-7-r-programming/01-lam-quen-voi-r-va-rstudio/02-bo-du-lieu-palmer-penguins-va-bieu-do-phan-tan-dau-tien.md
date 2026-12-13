---
id: "gda-rprog--02"
title: "Bộ dữ liệu Palmer Penguins và biểu đồ phân tán đầu tiên bằng R"
description: "Nhận diện bộ dữ liệu Palmer Penguins và tạo, phân nhóm, lưu biểu đồ phân tán bằng R gốc và ggplot2."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "truc-quan-hoa"]
objectives:
  - "Giải thích được Palmer Penguins gồm những thông tin và cấu trúc nào."
  - "Vận dụng plot() để vẽ và gắn nhãn biểu đồ phân tán trong R."
  - "So sánh cách biểu diễn nhóm bằng màu, hình dạng và facet trong ggplot2."
  - "Tạo và lưu biểu đồ ggplot2 có tiêu đề, nhãn trục và màu theo loài."
prerequisites:
  - "Lập trình, ngôn ngữ R và cuộc so sánh R với Python"
assessment: true
---

# Bộ dữ liệu Palmer Penguins và biểu đồ phân tán đầu tiên bằng R
> [!SUMMARY] Tóm tắt nhanh
> Bài này dùng dữ liệu chim cánh cụt để kiểm tra mối liên hệ giữa chiều dài cánh và khối lượng cơ thể. Bạn sẽ tạo biểu đồ bằng R gốc, rồi xem cách ggplot2 phân biệt loài, chia ô và lưu hình.

## 1. Tổng quan

Một bảng dữ liệu có nhiều cột sẽ khó đọc nếu chỉ nhìn từng con số riêng lẻ. Biểu đồ giúp ta nhìn ra mẫu hình và mối quan hệ có thể có giữa các biến. Trong bài này, ta khám phá Palmer Penguins, bộ dữ liệu quen thuộc dùng trong giảng dạy và trực quan hóa. Đây là bước làm quen thực tế với R; các hàm đồ họa sẽ được học kỹ hơn ở các module sau.

## 2. Mục tiêu học tập

- [ ] Giải thích được Palmer Penguins gồm những thông tin và cấu trúc nào.
- [ ] Vận dụng `plot()` để vẽ và gắn nhãn biểu đồ phân tán trong R.
- [ ] So sánh cách biểu diễn nhóm bằng màu, hình dạng và `facet` trong ggplot2.
- [ ] Tạo và lưu biểu đồ ggplot2 có tiêu đề, nhãn trục và màu theo loài.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Lập trình, ngôn ngữ R và cuộc so sánh R với Python](./01-lap-trinh-ngon-ngu-r-va-so-sanh-r-voi-python.md), giới thiệu R như một ngôn ngữ dùng để phân tích dữ liệu. Hai ý cần nhớ: dữ liệu thường được tổ chức thành hàng và cột; một biểu đồ phân tán đặt giá trị của hai biến lên hai trục để xem chúng thay đổi cùng nhau ra sao.

## 4. Thử đoán trước

1. Nếu khối lượng cơ thể tăng cùng chiều dài cánh, các điểm trên biểu đồ có thể tạo thành hình dạng nào?
2. Với ba loài chim, màu sắc có thể giúp ta nhận ra điều gì?
3. Nếu tô điểm bằng màu trong `plot()` của R gốc, R có tự tạo chú giải tên loài không?

## 5. Kiến thức cốt lõi

### 5.1. Palmer Penguins là gì?

**Palmer Penguins** (bộ dữ liệu chim cánh cụt Palmer) ghi nhận ba loài chim cánh cụt sống ở quần đảo Palmer, Nam Cực. Dữ liệu có các thông tin như khối lượng cơ thể, chiều dài cánh và chiều dài mỏ. Bộ dữ liệu gồm 344 dòng và 8 cột. Tên cột gồm `species`, `island`, `bill_length_mm`, `bill_depth_mm`, `flipper_length_mm`, `body_mass_g`, `sex` và `year`. Đây là dữ liệu phổ biến trong giảng dạy và thực hành trực quan hóa.

Để dùng bộ dữ liệu trong R, cài gói một lần, sau đó nạp gói trong mỗi phiên làm việc cần dùng:

```r
install.packages("palmerpenguins")
library(palmerpenguins)
data("penguins", package = "palmerpenguins")
```

`penguins` là tên khung dữ liệu. Dấu `$` chọn một cột, chẳng hạn `penguins$body_mass_g` lấy khối lượng cơ thể.

### 5.2. Câu hỏi và biểu đồ phân tán

Ta muốn kiểm tra dự đoán: chim có khối lượng lớn hơn thường có cánh dài hơn. **Biểu đồ phân tán** (scatterplot) phù hợp để xem mối quan hệ giữa hai biến số. Mỗi điểm biểu diễn một quan sát; vị trí ngang là chiều dài cánh, vị trí dọc là khối lượng cơ thể.

```r
plot(penguins$flipper_length_mm, penguins$body_mass_g)
```

Mặc định, đối số thứ nhất được đặt trên trục x và đối số thứ hai trên trục y. Ta có thể gắn nhãn dễ hiểu bằng `xlab` và `ylab`.

### 5.3. Tô màu, hình dạng và chia ô

Trong R gốc, `col` đổi màu điểm. Ví dụ `col = "purple"` tô tất cả điểm màu tím. Nếu `col = penguins$species`, màu được gán theo giá trị loài, nhưng `plot()` không tự thêm chú giải. Có thể phân biệt nhóm bằng ký hiệu điểm với đối số `pch`; khi dùng `as.factor(penguins$species)`, R gán hình dạng theo nhóm phân loại.

Trong ggplot2, **facet** (chia biểu đồ thành các ô theo nhóm) tạo một biểu đồ riêng cho từng loài bằng `facet_wrap(~species)`. Bảng sau tóm tắt những thao tác sẽ gặp:

| Bước | Mã | Tác dụng |
|---|---|---|
| Vẽ điểm | `plot(x, y)` hoặc `geom_point()` | Thể hiện từng quan sát theo hai biến số |
| Đặt nhãn | `xlab()` và `ylab()` | Nêu rõ ý nghĩa và đơn vị của hai trục |
| Tô màu | `col = "purple"` hoặc `color = species` | Đổi màu mọi điểm hoặc mã hóa nhóm bằng màu |
| Đổi ký hiệu | `pch = as.factor(species)` | Dùng hình dạng điểm để phân biệt nhóm trong R gốc |
| Chia ô | `facet_wrap(~species)` | Tạo các ô nhỏ riêng theo loài |
| Lưu hình | `ggsave("penguins_scatterplot.png")` | Ghi biểu đồ ggplot hiện hành ra tệp ảnh |

### 5.4. Luồng từ dữ liệu đến tệp ảnh

```mermaid
flowchart LR
    A["Dữ liệu penguins"] --> B["Biểu đồ phân tán"]
    B --> C["Kiểm tra mẫu hình"]
    C --> D["Lưu tệp ảnh"]
```

## 6. Giải thích chi tiết

Hãy bắt đầu bằng câu hỏi cụ thể và chọn đúng biến. `flipper_length_mm` là chiều dài cánh, tính bằng milimét; `body_mass_g` là khối lượng cơ thể, tính bằng gam. Cặp cột này giúp kiểm tra dự đoán về kích thước chim. Biểu đồ cho ta cái nhìn về chiều hướng, độ phân tán và các nhóm có vẻ khác nhau. Nó chưa chứng minh rằng chiều dài cánh gây ra khối lượng lớn hơn.

> [!TIP] Đọc điểm
> Quan sát tổng thể trước: các điểm có xu hướng đi lên, đi xuống hay không có hướng rõ? Sau đó xem liệu các nhóm loài có chồng lấp nhiều hay tạo thành cụm riêng.

Có hai cách phổ biến để biểu diễn loài. Dùng màu giữ mọi quan sát trong cùng một hệ trục, nên tiện so sánh trực tiếp. Chia ô bằng `facet_wrap()` làm từng nhóm dễ nhìn riêng, nhưng cần đối chiếu trục và khoảng giá trị giữa các ô. Không nên kết luận mọi khác biệt giữa các nhóm chỉ từ màu sắc hay một hình vẽ; hãy xem thêm dữ liệu và bối cảnh.

> [!WARNING] Giới hạn
> Một biểu đồ không xử lý thay dữ liệu thiếu và không giải thích nguyên nhân. Khi đọc dữ liệu thực, cần kiểm tra các giá trị thiếu và cân nhắc xem số quan sát của nhóm có đủ để so sánh hay không.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> `plot()` của R gốc chỉ tô màu theo `col`; hàm này không tự thêm chú giải tên loài. Muốn có chú giải trong biểu đồ base R, cần gọi thêm `legend()`. Với ggplot2, ánh xạ `color = species` trong `aes()` sẽ tự tạo chú giải cho các nhóm màu.

Các ví dụ ở đây chỉ là cái nhìn đầu tiên. `plot()`, `geom_point()`, `facet_wrap()` và các thành phần của ggplot2 sẽ được học kỹ ở các module sau. Khi cần hình có nhãn, màu nhóm và giao diện nhất quán, ggplot2 cung cấp cách kết hợp các lớp trực quan hóa thuận tiện.

## 7. Ví dụ minh họa

Ta sẽ tạo một biểu đồ ggplot2 để xem chiều dài cánh và khối lượng cơ thể, đồng thời phân biệt ba loài bằng màu.

1. Cài gói `palmerpenguins` nếu chưa có, sau đó nạp dữ liệu như phần 5.1. Cài `ggplot2` nếu cần bằng `install.packages("ggplot2")`; nạp bằng `library(ggplot2)`.
2. Gọi `ggplot()` với dữ liệu và ánh xạ biến lên trục, rồi thêm lớp điểm và nhãn:

```r
library(ggplot2)
ggplot(penguins, aes(x = flipper_length_mm, y = body_mass_g, color = species)) +
  geom_point() +
  ggtitle("Mối quan hệ giữa chiều dài cánh và khối lượng cơ thể") +
  xlab("Chiều dài cánh (mm)") +
  ylab("Khối lượng cơ thể (g)") +
  theme_minimal()
```

3. Đọc biểu đồ: mỗi chấm là một quan sát; vị trí ngang và dọc lần lượt biểu diễn chiều dài cánh và khối lượng. Màu thể hiện loài, với chú giải do ggplot2 tạo tự động. Dựa trên hình, ta có thể xem dự đoán có vẻ phù hợp với mẫu hình hay không, nhưng chưa thể kết luận về quan hệ nhân quả.
4. Để tạo biểu đồ riêng cho từng loài, thêm `+ facet_wrap(~species)` sau `geom_point()`. Để chỉ tô mọi điểm một màu trong R gốc, dùng `col = "purple"`; đây là tô một màu chung, không phải phân nhóm.
5. Khi biểu đồ ggplot2 cần lưu đang là biểu đồ hiện hành, gọi `ggsave("penguins_scatterplot.png")`. Trong RStudio, mở tab Files để tìm tệp đã lưu trong thư mục làm việc.

Kết quả là biểu đồ phân tán có màu theo loài, tiêu đề và nhãn trục rõ ràng; không cần tự đoán con số thống kê nào từ một hình minh họa.

## 8. Thực hành

Tự tạo biểu đồ phân tán bằng `plot()` để so sánh chiều dài cánh với khối lượng cơ thể. Đặt nhãn trục bằng tiếng Việt và tô toàn bộ điểm màu tím. Sau đó thử biểu diễn loài bằng màu trong ggplot2, chia ô theo loài và lưu biểu đồ thành `penguins_scatterplot.png`.

- [ ] Nạp gói và dữ liệu `palmerpenguins`.
- [ ] Đặt `flipper_length_mm` lên trục x và `body_mass_g` lên trục y.
- [ ] Thêm nhãn trục cho biểu đồ R gốc.
- [ ] Dùng `color = species` trong `aes()` của ggplot2.
- [ ] Thử `facet_wrap(~species)` và lưu biểu đồ bằng `ggsave()`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

R gốc với nhãn trục và màu tím:

```r
plot(
  penguins$flipper_length_mm,
  penguins$body_mass_g,
  xlab = "Chiều dài cánh (mm)",
  ylab = "Khối lượng cơ thể (g)",
  col = "purple"
)
```

Phiên bản ggplot2 chia ô theo loài và lưu hình:

```r
ggplot(penguins, aes(x = flipper_length_mm, y = body_mass_g, color = species)) +
  geom_point() +
  facet_wrap(~species) +
  xlab("Chiều dài cánh (mm)") +
  ylab("Khối lượng cơ thể (g)")

ggsave("penguins_scatterplot.png")
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm trục x với trục y** — đối số thứ nhất của `plot(x, y)` nằm ngang; đối số thứ hai nằm dọc. Kiểm tra tên biến và nhãn trục trước khi diễn giải.
- **Nhầm tô màu với tạo chú giải** — `col = "purple"` chỉ tô một màu; `col = penguins$species` gán màu nhóm nhưng R gốc không tự thêm chú giải. ggplot2 tạo chú giải khi ánh xạ `color = species` trong `aes()`.
- **Nhầm `pch` với `col`** — `pch` đổi hình dạng ký hiệu điểm, còn `col` đổi màu.
- **Nhầm `facet_wrap()` với chú giải** — facet tạo nhiều ô nhỏ; chú giải giải thích mã màu trong một hay nhiều ô.

## 10. Giải thích bằng lời của bạn

1. Palmer Penguins ghi nhận đối tượng nào và có những kiểu thông tin nào?
2. Vì sao biểu đồ phân tán phù hợp để xem chiều dài cánh và khối lượng cơ thể?
3. Màu, hình dạng điểm và chia ô giúp thể hiện nhóm theo những cách nào?
4. Bạn sẽ giải thích ra sao nếu biểu đồ có xu hướng nhưng vẫn còn nhiều điểm phân tán?

## 11. Câu hỏi ôn tập

### Câu 1

Palmer Penguins ghi nhận thông tin về những đối tượng nào?

A. Ba loài chim cánh cụt ở quần đảo Palmer, Nam Cực  
B. Các loài cá ở vùng biển nhiệt đới  
C. Các loài chim trên toàn bộ Nam Cực  
D. Ba nhóm động vật có vú ở quần đảo Palmer  

**Đáp án:** A. **Giải thích:** Bộ dữ liệu ghi nhận ba loài chim cánh cụt sống ở quần đảo Palmer, Nam Cực; các lựa chọn khác nêu sai nhóm động vật hoặc địa điểm.

### Câu 2

Bộ dữ liệu Palmer Penguins có cấu trúc nào?

A. 344 cột và 8 dòng  
B. 344 dòng và 8 cột  
C. 8 dòng và 3 cột  
D. 3 dòng và 344 cột  

**Đáp án:** B. **Giải thích:** Bộ dữ liệu có 344 quan sát (dòng) và 8 biến (cột); các lựa chọn còn lại đảo hoặc thay đổi cấu trúc.

### Câu 3

Muốn kiểm tra mối quan hệ giữa chiều dài cánh và khối lượng cơ thể, loại biểu đồ nào phù hợp nhất?

A. Biểu đồ tròn  
B. Biểu đồ thanh cho một biến phân loại  
C. Biểu đồ phân tán  
D. Sơ đồ luồng  

**Đáp án:** C. **Giải thích:** Biểu đồ phân tán thể hiện đồng thời hai biến số bằng vị trí điểm; các loại còn lại không phù hợp bằng để xem mối quan hệ này.

### Câu 4

Trong R gốc, đoạn `plot(penguins$flipper_length_mm, penguins$body_mass_g, col = "purple")` làm gì?

A. Đặt khối lượng lên trục x và chiều dài cánh lên trục y  
B. Chỉ giữ lại chim màu tím trong dữ liệu  
C. Thêm chú giải tên loài  
D. Vẽ hai biến với tất cả điểm màu tím  

**Đáp án:** D. **Giải thích:** `plot()` dùng đối số đầu làm trục x, đối số sau làm trục y; `col = "purple"` tô mọi điểm màu tím, không lọc dữ liệu và không tạo chú giải loài.

### Câu 5

Chọn tất cả phát biểu đúng về cách thể hiện loài (chọn nhiều).

A. `facet_wrap(~species)` có thể tạo ô riêng cho từng loài trong ggplot2.  
B. `pch` là tham số dùng để đổi nhãn trục x.  
C. `aes(color = species)` trong ggplot2 ánh xạ màu theo loài và tạo chú giải.  
D. `col = penguins$species` trong `plot()` tự tạo chú giải loài.  

**Đáp án:** A, C. **Giải thích:** Facet chia thành ô theo loài; ánh xạ màu trong ggplot2 tự sinh chú giải. `pch` điều khiển ký hiệu điểm, còn `plot()` không tự tạo chú giải khi gán `col` theo nhóm.

### Câu 6

Đúng hay sai: Trong `ggplot2`, `ggsave("penguins_scatterplot.png")` có thể lưu biểu đồ ggplot hiện hành thành tệp ảnh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `ggsave()` lưu biểu đồ ggplot hiện hành ra tệp có tên đã chỉ định; cần lưu ý thư mục làm việc để tìm tệp.

### Câu 7

Nêu ngắn gọn vì sao biểu đồ phân tán có thể gợi ý mối quan hệ nhưng không chứng minh quan hệ nhân quả.

**Đáp án:** Biểu đồ cho thấy hai biến có thể thay đổi cùng nhau trong các quan sát, nhưng không chứng minh rằng thay đổi ở biến này gây ra thay đổi ở biến kia. Cần thêm bằng chứng và xem xét các yếu tố khác.

## 12. Tóm tắt kiến thức

- Palmer Penguins ghi nhận ba loài chim cánh cụt ở quần đảo Palmer; dữ liệu có 344 dòng và 8 cột.
- Biểu đồ phân tán phù hợp để xem mối quan hệ giữa hai biến số như chiều dài cánh và khối lượng cơ thể.
- Trong R gốc, `plot()` vẽ điểm; `xlab`, `ylab`, `col` và `pch` lần lượt hỗ trợ nhãn trục, màu và hình dạng.
- `plot()` không tự tạo chú giải cho màu nhóm; ggplot2 tạo chú giải khi ánh xạ `color = species` trong `aes()`.
- `facet_wrap()` chia biểu đồ theo nhóm; `ggtitle()` thêm tiêu đề và `ggsave()` lưu hình.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo là [Lập trình là gì: cú pháp, lợi ích và các ngôn ngữ theo lĩnh vực](./03-lap-trinh-cu-phap-va-ngon-ngu-theo-linh-vuc.md). Bài đó mở rộng nền tảng về cách chương trình được viết và dùng trong các lĩnh vực khác nhau.
