---
id: "gda-rprog--26"
title: "Biến đổi dữ liệu: separate, unite và mutate"
description: "Bạn sẽ vận dụng ba hàm R để tách, kết hợp và tạo hoặc cập nhật cột."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "bien-doi-du-lieu"]
objectives:
  - "Giải thích vai trò của separate(), unite() và mutate()."
  - "So sánh thứ tự đối số chính của ba hàm."
  - "Vận dụng separate() và unite() để đổi cấu trúc cột."
  - "Tạo biến mới bằng mutate() và kiểm tra phép đổi đơn vị."
prerequisites:
  - "Tổ chức dữ liệu: quy ước tên tệp, arrange, group_by và filter"
assessment: true
---

# Biến đổi dữ liệu: separate, unite và mutate
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn tách một cột, ghép nhiều cột và tính giá trị mới bằng R. Những thao tác đó giúp bảng dữ liệu phù hợp hơn với câu hỏi phân tích.

## 1. Tổng quan
Một cột đôi khi chứa nhiều thành phần cần phân tích riêng; đôi khi nhiều cột lại cần ghép thành một trường dễ đọc. Ta cũng thường cần tính giá trị mới từ dữ liệu đang có, chẳng hạn đổi đơn vị. Bài học giới thiệu ba hàm tidyverse là separate(), unite() và mutate(). Bài nằm sau các thao tác tổ chức, lọc dữ liệu và trước bài về dữ liệu dạng rộng, dạng dài.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của separate(), unite() và mutate().
- [ ] So sánh thứ tự đối số chính của ba hàm.
- [ ] Vận dụng separate() và unite() để đổi cấu trúc cột.
- [ ] Tạo biến mới bằng mutate() và kiểm tra phép đổi đơn vị.

## 3. Kiến thức cần chuẩn bị
Ôn [Tổ chức dữ liệu: quy ước tên tệp, arrange, group_by và filter](./04-to-chuc-du-lieu-ten-tep-arrange-group-by-filter.md). Nhớ rằng khung dữ liệu có hàng quan sát và cột biến; mỗi cột nên biểu diễn một thuộc tính rõ ràng. Hàm R nhận bảng và đối số cho biết cần làm gì. Các ví dụ dùng gói dplyr và tidyr thuộc tidyverse.

## 4. Thử đoán trước
1. Làm sao tách Linh Tran thành hai cột?
2. Dấu phân cách có vai trò gì khi ghép hai cột tên?
3. Làm thế nào tạo kilogram từ gram mà vẫn giữ cột gốc?

## 5. Kiến thức cốt lõi

### 5.1. Biến đổi dữ liệu
**Data transformation** (biến đổi dữ liệu) là thay đổi cấu trúc hoặc giá trị để bảng phù hợp hơn với công việc tiếp theo. Có thể chia một biến thành nhiều cột, kết hợp các cột hiện có hoặc thêm giá trị mới vào bảng.

### 5.2. Ba hàm và thứ tự đối số
**Argument** (đối số) là giá trị truyền cho hàm để chỉ định bảng, cột hoặc biểu thức cần xử lý.

| Hàm | Làm gì | Thứ tự đối số |
|---|---|---|
| separate() | Tách một cột thành nhiều cột | bảng, cột nguồn, into đặt tên cột mới, sep chỉ dấu tách |
| unite() | Ghép các cột | bảng, tên cột mới, cột nguồn, sep chỉ dấu ghép |
| mutate() | Tạo hoặc đổi biến | bảng, tên biến = biểu thức tính |

### 5.3. Tách cột
**separate()** (tách cột) chia một cột tại dấu phân cách. Chọn bảng, chọn cột, chỉ định tên các cột mới rồi nêu vị trí tách. Ví dụ tên gồm đúng hai từ có thể tách tại khoảng trắng.

### 5.4. Ghép cột
**unite()** (kết hợp cột) ghép nhiều cột thành cột mới. Chọn bảng, đặt tên cột kết quả, chọn cột nguồn và thêm dấu phân cách nếu cần. Tên cột mới đứng trước cột nguồn. Mặc định dấu phân cách là dấu gạch dưới, nên chỉ định sep rõ ràng nếu muốn dấu cách.

### 5.5. Tạo biến
**mutate()** (tạo hoặc biến đổi biến) tính biểu thức từ cột rồi lưu kết quả. Tên mới tạo cột mới; tên đã có sẽ cập nhật cột đó. Chia gram cho 1000 là cách tạo giá trị kilogram.

### 5.6. Sơ đồ lựa chọn
\`\`\`mermaid
flowchart LR
A["Bảng đầu vào"] --> B["separate tách"]
A --> C["unite ghép"]
A --> D["mutate tính"]
B --> E["Bảng đã biến đổi"]
C --> E
D --> E
\`\`\`

## 6. Giải thích chi tiết
Dùng separate() khi các thành phần độc lập đang bị gộp trong một trường. Dùng unite() khi các phần đã ở cột riêng nhưng cần một trường tổng hợp để trình bày. Dùng mutate() khi cần tính một đại lượng từ dữ liệu hiện có. Một quy trình có thể dùng cả ba, nhưng mỗi bước nên có mục đích.

Tách dữ liệu có thể không đúng nếu dấu phân cách thay đổi, số thành phần không đều, hoặc dấu phân cách xuất hiện trong nội dung. Tên có họ kép không nhất thiết phù hợp với quy tắc tách tại khoảng trắng đầu tiên. Xem các giá trị mẫu trước khi chọn cách tách. Khi ghép, chọn dấu phân cách dễ đọc và không gây nhầm.

Đơn vị quyết định ý nghĩa biến. Một kilogram bằng 1000 gram, nên chia số gram cho 1000. Giữ cột mới bên cạnh cột cũ giúp kiểm tra phép đổi. Nếu ghi đè cột cũ, cần bảo đảm giá trị và tên cột vẫn đồng nhất về đơn vị.

> [!TIP] Kiểm tra trước
> Kiểm tra tên cột, kiểu dữ liệu, vài hàng và dấu phân cách thực tế. Sau phép biến đổi, kiểm tra lại cấu trúc và giá trị.

> [!WARNING] Dấu tách
> sep = " " chỉ phù hợp khi khoảng trắng thật sự là ranh giới ổn định. Không áp dụng mù quáng cho tên hoặc chuỗi có cấu trúc khác nhau.

> [!NOTE] Dữ liệu thiếu
> Phép tính trên giá trị thiếu thường vẫn cho kết quả thiếu. Không tự thay bằng số khác nếu chưa có quy tắc xử lý.

## 7. Ví dụ minh họa
Giả sử bảng giả định chỉ có hai tên, mỗi tên gồm đúng hai từ.

| full_name |
|---|
| Linh Tran |
| Minh Nguyen |

Tách cột:

\`\`\`r
library(dplyr)
library(tidyr)

people <- tibble(full_name = c("Linh Tran", "Minh Nguyen"))
people_split <- separate(
  people,
  full_name,
  into = c("first_name", "last_name"),
  sep = " "
)
\`\`\`

| first_name | last_name |
|---|---|
| Linh | Tran |
| Minh | Nguyen |

Bảng people là đầu vào, full_name là cột cần tách, into đặt hai tên cột mới, sep xác định khoảng trắng. Dữ liệu chỉ có đúng một khoảng trắng mỗi tên nên phép tách rõ ràng.

Ghép hai cột về lại thành tên đầy đủ:

\`\`\`r
people_full <- unite(
  people_split,
  "full_name",
  first_name,
  last_name,
  sep = " "
)
\`\`\`

| full_name |
|---|
| Linh Tran |
| Minh Nguyen |

Tên cột mới nằm trước các cột nguồn. sep chèn khoảng trắng. Nếu bỏ đối số này, mặc định là dấu gạch dưới.

Với dữ liệu chim cánh cụt, ta có thể thêm khối lượng kilogram:

\`\`\`r
penguins_kg <- mutate(
  palmerpenguins::penguins,
  body_mass_kg = body_mass_g / 1000
)
\`\`\`

Kết quả giữ cột body_mass_g và thêm body_mass_kg. Bảng số sau là giả định để kiểm tra phép tính, không phải kết quả thống kê thật từ bộ dữ liệu:

| body_mass_g giả định | body_mass_kg |
|---:|---:|
| 3500 | 3.5 |
| 4200 | 4.2 |

Ví dụ cho thấy 3500 chia 1000 bằng 3.5 và 4200 chia 1000 bằng 4.2. Việc giữ cột ban đầu cho phép đối chiếu đơn vị và truy nguyên phép tính.

## 8. Thực hành
Giả sử orders có customer lần lượt là An Le và Binh Pham; weight_g lần lượt là 1500 và 2750. Đây là dữ liệu giả định. Tách tên, ghép lại thành customer_label với dấu cách, rồi tạo weight_kg.

- [ ] Tách customer thành first_name và last_name.
- [ ] Dùng unite() đặt tên kết quả trước cột nguồn.
- [ ] Dùng mutate() chia gram cho 1000.
- [ ] Đối chiếu kết quả bằng tính tay.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

\`\`\`r
library(dplyr)
library(tidyr)

orders <- tibble(
  customer = c("An Le", "Binh Pham"),
  weight_g = c(1500, 2750)
)
orders_split <- separate(
  orders,
  customer,
  into = c("first_name", "last_name"),
  sep = " "
)
orders_label <- unite(
  orders_split,
  "customer_label",
  first_name,
  last_name,
  sep = " "
)
orders_final <- mutate(orders_label, weight_kg = weight_g / 1000)
\`\`\`

Kết quả có nhãn An Le, Binh Pham và kilogram tương ứng 1.5, 2.75; đây là phép tính trên dữ liệu giả định.

</details>

## 9. Những lỗi thường gặp
- **Nhầm separate() với unite()** — một hàm chia một cột; hàm kia ghép nhiều cột.
- **Nhầm thứ tự đối số** — unite() đặt tên cột mới trước cột nguồn; separate() nêu cột nguồn rồi đến into.
- **Quên sep** — unite() mặc định nối bằng dấu gạch dưới; dùng sep = " " để có dấu cách.
- **Nhầm tạo cột với cập nhật cột** — mutate() thêm cột khi tên mới, cập nhật khi tên đã tồn tại.

## 10. Giải thích bằng lời của bạn
1. Khi nào nên tách một cột?
2. sep có vai trò gì trong separate() và unite()?
3. Vì sao gram sang kilogram phải chia 1000?
4. Khi nào nên giữ cột ban đầu?

## 11. Câu hỏi ôn tập

### Câu 1

Hàm nào chia full_name thành first_name và last_name?

A. unite()  
B. mutate()  
C. separate()  
D. filter()  

**Đáp án:** C. **Giải thích:** separate() chia một cột; unite() ghép cột, mutate() tính biến và filter() lọc hàng.

### Câu 2

Trong unite(df, "full_name", first_name, last_name, sep = " "), đối số thứ hai là gì?

A. Tên cột kết quả  
B. Tên bảng  
C. Cột bị xóa  
D. Dấu phân cách  

**Đáp án:** A. **Giải thích:** Đối số thứ hai đặt tên cột mới; sep chỉ dấu phân cách.

### Câu 3

Biểu thức nào thêm kilogram và giữ cột gram?

A. mutate(penguins, body_mass_g = body_mass_g * 1000)  
B. mutate(penguins, body_mass_kg = body_mass_g / 1000)  
C. separate(penguins, body_mass_g, into = "body_mass_kg")  
D. unite(penguins, "body_mass_kg", body_mass_g)  

**Đáp án:** B. **Giải thích:** mutate() tạo cột mới bằng phép chia 1000, nên cột gốc còn lại.

### Câu 4

Chọn tất cả phát biểu đúng (chọn nhiều).

A. separate() nhận cột nguồn và tên các cột mới.  
B. unite() đặt tên cột mới sau cột nguồn.  
C. sep có thể chỉ dấu phân cách.  
D. unite() chia một cột thành hai.  

**Đáp án:** A, C. **Giải thích:** separate() dùng cột nguồn và into; sep chỉ dấu phân cách. unite() ghép cột và tên kết quả đứng trước nguồn.

### Câu 5

Đúng hay sai: mutate() chỉ thêm biến mới, không cập nhật biến cũ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dùng tên cột đã tồn tại trong mutate() sẽ cập nhật cột đó.

### Câu 6

Muốn ghép first_name = "Mai" và last_name = "Do" thành Mai Do, cần làm gì?

A. Đặt tên cột mới trước các cột nguồn và dùng sep là dấu cách.  
B. Đưa sep lên trước bảng.  
C. Dùng mutate() để tự tách tên.  
D. Đặt tên kết quả thành một cột nguồn.  

**Đáp án:** A. **Giải thích:** unite() nhận tên cột mới trước cột nguồn và sep chèn dấu cách.

### Câu 7

Nêu một tình huống dùng mutate() và giải thích vì sao cần kiểm tra đơn vị.

**Đáp án:** Có thể tạo kilogram bằng cách chia cột gram cho 1000. Cần xác nhận đầu vào thật sự là gram vì phép tính này phụ thuộc vào đơn vị ban đầu.

## 12. Tóm tắt kiến thức
- Biến đổi dữ liệu có thể chia, ghép cột hoặc thêm giá trị.
- separate() chia một cột thành nhiều cột theo dấu phân cách.
- unite() ghép cột; tên mới đứng trước cột nguồn và sep kiểm soát dấu.
- mutate() thêm biến mới hoặc cập nhật biến đã có.
- Kiểm tra cấu trúc, dấu tách, đơn vị và kết quả sau biến đổi.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Học tiếp [Dữ liệu dạng rộng và dạng dài: pivot_longer và pivot_wider](./06-du-lieu-dang-rong-va-dang-dai-pivot.md) để hiểu cách sắp xếp lại giá trị giữa hàng và cột.
