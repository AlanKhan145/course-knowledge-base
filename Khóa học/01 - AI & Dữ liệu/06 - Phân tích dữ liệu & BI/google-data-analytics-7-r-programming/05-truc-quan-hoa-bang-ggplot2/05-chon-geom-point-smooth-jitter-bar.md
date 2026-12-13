---
id: "gda-rprog--35"
title: "Chọn geom: point, smooth, jitter, bar và làm mịn dữ liệu"
description: "Chọn geom phù hợp với mục tiêu biểu diễn, thêm đường xu hướng và nhận biết giới hạn của làm mịn dữ liệu."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ggplot2", "truc-quan-hoa"]
objectives:
  - "Giải thích geom và chọn point, smooth, jitter hoặc bar theo mục tiêu biểu đồ."
  - "So sánh geom_point(), geom_smooth(), geom_jitter() và geom_bar()."
  - "Phân biệt ánh xạ color và fill khi biểu diễn danh mục bằng cột."
  - "Chọn loess hoặc gam để làm mịn và nêu giới hạn của đường xu hướng."
prerequisites:
  - "Aesthetic: màu sắc, hình dạng, kích thước và độ trong suốt"
assessment: true
---

# Chọn geom: point, smooth, jitter, bar và làm mịn dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Chọn geom theo loại dữ liệu và câu hỏi cần trả lời: điểm để thấy từng quan sát, đường mượt để thấy xu hướng, jitter để giảm chồng lấp và cột để so sánh danh mục. Kết hợp đúng lớp giúp biểu đồ dễ đọc mà vẫn giữ được ý nghĩa dữ liệu.

## 1. Tổng quan

Trong ggplot2, sau khi xác định dữ liệu và aesthetic, ta cần chọn cách vẽ từng quan sát hoặc nhóm quan sát. Cách biểu diễn này quyết định người xem nhìn thấy điểm riêng lẻ, xu hướng tổng quát hay quy mô của các danh mục. Bài này tiếp nối bài [Aesthetic: màu sắc, hình dạng, kích thước và độ trong suốt](./04-aesthetic-mau-hinh-dang-kich-thuoc-do-trong-suot.md), nơi ta đã gán đặc tính thị giác cho dữ liệu. Việc chọn geom phù hợp giúp kể câu chuyện dữ liệu rõ hơn và tránh khiến người đọc hiểu nhầm.

## 2. Mục tiêu học tập

- [ ] Giải thích geom và chọn point, smooth, jitter hoặc bar theo mục tiêu biểu đồ.
- [ ] So sánh `geom_point()`, `geom_smooth()`, `geom_jitter()` và `geom_bar()`.
- [ ] Phân biệt ánh xạ `color` và `fill` khi biểu diễn danh mục bằng cột.
- [ ] Chọn loess hoặc gam để làm mịn và nêu giới hạn của đường xu hướng.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ cách dùng `ggplot(data, aes(...))` để chỉ định dữ liệu và ánh xạ biến vào trục. Bài trước giải thích aesthetic như màu và kích thước: aesthetic mô tả đặc điểm nhìn thấy của dấu vẽ, còn geom quyết định dấu vẽ đó là điểm, đường hay cột.

## 4. Thử đoán trước

1. Nếu muốn thấy từng cặp giá trị của hai biến số, bạn sẽ dùng điểm hay cột?
2. Khi nhiều quan sát nằm đúng cùng vị trí, thay đổi nào có thể giúp nhìn thấy chúng?
3. Một đường mượt có chứng minh quan hệ nhân quả giữa hai biến không?

## 5. Kiến thức cốt lõi

### 5.1. Geom là gì?

**Geom** (đối tượng hình học) là hình thức dùng để biểu diễn dữ liệu trong biểu đồ. Các loại phổ biến gồm **points** (điểm), **bars** (thanh/cột) và **lines** (đường). Ta chọn geom dựa trên cách biểu diễn cần thiết và mục tiêu giao tiếp: muốn kể điều gì, người xem cần so sánh điều gì.

Trong ggplot2, mỗi hàm `geom_*()` thêm một lớp hình học vào biểu đồ. Dấu `+` nối các lớp. Vì vậy một biểu đồ có thể vừa cho thấy các quan sát riêng, vừa thêm lớp tóm tắt xu hướng.

### 5.2. Điểm và đường xu hướng

`geom_point()` tạo biểu đồ phân tán (**scatter plot**), đặt mỗi quan sát thành một điểm theo tọa độ x và y. Nó hữu ích để xem độ phân tán, cụm, ngoại lệ hoặc mối liên hệ giữa hai biến số.

`geom_smooth()` thêm đường mượt (**smoothing line**) nhằm hiển thị xu hướng chung. Kết hợp `geom_point()` và `geom_smooth()` cho phép quan sát dữ liệu gốc cùng mẫu hình tổng quát. Đường mượt giúp nhận ra xu hướng khi các điểm rải rác, nhưng không thay thế dữ liệu gốc.

### 5.3. Jitter và cột

`geom_jitter()` tạo điểm có độ dịch chuyển nhỏ ngẫu nhiên để các điểm vốn chồng lên nhau tách ra đôi chút. Hiện tượng nhiều điểm phủ cùng vị trí gọi là **over-plotting** (chồng lấp điểm). Jitter giúp nhìn được mật độ tương đối và những quan sát trùng giá trị.

`geom_bar()` tạo biểu đồ cột cho danh mục. Theo mặc định, hàm này đếm số dòng trong mỗi nhóm của biến trên trục x. Nếu dữ liệu đã có giá trị tổng hợp cần biểu diễn, cần chú ý chọn cách vẽ cột phù hợp thay vì mặc định coi mỗi dòng là một lần đếm.

### 5.4. Chọn geom theo câu hỏi

| Geom | Dùng khi nào | Lưu ý |
|---|---|---|
| `geom_point()` | Xem từng cặp giá trị số và phân bố quan sát | Điểm có thể chồng lấp khi dữ liệu dày |
| `geom_smooth()` | Làm rõ xu hướng tổng quát giữa x và y | Là mô hình làm mịn, không phải từng quan sát hay bằng chứng nhân quả |
| `geom_jitter()` | Phân tán các điểm chồng lấp trong biểu đồ điểm | Độ dịch chuyển tạo nhiễu thị giác nhỏ; không diễn giải nó như giá trị đo mới |
| `geom_bar()` | So sánh số lượng giữa các danh mục | Mặc định đếm quan sát; màu viền và màu bên trong có vai trò khác nhau |

```mermaid
flowchart TD
    A["Mục tiêu biểu đồ"] --> B["Thấy từng quan sát"]
    A --> C["Nhấn mạnh xu hướng"]
    A --> D["So sánh danh mục"]
    B --> E["geom_point"]
    B --> F["Điểm chồng lấp thì geom_jitter"]
    C --> G["geom_smooth"]
    D --> H["geom_bar"]
```

### 5.5. Màu viền, màu bên trong và cột chồng

Trong biểu đồ cột, ánh xạ `color = cut` dùng biến `cut` để phân biệt màu viền cột; `fill = cut` dùng biến đó để tô phần bên trong. Nếu ánh xạ `fill` sang một biến phân loại khác, chẳng hạn `clarity`, các phần trong từng cột có thể được chia màu để tạo biểu đồ cột chồng (**stacked bar chart**). Cách này vừa cho thấy tổng của nhóm trên trục x, vừa cho biết thành phần của từng nhóm.

### 5.6. Hai cách làm mịn

**Làm mịn** (**smoothing**) giúp phát hiện xu hướng ngay cả khi dữ liệu phân tán và xu hướng khó nhìn. Phương pháp **loess** thường được chọn cho tập ít điểm, theo hướng dẫn trong tài liệu khóa học là dưới 1.000 điểm. Phương pháp **gam** phù hợp với dữ liệu lớn hơn; cú pháp thường dùng là `method = "gam"` cùng công thức `y ~ s(x)`.

## 6. Giải thích chi tiết

### 6.1. Vì sao kết hợp point và smooth?

Chỉ dùng điểm thường thể hiện trung thực từng quan sát nhưng khó nhìn ra chiều hướng khi có nhiều nhiễu. Chỉ dùng đường mượt lại che đi độ phân tán và ngoại lệ. Kết hợp hai lớp cho hai góc nhìn: dữ liệu quan sát được và xu hướng được ước lượng từ các quan sát đó.

Ví dụ cú pháp:

```r
ggplot(data, aes(x = distance, y = dep_delay)) +
  geom_point() +
  geom_smooth()
```

Ở đây `data` là khung dữ liệu có các cột `distance` và `dep_delay`; mã chỉ minh họa cấu trúc, không khẳng định kết quả thống kê nào. Đường mượt có thể được tính tự động theo phương pháp mặc định phù hợp với dữ liệu. Khi cần kiểm soát rõ lựa chọn, truyền `method`.

### 6.2. Chọn phương pháp làm mịn

Với loess, viết `geom_smooth(method = "loess")`. Với gam, viết `geom_smooth(method = "gam", formula = y ~ s(x))`. Loess linh hoạt và thuận tiện khi lượng dữ liệu ít; gam xử lý tập lớn hiệu quả hơn trong hướng dẫn nhập môn. Các ngưỡng lựa chọn là quy tắc thực hành, không phải ranh giới toán học cứng cho mọi dữ liệu và mọi máy tính.

> [!TIP] Đọc cả hai lớp
> Hãy xem các điểm trước rồi mới diễn giải đường mượt. Kiểm tra xem đường có đi qua vùng dữ liệu dày hay bị ảnh hưởng bởi một vài điểm ở rìa không.

> [!WARNING] Không suy diễn quá mức
> Đường mượt cho thấy mẫu hình tổng quát theo dữ liệu và phương pháp đã chọn. Nó không chứng minh nguyên nhân, không bảo đảm xu hướng tiếp tục ngoài khoảng quan sát và có thể làm người xem quên mất độ bất định.

### 6.3. Jitter có thay đổi dữ liệu không?

Jitter thêm độ lệch nhỏ vào vị trí vẽ để các dấu không nằm chồng hoàn toàn. Nó giải quyết vấn đề hiển thị over-plotting, chứ không sửa các giá trị gốc trong khung dữ liệu. Vì điểm đã dịch nhẹ, hãy dùng nó để thấy sự trùng lặp hoặc mật độ chứ không đọc tọa độ jitter như số đo chính xác.

### 6.4. Đọc biểu đồ cột đúng cách

Với `geom_bar()`, ggplot2 đếm số bản ghi thuộc từng danh mục. Ánh xạ `color` và `fill` có thể khiến người mới nhầm màu viền với màu ruột. Cột chồng dùng `fill` để phân chia thành phần; nếu mục tiêu là so sánh thành phần giữa danh mục, cần nhìn cả tổng cột và từng phần, không chỉ màu nổi bật.

> [!NOTE] Đếm hay biểu diễn giá trị
> Trước khi vẽ cột, xác định mỗi hàng có phải một quan sát cần đếm không. Nếu mỗi hàng đã chứa một tổng số được tính trước, hãy chọn cách biểu diễn giá trị đó một cách tường minh để tránh đếm số hàng thay cho tổng cần trình bày.

## 7. Ví dụ minh họa

Giả sử nhóm phân tích có khung dữ liệu chuyến bay `flights`, với khoảng cách chuyến đi `distance` và thời gian trễ khởi hành `dep_delay`. Mục tiêu là xem hai biến có xu hướng cùng thay đổi không.

1. Dùng `ggplot(flights, aes(x = distance, y = dep_delay))` để đặt khoảng cách trên trục ngang và độ trễ trên trục dọc.
2. Thêm `geom_point()` để mỗi chuyến bay thành một điểm. Bước này cho thấy quan sát phân tán như thế nào.
3. Thêm `geom_smooth()` bằng dấu `+` để nhấn mạnh xu hướng tổng quát.
4. Nếu nhiều điểm đè lên nhau, cân nhắc `geom_jitter()` để tách điểm đôi chút. Với hai biến số liên tục, không nên jitter tùy tiện nếu tọa độ chính xác là điều quan trọng.
5. Nếu câu hỏi chuyển sang số chuyến theo một danh mục, chẳng hạn nhóm phân loại, dùng `geom_bar()`; có thể ánh xạ `fill` đến một biến danh mục khác để thấy cột chồng.

Mã minh họa cho hai lớp đầu:

```r
ggplot(flights, aes(x = distance, y = dep_delay)) +
  geom_point() +
  geom_smooth()
```

Không cần một con số kết quả cụ thể để hiểu lựa chọn này: điểm giữ lại từng chuyến, đường mượt tóm tắt hình dạng chung. Nếu dùng dữ liệu khác, thay tên khung dữ liệu và cột cho đúng cấu trúc của nó.

## 8. Thực hành

Giả sử `diamonds` là dữ liệu có các cột phân loại `cut` và `clarity`. Hãy tự viết biểu đồ cột để đếm từng `cut`, tô viền theo `cut`, rồi viết phiên bản tô phần bên trong theo `cut` và phiên bản cột chồng theo `clarity`.

- [ ] Chọn `geom_bar()` cho số lượng danh mục.
- [ ] Đặt biến danh mục trên trục x.
- [ ] Dùng `color` cho viền cột ở phiên bản đầu.
- [ ] Dùng `fill` cho màu bên trong ở phiên bản thứ hai.
- [ ] Đổi ánh xạ `fill` sang `clarity` để tạo cột chồng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
ggplot(diamonds, aes(x = cut, color = cut)) +
  geom_bar()

ggplot(diamonds, aes(x = cut, fill = cut)) +
  geom_bar()

ggplot(diamonds, aes(x = cut, fill = clarity)) +
  geom_bar()
```

Ở mã thứ nhất, `color` ánh xạ màu viền; ở mã thứ hai, `fill` ánh xạ màu bên trong. Ở mã cuối, mỗi cột theo `cut` được chia thành các phần theo `clarity`, tạo biểu đồ cột chồng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm `geom_point()` với `geom_smooth()`** — point biểu diễn từng quan sát; smooth thể hiện xu hướng được làm mịn.
- **Nhầm jitter với làm sạch dữ liệu** — jitter chỉ dịch dấu khi vẽ để giảm chồng lấp, không đổi giá trị gốc.
- **Nhầm `color` với `fill`** — `color` đặt màu viền, `fill` tô phần bên trong cột.
- **Nhầm cột chồng với nhiều cột độc lập** — ánh xạ `fill` chia thành phần trong cùng một cột; cần đọc tổng và từng phần.

## 10. Giải thích bằng lời của bạn

1. Geom là gì và vì sao cần chọn nó theo mục tiêu giao tiếp?
2. Điểm và đường mượt bổ sung thông tin cho nhau như thế nào?
3. Jitter giúp xử lý tình huống nào, và vì sao không sửa dữ liệu gốc?
4. Hãy giải thích khác biệt giữa `color` và `fill` trong biểu đồ cột.

## 11. Câu hỏi ôn tập

### Câu 1

Bạn muốn thể hiện từng quan sát theo hai biến số. Geom nào phù hợp nhất?

A. `geom_point()`  
B. `geom_bar()`  
C. `geom_smooth()`  
D. `geom_line()`  

**Đáp án:** A. **Giải thích:** `geom_point()` đặt từng quan sát thành điểm trên hai trục; bar dành cho cột, smooth cho xu hướng và line nối các điểm theo đường.

### Câu 2

Mục đích chính của `geom_smooth()` là gì?

A. Đếm số dòng trong từng danh mục  
B. Thêm nhiễu vào dữ liệu gốc  
C. Làm nổi bật xu hướng tổng quát  
D. Tô màu viền các cột  

**Đáp án:** C. **Giải thích:** smooth làm rõ mẫu hình tổng quát; nó không đếm danh mục, chỉnh dữ liệu gốc hay thiết lập viền cột.

### Câu 3

Trong biểu đồ cột, ánh xạ `fill = cut` chủ yếu thay đổi phần nào?

A. Tọa độ trục x  
B. Màu bên trong cột  
C. Kích thước dữ liệu gốc  
D. Độ mượt của đường xu hướng  

**Đáp án:** B. **Giải thích:** `fill` ánh xạ màu phần bên trong; màu viền thường được ánh xạ bằng `color`.

### Câu 4

Bạn muốn xem số lượng theo danh mục `cut` và thành phần theo `clarity`. Cách nào phù hợp? (chọn nhiều)

A. Dùng `geom_bar()`  
B. Đặt `x = cut`  
C. Đặt `fill = clarity`  
D. Chỉ dùng `geom_smooth()`  

**Đáp án:** A, B, C. **Giải thích:** `geom_bar()` đếm quan sát theo `cut`; ánh xạ `fill` sang `clarity` chia cột thành phần. smooth không tạo biểu đồ cột danh mục.

### Câu 5

Jitter được dùng để giảm hiện tượng nhiều điểm đè lên cùng vị trí. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** jitter dịch vị trí vẽ một lượng nhỏ để điểm chồng lấp dễ nhìn hơn; nó không thay thế bước làm sạch dữ liệu.

### Câu 6

Với dữ liệu ít hơn 1.000 điểm, cặp phương pháp và mã nào phù hợp theo hướng dẫn nhập môn?

A. GAM: `geom_smooth(method = "gam")`  
B. Loess: `geom_smooth(method = "loess")`  
C. Jitter: `geom_smooth(method = "jitter")`  
D. Bar: `geom_smooth(method = "bar")`  

**Đáp án:** B. **Giải thích:** loess thường được dùng cho dữ liệu ít, dưới 1.000 điểm theo hướng dẫn này. Gam phù hợp hơn với tập lớn; jitter và bar không phải phương pháp làm mịn.

### Câu 7

Viết một câu giải thích vì sao có thể kết hợp `geom_point()` và `geom_smooth()` trong cùng biểu đồ.

**Đáp án:** `geom_point()` cho thấy từng quan sát, còn `geom_smooth()` làm nổi bật xu hướng chung để người đọc vừa thấy độ phân tán vừa dễ nhận ra mẫu hình.

## 12. Tóm tắt kiến thức

- Geom quyết định dữ liệu được biểu diễn bằng điểm, đường hay cột; hãy chọn theo câu hỏi cần truyền đạt.
- `geom_point()` thể hiện quan sát; `geom_smooth()` tóm tắt xu hướng và có thể kết hợp với điểm bằng dấu `+`.
- `geom_jitter()` tách các điểm chồng lấp khi vẽ, nhưng không sửa giá trị dữ liệu.
- `geom_bar()` đếm danh mục; `color` ánh xạ màu viền còn `fill` tô bên trong và có thể tạo cột chồng.
- Loess thường dành cho dữ liệu ít, gam cho dữ liệu lớn; đường mượt giúp đọc mẫu hình nhưng không chứng minh nhân quả.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo là [Chia nhỏ biểu đồ với facet_wrap và facet_grid](./06-facet-wrap-va-facet-grid.md), để so sánh các nhóm dữ liệu trong những ô biểu đồ riêng.
