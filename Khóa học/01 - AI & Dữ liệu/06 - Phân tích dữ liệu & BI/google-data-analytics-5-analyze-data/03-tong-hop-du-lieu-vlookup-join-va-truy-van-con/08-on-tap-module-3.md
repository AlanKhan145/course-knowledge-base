---
id: "gda-analyze--25"
title: "Ôn tập Module 3: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa cách tổng hợp dữ liệu bằng VLOOKUP, JOIN và truy vấn con, đồng thời vận dụng thuật ngữ SQL để chọn cách kết hợp phù hợp."
order: 8
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql-join", "vlookup"]
objectives:
  - "Giải thích và phân biệt các thuật ngữ tổng hợp dữ liệu, tra cứu và JOIN."
  - "Chọn loại JOIN phù hợp với yêu cầu giữ bản ghi từ một hoặc hai bảng."
  - "Mô tả cách VLOOKUP và truy vấn con kết hợp dữ liệu."
  - "Vận dụng HAVING và CASE để lọc, phân loại kết quả tổng hợp."
prerequisites:
  - "HAVING, CASE và bài toán phân tích kho hàng"
assessment: true
---

# Ôn tập Module 3: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Module này giúp bạn ghép dữ liệu từ nhiều bảng bằng VLOOKUP, JOIN và truy vấn con. Hiểu khóa nối, phạm vi kết quả và thời điểm lọc giúp hạn chế mất dòng hoặc tạo kết quả sai.

## 1. Tổng quan

Trong Module 3, ta chuyển từ việc xem từng bảng riêng lẻ sang kết hợp dữ liệu để trả lời câu hỏi. Bảng tính thường dùng VLOOKUP để tìm một mã trong cột rồi lấy thông tin cùng hàng. SQL dùng JOIN để ghép các hàng dựa trên cột liên quan; truy vấn con giúp tạo một kết quả trung gian cho truy vấn lớn hơn.

Sau khi ghép, ta có thể nhóm dữ liệu, lọc nhóm bằng HAVING, rồi phân loại bằng CASE. Mỗi cách có mục đích riêng: chọn sai loại JOIN có thể làm mất các hàng không khớp; đặt điều kiện lọc sai chỗ có thể loại bỏ dữ liệu trước khi tổng hợp.

Bài ôn này hệ thống hóa thuật ngữ, nhắc lại các điểm dễ nhầm và đưa ra câu hỏi để bạn tự kiểm tra. Hãy chú ý đến yêu cầu “giữ tất cả” hay “chỉ lấy phần khớp”, cũng như việc khóa tra cứu trong bảng tính trước khi sao chép công thức.

## 2. Mục tiêu học tập

- [ ] Giải thích thuật ngữ trọng tâm và nêu ví dụ ngắn.
- [ ] So sánh VLOOKUP với JOIN và các loại JOIN với nhau.
- [ ] Chọn cách dùng truy vấn con, HAVING hoặc CASE cho tình huống phù hợp.
- [ ] Phát hiện lỗi thường gặp về kiểu dữ liệu, phạm vi và điều kiện ghép.

## 3. Kiến thức cần chuẩn bị

Nên ôn lại [VLOOKUP: cú pháp, cách dùng và chuẩn bị dữ liệu trước khi tra cứu](./02-vlookup-cu-phap-va-chuan-bi-du-lieu.md), [JOIN trong SQL: khóa chính, khóa ngoại và bốn loại JOIN](./04-join-trong-sql-khoa-chinh-khoa-ngoai-va-cac-loai-join.md), và [Truy vấn con (subquery): đặt trong SELECT, FROM và WHERE](./06-truy-van-con-trong-select-from-va-where.md). Bài liền trước là [HAVING, CASE và bài toán phân tích kho hàng](./07-having-case-va-bai-toan-phan-tich-kho-hang.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Nhiều nguồn dữ liệu"] --> B["Tổng hợp dữ liệu"]
B --> C["VLOOKUP trong bảng tính"]
B --> D["JOIN trong SQL"]
D --> E["Khóa chính và khóa ngoại"]
D --> F["Truy vấn con"]
F --> G["SELECT, FROM hoặc WHERE"]
D --> H["GROUP BY, HAVING và CASE"]
```

Tổng hợp dữ liệu là mục tiêu chung: đưa các phần dữ liệu liên quan vào một kết quả có ích. VLOOKUP tra cứu theo cột đầu tiên của phạm vi và trả về giá trị từ cột nằm bên phải trong cùng hàng. JOIN ghép hàng theo điều kiện ON, thường dựa trên khóa chính ở bảng này và khóa ngoại ở bảng kia.

INNER JOIN chỉ giữ phần khớp; LEFT JOIN và RIGHT JOIN giữ toàn bộ một phía; FULL OUTER JOIN giữ cả hai phía. Truy vấn con đặt một truy vấn bên trong truy vấn khác, thường cung cấp giá trị hoặc tập hàng để truy vấn ngoài sử dụng. Sau đó GROUP BY tạo nhóm, HAVING lọc nhóm và CASE gán nhãn theo điều kiện.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Absolute reference** (tham chiếu tuyệt đối) | *"A reference within a function that is locked so that rows and columns won’t change if the function is copied"* — tham chiếu ô được cố định để hàng và cột không đổi khi sao chép công thức. | `$A$2` giữ nguyên ô A2 khi kéo công thức. |
| **Aggregation** (sự tổng hợp) | *"The process of collecting or gathering many separate pieces into a whole"* — quá trình thu thập nhiều phần riêng thành một tổng thể. | Gom các mảnh dữ liệu thành một tập hợp. |
| **Aliasing** (đặt bí danh) | *"Temporarily naming a table or column in a query to make it easier to read and write"* — tạm đặt tên cho bảng hoặc cột để truy vấn dễ đọc, dễ viết. | `employees AS e` tạo bí danh `e`. |
| **COUNT DISTINCT** (đếm giá trị khác nhau) | *"A SQL function that only returns the distinct values in a specified range"* — hàm SQL dùng để đếm các giá trị phân biệt trong phạm vi được chỉ định. | `COUNT(DISTINCT department_id)` đếm số mã phòng ban khác nhau. |
| **Data aggregation** (tổng hợp dữ liệu) | *"The process of gathering data from multiple sources and combining it into a single, summarized collection"* — thu thập dữ liệu từ nhiều nguồn và kết hợp thành một tập hợp tóm tắt. | Kết hợp số liệu chiến dịch để so sánh hiệu quả. |
| **INNER JOIN** (ghép trong) | *"A SQL function that returns records with matching values in both tables"* — trả về các hàng có giá trị khớp ở cả hai bảng. | Chỉ hiện nhân viên có mã phòng ban khớp với bảng phòng ban. |
| **JOIN** (phép ghép bảng) | *"A SQL function that is used to combine rows from two or more tables based on a related column"* — kết hợp hàng từ hai bảng trở lên dựa trên cột liên quan. | Ghép đơn hàng với khách hàng theo `customer_id`. |
| **LEFT JOIN** (ghép trái) | *"A SQL function that will return all the records from the left table and only the matching records from the right table"* — giữ mọi hàng bảng trái và hàng khớp từ bảng phải. | Giữ mọi nhân viên, kể cả khi chưa có phòng ban khớp. |
| **LIMIT** (giới hạn số hàng) | *"A SQL clause that specifies the maximum number of records returned in a query"* — mệnh đề quy định số bản ghi tối đa được trả về. | `LIMIT 10` yêu cầu tối đa 10 hàng. |
| **MATCH** (tìm vị trí khớp) | *"A spreadsheet function used to locate the position of a specific lookup value"* — hàm bảng tính dùng để xác định vị trí của giá trị tra cứu. | `MATCH("P-7", A2:A8, 0)` tìm vị trí khớp chính xác của P-7. |
| **OUTER JOIN** (ghép ngoài) | *"A SQL function that combines RIGHT and LEFT JOIN to return all matching records in both tables"* — cách ghép giữ các hàng từ cả hai bảng, kể cả hàng không khớp; phía thiếu được điền NULL. | FULL OUTER JOIN giữ cả nhân viên không có phòng ban và phòng ban chưa có nhân viên. |
| **RIGHT JOIN** (ghép phải) | *"A SQL function that will return all records from the right table and only the matching records from the left."* — giữ mọi hàng bảng phải và các hàng khớp từ bảng trái. | Giữ toàn bộ phòng ban, dù chưa có nhân viên. |
| **Subquery** (truy vấn con) | *"A SQL query that is nested inside a larger query"* — truy vấn SQL nằm bên trong một truy vấn lớn hơn. | Truy vấn con tính trung bình để truy vấn ngoài so sánh từng trạm. |
| **VALUE** (chuyển văn bản số thành số) | *"A spreadsheet function that converts a text string that represents a number to a numeric value"* — hàm bảng tính chuyển chuỗi văn bản biểu diễn số thành giá trị số. | `=VALUE(A2)` chuyển chuỗi số trong A2 thành số để tính toán. |

Một số thuật ngữ bổ sung giúp đọc truy vấn. **VLOOKUP** (tra cứu dọc) tìm giá trị trong cột đầu tiên của phạm vi và trả thông tin ở cột có chỉ số được yêu cầu; `FALSE` chọn khớp chính xác, còn `TRUE` là khớp gần đúng và cần dữ liệu sắp xếp phù hợp. **Primary key** (khóa chính) là cột có giá trị duy nhất trong bảng; **foreign key** (khóa ngoại) là cột tham chiếu đến khóa chính của bảng khác.

**HAVING** lọc các nhóm sau GROUP BY, còn WHERE lọc hàng trước khi nhóm. **CASE** biểu diễn logic điều kiện kiểu nếu/thì để phân loại giá trị, thường dùng các nhánh WHEN/THEN và kết thúc bằng END. Aliasing có thể áp dụng cho tên bảng hoặc tên cột, làm truy vấn gọn hơn mà không đổi dữ liệu gốc.

## 6. Ví dụ minh họa

**Tình huống 1: chọn JOIN để không bỏ sót nhân viên.** Cần danh sách mọi nhân viên kèm tên phòng ban nếu có. Đặt employees bên trái rồi dùng LEFT JOIN departments theo `department_id`. Cách này giữ nhân viên không có mã khớp và cột phòng ban của họ sẽ là NULL. INNER JOIN sai mục tiêu vì loại các hàng không khớp; RIGHT JOIN sẽ ưu tiên giữ phòng ban; FULL OUTER JOIN còn đưa cả phòng ban không có nhân viên vào kết quả.

**Tình huống 2: tính tỷ lệ đơn hàng của từng kho.** Trước hết ghép Warehouse với Orders bằng LEFT JOIN để giữ kho, rồi GROUP BY mã kho và tên kho để đếm đơn. Một truy vấn con đếm tổng số đơn toàn bộ; lấy số của từng kho chia tổng sẽ ra tỷ lệ. CASE gán nhãn theo các ngưỡng, còn HAVING `COUNT(Orders.order_id) > 0` chỉ giữ kho đã xử lý đơn. WHERE không thể thay HAVING để lọc kết quả đếm sau nhóm.

**Tình huống 3: sao chép công thức VLOOKUP.** Khi công thức tra mã sản phẩm bằng một bảng tra cố định được kéo xuống nhiều hàng, hãy cố định phạm vi, chẳng hạn `=VLOOKUP(A2,$F$2:$G$20,2,FALSE)`. `$F$2:$G$20` không dịch chuyển theo hàng, còn A2 có thể đổi thành A3 để tra dòng tiếp theo. Nếu khóa cả A2 tuyệt đối thì mọi hàng sẽ tra cùng một mã; nếu không khóa phạm vi, phạm vi có thể trượt và trả kết quả sai.

## 7. Những lỗi thường gặp

- **Aggregation và data aggregation:** aggregation là khái niệm gom nhiều phần thành một tổng thể; data aggregation nhấn mạnh việc lấy dữ liệu từ nhiều nguồn và tạo tập hợp tóm tắt.
- **INNER JOIN và OUTER JOIN:** INNER chỉ giữ hàng khớp ở hai bên; FULL OUTER giữ hàng của cả hai bên, với NULL ở phía không có cặp tương ứng.
- **LEFT JOIN và RIGHT JOIN:** khác nhau ở bảng được giữ đầy đủ. Đọc thứ tự bảng trong FROM và JOIN trước khi chọn loại.
- **WHERE và HAVING:** WHERE lọc từng hàng trước tổng hợp; HAVING lọc nhóm sau GROUP BY, thường theo điều kiện hàm tổng hợp.
- **Khóa chính và khóa ngoại:** khóa chính định danh duy nhất một hàng trong bảng; khóa ngoại tạo liên kết tham chiếu, thường không duy nhất.
- **VLOOKUP khớp chính xác và gần đúng:** dùng FALSE khi cần đúng mã; TRUE có yêu cầu sắp xếp và có thể trả giá trị gần nhất phù hợp.
- **Số và chuỗi số:** giá trị như `"103"` có thể là văn bản, không tương đương số 103 trong mọi phép tính hay phép ghép. Chuẩn hóa kiểu dữ liệu trước.
- **COUNT DISTINCT và COUNT:** COUNT(DISTINCT cột) đếm giá trị phân biệt; COUNT thông thường có thể đếm nhiều lần các giá trị lặp.

## 8. Câu hỏi ôn tập

### Câu 1

Mục tiêu chính của tổng hợp dữ liệu là gì?

A. Xóa mọi hàng không trùng lặp  
B. Thu thập dữ liệu liên quan và kết hợp thành tập hợp tóm tắt  
C. Đổi tên tất cả cột trong bảng  
D. Chỉ sắp xếp dữ liệu theo thứ tự tăng  

**Đáp án:** B. **Giải thích:** Tổng hợp dữ liệu kết hợp các phần dữ liệu để tạo kết quả có ý nghĩa. A là một thao tác làm sạch có thể cần trong một số trường hợp; C là đặt tên; D là sắp xếp, không phải mục tiêu tổng hợp.

### Câu 2

Bảng employees được đặt bên trái và departments bên phải. Muốn giữ mọi nhân viên, kể cả người không có phòng ban khớp, nên dùng loại nào?

A. INNER JOIN  
B. RIGHT JOIN  
C. LEFT JOIN  
D. CROSS JOIN  

**Đáp án:** C. **Giải thích:** LEFT JOIN giữ toàn bộ bảng trái là employees. INNER JOIN bỏ nhân viên không khớp; RIGHT JOIN ưu tiên giữ departments; CROSS JOIN tạo tổ hợp hàng, không dựa trên điều kiện khớp.

### Câu 3

Một truy vấn cần trả về các hàng có khóa khớp ở cả bảng khách hàng và bảng đơn hàng. Chọn phương án đúng.

A. INNER JOIN  
B. LEFT JOIN  
C. RIGHT JOIN  
D. FULL OUTER JOIN  

**Đáp án:** A. **Giải thích:** INNER JOIN chỉ giữ phần giao nhau theo điều kiện ON. LEFT và RIGHT giữ toàn bộ một phía, còn FULL OUTER giữ cả hàng không khớp.

### Câu 4

Phát biểu nào mô tả đúng khóa ngoại?

A. Cột luôn chứa văn bản  
B. Cột có giá trị duy nhất để định danh hàng trong chính bảng đó  
C. Cột dùng để sắp xếp bảng theo thứ tự  
D. Cột tham chiếu đến khóa chính của bảng khác  

**Đáp án:** D. **Giải thích:** Khóa ngoại tạo liên kết đến khóa chính ở bảng khác. B mô tả khóa chính; A và C không phải định nghĩa khóa ngoại.

### Câu 5

Trong VLOOKUP, đối số cuối FALSE có ý nghĩa gì?

A. Trả về khớp chính xác  
B. Tìm gần đúng trong dữ liệu bất kỳ thứ tự nào  
C. Cố định phạm vi tra cứu  
D. Trả về mọi kết quả trùng khớp  

**Đáp án:** A. **Giải thích:** FALSE yêu cầu khớp chính xác. TRUE dùng khớp gần đúng với điều kiện sắp xếp thích hợp; cố định phạm vi cần dấu `$`; VLOOKUP chỉ trả kết quả khớp đầu tiên.

### Câu 6

Công thức nào khóa phạm vi tra cứu khi kéo xuống các hàng khác?

A. `=VLOOKUP(A2,F2:G20,2,FALSE)`  
B. `=VLOOKUP($A$2,F2:G20,2,FALSE)`  
C. `=VLOOKUP(A2,$F$2:$G$20,2,FALSE)`  
D. `=VLOOKUP(A2,F$2:G20,2,TRUE)`  

**Đáp án:** C. **Giải thích:** Dấu `$` trước cột và hàng cố định toàn bộ phạm vi F2:G20, trong khi A2 vẫn thay đổi theo hàng. A không khóa phạm vi; B khóa ô tìm kiếm thay vì phạm vi; D chỉ khóa một phần phạm vi và dùng khớp gần đúng.

### Câu 7

Một công thức SUM cho kết quả không như mong đợi vì các ô chứa chữ số dưới dạng văn bản. Hàm nào trong bảng tính chuyển chuỗi số thành giá trị số?

A. MATCH  
B. VALUE  
C. TRIM  
D. LIMIT  

**Đáp án:** B. **Giải thích:** VALUE chuyển chuỗi văn bản biểu diễn số thành số. MATCH tìm vị trí, TRIM xử lý khoảng trắng thừa, còn LIMIT là mệnh đề SQL giới hạn số hàng.

### Câu 8

Một bảng tính cần xác định vị trí của mã cần tìm trong một phạm vi. Hàm nào phù hợp?

A. VALUE  
B. COUNT DISTINCT  
C. MATCH  
D. HAVING  

**Đáp án:** C. **Giải thích:** MATCH trả về vị trí của giá trị tra cứu trong phạm vi. VALUE đổi kiểu dữ liệu; COUNT DISTINCT là cách đếm giá trị phân biệt trong SQL; HAVING lọc nhóm SQL.

### Câu 9

Phát biểu nào đúng về truy vấn con?

A. Là truy vấn nằm bên trong truy vấn lớn hơn  
B. Là bí danh đặt cho bảng  
C. Là hàm chỉ dùng để đếm hàng  
D. Là điều kiện nối hai bảng  

**Đáp án:** A. **Giải thích:** Truy vấn con lồng trong truy vấn ngoài và kết quả bên trong có thể được truy vấn ngoài sử dụng. Bí danh là alias; đếm hàng là chức năng COUNT; điều kiện nối thường đặt ở ON.

### Câu 10

Câu hỏi yêu cầu chỉ giữ các phòng ban có hơn một số lượng nhân viên được tính sau GROUP BY. Nên đặt điều kiện ở đâu?

A. SELECT  
B. ON  
C. WHERE  
D. HAVING  

**Đáp án:** D. **Giải thích:** HAVING lọc nhóm sau khi nhóm và tính hàm tổng hợp. WHERE lọc hàng trước GROUP BY; ON quy định điều kiện ghép; SELECT chọn biểu thức đầu ra.

### Câu 11

Một truy vấn cần gán nhãn nhân viên là “Low”, “Medium” hoặc “High” dựa trên điều kiện mức lương. Cấu trúc SQL nào phù hợp?

A. LIMIT  
B. CASE  
C. MATCH  
D. RIGHT JOIN  

**Đáp án:** B. **Giải thích:** CASE biểu diễn các nhánh điều kiện WHEN/THEN và có thể có ELSE. LIMIT giới hạn hàng; MATCH là hàm bảng tính; RIGHT JOIN ghép bảng.

### Câu 12

Phát biểu nào đúng về COUNT DISTINCT? Chọn nhiều.

A. Có thể đếm số mã phòng ban phân biệt  
B. Tương đương với đếm mọi hàng kể cả giá trị lặp  
C. Dùng để chuyển văn bản thành số  
D. Loại tác động đếm lặp của các giá trị giống nhau  

**Đáp án:** A, D. **Giải thích:** COUNT(DISTINCT cột) đếm các giá trị khác nhau và không tính lặp như các giá trị riêng. B mô tả COUNT thông thường theo hàng; C là nhiệm vụ VALUE.

### Câu 13

Đúng hay sai: LEFT JOIN luôn giữ mọi hàng của bảng được viết sau từ khóa JOIN.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** LEFT JOIN giữ mọi hàng của bảng được liệt kê trước LEFT JOIN. Bảng sau JOIN chỉ đóng góp các hàng khớp; nếu không khớp, cột phía đó là NULL.

### Câu 14

Đúng hay sai: LIMIT xác định số bản ghi tối đa mà truy vấn trả về.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** LIMIT giới hạn số hàng tối đa trong kết quả truy vấn. Nó không thay thế điều kiện JOIN hay lọc theo nội dung.

### Câu 15

Một nhà phân tích nhận thấy VLOOKUP trả kết quả đầu tiên dù mã tra cứu xuất hiện nhiều lần. Nêu một hạn chế của hàm và một cách cân nhắc xử lý dữ liệu.

**Đáp án:** VLOOKUP chỉ trả về kết quả khớp đầu tiên, không liệt kê mọi kết quả khớp. Có thể kiểm tra và xử lý bản ghi trùng lặp nếu chúng không nên tồn tại, hoặc chọn cách truy vấn phù hợp để lấy nhiều hàng khi đó là yêu cầu thật.

### Câu 16

Nêu sự khác nhau giữa WHERE và HAVING trong một truy vấn có GROUP BY.

**Đáp án:** WHERE lọc hàng trước khi dữ liệu được nhóm. HAVING lọc các nhóm sau GROUP BY, thường dựa trên kết quả hàm tổng hợp như COUNT.

### Câu 17

Trong một truy vấn có truy vấn con tính giá trị trung bình, phần nào được thực thi trước và kết quả được dùng thế nào?

**Đáp án:** Truy vấn trong cùng được thực thi trước. Kết quả của nó được truy vấn ngoài dùng, chẳng hạn để so sánh từng hàng với giá trị trung bình.

## 9. Tóm tắt kiến thức

- Tổng hợp dữ liệu thu thập và kết hợp dữ liệu liên quan thành một tập hợp tóm tắt để tìm xu hướng, so sánh và hiểu rõ hơn.
- VLOOKUP tra cứu ở cột đầu tiên của phạm vi; dùng FALSE khi cần khớp chính xác và cố định phạm vi bằng `$` khi sao chép công thức.
- JOIN ghép hàng dựa trên cột liên quan; khóa chính định danh hàng, khóa ngoại liên kết đến khóa chính.
- INNER JOIN giữ hàng khớp; LEFT/RIGHT JOIN giữ đầy đủ một phía; FULL OUTER JOIN giữ hàng từ cả hai phía.
- Truy vấn con là truy vấn lồng, thường chạy trước và cung cấp kết quả cho truy vấn ngoài.
- WHERE lọc hàng trước khi nhóm; HAVING lọc nhóm sau GROUP BY; CASE phân loại theo điều kiện.
- MATCH tìm vị trí, VALUE đổi chuỗi số thành số, COUNT DISTINCT đếm giá trị phân biệt, còn LIMIT giới hạn số hàng trả về.

## 10. Bài học tiếp theo

Tiếp tục với [Công thức bảng tính: Fill Handle, tăng trưởng, AVERAGE, MIN, MAX và IF](../04-tinh-toan-trong-bang-tinh-va-bang-tong-hop/01-cong-thuc-fill-handle-tang-truong-average-min-max-va-if.md).
