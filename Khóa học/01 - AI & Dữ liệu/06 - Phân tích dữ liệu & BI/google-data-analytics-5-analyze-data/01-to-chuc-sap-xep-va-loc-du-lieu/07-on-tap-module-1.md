---
id: "gda-analyze--07"
title: "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa thuật ngữ về tổ chức, sắp xếp và lọc dữ liệu, đồng thời vận dụng chúng qua câu hỏi ôn tập."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sap-xep-du-lieu", "sql"]
objectives:
  - "Giải thích vai trò của tổ chức, sắp xếp và lọc dữ liệu trong phân tích."
  - "So sánh Sort sheet, Sort range, hàm SORT và bộ lọc."
  - "Diễn giải cách ORDER BY, DESC, WHERE và AND tác động đến kết quả truy vấn."
  - "Vận dụng thuật ngữ module để chọn cách xử lý dữ liệu phù hợp."
prerequisites:
  - "Sắp xếp và lọc bằng SQL: ORDER BY, DESC, WHERE và AND"
assessment: true
---

# Ôn tập Module 1: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống lại cách tổ chức dữ liệu, sắp xếp và lọc bằng bảng tính hoặc SQL. Nắm chắc các khác biệt giúp bạn giữ đúng mối liên hệ giữa dữ liệu và tạo ra tập kết quả phù hợp với câu hỏi phân tích.

## 1. Tổng quan

Module 1 bắt đầu từ quy trình phân tích dữ liệu, cách dữ liệu được tổ chức thành bảng, hàng và trường, rồi chuyển sang các thao tác sắp xếp và lọc. Bạn đã gặp công cụ bảng tính như Sort sheet, Sort range và hàm SORT, cùng các mệnh đề SQL như ORDER BY, DESC, WHERE và AND.

Bài ôn này gom các thuật ngữ vào một bản đồ chung, nhấn mạnh những chỗ dễ gây sai lệch, rồi đưa ra câu hỏi để bạn tự kiểm tra. Trọng tâm là hiểu một thao tác làm thay đổi thứ tự, phạm vi hiển thị hay cấu trúc liên kết của dữ liệu như thế nào.

## 2. Mục tiêu học tập

- [ ] Giải thích bốn giai đoạn chính của phân tích dữ liệu và vai trò của tổ chức dữ liệu.
- [ ] Phân biệt sắp xếp toàn bảng, sắp xếp phạm vi và lọc dữ liệu.
- [ ] Đọc truy vấn kết hợp WHERE, AND, ORDER BY và DESC.
- [ ] Chọn công cụ phù hợp với mục tiêu xử lý dữ liệu.

## 3. Kiến thức cần chuẩn bị

Nếu cần xem lại thao tác trong bảng tính, hãy đọc [Sắp xếp trong bảng tính: Sort sheet và Sort range](./04-sap-xep-trong-bang-tinh-sort-sheet-va-sort-range.md) và [Hàm SORT và sắp xếp theo nhiều điều kiện](./05-ham-sort-va-sap-xep-nhieu-dieu-kien.md). Phần SQL được trình bày trong [Sắp xếp và lọc bằng SQL: ORDER BY, DESC, WHERE và AND](./06-sap-xep-va-loc-bang-sql-order-by.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["Phân tích dữ liệu"] --> B["Tổ chức dữ liệu"]
    B --> C["Bảng, hàng và trường"]
    C --> D["Sắp xếp"]
    C --> E["Lọc"]
    D --> F["Sort sheet, Sort range, SORT"]
    E --> G["WHERE và AND"]
    F --> H["Bảng chéo"]
    G --> I["ORDER BY và DESC"]
```

Phân tích dữ liệu hướng đến việc hiểu dữ liệu và trả lời câu hỏi. Tổ chức dữ liệu tốt giúp truy xuất, cập nhật và tái sử dụng dữ liệu thuận lợi hơn.

Sắp xếp tạo thứ tự để so sánh giá trị hoặc nhận ra xu hướng. Lọc chỉ giữ lại những hàng thỏa điều kiện đang quan tâm; nó không đồng nghĩa với sắp xếp.

Trong bảng tính, Sort sheet di chuyển cả hàng để giữ các giá trị liên quan đi cùng nhau. Sort range chỉ tác động lên phạm vi được chọn, nên nếu phạm vi chỉ là một cột, các hàng có thể mất liên kết.

SQL có thể lọc trước bằng WHERE và AND, sau đó sắp xếp kết quả bằng ORDER BY. Bảng chéo phục vụ việc nhóm và tóm tắt dữ liệu theo tiêu chí.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Data analysis** (phân tích dữ liệu) | Quá trình tìm hiểu ý nghĩa dữ liệu đã thu thập bằng cách xem xét dữ liệu theo nhiều cách, nhằm nhận diện xu hướng, mối quan hệ và trả lời câu hỏi. | Xem doanh thu theo thể loại phim để tìm nhóm có kết quả nổi bật. |
| **Organize data** (tổ chức dữ liệu) | Sắp xếp và cấu trúc dữ liệu để dễ quản lý, truy cập và dùng lại. | Đặt ngày phát hành và tên phim trên cùng hàng. |
| **Format and adjust data** (định dạng và điều chỉnh dữ liệu) | Làm sạch, chuẩn hóa hoặc thay đổi cấu trúc, định dạng để dữ liệu phù hợp mục tiêu phân tích. | Chuyển chuỗi biểu diễn giá thành kiểu số trước khi tính toán. |
| **Get input from others** (lấy ý kiến từ người khác) | Thu thập góc nhìn từ người liên quan để cải thiện kết quả phân tích. | Hỏi nhóm phụ trách dữ liệu xem một trường có ý nghĩa gì. |
| **Transform data** (chuyển đổi dữ liệu) | Phân tích dữ liệu để xác định các mối quan hệ quan trọng và hỗ trợ quyết định. | So sánh các nhóm để xác định nơi cần chú ý. |
| **Table** (bảng) | Cấu trúc gồm các hàng và cột, giúp phân loại, tổ chức, truy xuất và cập nhật dữ liệu có hệ thống. | Bảng phim có mỗi hàng là một phim và mỗi cột là một thuộc tính. |
| **Field** (trường) | Cột hoặc thuộc tính mô tả dữ liệu, chẳng hạn tên, ngày tháng hoặc giá trị; mỗi trường có kiểu dữ liệu phù hợp. | `Release_Date` là trường ngày phát hành. |
| **Data type** (kiểu dữ liệu) | Loại giá trị mà một trường lưu trữ, chẳng hạn chuỗi, số nguyên hoặc số thập phân. | Doanh thu cần kiểu số để tính tổng. |
| **Sort** (sắp xếp) | Xếp dữ liệu theo thứ tự có ý nghĩa để dễ đọc, phân tích hoặc trực quan hóa. | Sắp xếp ngày phát hành từ cũ đến mới. |
| **Sort sheet** (sắp xếp toàn bảng) | Sắp xếp toàn bộ bảng theo một cột, giữ các dữ liệu trên cùng hàng đi cùng nhau. | Sắp xếp phim theo ngày phát hành mà tên phim vẫn đúng hàng. |
| **Sort range** (sắp xếp phạm vi) | Sắp xếp một vùng ô được chọn; cần chọn đủ các cột liên quan để không làm sai liên kết giữa các hàng. | Sắp xếp cả vùng tên và ngày, thay vì chỉ riêng cột tên. |
| **SORT function** (hàm SORT) | Hàm bảng tính tạo kết quả được sắp xếp theo cột chỉ định và theo thứ tự tăng hoặc giảm. | `=SORT(A2:D6, 2, TRUE)` sắp xếp phạm vi theo cột thứ hai tăng dần. |
| **Filter** (bộ lọc) | Chỉ hiển thị những hàng thỏa một tiêu chí và ẩn các hàng còn lại khỏi phần đang xem. | Chỉ hiển thị phim thuộc thể loại hài. |
| **Pivot table** (bảng chéo) | Công cụ tóm tắt dữ liệu để nhóm, đếm, tính tổng hoặc trung bình theo tiêu chí; thường hỗ trợ xem xu hướng nhanh. | Nhóm khu nghỉ dưỡng theo bang để so sánh. |
| **ORDER BY** (mệnh đề sắp xếp kết quả) | *"A SQL clause that sorts results returned in a query"* — mệnh đề SQL sắp xếp các kết quả được trả về từ một truy vấn. Mặc định thường là tăng dần. | `ORDER BY Release_Date` sắp xếp theo ngày phát hành. |
| **DESC** (thứ tự giảm dần) | Từ khóa chỉ định thứ tự giảm dần trong mệnh đề ORDER BY. | `ORDER BY Release_Date DESC` đưa ngày mới hơn lên trước. |
| **WHERE** (điều kiện lọc) | Mệnh đề giới hạn các hàng được truy vấn theo điều kiện xác định. | `WHERE Genre = 'Comedy'` lấy phim hài. |
| **AND** (đồng thời thỏa điều kiện) | Toán tử kết hợp điều kiện; một hàng chỉ được giữ khi mọi điều kiện nối bằng AND đều đúng. | Thể loại là hài AND doanh thu lớn hơn ngưỡng đã nêu. |

## 6. Ví dụ minh họa

Giả sử bạn có bảng phim gồm `Title`, `Genre`, `Release_Date` và `Revenue`, và cần xem phim hài có doanh thu trên 300 triệu đô la theo thứ tự mới nhất trước. Truy vấn có thể viết:

```sql
SELECT *
FROM MovieDatabase
WHERE Genre = 'Comedy'
  AND Revenue > 300000000
ORDER BY Release_Date DESC;
```

Đọc truy vấn theo thứ tự: FROM chọn bảng; WHERE và AND giữ lại hàng thỏa cả hai điều kiện; ORDER BY sắp xếp kết quả cuối cùng. DESC đưa ngày mới hơn lên trước. Không dùng OR vì yêu cầu cần đồng thời là phim hài và vượt ngưỡng doanh thu. Không đặt ORDER BY trước WHERE trong cấu trúc truy vấn này vì điều kiện lọc được viết trước phần sắp xếp.

Giả sử bảng tính có cột tên phim và ngày phát hành trên cùng hàng. Muốn sắp theo ngày mà vẫn giữ đúng tên-phim/ngày, hãy dùng Sort sheet hoặc chọn toàn bộ vùng dữ liệu khi dùng Sort range. Chọn riêng cột ngày và sắp xếp nó có thể khiến ngày phim này nằm cạnh tên phim khác; đây là sai lệch dữ liệu, không chỉ là vấn đề hiển thị.

Ví dụ minh họa: `=SORT(A2:D6, 2, TRUE)` sắp phạm vi A2:D6 theo cột thứ hai của phạm vi, tăng dần. Số `2` là vị trí cột trong vùng được đưa vào hàm, không nhất thiết là cột B của toàn trang tính nếu vùng bắt đầu ở cột khác. TRUE biểu thị tăng dần; FALSE biểu thị giảm dần. Nếu cần sắp theo nhiều tiêu chí bằng giao diện, có thể đặt tiêu chí chính trước rồi thêm tiêu chí phụ, chẳng hạn trạng thái lời mời rồi tên khách.

## 7. Những lỗi thường gặp

- **Sort sheet và Sort range:** Sort sheet đưa cả hàng theo cột khóa. Sort range chỉ tác động lên vùng chọn; phạm vi thiếu cột liên quan có thể làm dữ liệu lệch hàng.
- **Sắp xếp và lọc:** Sắp xếp đổi thứ tự; lọc ẩn những hàng không thỏa tiêu chí. Hai thao tác có thể dùng cùng nhau nhưng giải quyết việc khác nhau.
- **Tăng dần và giảm dần:** ORDER BY mặc định tăng dần; DESC mới yêu cầu giảm dần. Trong hàm SORT, TRUE là tăng dần và FALSE là giảm dần.
- **AND và OR:** AND yêu cầu mọi điều kiện cùng đúng. OR chỉ cần ít nhất một điều kiện đúng.
- **Bảng và bảng chéo:** Bảng lưu các bản ghi chi tiết; bảng chéo nhóm và tổng hợp chúng.
- **Trường và kiểu dữ liệu:** Trường là thuộc tính/cột; kiểu dữ liệu quy định loại giá trị phù hợp trong trường đó.
- **Sắp xếp và cấu trúc:** Sắp xếp không tự sửa kiểu dữ liệu hay chất lượng dữ liệu. Giá trị số lưu thành chuỗi có thể không được sắp theo ý nghĩa số học.

## 8. Câu hỏi ôn tập

### Câu 1

Mục tiêu nào phù hợp nhất với phân tích dữ liệu?

A. Chỉ lưu dữ liệu để giữ nguyên hiện trạng  
B. Nhận diện xu hướng, mối quan hệ và trả lời câu hỏi  
C. Xóa mọi giá trị khác nhau trong bảng  
D. Thay đổi dữ liệu cho đến khi có kết quả mong muốn  

**Đáp án:** B. **Giải thích:** Phân tích nhằm hiểu dữ liệu, tìm xu hướng hoặc mối quan hệ và trả lời câu hỏi. Lưu trữ, xóa khác biệt hay ép dữ liệu theo mong muốn không phải mục tiêu phân tích.

### Câu 2

Chọn thứ tự đúng của bốn giai đoạn chính trong ngữ cảnh module.

A. Tổ chức dữ liệu → định dạng và điều chỉnh → lấy ý kiến → chuyển đổi dữ liệu  
B. Chuyển đổi dữ liệu → lấy ý kiến → tổ chức dữ liệu → định dạng  
C. Lấy ý kiến → chuyển đổi → định dạng → tổ chức  
D. Định dạng → chuyển đổi → tổ chức → lấy ý kiến  

**Đáp án:** A. **Giải thích:** Bốn giai đoạn lần lượt là tổ chức, định dạng và điều chỉnh, lấy ý kiến từ người khác, rồi chuyển đổi dữ liệu để nhận ra mối quan hệ có ích.

### Câu 3

Trong bảng dữ liệu, “ngày phát hành” được lưu ở một cột. Cột đó được gọi là gì?

A. Bản ghi  
B. Bảng chéo  
C. Trường  
D. Bộ lọc  

**Đáp án:** C. **Giải thích:** Trường là cột hoặc thuộc tính. Một hàng thường đại diện cho một bản ghi; bảng chéo là công cụ tóm tắt; bộ lọc chọn hàng theo tiêu chí.

### Câu 4

Muốn sắp xếp bảng phim theo ngày phát hành mà tên phim và ngày vẫn nằm cùng hàng, nên chọn cách nào?

A. Chỉ sắp xếp cột ngày trong một vùng riêng  
B. Xóa cột tên phim trước khi sắp xếp  
C. Dùng bộ lọc để đổi thứ tự hàng  
D. Dùng Sort sheet theo cột ngày  

**Đáp án:** D. **Giải thích:** Sort sheet sắp xếp toàn bảng theo cột được chọn và giữ nguyên mối liên hệ giữa các cột trên cùng hàng. Bộ lọc không sắp thứ tự.

### Câu 5

Khi nào Sort range có thể gây ra vấn đề về dữ liệu?

A. Khi vùng chọn chỉ gồm một cột trong khi các cột còn lại chứa thông tin liên quan theo hàng  
B. Khi chọn toàn bộ vùng dữ liệu cần sắp xếp  
C. Khi có hàng tiêu đề và đã đánh dấu hàng tiêu đề  
D. Khi muốn sắp xếp tăng dần  

**Đáp án:** A. **Giải thích:** Sắp riêng một cột có thể làm giá trị trong cột đó lệch khỏi các dữ liệu liên quan. Chọn đầy đủ vùng giúp giữ cả hàng đi cùng nhau.

### Câu 6

Trong `=SORT(A2:D6, 2, TRUE)`, số 2 có ý nghĩa gì?

A. Sắp xếp tối đa hai hàng  
B. Bắt đầu từ hàng thứ hai của trang tính  
C. Sắp xếp theo cột thứ hai trong phạm vi được chỉ định  
D. Chọn thứ tự giảm dần  

**Đáp án:** C. **Giải thích:** Tham số thứ hai chỉ vị trí cột dùng làm khóa sắp xếp bên trong phạm vi. TRUE chỉ thứ tự tăng dần.

### Câu 7

Bạn chỉ muốn xem các hàng có `Genre = 'Comedy'`, không cần thay đổi thứ tự. Thao tác phù hợp là gì?

A. DESC  
B. Bộ lọc hoặc WHERE  
C. Sort sheet  
D. Bảng chéo  

**Đáp án:** B. **Giải thích:** Bộ lọc trong bảng tính hoặc WHERE trong SQL giữ các hàng thỏa điều kiện. DESC chỉ điều khiển chiều sắp xếp.

### Câu 8

Phát biểu nào mô tả đúng ORDER BY?

A. Xóa các hàng không thỏa điều kiện  
B. Chuyển chuỗi thành số  
C. Nhóm dữ liệu và tính tổng theo danh mục  
D. Sắp xếp các kết quả được trả về từ truy vấn  

**Đáp án:** D. **Giải thích:** ORDER BY sắp thứ tự kết quả. Lọc là vai trò của WHERE; chuyển kiểu là thao tác khác; nhóm và tổng hợp gắn với GROUP BY hoặc bảng chéo.

### Câu 9

Trong `ORDER BY Release_Date DESC`, kết quả được sắp theo hướng nào?

A. Ngày mới hơn trước  
B. Ngày cũ hơn trước  
C. Theo tên phim A đến Z  
D. Không có thứ tự xác định  

**Đáp án:** A. **Giải thích:** DESC chỉ định giảm dần, nên với ngày tháng ngày mới hơn thường đứng trước ngày cũ hơn.

### Câu 10

Truy vấn cần lấy phim hài đồng thời có doanh thu trên 300 triệu đô la. Toán tử nào nối hai điều kiện để cả hai đều phải đúng?

A. OR  
B. DESC  
C. AND  
D. SORT  

**Đáp án:** C. **Giải thích:** AND yêu cầu cả thể loại và doanh thu đều thỏa. OR sẽ cho phép chỉ một điều kiện đúng; DESC và SORT dùng cho thứ tự, không kết hợp điều kiện.

### Câu 11

Đúng hay sai: Nếu cột `Price` lưu các giá trị dạng chuỗi văn bản thì mọi phép tính số học trên cột đó chắc chắn hoạt động như với số.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nếu cần phép tính số học, nên bảo đảm cột có kiểu dữ liệu số phù hợp. Chuỗi trông giống số không tự động hoạt động như số trong mọi phép tính.

### Câu 12

Một bảng chéo có thể dùng để làm gì? (Chọn nhiều)

A. Nhóm dữ liệu theo tiêu chí  
B. Tính tổng hoặc trung bình  
C. Thay thế hoàn toàn dữ liệu chi tiết ban đầu trong mọi tình huống  
D. Đếm số mục trong nhóm  

**Đáp án:** A, B, D. **Giải thích:** Bảng chéo hỗ trợ nhóm, đếm và tính tổng hoặc trung bình. Nó tạo bản tóm tắt, không đồng nghĩa dữ liệu chi tiết không còn cần thiết.

### Câu 13

Một nhà phân tích cần xem dữ liệu khu nghỉ dưỡng theo bang, đồng thời muốn nhận ra khác biệt giữa các nhóm. Nêu hai thao tác hoặc công cụ module có thể giúp và giải thích ngắn gọn.

**Đáp án:** Có thể sắp xếp theo bang để các mục có thứ tự dễ đọc, hoặc dùng bảng chéo để nhóm và tóm tắt khu nghỉ dưỡng theo bang. Chọn công cụ tùy việc cần xem từng hàng hay cần bản tổng hợp.

### Câu 14

Trình bày thứ tự các phần chính trong truy vấn lọc phim hài theo doanh thu rồi sắp xếp ngày mới nhất trước.

**Đáp án:** Dùng `FROM` để chọn bảng, `WHERE` để lọc thể loại, `AND` để thêm điều kiện doanh thu, rồi `ORDER BY Release_Date DESC` để sắp kết quả từ ngày mới đến cũ.

## 9. Tóm tắt kiến thức

- Phân tích dữ liệu giúp hiểu dữ liệu, nhận diện xu hướng và trả lời câu hỏi.
- Bốn giai đoạn là tổ chức; định dạng và điều chỉnh; lấy ý kiến; chuyển đổi dữ liệu.
- Bảng gồm hàng và cột; trường là thuộc tính, còn kiểu dữ liệu quy định dạng giá trị phù hợp.
- Sort sheet giữ các giá trị cùng hàng; Sort range chỉ xử lý vùng chọn nên cần chọn đủ cột liên quan.
- Hàm SORT sắp xếp kết quả theo cột và chiều được chỉ định; bộ lọc tập trung vào các hàng thỏa tiêu chí.
- ORDER BY sắp xếp kết quả SQL; DESC yêu cầu giảm dần, WHERE lọc và AND yêu cầu các điều kiện cùng đúng.
- Bảng chéo nhóm, đếm và tổng hợp dữ liệu để dễ quan sát xu hướng.

## 10. Bài học tiếp theo

Tiếp theo, học cách chuẩn hóa dữ liệu để công cụ phân tích hiểu đúng giá trị và kiểu dữ liệu trong [Định dạng đúng dữ liệu: kiểu dữ liệu, CONVERT và khóa giá trị](../02-dinh-dang-ket-hop-du-lieu-va-tim-ho-tro/01-dinh-dang-dung-kieu-du-lieu-va-ham-convert.md).
