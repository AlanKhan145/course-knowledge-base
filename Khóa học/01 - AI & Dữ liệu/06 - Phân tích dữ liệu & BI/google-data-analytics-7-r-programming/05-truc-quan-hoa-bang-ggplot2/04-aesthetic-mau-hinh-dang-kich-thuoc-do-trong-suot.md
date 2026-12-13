---
id: "gda-rprog--34"
title: "Aesthetic: màu sắc, hình dạng, kích thước và độ trong suốt"
description: "Bạn sẽ ánh xạ biến dữ liệu vào màu, hình dạng, kích thước và độ trong suốt trong ggplot2 để làm rõ nhóm và xu hướng."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ggplot2", "truc-quan-hoa"]
objectives:
  - "Giải thích aesthetic và vai trò của aes() trong ggplot2."
  - "Phân biệt ánh xạ aesthetic theo biến với thiết lập cố định."
  - "So sánh tác dụng của color, shape, size và alpha."
  - "Vận dụng aesthetic để tạo biểu đồ phân tán dễ đọc."
prerequisites:
  - "Lỗi thường gặp khi vẽ ggplot2 và cách tra cứu trợ giúp"
assessment: true
---

# Aesthetic: màu sắc, hình dạng, kích thước và độ trong suốt
> [!SUMMARY] Tóm tắt nhanh
> Aesthetic là thuộc tính trực quan giúp người đọc nhận ra nhóm, điểm đáng chú ý và xu hướng trong biểu đồ. Bài này hướng dẫn ánh xạ biến vào aesthetic bằng aes() và phân biệt việc đó với thiết lập một kiểu cố định.

## 1. Tổng quan
Một biểu đồ không chỉ đặt dữ liệu lên trục tọa độ mà còn dùng các đặc điểm nhìn thấy được để truyền đạt thông tin. Trong ggplot2, màu sắc, hình dạng, kích thước và độ trong suốt có thể mã hóa thêm các biến. Cách chọn phù hợp giúp người xem phân biệt nhóm mà không phải đọc từng dòng dữ liệu. Đây là bước tiếp theo sau khi đã biết cấu trúc biểu đồ và cách xử lý lỗi cơ bản; bài sau sẽ tập trung chọn loại hình học như điểm hay đường làm mịn.

## 2. Mục tiêu học tập
- [ ] Giải thích aesthetic và vai trò của aes() trong ggplot2.
- [ ] Phân biệt ánh xạ aesthetic theo biến với thiết lập cố định.
- [ ] So sánh tác dụng của color, shape, size và alpha.
- [ ] Vận dụng aesthetic để tạo biểu đồ phân tán dễ đọc.

## 3. Kiến thức cần chuẩn bị
Ôn lại [Lỗi thường gặp khi vẽ ggplot2 và cách tra cứu trợ giúp](./03-loi-thuong-gap-va-cach-tra-cuu-tro-giup-ggplot2.md). Hãy nhớ một biểu đồ ggplot2 thường kết hợp dữ liệu, ánh xạ trong aes() và một lớp hình học như geom_point(). Biểu đồ phân tán đặt một biến trên trục x và một biến trên trục y.

## 4. Thử đoán trước
1. Muốn mỗi loài chim có một màu riêng, bạn đặt color ở đâu?
2. geom_point(color = "purple") tạo màu cố định hay màu thay đổi theo từng nhóm?
3. Vì sao tăng độ trong suốt có thể giúp khi nhiều điểm nằm chồng lên nhau?

## 5. Kiến thức cốt lõi

### 5.1. Aesthetic truyền thông tin bằng hình thức
**Aesthetic** (thuộc tính trực quan) là đặc điểm nhìn thấy được của một dấu biểu diễn dữ liệu, chẳng hạn màu, hình dạng và kích thước của điểm. Với biểu đồ phân tán, mỗi hàng dữ liệu thường trở thành một điểm; aesthetic có thể giúp nhận ra điểm thuộc nhóm nào hoặc giá trị nào lớn hơn.

Dùng aesthetic có chủ đích làm biểu đồ dễ hiểu, làm nổi bật điểm quan trọng, phân biệt nhóm và truyền đạt xu hướng. Thêm quá nhiều đặc điểm cùng lúc lại khiến người xem khó giải mã. Vì vậy, trước khi chọn màu hay hình dạng, hãy xác định câu hỏi mà biểu đồ cần trả lời.

### 5.2. aes() ánh xạ biến vào thuộc tính
**Aesthetic mapping** (ánh xạ thuộc tính trực quan) là mối liên hệ giữa một cột dữ liệu và một đặc điểm hiển thị. Hàm aes() khai báo mối liên hệ đó. Ví dụ aes(x = flipper_length_mm, y = body_mass_g, color = species) đặt chiều dài vây lên trục ngang, khối lượng cơ thể lên trục dọc và dùng màu để phân biệt loài.

Cú pháp tổng quát thường gặp là:

```r
ggplot(data, aes(x = bien_x, y = bien_y, color = bien_nhom)) +
  geom_point()
```

Các tên trong aes() là biến của khung dữ liệu. ggplot2 đọc từng hàng rồi áp dụng ánh xạ tương ứng, đồng thời thường tạo chú giải để giải thích các giá trị của biến.

### 5.3. Bảng các aesthetic thường dùng

| Aesthetic | Tác dụng | Ví dụ |
|---|---|---|
| x | Xác định vị trí ngang | x = flipper_length_mm |
| y | Xác định vị trí dọc | y = body_mass_g |
| color | Mã hóa nhóm hoặc giá trị bằng màu | color = species |
| shape | Mã hóa nhóm bằng hình dạng dấu | shape = species |
| size | Mã hóa giá trị bằng kích thước dấu | size = air_time |
| alpha | Điều chỉnh độ trong suốt | alpha = value |

color và shape thường hữu ích để phân biệt nhóm. size thường hợp với giá trị số vì các giá trị lớn hơn có thể được thể hiện bằng dấu lớn hơn. alpha giảm độ đậm của dấu; các điểm chồng lên nhau có thể nhìn thấy mật độ tốt hơn.

### 5.4. Ánh xạ theo biến và thiết lập cố định
Vị trí của đối số quyết định cách ggplot2 hiểu nó. Đặt một aesthetic bên trong aes() nghĩa là ánh xạ nó theo cột dữ liệu. Đặt bên ngoài aes() trong lớp hình học nghĩa là dùng một giá trị cố định cho lớp đó.

```r
geom_point(color = "purple")
```

Câu lệnh trên tô mọi điểm màu tím. Ngược lại, aes(color = species) dùng giá trị ở cột species để phân màu. Đây là khác biệt quan trọng: "purple" là một giá trị màu trực tiếp, còn species là tên biến cần được ánh xạ.

### 5.5. Nhiều aesthetic trên cùng biểu đồ
Có thể ánh xạ nhiều thuộc tính trong một lần gọi aes(). Cú pháp khái quát có thể viết ggplot(data, aes(x, y, color, size, shape)) + geom_point(), nhưng khi học và đọc mã, nên nêu rõ tên đối số để dễ thấy biến nào đi với thuộc tính nào. Ví dụ dưới đây giả định khung dữ liệu flights_data có các cột distance, dep_delay, carrier và air_time:

```r
ggplot(flights_data, aes(
  x = distance,
  y = dep_delay,
  color = carrier,
  size = air_time,
  shape = carrier
)) +
  geom_point()
```

Mỗi điểm biểu diễn một quan sát. Trục x thể hiện khoảng cách (distance), trục y thể hiện độ trễ khởi hành (dep_delay), màu và hình dạng phân biệt hãng (carrier), còn kích thước thể hiện thời gian bay (air_time). Mã này minh họa cách ánh xạ; việc cùng lúc dùng màu và hình dạng cho một biến có thể dư thừa, và kích thước có thể khiến biểu đồ rối nếu có quá nhiều giá trị.

## 6. Giải thích chi tiết

### Chọn thuộc tính theo kiểu câu hỏi
Nếu câu hỏi là “các loài có phân bố khác nhau không?”, màu sắc hoặc hình dạng có thể làm nhóm nổi bật. Nếu muốn biểu diễn một giá trị số liên tục, kích thước có thể bổ sung thông tin, nhưng cần kiểm tra dấu không che lấp nhau. Độ trong suốt thường hữu ích khi số điểm lớn hoặc nhiều điểm trùng vị trí; nơi dày đặc sẽ đậm hơn nơi thưa.

Các thuộc tính không truyền tải thông tin như nhau. Hình dạng có số kiểu dễ phân biệt hạn chế, còn nhiều màu gần nhau cũng khó đọc. Một thuộc tính nên được dùng khi có lý do rõ ràng, chẳng hạn nhận diện nhóm hoặc chỉ ra giá trị. Bảng chú giải cần khớp với cách người xem hiểu mã hóa.

> [!TIP] Bắt đầu đơn giản
> Hãy tạo biểu đồ với x, y trước, sau đó thêm từng ánh xạ một. Quan sát xem mỗi lớp thông tin mới có giúp trả lời câu hỏi hay chỉ làm biểu đồ phức tạp hơn.

> [!WARNING] Tránh mã hóa quá mức
> Gán màu, hình dạng, kích thước và độ trong suốt cho cùng một biến phân loại thường tạo nhiều chú giải và không thêm thông tin. Chọn một thuộc tính phù hợp, hoặc kết hợp hai thuộc tính khi cần hỗ trợ khả năng tiếp cận.

> [!NOTE] Size và alpha
> size và alpha phù hợp hơn với biến số hoặc biến có thứ tự. Ánh xạ chúng vào biến phân loại như species có thể khiến ggplot2 hiển thị cảnh báo hoặc tạo biểu diễn không hợp lý; ví dụ ánh xạ size = species và alpha = species chỉ minh họa cú pháp, không phải lựa chọn nên dùng. Dùng color hoặc shape để phân biệt loài, và cân nhắc alpha cố định để giảm chồng chéo.

### Vì sao alpha làm rõ chồng chéo
Độ trong suốt thường được đặt trong khoảng từ trong suốt đến đục. Khi các điểm có độ trong suốt, vùng nhiều điểm chồng lên sẽ trông đậm hơn vùng ít điểm. Điều này làm nổi mật độ tương đối mà không phải xóa dữ liệu. Tuy nhiên, nếu điểm quá trong, các quan sát riêng lẻ khó nhìn; nếu quá đục, vùng chồng lấp lại thành một mảng đặc.

Không nhầm giảm chồng chéo với loại bỏ trùng lặp: các điểm vẫn nằm trong biểu đồ, chỉ có vẻ hiển thị khác đi. Khi cần, có thể thay đổi độ trong suốt cố định bên ngoài aes(), hoặc ánh xạ vào một biến có ý nghĩa và phù hợp.

## 7. Ví dụ minh họa
Ta muốn xem chiều dài vây có liên hệ ra sao với khối lượng cơ thể của chim cánh cụt, đồng thời nhận ra từng loài. Bộ dữ liệu penguins của gói palmerpenguins có các cột species, island, bill_length_mm, bill_depth_mm, flipper_length_mm, body_mass_g, sex và year.

Bước 1: Vẽ biểu đồ phân tán cơ bản, chưa mã hóa loài bằng màu:

```r
library(ggplot2)
library(palmerpenguins)

ggplot(penguins, aes(x = flipper_length_mm, y = body_mass_g)) +
  geom_point()
```

Trục x là chiều dài vây tính bằng milimét, trục y là khối lượng cơ thể tính bằng gam. Biểu đồ này cho biết dạng phân bố chung nhưng chưa dễ nhận ra điểm thuộc loài nào.

Bước 2: Thêm color = species bên trong aes():

```r
ggplot(penguins, aes(
  x = flipper_length_mm,
  y = body_mass_g,
  color = species
)) +
  geom_point()
```

Màu theo loài giúp so sánh vị trí các nhóm. Bước 3 có thể dùng hình dạng thay cho màu:

```r
ggplot(penguins, aes(
  x = flipper_length_mm,
  y = body_mass_g,
  shape = species
)) +
  geom_point()
```

Bước 4 kết hợp màu và hình dạng để việc phân nhóm vẫn dễ nhận biết khi in đơn sắc hoặc với người khó phân biệt một số màu:

```r
ggplot(penguins, aes(
  x = flipper_length_mm,
  y = body_mass_g,
  color = species,
  shape = species
)) +
  geom_point()
```

Không nên thêm size = species chỉ để mỗi loài có kích thước riêng: species là biến phân loại, trong khi kích thước phù hợp hơn với giá trị số hoặc có thứ tự. Bước 5: để giảm cảm giác chồng lấp, dùng độ trong suốt cố định cho các điểm:

```r
ggplot(penguins, aes(
  x = flipper_length_mm,
  y = body_mass_g,
  color = species
)) +
  geom_point(alpha = 0.5)
```

Ở đây alpha = 0.5 nằm ngoài aes(), nên mọi điểm có cùng độ trong suốt. Không cần nêu số liệu thống kê của bộ dữ liệu để đọc biểu đồ: hãy quan sát nhóm, khoảng phân bố và mức chồng lấp, rồi chọn cách mã hóa phục vụ câu hỏi.

## 8. Thực hành
Tạo một biểu đồ phân tán với penguins, dùng chiều dài vây trên trục x, khối lượng cơ thể trên trục y, màu theo loài và độ trong suốt cố định để giảm chồng lấp. Sau đó thử thay màu bằng hình dạng và tự giải thích điểm khác nhau.

- [ ] Nạp ggplot2 và palmerpenguins.
- [ ] Tạo biểu đồ chỉ có hai trục và geom_point().
- [ ] Thêm color = species bên trong aes().
- [ ] Đặt alpha = 0.4 bên ngoài aes() trong geom_point().
- [ ] Tạo phiên bản khác dùng shape = species, rồi so sánh khả năng đọc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
library(ggplot2)
library(palmerpenguins)

ggplot(penguins, aes(
  x = flipper_length_mm,
  y = body_mass_g,
  color = species
)) +
  geom_point(alpha = 0.4)
```

Hai biến số nằm trên hai trục; species được ánh xạ màu để phân biệt nhóm. alpha nằm ngoài aes() nên được áp dụng đồng đều cho tất cả điểm.
</details>

## 9. Những lỗi thường gặp
- **Nhầm ánh xạ với thiết lập cố định** — aes(color = species) đổi màu theo biến; color = "purple" ngoài aes() đặt cùng màu cho mọi điểm.
- **Nhầm tên biến với giá trị màu** — trong aes(), viết tên cột species không đặt trong dấu nháy; giá trị màu cố định như "purple" là chuỗi.
- **Nhầm kích thước nhóm với giá trị số** — size = species không biểu diễn có ý nghĩa thứ tự hay độ lớn; dùng size cho biến số hoặc có thứ tự.
- **Nhầm alpha với xóa điểm** — giảm độ đục chỉ thay đổi cách điểm hiện ra, không loại quan sát khỏi dữ liệu.

## 10. Giải thích bằng lời của bạn
Hãy tự viết 4 câu vào ghi chú cá nhân:
1. Aesthetic là gì và có thể giúp người đọc biểu đồ ra sao?
2. aes() làm gì với một cột dữ liệu?
3. Khác nhau thế nào giữa aes(color = species) và geom_point(color = "purple")?
4. Khi nào bạn sẽ chọn shape, size hoặc alpha, và giới hạn nào cần nhớ?

## 11. Câu hỏi ôn tập

### Câu 1
Trong aes(x = flipper_length_mm, y = body_mass_g), hai biến được dùng để làm gì?

A. Đặt tên cho biểu đồ và chú giải  
B. Xác định vị trí dữ liệu trên hai trục  
C. Chọn màu và hình dạng điểm  
D. Lọc các hàng bị thiếu dữ liệu  

**Đáp án:** B. **Giải thích:** x và y ánh xạ biến lên hai trục; chúng không đặt tên, chọn kiểu dấu hay lọc hàng.

### Câu 2
Muốn mỗi loài trong species có màu riêng, cách viết nào phù hợp?

A. geom_point(color = "species")  
B. aes(shape = "species")  
C. aes(color = species)  
D. geom_point(size = species)  

**Đáp án:** C. **Giải thích:** aes(color = species) ánh xạ cột species vào màu. Dấu nháy ở A và B biến tên cột thành chuỗi cố định; kích thước không phải lựa chọn phù hợp cho nhóm loài.

### Câu 3
Câu lệnh geom_point(color = "purple") đặt màu theo cách nào?

A. Mọi điểm của lớp có màu tím  
B. Màu thay đổi theo cột purple  
C. Chỉ điểm bị thiếu dữ liệu có màu tím  
D. Tạo bảng màu theo số lượng nhóm  

**Đáp án:** A. **Giải thích:** color nằm ngoài aes() và nhận một giá trị cố định, nên mọi điểm của lớp dùng cùng màu.

### Câu 4
(Chọn nhiều) Những aesthetic nào thường dùng để phân biệt nhóm phân loại?

A. shape  
B. size  
C. color  
D. alpha  

**Đáp án:** A, C. **Giải thích:** Hình dạng và màu thường mã hóa nhóm. Kích thước và độ trong suốt hợp hơn với biến số hoặc có thứ tự; dùng chúng cho nhóm phân loại dễ gây cảnh báo hoặc hàm ý không phù hợp.

### Câu 5
alpha có thể làm các vùng nhiều điểm chồng lên nhau dễ nhận ra hơn. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Độ trong suốt cho phép vùng chồng lấp hiện đậm hơn, giúp nhận ra mật độ tương đối; nó không xóa các điểm.

### Câu 6
Trong ví dụ chuyến bay, size = air_time biểu diễn điều gì?

A. Hãng bay bằng hình dạng  
B. Thời gian bay bằng kích thước điểm  
C. Độ trễ bằng màu sắc  
D. Khoảng cách bằng độ trong suốt  

**Đáp án:** B. **Giải thích:** size ánh xạ vào air_time, nên giá trị thời gian bay được mã hóa bằng kích thước dấu. Mã ví dụ giả định dữ liệu có các cột đã nêu.

### Câu 7
Giải thích ngắn gọn vì sao aes(color = species) khác với geom_point(color = "purple").

**Đáp án:** aes(color = species) ánh xạ màu theo giá trị trong cột species, nên các loài có thể được thể hiện bằng màu khác nhau. geom_point(color = "purple") đặt màu tím cố định cho toàn bộ điểm trong lớp đó.

## 12. Tóm tắt kiến thức
- Aesthetic là thuộc tính trực quan như vị trí trục, màu sắc, hình dạng, kích thước và độ trong suốt.
- aes() ánh xạ cột dữ liệu vào thuộc tính; ggplot2 dùng ánh xạ đó cho từng quan sát.
- Đặt aesthetic ngoài aes() trong lớp hình học để thiết lập kiểu cố định, ví dụ color = "purple".
- Màu và hình dạng thường giúp phân biệt nhóm; kích thước phù hợp hơn với giá trị số hoặc có thứ tự.
- Alpha có thể làm vùng chồng lấp rõ hơn; chọn độ trong suốt vừa đủ để điểm riêng lẻ vẫn nhìn thấy.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Chọn geom: point, smooth, jitter, bar và làm mịn dữ liệu](./05-chon-geom-point-smooth-jitter-bar.md) để chọn hình học phù hợp với câu hỏi và kiểu dữ liệu.
