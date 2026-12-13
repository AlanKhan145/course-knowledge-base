---
id: "gda-rprog--32"
title: "Các thành phần của ggplot2 và biểu đồ đầu tiên"
description: "Giải thích các thành phần nền tảng của ggplot2 và vận dụng chúng để tạo biểu đồ phân tán đầu tiên với dữ liệu Palmer Penguins."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "ggplot2"]
objectives:
  - "Giải thích vai trò của dataset, geom, aesthetic, facet, labels và annotations trong biểu đồ ggplot2."
  - "Mô tả quy trình chọn dữ liệu, chọn geom và ánh xạ biến bằng aes()."
  - "Vận dụng cú pháp ggplot() và geom_point() để vẽ biểu đồ phân tán từ penguins."
  - "Kiểm tra tên cột để tránh lỗi khi ánh xạ biến vào biểu đồ."
prerequisites:
  - "Vì sao dùng ggplot2: lợi ích, thư viện khác và nguồn gốc"
assessment: true
---

# Các thành phần của ggplot2 và biểu đồ đầu tiên
> [!SUMMARY] Tóm tắt nhanh
> ggplot2 xây biểu đồ từ dữ liệu và các lớp hình học, với thuộc tính trực quan được nối tới biến qua aes(). Nắm được cấu trúc này giúp bạn tự chọn loại biểu đồ và đọc mã ggplot2 thay vì học thuộc từng hình.

## 1. Tổng quan
Ở bài trước, bạn đã tìm hiểu vì sao ggplot2 hữu ích và ý tưởng ngữ pháp đồ họa đứng sau gói này. Bài này biến ý tưởng đó thành thao tác: chọn dữ liệu, xác định hình học phù hợp và nối biến dữ liệu với vị trí hoặc đặc điểm nhìn thấy trên biểu đồ. Ta sẽ dùng bộ Palmer Penguins để vẽ biểu đồ phân tán đầu tiên. Bốn khái niệm cần nhận diện là aesthetic, geom, facet, labels và annotations; ba khối nền tảng để bắt đầu là tập dữ liệu, geom và aesthetic. Các bài sau sẽ đi sâu vào thuộc tính, loại hình học, chia ô biểu đồ, nhãn và cách xử lý lỗi.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của dataset, geom, aesthetic, facet, labels và annotations trong biểu đồ ggplot2.
- [ ] Mô tả quy trình chọn dữ liệu, chọn geom và ánh xạ biến bằng aes().
- [ ] Vận dụng cú pháp ggplot() và geom_point() để vẽ biểu đồ phân tán từ penguins.
- [ ] Kiểm tra tên cột để tránh lỗi khi ánh xạ biến vào biểu đồ.

## 3. Kiến thức cần chuẩn bị
Đọc [Vì sao dùng ggplot2: lợi ích, thư viện khác và nguồn gốc](./01-vi-sao-dung-ggplot2-nguon-goc-va-loi-ich.md) để nhớ ggplot2 là gói R mô tả biểu đồ theo các thành phần có thể kết hợp. Không cần thuộc nội dung trước mới làm được bài này.

Hai ý cần nhớ: một biểu đồ có thể được xây qua nhiều lớp; dữ liệu thường nằm trong khung dữ liệu, nơi mỗi biến là một cột. Trong mã R, tên cột phải khớp chính xác với tên trong dữ liệu.

## 4. Thử đoán trước
1. Muốn thể hiện mỗi cá thể chim bằng một dấu trên mặt phẳng tọa độ, bạn sẽ chọn geom nào?
2. Nếu muốn màu sắc biểu thị loài chim, màu đó nên được nối với biến nào?
3. Tên cột `flipper_length_mm` và `flipper_length` có thể dùng thay nhau không?

## 5. Kiến thức cốt lõi

### 5.1. Biểu đồ như các khối xây dựng
**ggplot2** là một gói R để tạo biểu đồ có thể tùy chỉnh. Gói dựa trên **grammar of graphics** (ngữ pháp đồ họa): mô tả biểu đồ bằng những thành phần có vai trò riêng, rồi kết hợp chúng. Có thể hình dung như lắp ráp khối: dữ liệu cung cấp thông tin, geom biến thông tin thành hình, còn aesthetic quyết định hình được đặt và thể hiện ra sao.

Ba thành phần nền tảng là tập dữ liệu, geom và aesthetic. Bạn chọn dữ liệu, thêm một lớp hình học và ánh xạ các biến vào thuộc tính phù hợp. Biểu đồ hoàn chỉnh có thể có thêm facet, nhãn và chú thích.

| Thành phần | Vai trò | Ví dụ |
|---|---|---|
| Dataset (tập dữ liệu) | Cung cấp các quan sát và biến | `penguins` |
| Geom (đối tượng hình học) | Biểu diễn dữ liệu bằng hình | Điểm cho biểu đồ phân tán |
| Aesthetic (thuộc tính trực quan) | Nối biến với vị trí, màu, kích thước, hình dạng | `x = flipper_length_mm` |
| Facet (chia ô) | Tách dữ liệu thành nhóm và tạo ô biểu đồ riêng | Một ô cho mỗi loài |
| Labels (nhãn) | Đặt tiêu đề, phụ đề và nhãn trục | Tiêu đề giải thích thông điệp |
| Annotations (chú thích) | Thêm ghi chú để làm nổi bật điểm hoặc vùng | Gọi chú ý tới một quan sát |

```mermaid
flowchart LR
    A["Dữ liệu"] --> B["Geom"]
    B --> C["Aes"]
    C --> D["Biểu đồ"]
```

Sơ đồ nhắc ta về dòng suy nghĩ khi dựng một biểu đồ đơn giản. Trong mã thực tế, `aes()` thường được viết bên trong hàm geom; thứ tự cách viết mã không có nghĩa là dữ liệu đi qua ba phép biến đổi độc lập.

### 5.2. Aesthetic: nối biến với đặc điểm nhìn thấy
**Aesthetic** (thuộc tính trực quan) là đặc điểm thị giác của hình, chẳng hạn vị trí, màu sắc, kích thước và hình dạng. Aesthetic có thể được ánh xạ tới biến dữ liệu. Ví dụ, đặt chiều dài vây lên trục x và khối lượng cơ thể lên trục y nghĩa là giá trị của hai biến quyết định vị trí mỗi điểm.

Ánh xạ màu tới `species` sẽ giúp màu biểu thị loài. Đây khác với việc đặt một màu cố định cho mọi điểm: trong ánh xạ, màu mang thông tin từ dữ liệu.

### 5.3. Geom: chọn hình phù hợp với câu hỏi
**Geom** (đối tượng hình học) là hình dùng để biểu diễn quan sát. `geom_point()` dùng điểm, thường phù hợp để xem quan hệ giữa hai biến số trong biểu đồ phân tán. `geom_bar()` vẽ thanh/cột để biểu diễn số lượng hoặc giá trị đã được tổng hợp tùy cách dùng. Geom đường biểu diễn dữ liệu bằng đường, thường dùng để xem diễn tiến theo thứ tự như thời gian.

Chọn geom trước hết dựa vào điều bạn muốn người đọc so sánh. Nếu mỗi hàng là một đối tượng và ta muốn xem vị trí của nó theo hai phép đo, các điểm phù hợp. Nếu muốn so sánh các nhóm, thanh có thể dễ đọc hơn.

### 5.4. Facet, labels và annotations
**Facet** (chia ô biểu đồ) tách dữ liệu thành nhóm và vẽ mỗi nhóm trong một ô riêng. Chẳng hạn, có thể tách các điểm theo loài để quan sát hình dạng quan hệ ở từng loài mà không phải dựa hoàn toàn vào màu.

**Labels** (nhãn) gồm tiêu đề, phụ đề, nhãn trục và chú giải. Nhãn giúp người xem biết biểu đồ nói về gì và đơn vị đo là gì. **Annotations** (chú thích trên biểu đồ) là ghi chú trực tiếp làm nổi bật dữ liệu quan trọng, chẳng hạn một điểm hoặc vùng cần chú ý. Đây là những thành phần mở rộng; bài đầu tiên có thể bắt đầu với ba khối nền tảng.

### 5.5. Mẫu mã căn bản
`ggplot(data = <dataset>)` chỉ định dữ liệu nền. Sau dấu `+`, thêm một lớp bằng hàm `geom_*()` phù hợp. Trong `mapping = aes(...)`, khai báo biến sẽ quyết định vị trí hoặc thuộc tính trực quan.

```r
ggplot(data = penguins) +
  geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g))
```

Tên cột trong ví dụ là tên thật trong `penguins`: `flipper_length_mm` và `body_mass_g`. Dấu `+` nối lớp hình học vào biểu đồ; xuống dòng sau dấu cộng giúp mã dễ đọc.

## 6. Giải thích chi tiết
Khi gọi `ggplot(data = penguins)`, ta tạo khung biểu đồ và cung cấp dữ liệu mặc định cho các lớp sau. Khung này chưa tự thể hiện quan sát nào. Lớp `geom_point()` nói rằng mỗi hàng dữ liệu hợp lệ sẽ được biểu diễn bằng một điểm. Phần `aes(x = ..., y = ...)` chỉ định cách hai biến điều khiển vị trí ngang và dọc.

Đó là lý do ggplot2 thường được đọc như một câu mô tả: lấy dữ liệu này, biểu diễn bằng hình kia, đặt biến này trên x và biến khác trên y. Khi cần đổi sang biểu đồ khác, thường ta thay hoặc bổ sung geom và ánh xạ, thay vì bắt đầu lại từ con số không.

> [!TIP] Đọc từ ngoài vào
> Trước tiên tìm `data =` để biết nguồn dữ liệu. Tiếp theo tìm `geom_*()` để nhận diện loại hình. Cuối cùng đọc `aes()` để xem biến nào điều khiển vị trí hoặc diện mạo.

> [!WARNING] Tên cột chính xác
> R phân biệt tên cột cụ thể. Trong bộ `penguins`, dùng `flipper_length_mm` và `body_mass_g`; viết thiếu hậu tố như `flipper_length` hoặc `body_mass` sẽ không trỏ tới đúng cột. Hãy kiểm tra `names(penguins)` nếu không chắc.

> [!NOTE] Xu hướng không phải luật
> Biểu đồ đầu tiên thường cho thấy chim có khối lượng lớn hơn cũng có xu hướng có vây dài hơn. Đây là mô tả xu hướng chung nhìn thấy trong dữ liệu, không khẳng định mọi cá thể đều theo đúng quan hệ ấy hoặc chiều dài vây gây ra khối lượng lớn.

Một giới hạn quan trọng của biểu đồ phân tán là khi nhiều quan sát trùng hoặc gần nhau, các điểm có thể chồng lấp. Ngoài ra, biểu đồ không tự chứng minh nguyên nhân. Facet, màu hoặc kích thước có thể giúp phân biệt nhóm, nhưng thêm quá nhiều mã hóa thị giác cũng khiến người xem khó giải mã. Vì vậy, mỗi ánh xạ nên phục vụ một câu hỏi cụ thể.

## 7. Ví dụ minh họa
Ta muốn kiểm tra mối liên hệ giữa chiều dài vây và khối lượng cơ thể của chim cánh cụt.

**Bước 1: Nạp các gói và dữ liệu.** Nếu chưa cài gói, cài một lần trong phiên R:

```r
install.packages("ggplot2")
install.packages("palmerpenguins")
```

Sau đó nạp gói, dữ liệu và xem bảng:

```r
library(ggplot2)
library(palmerpenguins)
data(penguins)
View(penguins)
```

`penguins` có các loài Adelie, Chinstrap và Gentoo. Một số cột hữu ích gồm `species`, `island`, `bill_length_mm`, `bill_depth_mm`, `flipper_length_mm`, `body_mass_g`, `sex` và `year`. `View()` mở bảng dữ liệu trong RStudio để kiểm tra các tên và quan sát.

**Bước 2: Chọn hình.** Mỗi hàng là một cá thể, và ta muốn so sánh hai phép đo; vì vậy chọn điểm bằng `geom_point()`.

**Bước 3: Chọn biến và trục.** Chiều dài vây đặt lên trục x, khối lượng cơ thể đặt lên trục y. Cả hai cột đều có hậu tố đơn vị trong tên.

**Bước 4: Vẽ.**

```r
ggplot(data = penguins) +
  geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g))
```

Kết quả là biểu đồ phân tán: mỗi điểm đại diện một hàng có giá trị dùng được ở hai biến. Có thể quan sát xu hướng chung rằng chim lớn hơn thường có vây dài hơn. Mã không thêm số liệu tính toán hay kết luận thống kê; ta đang đọc hình dạng quan hệ trực quan.

## 8. Thực hành
Tạo biểu đồ phân tán thể hiện chiều dài mỏ (`bill_length_mm`) trên trục x và chiều sâu mỏ (`bill_depth_mm`) trên trục y của bộ dữ liệu `penguins`. Giả sử đã cài và nạp `ggplot2`, `palmerpenguins`, đồng thời chạy `data(penguins)`.

- [ ] Chọn `penguins` làm tập dữ liệu.
- [ ] Chọn geom điểm vì cần biểu diễn hai biến số theo từng quan sát.
- [ ] Ánh xạ đúng hai tên cột vào trục x và y.
- [ ] Chạy mã và xác nhận biểu đồ hiển thị.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
ggplot(data = penguins) +
  geom_point(mapping = aes(x = bill_length_mm, y = bill_depth_mm))
```

`ggplot()` nhận bảng dữ liệu; `geom_point()` vẽ mỗi quan sát thành điểm; `aes()` nối hai biến vào hai trục.

</details>

## 9. Những lỗi thường gặp
- **Nhầm tên gợi nhớ với tên cột thật** — `flipper_length` nghe có vẻ đúng nhưng cột thật là `flipper_length_mm`; kiểm tra tên trong bảng hoặc bằng `names(penguins)`.
- **Nhầm geom với aesthetic** — geom là loại hình như điểm hay đường; aesthetic là thuộc tính như x, y hoặc màu được ánh xạ.
- **Nhầm khởi tạo biểu đồ với biểu đồ hoàn chỉnh** — `ggplot(data = penguins)` chỉ khai báo dữ liệu; cần thêm lớp geom để biểu diễn quan sát.
- **Nhầm xu hướng với quan hệ nhân quả** — điểm cùng tăng theo một xu hướng không chứng minh biến này gây ra biến kia.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích vì sao ggplot2 được ví như lắp các khối xây dựng.
2. Dataset, geom và aesthetic lần lượt đóng vai trò gì?
3. Vì sao biểu đồ phân tán phù hợp với hai phép đo của từng cá thể?
4. Facet khác với việc chỉ tô màu các điểm theo nhóm như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1
Trong ggplot2, thành phần nào quyết định biểu diễn mỗi quan sát bằng điểm, thanh hay đường?

A. Geom  
B. Dataset  
C. Label  
D. Facet  

**Đáp án:** A. **Giải thích:** Geom chọn hình học dùng để biểu diễn dữ liệu. Dataset chứa dữ liệu, label cung cấp chữ, còn facet chia dữ liệu thành ô.

### Câu 2
Trong mã `aes(x = flipper_length_mm, y = body_mass_g)`, điều gì được khai báo?

A. Tên gói cần cài  
B. Ánh xạ hai biến vào vị trí trên trục  
C. Loại chú thích cần thêm  
D. Tên các loài trong dữ liệu  

**Đáp án:** B. **Giải thích:** `aes()` ánh xạ biến chiều dài vây và khối lượng cơ thể vào trục x, y. Nó không cài gói, tạo chú thích hay liệt kê loài.

### Câu 3
Tên cột nào đúng để vẽ khối lượng cơ thể từ `penguins`?

A. `body_mass`  
B. `mass_body_g`  
C. `body_mass_g`  
D. `bodyweight`  

**Đáp án:** C. **Giải thích:** Tên cột chính xác là `body_mass_g`. Các cách viết còn lại không phải tên cột được nêu trong bộ dữ liệu.

### Câu 4
Muốn biểu diễn mỗi cá thể bằng một điểm để xem quan hệ giữa hai biến số, lựa chọn nào phù hợp nhất?

A. `geom_line()`  
B. `facet_wrap()`  
C. `labs()`  
D. `geom_point()`  

**Đáp án:** D. **Giải thích:** `geom_point()` vẽ các quan sát thành điểm, phù hợp cho biểu đồ phân tán. Các lựa chọn khác lần lượt tạo đường, chia ô hoặc đặt nhãn.

### Câu 5
(Chọn nhiều) Chọn tất cả phát biểu đúng về các thành phần ggplot2.

A. Dataset cung cấp quan sát và biến.  
B. Aesthetic chỉ có thể là màu sắc.  
C. Facet có thể tạo biểu đồ riêng cho từng nhóm.  
D. Annotation có thể làm nổi bật dữ liệu quan trọng.  

**Đáp án:** A, C, D. **Giải thích:** Dataset cung cấp dữ liệu; facet chia thành nhóm/ô; annotation thêm chú thích làm nổi bật. Aesthetic còn gồm vị trí, kích thước, hình dạng và các thuộc tính khác.

### Câu 6
Một biểu đồ cho thấy xu hướng chim có khối lượng lớn thường có vây dài. Điều đó tự nó chứng minh khối lượng lớn gây ra vây dài.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Biểu đồ mô tả mối liên hệ hoặc xu hướng quan sát được, không tự chứng minh quan hệ nhân quả.

### Câu 7
Hãy viết một đoạn mã ggplot2 vẽ biểu đồ phân tán với `flipper_length_mm` trên trục x và `body_mass_g` trên trục y trong `penguins`.

**Đáp án:** Đoạn mã sau chọn đúng dữ liệu, geom điểm và ánh xạ hai cột vào hai trục.

```r
ggplot(data = penguins) +
  geom_point(mapping = aes(x = flipper_length_mm, y = body_mass_g))
```

## 12. Tóm tắt kiến thức
- ggplot2 tạo biểu đồ chất lượng cao, có thể tùy chỉnh, bằng cách kết hợp thành phần theo ngữ pháp đồ họa.
- Ba khối nền tảng là tập dữ liệu, geom và aesthetic; geom chọn hình, còn aesthetic nối biến với vị trí hay diện mạo.
- Điểm thường dùng cho biểu đồ phân tán, thanh cho biểu đồ cột, đường cho biểu đồ đường.
- Facet chia dữ liệu thành nhóm/ô; labels và annotations giúp giải thích hoặc nhấn mạnh biểu đồ.
- Mã biểu đồ phân tán dùng `ggplot(data = penguins) + geom_point(mapping = aes(...))` và phải dùng tên cột chính xác.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 7: Data Analysis with R Programming (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Lỗi thường gặp khi vẽ ggplot2 và cách tra cứu trợ giúp](./03-loi-thuong-gap-va-cach-tra-cuu-tro-giup-ggplot2.md) để nhận diện lỗi phổ biến khi viết mã và biết cách tìm trợ giúp trong R.
