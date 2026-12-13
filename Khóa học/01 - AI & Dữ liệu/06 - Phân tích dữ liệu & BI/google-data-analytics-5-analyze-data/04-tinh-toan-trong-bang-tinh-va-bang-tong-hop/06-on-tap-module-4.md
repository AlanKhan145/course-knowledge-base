---
id: "gda-analyze--31"
title: "Ôn tập Module 4: công thức bảng tính, bảng tổng hợp và thuật ngữ"
description: "Ôn lại công thức, hàm điều kiện, SUMPRODUCT và bảng tổng hợp để chọn đúng cách tính, tổ chức dữ liệu và kiểm tra kết quả phân tích."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "pivot-table"]
objectives:
  - "Giải thích và phân biệt các thuật ngữ, hàm tính toán và thành phần của bảng tổng hợp trong Module 4."
  - "Chọn hàm bảng tính phù hợp với yêu cầu đếm, cộng, tính trung bình hoặc nhân các mảng."
  - "Vận dụng Rows, Columns, Values và Filters để tổ chức bảng tổng hợp trả lời câu hỏi dữ liệu."
  - "Phân tích câu hỏi ôn tập và giải thích vì sao đáp án phù hợp."
prerequisites:
  - "Thực hành bảng tổng hợp: doanh thu phim theo năm và kiểm tra giả thuyết"
assessment: true
---

# Ôn tập Module 4: công thức bảng tính, bảng tổng hợp và thuật ngữ

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối công thức và hàm bảng tính với bảng tổng hợp, giúp bạn chọn đúng phép tính và cách sắp xếp dữ liệu để trả lời câu hỏi phân tích.
> Phần câu hỏi giúp tự kiểm tra khả năng hiểu thuật ngữ, đọc công thức và diễn giải kết quả.

## 1. Tổng quan

Module 4 tập trung vào phép tính trong bảng tính và cách tóm tắt dữ liệu bằng bảng tổng hợp. Bạn đã gặp công thức tính trực tiếp, các hàm như `IF`, `AVERAGE`, `MIN`, `MAX`, nhóm hàm điều kiện `COUNTIF`, `SUMIF`, `COUNTIFS`, `SUMIFS`, cùng `SUMPRODUCT`. Bạn cũng đã dùng bảng tổng hợp để nhóm dữ liệu, tính tổng, trung bình, đếm và lọc theo câu hỏi.

Điểm quan trọng là chọn công cụ theo mục tiêu: một công thức ô phù hợp cho phép tính rõ ràng; hàm điều kiện phù hợp khi chỉ muốn tính trên các dòng đáp ứng tiêu chí; bảng tổng hợp phù hợp khi cần xem lại dữ liệu theo nhiều nhóm; còn `SUMPRODUCT` xử lý phép nhân từng phần tử tương ứng giữa các mảng rồi cộng kết quả.

Bài ôn tập này hệ thống thuật ngữ, nêu những cặp dễ nhầm và đưa ra câu hỏi tự kiểm tra. Hãy thử tự trả lời trước khi đọc phần giải thích.

## 2. Mục tiêu học tập

- [ ] Giải thích các thuật ngữ cốt lõi về mảng, phép tính và bảng tổng hợp.
- [ ] Phân biệt hàm đếm với hàm cộng, hàm một điều kiện với nhiều điều kiện.
- [ ] Chọn cấu phần bảng tổng hợp phù hợp với nhóm, phép đo và tiêu chí lọc.
- [ ] Tính hoặc diễn giải kết quả của công thức tăng trưởng và `SUMPRODUCT`.

## 3. Kiến thức cần chuẩn bị

Nếu cần ôn cách viết công thức, tham chiếu ô, điền công thức xuống nhiều hàng và sử dụng các hàm cơ bản, hãy xem [Công thức bảng tính: Fill Handle, tăng trưởng, AVERAGE, MIN, MAX và IF](./01-cong-thuc-fill-handle-tang-truong-average-min-max-va-if.md).

Để ôn phép nhân các vùng giá trị và tính lợi nhuận, đọc [SUMPRODUCT: nhân mảng, cộng tổng và tính lợi nhuận](./03-sumproduct-va-tinh-loi-nhuan.md). Phần bảng tổng hợp và ví dụ doanh thu phim được trình bày trong [Thực hành bảng tổng hợp: doanh thu phim theo năm và kiểm tra giả thuyết](./05-thuc-hanh-pivot-doanh-thu-phim-theo-nam.md), cũng là bài trước của bài ôn tập này.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Công thức và tham chiếu ô"] --> B["Hàm cơ bản IF AVERAGE MIN MAX"]
    A --> C["Hàm điều kiện COUNTIF SUMIF COUNTIFS SUMIFS"]
    A --> D["SUMPRODUCT và mảng"]
    B --> E["Tính toán và kiểm tra kết quả"]
    C --> E
    D --> E
    E --> F["Bảng tổng hợp"]
    F --> G["Rows Columns Values Filters"]
    G --> H["Trả lời câu hỏi dữ liệu"]
```

Công thức và tham chiếu ô là nền tảng cho phép tính tự động. Hàm cơ bản xử lý điều kiện hoặc tóm tắt giá trị, trong khi nhóm hàm điều kiện giúp chỉ đếm hay cộng dữ liệu thỏa tiêu chí.

`SUMPRODUCT` kết hợp các mảng tương ứng, thường hữu ích khi tính tổng doanh thu từ số lượng và đơn giá. Bảng tổng hợp đem lại cách nhìn nhóm dữ liệu khác nhau; bốn khu vực Rows, Columns, Values và Filters quy định cách trình bày và tính toán.

Kết quả cần gắn với câu hỏi cụ thể. Chẳng hạn, so sánh doanh thu trung bình theo năm khác với đếm số phim theo năm, dù cả hai dùng cùng dữ liệu nguồn.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Array** (mảng) | *"A collection of values in spreadsheet cells"* — tập hợp các giá trị trong các ô bảng tính. | Vùng `B3:B7` có thể được dùng làm một mảng. |
| **Calculated field** (trường tính toán) | *"A new field within a pivot table that carries out certain calculations based on the values of other fields"* — trường mới trong bảng tổng hợp, thực hiện phép tính dựa trên giá trị của trường khác. | Tạo trường tính doanh thu nhân tỷ suất lợi nhuận để ước lượng lợi nhuận. |
| **Profit margin** (tỷ suất lợi nhuận) | *"A percentage that indicates how many cents of profit has been generated for each dollar of sale"* — tỷ lệ phần trăm cho biết mỗi đô la doanh thu tạo ra bao nhiêu xu lợi nhuận. | Dùng tỷ suất lợi nhuận cùng doanh thu để tính lợi nhuận. |
| **Summary table** (bảng tóm tắt) | *"A table used to summarize statistical information about data"* — bảng dùng để tóm tắt thông tin thống kê của dữ liệu. | Bảng tổng hợp doanh thu theo năm. |
| **SUMPRODUCT** (hàm nhân mảng rồi cộng) | *"A function that multiplies arrays and returns the sum of those products"* — hàm nhân các mảng theo từng phần tử tương ứng rồi trả về tổng các tích. | Nhân số lượng với giá từng sản phẩm rồi cộng thành doanh thu. |
| **Fill Handle** (chốt điền) | Ô vuông nhỏ ở góc dưới bên phải ô đang chọn; kéo chốt để sao chép công thức hoặc tiếp tục chuỗi sang ô khác. | Kéo công thức tính tăng trưởng từ một năm xuống các năm kế tiếp. |
| **IF** (hàm nếu) | Hàm trả về một kết quả khi điều kiện đúng và kết quả khác khi điều kiện sai. Cú pháp: `=IF(điều_kiện, giá_trị_đúng, giá_trị_sai)`. | `=IF(A1>10,"Lớn hơn 10","Nhỏ hơn hoặc bằng 10")`. |
| **AVERAGE** (trung bình) | Hàm tính trung bình cộng các giá trị trong vùng. | `=AVERAGE(B2:B11)` tính trung bình các giá trị trong vùng. |
| **MIN** (giá trị nhỏ nhất) | Hàm tìm giá trị nhỏ nhất trong một tập dữ liệu. | `=MIN(B2:B6)`. |
| **MAX** (giá trị lớn nhất) | Hàm tìm giá trị lớn nhất trong một tập dữ liệu. | `=MAX(B2:B6)`. |
| **COUNTIF** (đếm theo một điều kiện) | Đếm số ô trong một vùng đáp ứng một tiêu chí. | `=COUNTIF(A1:A10,">50")`. |
| **SUMIF** (cộng theo một điều kiện) | Cộng các giá trị thuộc phạm vi cộng nếu các ô ở phạm vi điều kiện thỏa tiêu chí. | `=SUMIF(A1:A10,">50",B1:B10)`. |
| **COUNTIFS** (đếm theo nhiều điều kiện) | Đếm các hàng đáp ứng đồng thời các tiêu chí trên những phạm vi tương ứng. | Đếm khi cột A lớn hơn 50 và cột B nhỏ hơn 20. |
| **SUMIFS** (cộng theo nhiều điều kiện) | Cộng phạm vi được chỉ định nếu các phạm vi điều kiện đồng thời đáp ứng tiêu chí. | Cộng cột C khi A lớn hơn 50 và B nhỏ hơn 20. |
| **Pivot table** (bảng tổng hợp) | Công cụ trong bảng tính để nhóm, sắp xếp, đếm, tổng hợp hoặc tính trung bình dữ liệu nhằm trả lời câu hỏi. | Nhóm ngày phát hành theo năm và tính doanh thu từng năm. |
| **Rows** (hàng) | Khu vực dùng để nhóm và sắp xếp dữ liệu thành các hàng theo trường được chọn. | Đặt ngày phát hành, nhóm theo năm. |
| **Columns** (cột) | Khu vực dùng để phân chia và hiển thị dữ liệu thành các cột theo trường được chọn. | Phân chia kết quả theo một trường phân loại. |
| **Values** (giá trị) | Khu vực chứa trường cần đo lường hoặc trường tính toán, với phép tổng hợp như tổng, trung bình hay đếm. | Doanh thu phòng vé được tổng hợp bằng `SUM` hoặc `AVERAGE`. |
| **Filters** (bộ lọc) | Khu vực áp dụng tiêu chí để chỉ hiển thị một phần dữ liệu trong bảng tổng hợp. | Chỉ xem các phim có doanh thu dưới ngưỡng đã chọn. |
| **Growth rate** (tỷ lệ tăng trưởng) | Tỷ lệ chênh lệch giữa giá trị kỳ sau và kỳ trước so với giá trị kỳ trước; thường hiển thị dạng phần trăm. | Lấy doanh số năm sau trừ năm trước, chia cho doanh số năm trước. |

Khi dùng `COUNTIFS` hoặc `SUMIFS`, các điều kiện thông thường cần cùng đúng trên một hàng thì hàng đó mới được tính. Với `SUMPRODUCT`, các mảng được nhân theo vị trí tương ứng; vì vậy số phần tử và sự căn chỉnh của các vùng cần phù hợp.

## 6. Ví dụ minh họa

### Ví dụ 1: Tính tỷ lệ tăng trưởng

Giả sử doanh số kỳ trước nằm ở `N2`, kỳ sau ở `N3`. Chênh lệch tuyệt đối là `=N3-N2`. Để tính tỷ lệ tăng trưởng, lấy chênh lệch chia cho kỳ trước: `=(N3-N2)/N2`, sau đó định dạng ô theo phần trăm.

Công thức dạng `=N3/N2` cho ra tỷ số giữa hai kỳ, không phải tỷ lệ tăng trưởng (trừ khi tiếp tục trừ 1). Không nên chia cho doanh số kỳ sau vì mẫu số cần thể hiện mức ban đầu làm cơ sở so sánh. Nếu doanh số kỳ trước bằng 0, phép chia không xác định; cần xử lý riêng thay vì diễn giải phần trăm thông thường.

### Ví dụ 2: Đọc SUMPRODUCT

Giả sử `B3:B7` là số lượng và `C3:C7` là giá đơn vị. Công thức `=SUMPRODUCT(B3:B7,C3:C7)` nhân số lượng của từng dòng với giá cùng dòng, rồi cộng các tích. Trong ví dụ của khóa học, kết quả tổng doanh thu là 655 đô la.

Đây không phải là tổng riêng số lượng nhân tổng riêng giá; cách đó không giữ quan hệ giữa các dòng. Công thức cũng không lấy trung bình. Khi thêm vùng tỷ suất lợi nhuận `D3:D7`, `=SUMPRODUCT(B3:B7,C3:C7,D3:D7)` tính tổng lợi nhuận theo từng sản phẩm nếu D là tỷ lệ lợi nhuận tương ứng.

### Ví dụ 3: Cấu hình bảng tổng hợp

Giả sử cần so sánh doanh thu phim theo năm phát hành. Đặt trường ngày phát hành vào Rows rồi nhóm theo năm; đặt doanh thu phòng vé vào Values và chọn `SUM` để biết tổng doanh thu. Có thể thêm một phép tính `AVERAGE` để biết doanh thu trung bình mỗi phim, hoặc `COUNT` để đếm phim.

Nếu đặt ngày phát hành vào Values thay vì Rows, bảng sẽ không được nhóm theo năm như mong muốn. Filters dùng để giới hạn dữ liệu, chẳng hạn chỉ xét phim doanh thu thấp; bộ lọc không thay thế phép tính tổng hợp ở Values.

## 7. Những lỗi thường gặp

- **COUNT và SUM:** `COUNTIF` đếm số ô thỏa tiêu chí; `SUMIF` cộng các giá trị tương ứng. Chọn theo câu hỏi cần số lượng hay tổng tiền.
- **Một điều kiện và nhiều điều kiện:** `COUNTIF`/`SUMIF` xử lý một điều kiện; `COUNTIFS`/`SUMIFS` ghép nhiều cặp phạm vi và tiêu chí.
- **range và sum_range:** Ở `SUMIF`, `range` là nơi kiểm tra điều kiện; `sum_range` là nơi lấy số để cộng. Hai vùng có thể khác nhau.
- **SUMPRODUCT và nhân tổng:** Hàm nhân các phần tử cùng vị trí rồi cộng, chứ không nhân tổng của hai mảng với nhau.
- **Rows và Columns:** Rows tạo nhóm theo hàng; Columns phân chia kết quả thành các cột. Chọn trường dựa vào cách muốn đọc bảng.
- **Values và Filters:** Values xác định phép đo/tổng hợp; Filters giới hạn phần dữ liệu đưa vào bảng.
- **Tăng trưởng và chênh lệch:** Chênh lệch là số tuyệt đối; tỷ lệ tăng trưởng chia chênh lệch cho giá trị kỳ trước.
- **Định dạng và giá trị:** Nút phần trăm đổi cách hiển thị số; cần bảo đảm công thức đã tính đúng tỷ lệ trước khi định dạng.

## 8. Câu hỏi ôn tập

### Câu 1

Mảng trong bảng tính được hiểu như thế nào?

A. Một tập hợp các giá trị trong các ô  
B. Một kiểu bộ lọc chỉ giữ lại số  
C. Một phép tính chỉ dùng trong SQL  
D. Một tiêu đề của bảng tổng hợp  

**Đáp án:** A. **Giải thích:** Mảng là tập hợp giá trị có thể lấy từ các ô hoặc vùng ô. Bộ lọc và tiêu đề bảng tổng hợp có chức năng khác; đây không phải khái niệm chỉ thuộc SQL.

### Câu 2

Chốt điền (Fill Handle) hữu ích nhất trong tình huống nào?

A. Xóa các hàng trùng lặp  
B. Kéo công thức để áp dụng cho các ô khác  
C. Nhóm ngày thành năm trong bảng tổng hợp  
D. Chuyển văn bản thành ngày  

**Đáp án:** B. **Giải thích:** Chốt điền nằm ở góc dưới bên phải ô được chọn và giúp sao chép công thức hoặc tiếp tục chuỗi. Các lựa chọn còn lại là tác vụ khác.

### Câu 3

Công thức nào đếm số ô trong `A1:A10` có giá trị lớn hơn 50?

A. `=SUMIF(A1:A10,">50")`  
B. `=COUNTIFS(A1:A10,">50",B1:B10,"<20")`  
C. `=COUNTIF(A1:A10,">50")`  
D. `=AVERAGE(A1:A10)`  

**Đáp án:** C. **Giải thích:** `COUNTIF` đếm một vùng theo một tiêu chí. A cộng giá trị; B thêm điều kiện thứ hai và cần vùng B; D tính trung bình.

### Câu 4

Công thức nào cộng các giá trị ở `B1:B10` khi ô tương ứng ở `A1:A10` lớn hơn 50?

A. `=SUMIF(A1:A10,">50",B1:B10)`  
B. `=COUNTIF(A1:A10,">50")`  
C. `=SUMIFS(A1:A10,">50",B1:B10)`  
D. `=MAX(B1:B10)`  

**Đáp án:** A. **Giải thích:** Trong `SUMIF`, vùng A là nơi kiểm tra và vùng B là vùng cộng. B chỉ đếm. C viết sai trật tự đối số của `SUMIFS` và thiếu cặp phạm vi/tiêu chí. D tìm giá trị lớn nhất.

### Câu 5

Công thức nào đếm các hàng mà giá trị cột A lớn hơn 50 đồng thời cột B nhỏ hơn 20?

A. `=COUNTIF(A1:A10,">50",B1:B10,"<20")`  
B. `=SUMIFS(C1:C10,A1:A10,">50",B1:B10,"<20")`  
C. `=COUNTIFS(A1:A10,">50",B1:B10,"<20")`  
D. `=COUNT(A1:A10,B1:B10)`  

**Đáp án:** C. **Giải thích:** `COUNTIFS` ghép nhiều vùng điều kiện và đếm các hàng thỏa tất cả tiêu chí. B cộng vùng C chứ không đếm; A dùng sai tên hàm; D không áp dụng các tiêu chí đã nêu.

### Câu 6

Trong `=SUMIFS(C1:C10,A1:A10,">50",B1:B10,"<20")`, vùng nào được cộng?

A. `A1:A10`  
B. `C1:C10`  
C. `B1:B10`  
D. Không có vùng nào được cộng  

**Đáp án:** B. **Giải thích:** Đối số đầu tiên của `SUMIFS` là `sum_range`, tức vùng cần cộng. A và C là các vùng kiểm tra điều kiện.

### Câu 7

Công thức `=IF(A1>10,"Lớn hơn 10","Nhỏ hơn hoặc bằng 10")` trả về gì khi điều kiện đúng?

A. Giá trị sai  
B. TRUE/FALSE thay cho mọi kết quả  
C. Giá trị của ô A1  
D. Chuỗi “Lớn hơn 10”  

**Đáp án:** D. **Giải thích:** Khi điều kiện `A1>10` đúng, `IF` trả về đối số giá trị đúng. Hàm không tự trả về A1 hay chỉ trả TRUE/FALSE trong ví dụ này.

### Câu 8

Công thức nào tính trung bình các giá trị tháng trong `B2:B11`?

A. `=MIN(B2:B11)`  
B. `=AVERAGE(B2:B11)`  
C. `=COUNTIF(B2:B11,">0")`  
D. `=MAX(B2:B11)`  

**Đáp án:** B. **Giải thích:** `AVERAGE` tính trung bình cộng. `MIN` và `MAX` lần lượt tìm nhỏ nhất và lớn nhất; `COUNTIF` đếm theo điều kiện.

### Câu 9

Một bảng có số lượng trong `B3:B7` và giá đơn vị trong `C3:C7`. Công thức phù hợp để tính tổng doanh thu là gì?

A. `=SUMPRODUCT(B3:B7,C3:C7)`  
B. `=AVERAGE(B3:B7,C3:C7)`  
C. `=COUNTIFS(B3:B7,C3:C7)`  
D. `=MIN(B3:B7,C3:C7)`  

**Đáp án:** A. **Giải thích:** `SUMPRODUCT` nhân số lượng và giá theo từng dòng rồi cộng các tích. Các lựa chọn còn lại không tính tổng doanh thu theo cặp giá trị tương ứng.

### Câu 10

Cần nhóm dữ liệu theo năm phát hành và tính tổng doanh thu phòng vé. Cách đặt trường nào phù hợp?

A. Đặt ngày phát hành trong Filters, doanh thu trong Rows  
B. Đặt doanh thu trong Columns, ngày phát hành trong Values  
C. Đặt ngày phát hành trong Rows, doanh thu trong Values với phép SUM  
D. Đặt cả hai trường trong Filters  

**Đáp án:** C. **Giải thích:** Rows tạo nhóm theo năm từ ngày phát hành; Values chứa trường đo lường và phép tổng hợp doanh thu. Filters chỉ giới hạn dữ liệu, không tạo phép tổng theo năm.

### Câu 11

Trong bảng tổng hợp, khu vực nào chứa trường đo lường và phép tính như SUM, AVERAGE hoặc COUNT?

A. Filters  
B. Values  
C. Rows  
D. Columns  

**Đáp án:** B. **Giải thích:** Values chứa dữ liệu cần tổng hợp. Rows và Columns tổ chức nhóm hiển thị; Filters áp dụng tiêu chí lọc.

### Câu 12

Một nhà phân tích muốn chỉ xem phim có doanh thu dưới 10 triệu đô la trong bảng tổng hợp. Nên dùng khu vực nào?

A. Rows  
B. Values  
C. Columns  
D. Filters  

**Đáp án:** D. **Giải thích:** Filters giới hạn dữ liệu theo tiêu chí đã chọn. Values dùng tính toán, còn Rows và Columns bố trí nhóm dữ liệu.

### Câu 13

Đúng hay sai: Tỷ lệ tăng trưởng được tính bằng chênh lệch giữa kỳ sau và kỳ trước chia cho giá trị kỳ trước.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Công thức là `(giá trị kỳ sau - giá trị kỳ trước) / giá trị kỳ trước`. Chênh lệch đơn thuần chưa phải tỷ lệ tăng trưởng.

### Câu 14

Đúng hay sai: Trong `SUMPRODUCT`, hai mảng được nhân từng ô tương ứng rồi các tích được cộng lại.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đó là cách hoạt động cốt lõi của hàm. Hàm không nhân tổng của mỗi mảng với nhau.

### Câu 15

Nêu điểm khác nhau giữa `COUNTIF` và `SUMIF`.

**Đáp án:** `COUNTIF` đếm số ô đáp ứng một điều kiện. `SUMIF` cộng các giá trị tương ứng với những ô đáp ứng điều kiện đó.

### Câu 16

Nếu bảng tổng hợp cho thấy một năm có nhiều phim nhưng doanh thu trung bình thấp, cần thận trọng thế nào khi diễn giải?

**Đáp án:** Số lượng phim và doanh thu trung bình là hai chỉ số khác nhau; nhiều phim không đồng nghĩa mỗi phim có doanh thu cao. Nên xem cả số phim, tổng doanh thu và trung bình, rồi kiểm tra cách lọc và phạm vi dữ liệu trước khi kết luận.

## 9. Tóm tắt kiến thức

- Mảng là tập hợp giá trị; `SUMPRODUCT` nhân các giá trị theo vị trí tương ứng rồi cộng tích.
- `IF` chọn kết quả dựa trên điều kiện; `AVERAGE`, `MIN`, `MAX` lần lượt tính trung bình, tìm nhỏ nhất và lớn nhất.
- `COUNTIF` và `SUMIF` xử lý một điều kiện; `COUNTIFS` và `SUMIFS` xử lý nhiều điều kiện.
- Chốt điền giúp áp dụng công thức cho nhiều ô; luôn kiểm tra tham chiếu sau khi kéo công thức.
- Trong bảng tổng hợp, Rows và Columns tổ chức nhóm, Values chứa phép đo, Filters giới hạn dữ liệu.
- Chênh lệch tăng trưởng là mức thay đổi tuyệt đối; tỷ lệ tăng trưởng chia chênh lệch cho giá trị kỳ trước.
- Chọn phép tính và cấu phần bảng tổng hợp theo câu hỏi cần trả lời, rồi kiểm tra kết quả trước khi diễn giải.

## 10. Bài học tiếp theo

Tiếp theo, bạn sẽ chuyển từ phép tính trong bảng tính sang toán tử và hàm tính toán trong SQL. Hãy đọc [Tính toán trong SQL: toán tử số học, bí danh, modulo và hàm tổng hợp](../05-tinh-toan-sql-xac-thuc-du-lieu-va-bang-tam/01-toan-tu-so-hoc-va-ham-tong-hop-trong-sql.md).
