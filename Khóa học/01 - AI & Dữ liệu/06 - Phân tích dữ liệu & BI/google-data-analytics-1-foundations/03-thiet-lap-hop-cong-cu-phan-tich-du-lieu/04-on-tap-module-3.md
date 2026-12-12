---
id: "gda-foundations--21"
title: "Ôn tập Module 3: bảng tính, SQL và trực quan hóa"
description: "Ôn lại cách đọc bảng tính, truy vấn dữ liệu bằng SQL và chọn công cụ trực quan hóa phù hợp."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "sql", "truc-quan-hoa"]
objectives:
  - "Giải thích các thuật ngữ cốt lõi về bảng tính, SQL và trực quan hóa."
  - "Phân biệt thuộc tính với quan sát và xác định đúng cú pháp truy vấn SQL cơ bản."
  - "So sánh các dạng biểu đồ và công cụ theo mục đích sử dụng."
  - "Vận dụng kiến thức để giải quyết các câu hỏi tình huống trong module."
prerequisites:
  - "Cơ bản về bảng tính"
  - "Bắt đầu với SQL"
  - "Trực quan hóa dữ liệu và cách chọn bộ công cụ"
assessment: true
---

# Ôn tập Module 3: bảng tính, SQL và trực quan hóa
> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống lại cách tổ chức dữ liệu trong bảng tính, truy vấn bảng bằng SQL và trình bày kết quả bằng biểu đồ. Nắm được mối liên hệ giữa ba nhóm công cụ giúp bạn chọn cách làm phù hợp với câu hỏi phân tích.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module 3 tập trung vào những công cụ mà nhà phân tích dữ liệu thường dùng để xem, xử lý và truyền đạt dữ liệu. Bảng tính giúp làm việc trực tiếp với ô, hàng, cột, công thức và thao tác sắp xếp. SQL giúp yêu cầu cơ sở dữ liệu trả về những phần dữ liệu cần thiết. Trực quan hóa chuyển kết quả thành dạng dễ so sánh và trao đổi với người khác.

Ba công cụ này hỗ trợ các phần khác nhau của công việc. Chẳng hạn, bạn có thể dùng SQL để lấy số lượt đăng ký theo khóa học, đưa kết quả vào bảng tính để rà soát, rồi tạo biểu đồ cột để so sánh. Quy trình phân tích và câu hỏi kinh doanh nên định hướng cách chọn công cụ và cách trình bày; biểu đồ không nên được chọn chỉ vì trông bắt mắt.

Bài ôn tập giúp bạn kiểm tra khả năng đọc tọa độ ô, hiểu câu lệnh SQL, nhận biết thuật ngữ bảng tính và chọn hình thức trực quan hóa. Hãy thử tự trả lời trước khi xem phần giải thích.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa thuộc tính và quan sát trong bảng dữ liệu.
- [ ] Đọc được ý nghĩa của `SELECT`, `FROM` và `WHERE` trong một truy vấn SQL đơn giản.
- [ ] Chọn biểu đồ hoặc tính năng bảng tính phù hợp với tình huống.
- [ ] Nhận diện vai trò của công cụ trực quan hóa và môi trường lập trình.

## 3. Kiến thức cần chuẩn bị

Nếu cần ôn lại từng kỹ năng trước khi làm câu hỏi, hãy đọc [Cơ bản về bảng tính](./01-co-ban-ve-bang-tinh.md), [Bắt đầu với SQL](./02-bat-dau-voi-sql.md) và [Trực quan hóa dữ liệu và cách chọn bộ công cụ](./03-truc-quan-hoa-du-lieu-va-bo-cong-cu.md). Hai bài đầu cung cấp nền tảng thao tác với ô và truy vấn; bài trước bài ôn tập trình bày cách biểu diễn dữ liệu và chọn bộ công cụ.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["Câu hỏi phân tích"] --> B["Bảng tính"]
    A --> C["SQL"]
    B --> D["Sắp xếp và công thức"]
    C --> E["SELECT, FROM, WHERE"]
    D --> F["Kết quả có cấu trúc"]
    E --> F
    F --> G["Chọn biểu đồ"]
    G --> H["Truyền đạt insight"]
```

Bắt đầu từ câu hỏi phân tích: bạn cần tìm điều gì và dữ liệu nằm ở đâu? Bảng tính thích hợp để quan sát dữ liệu theo hàng, cột, tính toán nhanh hoặc sắp xếp một vùng. SQL cho phép chỉ định cột và bảng cần lấy, đồng thời lọc các hàng theo điều kiện.

Sau khi có kết quả, hãy chọn hình thức trình bày giúp người xem nhận ra thông tin quan trọng. Biểu đồ cột có thể so sánh nhiều danh mục; biểu đồ đường thường thể hiện biến động theo thời gian. Công cụ là phương tiện để tạo kết quả, còn mục tiêu phân tích quyết định kết quả cần truyền đạt.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Spreadsheet** (bảng tính) | *“A digital worksheet organized by rows and columns.”* — Trang làm việc số được tổ chức thành hàng và cột, gồm các ô có thể chứa dữ liệu hoặc công thức. | Bảng theo dõi tên học viên và điểm. |
| **Cell** (ô) | *“A single box in a spreadsheet where data is entered.”* — Một ô riêng lẻ, được xác định bằng giao điểm hàng và cột. | `B4` là cột B, hàng 4. |
| **Attribute** (thuộc tính) | *“A characteristic or quality of data.”* — Đặc điểm hoặc tính chất mô tả dữ liệu; thường được thể hiện bằng tên cột hay tiêu đề. | Cột “Lớp” là một thuộc tính. |
| **Observation** (quan sát) | *“A spreadsheet row.”* — Một hàng dữ liệu ghi nhận một đơn vị hoặc trường hợp. | Một hàng thông tin về một học sinh. |
| **Formula** (công thức) | *“A set of instructions used to perform a calculation.”* — Biểu thức tính toán trong bảng tính; thường bắt đầu bằng dấu bằng và có thể tham chiếu ô. | `=C8+D8` cộng giá trị ở hai ô. |
| **SQL** (ngôn ngữ truy vấn có cấu trúc) | *“A computer language used to communicate with a database.”* — Ngôn ngữ dùng để yêu cầu cơ sở dữ liệu truy xuất và thao tác dữ liệu. | Truy vấn các học sinh thuộc một lớp. |
| **SELECT** (chọn dữ liệu) | *“The clause that indicates what data to retrieve.”* — Mệnh đề cho biết cần lấy cột hoặc dữ liệu nào; `SELECT *` yêu cầu lấy mọi cột. | `SELECT *` lấy tất cả cột được truy vấn. |
| **FROM** (từ bảng) | *“The clause that indicates the table from which to retrieve data.”* — Mệnh đề xác định bảng dùng làm nơi lấy dữ liệu. | `FROM Garden` chỉ bảng Garden. |
| **WHERE** (điều kiện lọc) | *“The clause that specifies criteria for filtering data.”* — Mệnh đề đặt điều kiện để chỉ giữ lại các hàng phù hợp. | `WHERE herb = 'basil'` lọc hàng có herb là basil. |
| **Text wrapping** (cách hiển thị văn bản trong ô) | *“The way text appears in a spreadsheet cell.”* — Thiết lập quyết định văn bản dài được hiển thị thế nào trong ô. | Chọn Clip để chỉ hiện phần vừa ô. |
| **Clip** (cắt phần văn bản tràn) | *“Cuts off cell contents so only the text that fits is visible.”* — Cắt phần nội dung vượt quá chiều rộng ô, chỉ hiện phần vừa khít. | Chữ dài bị khuất ở mép ô. |
| **Sort range** (sắp xếp phạm vi) | *“A spreadsheet feature for arranging data in a selected range.”* — Tính năng sắp xếp các hàng trong phạm vi theo thứ tự, chẳng hạn A đến Z. | Sắp xếp họ trong cột B theo alphabet. |
| **Bar chart** (biểu đồ cột/thanh) | *“A chart that uses bars to compare values across categories.”* — Biểu đồ dùng các thanh để so sánh giá trị giữa nhiều danh mục. | So sánh số sinh viên đăng ký 38 khóa ngoại ngữ. |
| **Line chart** (biểu đồ đường) | *“A chart that displays data points connected over time.”* — Biểu đồ nối các điểm, thường hữu ích khi theo dõi xu hướng theo thời gian. | Theo dõi số đăng ký qua từng tháng. |
| **Pie chart** (biểu đồ tròn) | *“A circular chart divided into slices representing parts of a whole.”* — Biểu đồ tròn chia tổng thể thành các phần tỷ lệ. | Minh họa tỷ trọng một vài nhóm. |
| **Donut chart** (biểu đồ vành khuyên) | *“A chart similar to a pie chart with a hole in the center.”* — Dạng biểu đồ tròn có khoảng trống giữa, cũng biểu diễn các phần của tổng thể. | So sánh một số tỷ trọng. |
| **Integrated development environment (IDE)** (môi trường phát triển tích hợp) | *“A software application that provides tools for writing and running code.”* — Ứng dụng hỗ trợ viết, chạy và quản lý mã; khi dùng R, IDE có thể hỗ trợ tạo trực quan hóa. | Một môi trường làm việc với mã R. |
| **Dashboard** (bảng điều khiển) | *“A visual display of important information, often combining multiple visualizations.”* — Màn hình tổng hợp thông tin và có thể kết hợp nhiều biểu đồ để theo dõi. | Dashboard Tableau chứa nhiều biểu đồ về tuyển sinh. |

> [!TIP] Mẹo
> Trong truy vấn, hãy đọc theo thứ tự ý nghĩa: `SELECT` nói cần lấy gì, `FROM` nói lấy từ đâu, `WHERE` nói giữ lại những hàng nào.

## 6. Ví dụ minh họa

**Ví dụ 1: tìm ô B4.** Trong bảng có nhãn cột A, B, C… và nhãn hàng 1, 2, 3…. Đọc cột trước, rồi hàng: cột B giao với hàng 4. Ô đó chứa “Cottonwood”. Không chọn “Birch” vì nó nằm ở A4; “Bay laurel” nằm ở D1; “Sycamore” ở C1.

**Ví dụ 2: hiểu truy vấn lọc học sinh mẫu giáo.** Câu `SELECT * FROM Riverside Elementary WHERE grade = 'kindergarten'` yêu cầu lấy mọi cột (`*`) từ bảng Riverside Elementary, nhưng chỉ giữ hàng có grade bằng kindergarten. Vì vậy kết quả là các học sinh mẫu giáo ở trường này, chứ không phải mọi cấp lớp ở trường hoặc học sinh mẫu giáo trên toàn bộ trường tiểu học.

**Ví dụ 3: chọn biểu đồ cho nhiều khóa học.** Khi cần so sánh số lượng sinh viên giữa 38 khóa ngoại ngữ, các khóa học là các danh mục và số đăng ký là giá trị. Biểu đồ cột giúp so sánh chiều cao các cột giữa nhiều danh mục. Biểu đồ đường thường phù hợp với sự thay đổi theo trục thời gian; biểu đồ tròn hoặc vành khuyên khó so sánh chính xác nhiều lát nhỏ.

## 7. Những lỗi thường gặp

- **Thuộc tính và quan sát:** thuộc tính là đặc điểm, thường nằm ở tiêu đề cột; quan sát là hàng ghi nhận một trường hợp. Nhầm hai khái niệm này khiến việc mô tả cấu trúc bảng bị đảo ngược.
- **`SELECT *` và “sao chép”:** dấu sao yêu cầu truy xuất tất cả cột của tập dữ liệu được truy vấn. Nó không có nghĩa là lưu trữ bản sao hay loại bỏ dữ liệu.
- **`FROM` và `WHERE`:** `FROM` chỉ bảng; `WHERE` đặt điều kiện lọc. Tên bảng không phải điều kiện.
- **Bảng tính và cơ sở dữ liệu:** bảng tính hiển thị dữ liệu trong ô để người dùng thao tác; SQL gửi yêu cầu đến cơ sở dữ liệu. SQL không phải tên của một loại biểu đồ.
- **Clip và Wrap:** Clip giấu phần văn bản vượt khỏi không gian hiển thị của ô; Wrap thường đưa văn bản xuống nhiều dòng để hiển thị bên trong ô.
- **Sắp xếp và định dạng:** sắp xếp thay đổi thứ tự dữ liệu theo quy tắc; định dạng thay đổi cách trình bày như màu hoặc kiểu chữ. Khi sắp xếp một cột thuộc về các hàng có liên quan, cần giữ các hàng đi cùng nhau.
- **Biểu đồ danh mục và xu hướng:** cột phù hợp để so sánh danh mục; đường thường thể hiện xu hướng theo thời gian. Không nên chọn loại biểu đồ mà bỏ qua câu hỏi cần trả lời.
- **Công cụ và mục đích:** bảng tính, IDE dùng với R và Tableau đều có thể hỗ trợ trực quan hóa theo cách khác nhau. Việc chọn công cụ nên cân nhắc quy trình, dữ liệu và nhu cầu người xem.

## 8. Câu hỏi ôn tập

### Câu 1

Trong bảng dưới đây, loại cây nào nằm ở ô B4?

|  | A | B | C | D | E |
|---|---|---|---|---|---|
| 1 | Ginkgo | Weeping willow | Sycamore | Bay laurel | Pistachio |
| 2 | Papaya | Maple | White oak | European ash | Pecan |
| 3 | Cedar | Burflower | Spruce | Redwood | Beech |
| 4 | Birch | Cottonwood | Clove | Cacao | Bristlecone |
| 5 | Rubber tree | Brazil nut | Walnut | Pine | Palm |

A. Sycamore  
B. Birch  
C. Cottonwood  
D. Bay laurel  

**Đáp án:** C. **Giải thích:** B4 là giao điểm cột B và hàng 4, có giá trị Cottonwood. A1 là Ginkgo; Sycamore nằm ở C1, Birch ở A4 và Bay laurel ở D1.

### Câu 2

Truy vấn sau sẽ lấy dữ liệu nào?

```sql
SELECT *
FROM Riverside Elementary
WHERE grade = 'kindergarten'
```

A. Tất cả học sinh và cấp lớp tại Riverside Elementary.  
B. Tất cả cấp lớp tại Riverside Elementary.  
C. Tất cả học sinh mẫu giáo ở Riverside Elementary.  
D. Tất cả học sinh mẫu giáo tại mọi trường tiểu học.  

**Đáp án:** C. **Giải thích:** `FROM` giới hạn bảng ở Riverside Elementary; `WHERE` lọc hàng kindergarten; `SELECT *` lấy tất cả cột của các hàng đó. A và B bỏ qua điều kiện lọc; D mở rộng phạm vi sang các trường khác.

### Câu 3

Những phát biểu nào mô tả chính xác thuộc tính và quan sát trong bảng tính? (chọn nhiều)

A. Thuộc tính là đặc điểm hoặc tính chất của dữ liệu.  
B. Nhãn cột là một quan sát.  
C. Một quan sát là một hàng trong bảng tính.  
D. Thuộc tính thường được gọi là tên cột hoặc tiêu đề.  

**Đáp án:** A, C, D. **Giải thích:** Thuộc tính mô tả dữ liệu và thường được đặt làm tiêu đề cột; mỗi hàng dữ liệu là một quan sát. B sai vì nhãn cột thường chỉ thuộc tính, không phải quan sát.

### Câu 4

Một nhóm dữ liệu ở trường đại học công lập muốn cho các bên liên quan biết khóa ngoại ngữ nào phổ biến nhất. Họ cần thể hiện 38 khóa học khác nhau và số sinh viên đăng ký từng khóa. Nên dùng biểu đồ nào?

A. Biểu đồ vành khuyên.  
B. Biểu đồ đường.  
C. Biểu đồ cột.  
D. Biểu đồ tròn.  

**Đáp án:** C. **Giải thích:** Biểu đồ cột thể hiện rõ giá trị của nhiều danh mục để so sánh. Biểu đồ đường thường phù hợp với xu hướng liên tục như thời gian; biểu đồ tròn và vành khuyên khó so sánh nhiều lát nhỏ trong 38 nhóm.

### Câu 5

Cú pháp công thức nào cộng giá trị trong ô C8 với giá trị trong ô D8?

A. `C8+D8=`  
B. `C8,D8`  
C. `=C8,D8`  
D. `=C8+D8`  

**Đáp án:** D. **Giải thích:** Công thức bảng tính bắt đầu bằng `=`; toán tử `+` cộng hai tham chiếu ô. A đặt dấu bằng sai vị trí; B chỉ liệt kê ô; C dùng dấu phẩy thay cho phép cộng.

### Câu 6

Điền vào chỗ trống: Mệnh đề SQL `SELECT *` được dùng để _____ toàn bộ dữ liệu từ một bảng cụ thể.

A. lưu trữ  
B. loại trừ  
C. sao chép  
D. truy xuất  

**Đáp án:** D. **Giải thích:** `SELECT *` yêu cầu truy xuất tất cả các cột từ bảng được chỉ định. Câu lệnh không tự lưu trữ hoặc sao chép bảng, và dấu sao không có nghĩa là loại trừ dữ liệu.

### Câu 7

Trong truy vấn dưới đây, mệnh đề nào chỉ bảng dùng để lấy dữ liệu?

```sql
SELECT *
FROM Garden
WHERE herb = 'basil'
```

A. `FROM Garden`  
B. `= 'basil'`  
C. `SELECT *`  
D. `WHERE herb`  

**Đáp án:** A. **Giải thích:** `FROM Garden` chỉ định bảng Garden. `SELECT *` nói lấy mọi cột; `WHERE` cùng biểu thức điều kiện xác định hàng cần lọc; `= 'basil'` chỉ là một phần của điều kiện.

### Câu 8

Tính năng hiển thị văn bản nào cắt nội dung ô để chỉ phần vừa với ô được nhìn thấy?

A. Wrap  
B. Overflow  
C. Clip  
D. Fill  

**Đáp án:** C. **Giải thích:** Clip cắt phần văn bản vượt khỏi vùng hiển thị của ô. Wrap xuống dòng để hiện nội dung; Overflow cho phép văn bản tràn sang vùng kế bên khi có thể; Fill không phải lựa chọn mô tả thao tác cắt này.

### Câu 9

Những phát biểu nào mô tả chính xác trực quan hóa dữ liệu và công cụ trực quan hóa? (chọn nhiều)

A. Quy trình phân tích dữ liệu không nên ảnh hưởng đến loại trực quan hóa được chọn.  
B. Bảng tính có công cụ để tạo biểu đồ đường hoặc biểu đồ cột.  
C. Khi làm việc với ngôn ngữ R, môi trường phát triển tích hợp có thể hỗ trợ tạo trực quan hóa.  
D. Tableau cho phép tích hợp dữ liệu vào dạng trực quan hóa kiểu bảng điều khiển.  

**Đáp án:** B, C, D. **Giải thích:** Bảng tính có thể tạo biểu đồ; IDE hỗ trợ quy trình làm việc với mã R và trực quan hóa; Tableau có thể kết hợp dữ liệu trên dashboard. A sai vì quy trình và mục tiêu phân tích cần ảnh hưởng đến lựa chọn trực quan hóa.

### Câu 10

Một nhà phân tích muốn xếp họ trong cột B theo thứ tự alphabet. Tính năng nào phù hợp?

|  | A | B | C |
|---|---|---|---|
| 1 | Maurice | Perth | 72 |
| 2 | Kimberly | O’Neill | 35 |
| 3 | Thomas | Bower | 48 |
| 4 | Ning | Minnella | 28 |
| 5 | Sofie | Raduazzo | 62 |
| 6 | Elsa | Burge | 31 |

A. Kéo thả thủ công.  
B. Trình chỉnh sửa biểu đồ.  
C. Sắp xếp phạm vi.  
D. Định dạng.  

**Đáp án:** C. **Giải thích:** Sắp xếp phạm vi có thể xếp các họ theo thứ tự alphabet và duy trì dữ liệu theo hàng tương ứng khi cấu hình đúng. Kéo thả không phải cách sắp xếp đáng tin cậy; trình chỉnh sửa biểu đồ tạo biểu đồ; định dạng chỉ đổi cách trình bày.

### Câu 11

Đúng hay sai: Trong một bảng dữ liệu có tiêu đề ở hàng đầu, mỗi hàng dữ liệu thường biểu diễn một quan sát.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Một hàng thường ghi nhận thông tin của một trường hợp, chẳng hạn một học sinh. Các cột thể hiện những thuộc tính dùng để mô tả các trường hợp đó.

### Câu 12

Một truy vấn cần lấy các cột `name` và `grade` từ bảng `Students`, chỉ giữ học sinh có grade là `kindergarten`. Hãy viết truy vấn SQL phù hợp.

**Đáp án:** `SELECT name, grade FROM Students WHERE grade = 'kindergarten';` **Giải thích:** `SELECT name, grade` giới hạn kết quả ở hai cột cần thiết, nên truy vấn không trả về những cột khác của bảng. `FROM Students` cho biết dữ liệu được lấy từ bảng Students. Cuối cùng, `WHERE grade = 'kindergarten'` giữ lại những hàng mà giá trị ở cột grade đúng bằng kindergarten; các học sinh thuộc cấp lớp khác sẽ không xuất hiện. Vì vậy, kết quả gồm tên và cấp lớp của từng học sinh mẫu giáo.

## 9. Tóm tắt kiến thức

- Bảng tính được tổ chức theo hàng, cột và ô; ô được xác định bằng chữ cột và số hàng.
- Thuộc tính mô tả dữ liệu và thường là tiêu đề cột; quan sát thường là một hàng dữ liệu.
- Công thức tính toán trong bảng tính bắt đầu bằng dấu `=`; cộng hai ô bằng dạng `=C8+D8`.
- Trong SQL, `SELECT` xác định dữ liệu cần lấy, `FROM` xác định bảng và `WHERE` lọc hàng.
- Clip cắt phần văn bản vượt khỏi ô; Sort range sắp xếp dữ liệu theo phạm vi.
- Biểu đồ cột giúp so sánh danh mục; biểu đồ đường thường hữu ích cho xu hướng theo thời gian.
- Quy trình phân tích, mục tiêu và người xem giúp định hướng việc chọn công cụ và hình thức trực quan hóa.

## 10. Bài học tiếp theo

Tiếp theo, bạn sẽ tìm hiểu [Cơ hội việc làm của nhà phân tích dữ liệu](../04-chuyen-gia-du-lieu-cong-bang-va-co-tac-dong/01-co-hoi-viec-lam-cua-nha-phan-tich-du-lieu.md) và chuyển từ việc sử dụng công cụ sang khám phá vai trò nghề nghiệp trong lĩnh vực dữ liệu.
