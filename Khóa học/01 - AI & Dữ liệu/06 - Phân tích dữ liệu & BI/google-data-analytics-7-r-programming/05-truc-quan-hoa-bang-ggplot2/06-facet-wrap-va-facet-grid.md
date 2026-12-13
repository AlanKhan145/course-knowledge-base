---
id: "gda-rprog--36"
title: "Chia nhỏ biểu đồ với facet_wrap và facet_grid"
description: "Sau bài này, bạn có thể chọn và áp dụng facet_wrap() hoặc facet_grid() để so sánh các nhóm dữ liệu trong ggplot2."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ggplot2", "truc-quan-hoa"]
objectives:
  - "Giải thích faceting và nêu lợi ích khi chia biểu đồ theo nhóm."
  - "So sánh facet_wrap() và facet_grid() theo số biến phân nhóm và cách sắp xếp."
  - "Vận dụng facet_wrap() và facet_grid() với dữ liệu penguins."
  - "Nhận biết ảnh hưởng của giá trị thiếu khi tạo facet."
prerequisites:
  - "Chọn geom: point, smooth, jitter, bar và làm mịn dữ liệu"
assessment: true
---

# Chia nhỏ biểu đồ với facet_wrap và facet_grid

> [!SUMMARY] Tóm tắt nhanh
> Faceting tạo nhiều ô biểu đồ từ cùng một biểu đồ nền để so sánh các nhóm dữ liệu. Bài này hướng dẫn chọn facet_wrap() cho một biến và facet_grid() cho hai biến.

## 1. Tổng quan

Ở bài [Chọn geom: point, smooth, jitter, bar và làm mịn dữ liệu](./05-chon-geom-point-smooth-jitter-bar.md), bạn đã lựa chọn cách biểu diễn dữ liệu bằng các hình học như điểm hoặc đường. Khi một biểu đồ chứa nhiều nhóm, các điểm có thể chồng lấp và xu hướng riêng của từng nhóm khó nhìn thấy. **Faceting** (chia biểu đồ thành các ô riêng theo nhóm) giải quyết vấn đề đó bằng cách lặp lại cùng một cấu trúc biểu đồ cho từng nhóm hoặc tổ hợp nhóm. Trong ggplot2, hai cách phổ biến là facet_wrap() và facet_grid().

## 2. Mục tiêu học tập

- [ ] Giải thích faceting và nêu lợi ích khi chia biểu đồ theo nhóm.
- [ ] So sánh facet_wrap() và facet_grid() theo số biến phân nhóm và cách sắp xếp.
- [ ] Vận dụng facet_wrap() và facet_grid() với dữ liệu penguins.
- [ ] Nhận biết ảnh hưởng của giá trị thiếu khi tạo facet.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ cách tạo biểu đồ bằng ggplot(), chỉ định dữ liệu và ánh xạ biến vào trục bằng aes(), rồi thêm geom_point() hoặc hình học phù hợp. Bài trước, [Chọn geom: point, smooth, jitter, bar và làm mịn dữ liệu](./05-chon-geom-point-smooth-jitter-bar.md), giải thích cách chọn hình học; ở đây ta giữ nguyên biểu đồ nền và chỉ thay cách chia ô.

Một ô facet là phần biểu đồ chỉ hiển thị các dòng thuộc một nhóm. Các ô thường dùng cùng trục và cùng kiểu hình học, nhờ vậy người xem có thể đối chiếu trực tiếp. Tập dữ liệu penguins có các cột như species (loài), sex (giới tính), flipper_length_mm (chiều dài vây chèo, mm) và body_mass_g (khối lượng cơ thể, g).

## 4. Thử đoán trước

1. Nếu muốn tạo một ô riêng cho mỗi loài chim cánh cụt, bạn sẽ chia theo một hay hai biến?
2. Với facet_grid(sex ~ species), biến nào nằm theo hàng, biến nào theo cột?
3. Nếu một cột phân nhóm có giá trị thiếu, điều gì có thể xuất hiện trong lưới facet?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao chia biểu đồ?

Faceting chia dữ liệu và hiển thị mỗi nhóm trên một đồ thị riêng biệt. Thay vì ép tất cả nhóm vào một vùng duy nhất, ta xem các nhóm cạnh nhau. Cách này có thể làm lộ ra mô hình mới hoặc mối quan hệ giữa các biến, tập trung sự chú ý vào một nhóm hay tập con, và đơn giản hóa biểu đồ khi có nhiều nhóm.

Giả sử cửa hàng bán quần áo cho trẻ em và người lớn. Một biểu đồ doanh số tổng hợp có thể che giấu khác biệt giữa hai nhóm khách hàng. Hai ô riêng giúp so sánh xu hướng doanh số trong từng nhóm. Tương tự, khảo sát nhân viên có thể được chia thành nhân viên mới và nhân viên lâu năm để xem câu trả lời có khác nhau hay không.

### 5.2. facet_wrap(): một biến, nhiều ô

**facet_wrap()** (chia ô theo một biến và sắp xếp thành dải được cuộn thành lưới) nhận một biến phân nhóm. Cú pháp dùng dấu ngã một vế:

`facet_wrap(~ species)`

Trong ggplot2, dấu `~` mở đầu công thức. Phần bên phải là biến tạo nhóm. Với ví dụ này, dữ liệu được chia thành các ô theo loài chim cánh cụt. Hàm sắp xếp các ô thành hàng hoặc lưới để tận dụng không gian; bạn không cần chỉ định biến hàng và cột riêng.

### 5.3. facet_grid(): hai biến, hàng và cột

**facet_grid()** (chia ô thành lưới theo hàng và cột) thường dùng hai biến phân nhóm. Cú pháp có hai vế quanh dấu ngã:

`facet_grid(sex ~ species)`

Biến bên trái dấu ngã tạo các hàng; biến bên phải tạo các cột. Vì vậy ví dụ trên sắp xếp theo giới tính ở hàng và theo loài ở cột. Mỗi ô tương ứng với một tổ hợp giới tính và loài có trong dữ liệu.

| Đặc điểm | facet_wrap() | facet_grid() |
|---|---|---|
| Số biến phân nhóm điển hình | Một biến | Hai biến |
| Cách viết công thức | `~ species` | `sex ~ species` |
| Bố cục | Các ô được xếp thành dải hoặc lưới | Hàng theo vế trái, cột theo vế phải |
| Phù hợp khi | Muốn xem riêng từng nhóm của một biến | Muốn so sánh tổ hợp của hai biến |

### 5.4. Có thể bỏ bớt một chiều

Nếu lưới có quá nhiều ô hoặc một chiều không giúp trả lời câu hỏi, hãy chỉ giữ biến cần tập trung. Chẳng hạn, dùng facet_wrap(~species) để chỉ phân nhóm theo loài; dùng facet_wrap(~sex) để chỉ phân nhóm theo giới tính. Việc bỏ một biến không loại cột đó khỏi dữ liệu, mà chỉ không dùng nó để tạo ô.

## 6. Giải thích chi tiết

Faceting đặc biệt hữu ích khi màu sắc hoặc hình dạng không đủ để tách nhóm rõ ràng. Mỗi nhóm có vùng riêng, nên các quan sát ít che khuất nhau hơn và xu hướng trong nhóm dễ nhận ra. Người xem cũng có thể so sánh độ dốc, độ phân tán hoặc phạm vi giữa các ô nếu trục được giữ nhất quán.

Một điểm quan trọng là các ô vẫn dùng cùng một biểu đồ nền. Nếu biểu đồ nền là biểu đồ phân tán giữa chiều dài vây chèo và khối lượng, facet chỉ chia các dòng dữ liệu theo nhóm; nó không tự biến biểu đồ thành một phép kiểm định hay kết luận nguyên nhân. Hãy diễn giải xu hướng như mô tả dữ liệu, không khẳng định quan hệ nhân quả chỉ từ hình dạng.

> [!TIP] Chọn theo câu hỏi
> Hỏi “các loài khác nhau ra sao?” thì bắt đầu với facet_wrap(~species). Hỏi “mỗi giới tính trong từng loài ra sao?” thì dùng facet_grid(sex ~ species).

> [!WARNING] Quá nhiều ô
> Nếu chia theo biến có nhiều mức hoặc ghép nhiều biến, biểu đồ có thể tạo quá nhiều ô nhỏ. Khi đó nhãn khó đọc và mỗi ô có ít quan sát. Hãy giảm số biến phân nhóm hoặc chọn nhóm có ý nghĩa với câu hỏi phân tích.

> [!NOTE] Giá trị thiếu
> Cột sex trong penguins có giá trị thiếu. Khi dùng facet_grid(sex ~ species), ggplot2 có thể tạo thêm một hàng cho giá trị NA. Nếu mục tiêu là chỉ so sánh các quan sát có giới tính đã ghi nhận, có thể loại các dòng thiếu trước khi vẽ bằng tidyr::drop_na(sex). Việc này loại quan sát khỏi biểu đồ, vì vậy cần nêu rõ khi báo cáo kết quả.

### 6.1. Tùy chỉnh và giới hạn

Có thể xem xét từng biến riêng để làm rõ mối quan hệ: chỉ species hoặc chỉ sex. Đây là một lựa chọn phân tích, không đơn thuần là trang trí. Trước khi bỏ biến, hãy tự hỏi liệu biến đó có thể giải thích một khác biệt quan trọng không.

Faceting cũng không đảm bảo mọi ô có cùng số quan sát. Một số tổ hợp có thể ít dữ liệu hoặc không có dữ liệu. Khi so sánh, hãy chú ý kích thước mẫu và các giá trị thiếu, đồng thời giữ cách đặt trục nhất quán để tránh tạo ấn tượng sai về mức độ khác biệt. Nếu dữ liệu có nhiều nhóm, nên bắt đầu bằng cách chia theo một biến rồi chỉ thêm chiều thứ hai khi cần.

## 7. Ví dụ minh họa

Giả sử muốn xem khối lượng cơ thể thay đổi ra sao theo chiều dài vây chèo ở các loài chim cánh cụt. Ta có thể tạo biểu đồ phân tán rồi chia thành một ô cho mỗi loài.

Bước 1: Nạp gói chứa bộ dữ liệu và ggplot2. Nếu các gói đã được cài, các lệnh sau nạp chúng vào phiên R:

```r
library(ggplot2)
library(palmerpenguins)
```

Bước 2: Vẽ biểu đồ nền. Chiều dài vây chèo đặt trên trục x, khối lượng cơ thể đặt trên trục y.

```r
ggplot(data = penguins, aes(x = flipper_length_mm, y = body_mass_g)) +
  geom_point() +
  facet_wrap(~species)
```

Bước 3: Đọc kết quả. Biểu đồ có các ô riêng theo loài; mỗi ô chứa các điểm thuộc nhóm tương ứng. Ta có thể so sánh hình dạng phân bố và xu hướng giữa các ô mà không cần gán thêm màu cho từng loài.

Nếu câu hỏi chuyển thành “mối quan hệ có khác nhau theo cả giới tính và loài không?”, dùng lưới hai chiều:

```r
ggplot(data = penguins, aes(x = flipper_length_mm, y = body_mass_g)) +
  geom_point() +
  facet_grid(sex ~ species)
```

Các hàng biểu diễn sex, các cột biểu diễn species. Vì sex có giá trị thiếu, một hàng NA có thể xuất hiện. Nếu muốn bỏ các dòng đó, có thể lọc trước:

```r
penguins_complete_sex <- tidyr::drop_na(penguins, sex)

ggplot(data = penguins_complete_sex,
       aes(x = flipper_length_mm, y = body_mass_g)) +
  geom_point() +
  facet_grid(sex ~ species)
```

## 8. Thực hành

Bạn cần so sánh mối quan hệ giữa chiều dài vây chèo và khối lượng cơ thể theo giới tính. Hãy tự viết mã để chia biểu đồ thành các ô theo sex, sau đó thử đổi sang lưới có hàng theo sex và cột theo species. Kiểm tra điều gì có thể xảy ra với giá trị thiếu.

- [ ] Tạo biểu đồ phân tán với penguins, flipper_length_mm trên trục x và body_mass_g trên trục y.
- [ ] Dùng facet_wrap() để chia riêng theo sex.
- [ ] Dùng facet_grid(sex ~ species) để chia theo hai biến.
- [ ] Ghi lại ảnh hưởng có thể có của NA và quyết định có loại dòng thiếu hay không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mã sau tạo lần lượt hai biểu đồ. Không in số liệu thống kê; chúng chỉ thể hiện các quan sát trong từng nhóm.

```r
library(ggplot2)
library(palmerpenguins)

ggplot(data = penguins, aes(x = flipper_length_mm, y = body_mass_g)) +
  geom_point() +
  facet_wrap(~sex)

ggplot(data = penguins, aes(x = flipper_length_mm, y = body_mass_g)) +
  geom_point() +
  facet_grid(sex ~ species)
```

Biểu đồ đầu chia theo một biến sex. Biểu đồ sau chia theo hai chiều, hàng là sex và cột là species. Nếu không muốn hiển thị các dòng thiếu giới tính, có thể dùng tidyr::drop_na(penguins, sex) trước khi vẽ; cần ghi nhận rằng các quan sát này đã bị loại khỏi biểu đồ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm facet_wrap() với facet_grid()** — facet_wrap() thường chia theo một biến và tự xếp ô; facet_grid() quy định hàng và cột theo hai vế công thức.
- **Nhầm thứ tự hai biến trong facet_grid()** — vế trái dấu ngã là hàng, vế phải là cột; sex ~ species nghĩa là hàng theo sex, cột theo species.
- **Nhầm bỏ một biến phân nhóm với xóa cột khỏi dữ liệu** — bỏ biến khỏi công thức facet chỉ ngừng chia ô theo biến đó, không xóa cột.
- **Nhầm NA là một nhóm có dữ liệu đầy đủ** — NA biểu thị giá trị thiếu; nếu nó tạo thêm ô, cần cân nhắc giữ hay lọc dựa trên mục tiêu phân tích.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích faceting bằng lời của bạn và nêu một tình huống mà nhiều ô dễ đọc hơn một biểu đồ chung.
2. facet_wrap() và facet_grid() khác nhau thế nào về số biến và bố cục?
3. Trong facet_grid(sex ~ species), hãy giải thích cách đọc hàng và cột.
4. Vì sao cần cân nhắc giá trị thiếu ở sex trước khi so sánh các nhóm?

## 11. Câu hỏi ôn tập

### Câu 1

Bạn muốn tạo ô riêng cho từng loài chim cánh cụt bằng một biến phân nhóm. Hàm nào phù hợp nhất?

A. facet_wrap(~species)  
B. facet_grid(sex ~ species)  
C. geom_point(~species)  
D. aes(~species)  

**Đáp án:** A. **Giải thích:** facet_wrap() chia các ô theo một biến; B dùng hai biến, còn C và D không phải cú pháp facet.

### Câu 2

Trong facet_grid(sex ~ species), cách sắp xếp nào đúng?

A. Hàng theo species, cột theo sex  
B. Hàng theo sex, cột theo species  
C. Chỉ chia theo sex, không dùng species  
D. Tự động chọn một biến làm màu và một biến làm hình dạng  

**Đáp án:** B. **Giải thích:** Vế trái dấu ngã tạo hàng và vế phải tạo cột. Các lựa chọn khác đảo thứ tự hoặc mô tả ánh xạ thẩm mỹ thay vì facet.

### Câu 3

Bạn chỉ muốn xem các ô theo giới tính, không cần chia tiếp theo loài. Cách nào phù hợp?

A. facet_grid(species ~ sex)  
B. facet_wrap(~species + sex)  
C. facet_wrap(~sex)  
D. geom_point(sex)  

**Đáp án:** C. **Giải thích:** facet_wrap(~sex) dùng riêng biến sex. A vẫn dùng hai biến; B ghép thêm loài; D không phải cách chỉ định facet.

### Câu 4

Faceting có thể giúp ích thế nào khi biểu đồ chứa nhiều nhóm? (chọn nhiều)

A. Giúp tập trung so sánh các nhóm hoặc tập con  
B. Tự động chứng minh quan hệ nhân quả  
C. Có thể làm xu hướng trong từng nhóm dễ nhận ra  
D. Luôn đảm bảo các nhóm có cùng số quan sát  

**Đáp án:** A, C. **Giải thích:** Các ô riêng làm việc so sánh tập trung hơn và có thể để lộ xu hướng. Faceting không chứng minh nhân quả và không cân bằng số quan sát.

### Câu 5

Nếu sex có giá trị thiếu, facet_grid(sex ~ species) có thể hiển thị một hàng NA.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Giá trị thiếu có thể được biểu diễn như một mức facet riêng. Có thể loại các dòng thiếu trước bằng drop_na() nếu phù hợp với mục tiêu.

### Câu 6

Khi dùng facet_grid(sex ~ species), việc thay công thức thành chỉ chia theo species có nghĩa là cột sex bị xóa khỏi penguins.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Công thức facet chỉ quyết định cách chia ô. Bỏ sex khỏi công thức không xóa cột khỏi dữ liệu.

### Câu 7

Nêu một tình huống thực tế mà faceting giúp so sánh các nhóm, và giải thích nên chia theo biến nào.

**Đáp án:** Với dữ liệu doanh số quần áo, có thể chia theo nhóm quần áo trẻ em và người lớn để so sánh xu hướng giữa hai nhóm. Nếu mỗi dòng đã có biến phân loại nhóm khách hàng, dùng facet_wrap() theo biến đó để tạo một ô cho mỗi nhóm.

## 12. Tóm tắt kiến thức

- Faceting chia dữ liệu thành các ô biểu đồ riêng để tập trung so sánh nhóm hoặc tập con.
- Cách chia này có thể giúp phát hiện mô hình, xu hướng và mối quan hệ trong nhóm, đồng thời giảm sự phức tạp của một biểu đồ nhiều nhóm.
- facet_wrap(~species) dùng một biến và tự sắp xếp các ô.
- facet_grid(sex ~ species) dùng hàng theo sex và cột theo species.
- Có thể bỏ bớt một biến để làm rõ câu hỏi; cần xem xét NA và số quan sát trong từng ô.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Nhãn với labs() và chú thích với annotate()](./07-nhan-labs-va-chu-thich-annotate.md) để đặt tiêu đề, nhãn trục và chú thích giúp người xem hiểu biểu đồ nhanh hơn.
