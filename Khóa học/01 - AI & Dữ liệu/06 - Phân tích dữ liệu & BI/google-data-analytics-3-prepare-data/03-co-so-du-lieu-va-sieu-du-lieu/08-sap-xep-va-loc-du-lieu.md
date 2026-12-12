---
id: "gda-prepare--26"
title: "Sắp xếp và lọc dữ liệu"
description: "Giải thích và thực hành sắp xếp, lọc dữ liệu theo một hoặc nhiều tiêu chí mà vẫn giữ đúng mối liên hệ giữa các cột."
order: 8
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "sap-xep-du-lieu", "loc-du-lieu"]
objectives:
  - "Giải thích mục đích và lợi ích của việc sắp xếp, lọc dữ liệu."
  - "So sánh sắp xếp một cột riêng lẻ với sắp xếp cả bảng."
  - "Thực hiện sắp xếp tăng dần, giảm dần và nhiều tiêu chí trong bảng tính."
  - "Áp dụng bộ lọc để chỉ hiển thị các hàng đáp ứng điều kiện."
prerequisites:
  - "Hàm IMPORTRANGE, IMPORTHTML, IMPORTDATA và các bộ dữ liệu công khai"
assessment: true
---

# Sắp xếp và lọc dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Sắp xếp đưa dữ liệu vào một thứ tự có ý nghĩa; lọc chỉ hiển thị những hàng đáp ứng điều kiện. Dùng đúng phạm vi giúp đọc và phân tích bảng dễ hơn mà không làm sai mối liên hệ giữa các giá trị.

## 1. Tổng quan
Dữ liệu thường được thu thập theo thời điểm hoặc thứ tự nhập, nên chưa chắc thuận tiện để đọc và so sánh. Trong bài này, bạn sẽ học cách sắp xếp và lọc dữ liệu trong bảng tính sau khi đã tìm hiểu các hàm nhập dữ liệu và bộ dữ liệu công khai. Hai thao tác này giúp tập trung vào thông tin liên quan mà không cần xóa các hàng khác. Điểm cần chú ý nhất là sắp xếp phải giữ nguyên cả hàng dữ liệu, nếu không giá trị của các cột có thể bị ghép nhầm với nhau.

## 2. Mục tiêu học tập
- [ ] Giải thích mục đích và lợi ích của việc sắp xếp, lọc dữ liệu.
- [ ] So sánh sắp xếp một cột riêng lẻ với sắp xếp cả bảng.
- [ ] Thực hiện sắp xếp tăng dần, giảm dần và nhiều tiêu chí trong bảng tính.
- [ ] Áp dụng bộ lọc để chỉ hiển thị các hàng đáp ứng điều kiện.

## 3. Kiến thức cần chuẩn bị
Bạn nên biết cấu trúc bảng gồm hàng tiêu đề, hàng dữ liệu và các cột biểu diễn những trường khác nhau. Bài trước, [Hàm IMPORTRANGE, IMPORTHTML, IMPORTDATA và các bộ dữ liệu công khai](./07-ham-nhap-du-lieu-va-bo-du-lieu-cong-khai.md), giúp bạn nhận diện dữ liệu có thể được nhập vào bảng tính từ đâu.

Một hàng thường đại diện cho một đối tượng như đơn hàng hoặc một người; các ô trên hàng ấy cùng mô tả đối tượng đó. Sắp xếp và lọc không thay thế việc hiểu ý nghĩa cột: trước khi thao tác, hãy xác định tiêu đề, loại dữ liệu và phạm vi bảng.

## 4. Thử đoán trước
1. Nếu muốn tìm đơn hàng có giá trị cao nhất, bạn sẽ sắp xếp cột nào và theo chiều nào?
2. Khi sắp xếp tên khách hàng, thông tin ngày đặt hàng có nên đi theo tên không? Vì sao?
3. Bộ lọc có xóa những hàng không đáp ứng điều kiện không?

## 5. Kiến thức cốt lõi

### 5.1. Sắp xếp dữ liệu
**Sort** (sắp xếp dữ liệu) là đặt các giá trị vào một thứ tự có ý nghĩa. Thứ tự có thể tăng dần hoặc giảm dần, theo chữ cái hoặc theo số. Với ngày tháng, sắp xếp tăng dần thường đưa ngày cũ lên trước; với số, tăng dần đưa số nhỏ lên trước. Phần mềm cần nhận diện đúng kiểu dữ liệu để thứ tự phản ánh giá trị thực.

Sắp xếp giúp bảng dễ đọc và hiểu hơn, tạo điều kiện phân tích, đồng thời giúp hình dung và so sánh dữ liệu hiệu quả. Chẳng hạn, xếp doanh thu từ cao xuống thấp làm nổi bật các giá trị lớn. Đây là cách đổi thứ tự hiển thị, không phải cách thay đổi ý nghĩa của dữ liệu.

### 5.2. Sắp xếp một hay nhiều tiêu chí
Bạn có thể sắp xếp toàn bộ bảng, hoặc một cột hay phạm vi riêng lẻ. Khi các cột cùng thuộc một đối tượng dữ liệu, hãy sắp xếp toàn bộ phạm vi dữ liệu để những thông tin trên cùng hàng vẫn đi cùng nhau.

Có thể dùng nhiều tiêu chí theo thứ tự ưu tiên. Ví dụ, sắp xếp theo tên trước, rồi theo ngày sinh. Tên quyết định thứ tự chính; trong nhóm người có cùng tên, ngày sinh quyết định thứ tự phụ.

| Thao tác | Tác dụng | Trường hợp phù hợp |
|---|---|---|
| Sắp xếp cả bảng theo một cột | Đổi thứ tự hàng dựa trên một tiêu chí, giữ các ô của từng hàng đi cùng nhau | Xem đơn hàng theo ngày |
| Sắp xếp cả bảng theo nhiều cột | Áp dụng tiêu chí chính rồi đến tiêu chí phụ | Xếp tên, rồi ngày sinh |
| Sắp xếp một cột riêng | Chỉ đổi thứ tự giá trị trong vùng được chọn | Danh sách độc lập, không liên kết với cột khác |
| Lọc theo điều kiện | Chỉ hiển thị các hàng phù hợp | Xem một khu vực hoặc nhóm trạng thái |

### 5.3. Lọc dữ liệu
**Filter** (lọc dữ liệu) chỉ hiển thị thông tin đáp ứng tiêu chí nhất định. Các hàng không khớp thường tạm ẩn trong chế độ xem, chứ không bị xóa. Bộ lọc đơn giản hóa bảng tính bằng cách ẩn thông tin không cần cho câu hỏi hiện tại, giúp tập trung và làm việc hiệu quả hơn.

Ví dụ, trong bảng bán hàng, bạn có thể lọc để chỉ xem đơn hàng ở Hà Nội hoặc chỉ xem trạng thái “Đang xử lý”. Khi bỏ điều kiện hoặc tắt bộ lọc, các hàng còn lại sẽ xuất hiện lại.

### 5.4. Quy trình thao tác an toàn
Trong Google Sheets hoặc Excel, tên lệnh có thể khác đôi chút theo phiên bản và giao diện. Cách làm chung là kiểm tra bảng và tiêu đề, chọn phạm vi phù hợp, rồi mở nhóm lệnh Dữ liệu để chọn chức năng sắp xếp phạm vi hoặc tạo bộ lọc. Khi sắp xếp nhiều tiêu chí, thêm tiêu chí phụ sau tiêu chí chính. Với bộ lọc, dùng điều khiển ở hàng tiêu đề để chọn giá trị hoặc điều kiện cần xem.

```mermaid
flowchart TD
A["Xác định câu hỏi"] --> B["Kiểm tra tiêu đề và phạm vi"]
B --> C["Chọn sắp xếp hoặc lọc"]
C --> D["Đặt tiêu chí"]
D --> E["Kiểm tra các hàng sau thao tác"]
```

## 6. Giải thích chi tiết
Trước khi sắp xếp, hãy xác định phạm vi bảng có bao gồm hàng tiêu đề hay không. Hàng tiêu đề như “Tên”, “Ngày đặt” và “Giá trị” cần được nhận diện là tiêu đề, không phải dữ liệu thông thường. Nếu tiêu đề bị xếp vào giữa các hàng, việc đọc bảng sẽ khó và có thể khiến bạn chọn nhầm cột ở các thao tác sau.

Sắp xếp theo một cột trong một bảng nhiều cột có thể tạo ra lỗi nghiêm trọng. Giả sử cột tên được xếp lại riêng, nhưng cột email giữ nguyên; tên của người này có thể nằm cạnh email của người khác. Bảng vẫn trông hợp lệ, nhưng mối liên hệ giữa trường đã sai. Vì vậy, nếu các cột cùng mô tả những đối tượng dữ liệu, chọn cả bảng hoặc phạm vi chứa đủ các cột trước khi sắp xếp.

Thứ tự nhiều tiêu chí có ý nghĩa. Nếu chọn ngày làm tiêu chí chính rồi tên làm phụ, kết quả sẽ nhóm theo ngày; tên chỉ sắp xếp trong từng nhóm ngày. Nếu muốn nhóm theo tên trước, hãy đặt tên làm tiêu chí chính. Nhiều bảng tính cũng cho phép chọn chiều tăng hoặc giảm riêng cho từng tiêu chí.

> [!TIP] Mẹo
> Trước khi thao tác, đọc hàng tiêu đề và xác nhận các cột trong phạm vi đều thuộc cùng một bảng. Sau khi sắp xếp, kiểm tra vài hàng để chắc chắn các giá trị liên quan vẫn đi cùng nhau.

Bộ lọc hữu ích khi bạn cần trả lời câu hỏi hẹp mà vẫn muốn giữ toàn bộ dữ liệu. Ví dụ, chỉ xem đơn hàng “Đang xử lý” để kiểm tra công việc tồn đọng. Lọc không đồng nghĩa với xóa; tuy nhiên, khi sao chép hoặc xuất một vùng đang lọc, hãy kiểm tra xem kết quả có gồm hàng bị ẩn hay không, vì hành vi phụ thuộc thao tác và phần mềm.

> [!WARNING] Cảnh báo
> Không sắp xếp riêng một cột trong bảng có các cột liên quan. Dữ liệu giữa các cột có thể lệch hàng, khiến một tên, ngày hoặc số tiền bị gán cho sai đối tượng dữ liệu.

> [!NOTE] Ghi chú
> Sắp xếp thay đổi thứ tự hàng trong phạm vi; lọc thay đổi những hàng đang hiển thị. Cả hai đều khác với xóa dữ liệu.

## 7. Ví dụ minh họa
Giả sử bạn có bảng đơn hàng sau và muốn xem đơn hàng theo khu vực, sau đó theo doanh thu từ cao xuống thấp trong từng khu vực.

| Mã đơn | Khu vực | Ngày | Doanh thu |
|---|---|---|---:|
| DH-103 | Miền Bắc | 2026-04-12 | 240 |
| DH-101 | Miền Nam | 2026-04-10 | 180 |
| DH-104 | Miền Bắc | 2026-04-13 | 310 |
| DH-102 | Miền Nam | 2026-04-11 | 260 |

Thực hiện lần lượt:
1. Nhận diện hàng tiêu đề và bốn cột thuộc cùng một bảng. Chọn phạm vi chứa toàn bộ bảng để mã đơn, khu vực, ngày và doanh thu luôn đi cùng nhau.
2. Mở lệnh sắp xếp phạm vi trong nhóm Dữ liệu. Chọn Khu vực làm tiêu chí chính, theo thứ tự chữ cái tăng dần.
3. Thêm Doanh thu làm tiêu chí phụ, theo thứ tự giảm dần. Tiêu chí phụ được áp dụng trong từng nhóm khu vực.
4. Kiểm tra kết quả: Miền Bắc có DH-104 trước DH-103 vì doanh thu 310 cao hơn 240; Miền Nam có DH-102 trước DH-101 vì 260 cao hơn 180. Các mã đơn và ngày vẫn nằm cùng hàng với doanh thu ban đầu.

Nếu câu hỏi chỉ là “Đang xử lý còn những đơn nào?”, hãy tạo bộ lọc và chọn giá trị trạng thái đó. Các hàng trạng thái khác tạm ẩn. Tắt điều kiện lọc để xem lại toàn bộ bảng.

## 8. Thực hành
Bạn nhận bảng dưới đây và cần (1) xếp ngày từ cũ đến mới, (2) chỉ xem đơn ở khu vực “Miền Trung”.

| Mã đơn | Khu vực | Ngày |
|---|---|---|
| DH-203 | Miền Trung | 2026-05-03 |
| DH-201 | Miền Bắc | 2026-05-01 |
| DH-202 | Miền Trung | 2026-05-02 |

- [ ] Chọn phạm vi nào để mã đơn, khu vực và ngày giữ liên kết?
- [ ] Tiêu chí ngày theo chiều nào để ngày cũ đứng trước?
- [ ] Sau khi sắp xếp, tạo điều kiện lọc nào?
- [ ] Tắt lọc thì các hàng khu vực khác có biến mất khỏi dữ liệu không?

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Chọn cả ba cột gồm hàng tiêu đề, rồi dùng lệnh sắp xếp phạm vi theo Ngày tăng dần. Kết quả lần lượt là DH-201, DH-202, DH-203; mỗi hàng vẫn giữ đúng khu vực. Tạo bộ lọc ở cột Khu vực và chỉ chọn Miền Trung để xem DH-202 và DH-203. DH-201 chỉ bị ẩn trong chế độ lọc, không bị xóa; bỏ lọc sẽ hiển thị lại.
</details>

## 9. Những lỗi thường gặp
- **Nhầm sắp xếp một cột với sắp xếp cả bảng** — cột độc lập có thể tự đổi thứ tự; các trường cùng mô tả đối tượng dữ liệu phải di chuyển theo hàng.
- **Nhầm lọc với xóa** — lọc ẩn hàng không phù hợp trong chế độ xem; xóa loại bỏ dữ liệu khỏi phạm vi.
- **Nhầm tiêu chí chính với tiêu chí phụ** — tiêu chí chính quyết định thứ tự toàn cục; tiêu chí phụ chỉ phân thứ tự trong các nhóm bằng nhau ở tiêu chí trước.
- **Nhầm thứ tự chữ với thứ tự số** — dữ liệu bị lưu dưới dạng văn bản có thể không được xếp theo giá trị số; kiểm tra kiểu dữ liệu khi kết quả bất thường.

## 10. Giải thích bằng lời của bạn
1. Sắp xếp dữ liệu là gì và giúp ích cho việc phân tích ra sao?
2. Vì sao nên chọn cả bảng khi sắp xếp một trường của đối tượng dữ liệu?
3. Hãy mô tả cách tiêu chí phụ hoạt động khi sắp xếp nhiều cột.
4. Bộ lọc thay đổi những gì, và điều gì xảy ra khi bỏ lọc?

## 11. Câu hỏi ôn tập

### Câu 1
Bạn muốn xem doanh thu từ cao xuống thấp trong một bảng đơn hàng gồm mã đơn, ngày và doanh thu. Cách nào phù hợp nhất?

A. Sắp xếp riêng cột doanh thu, giữ nguyên các cột khác  
B. Sắp xếp toàn bộ phạm vi theo doanh thu giảm dần  
C. Lọc cột mã đơn theo thứ tự chữ cái  
D. Xóa các hàng có doanh thu thấp  

**Đáp án:** B. **Giải thích:** B đổi thứ tự các hàng theo doanh thu và giữ thông tin từng đơn đi cùng nhau. A có thể làm lệch dữ liệu; C không sắp xếp theo doanh thu; D xóa dữ liệu thay vì đổi thứ tự.

### Câu 2
Khi sắp xếp tên khách hàng rồi ngày sinh, ngày sinh đóng vai trò gì?

A. Bộ lọc để ẩn tên trùng  
B. Tiêu chí chính quyết định thứ tự của toàn bảng  
C. Tiêu chí phụ dùng để sắp xếp trong nhóm tên trùng  
D. Cột được xóa sau khi sắp xếp  

**Đáp án:** C. **Giải thích:** C mô tả tiêu chí phụ. A là lọc, không phải sắp xếp; B đảo vai trò của hai tiêu chí; D không phải tác dụng của sắp xếp.

### Câu 3
Bộ lọc chỉ hiển thị các hàng có trạng thái “Đang xử lý”. Điều gì thường xảy ra với các hàng trạng thái khác?

A. Chúng bị xóa khỏi bảng  
B. Chúng được chuyển sang trang tính khác  
C. Giá trị trong các hàng bị đổi thành “Đang xử lý”  
D. Chúng tạm ẩn trong chế độ xem  

**Đáp án:** D. **Giải thích:** D là tác dụng thông thường của bộ lọc. A và B không phải thao tác lọc; C làm thay đổi dữ liệu chứ không chỉ giới hạn hiển thị.

### Câu 4
Bạn cần xem các đơn thuộc Miền Trung. Thao tác nào phù hợp?

A. Tạo bộ lọc ở cột khu vực và chọn Miền Trung  
B. Sắp xếp cột mã đơn giảm dần  
C. Sắp xếp riêng cột khu vực trong bảng nhiều cột  
D. Xóa mọi khu vực khác Miền Trung  

**Đáp án:** A. **Giải thích:** A chỉ hiển thị hàng đáp ứng điều kiện mà vẫn giữ dữ liệu. B không lọc khu vực; C có nguy cơ làm lệch các cột; D xóa các hàng khác.

### Câu 5
Những lợi ích nào có thể đạt được khi sắp xếp bảng theo một thứ tự phù hợp? (chọn nhiều)

A. Làm dữ liệu dễ đọc và hiểu hơn  
B. Bảo đảm dữ liệu không còn giá trị thiếu  
C. Hỗ trợ phân tích và so sánh  
D. Tự động sửa mọi lỗi nhập liệu  

**Đáp án:** A, C. **Giải thích:** A và C là lợi ích của việc đặt dữ liệu theo thứ tự có ý nghĩa. B và D là những vấn đề khác; sắp xếp không tự xử lý giá trị thiếu hay lỗi nhập liệu.

### Câu 6
Sắp xếp riêng cột doanh thu trong bảng có mã đơn và ngày luôn an toàn vì chỉ thay đổi thứ tự hiển thị.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** B đúng vì cột riêng có thể bị xáo thứ tự mà các trường liên quan không đi theo, làm sai quan hệ giữa các giá trị. A sai vì thao tác đó không luôn an toàn.

### Câu 7
Một bảng cần xếp theo khu vực trước, sau đó doanh thu giảm dần trong từng khu vực. Bạn nên đặt thứ tự tiêu chí thế nào?

A. Doanh thu giảm dần làm tiêu chí chính, khu vực làm tiêu chí phụ  
B. Chỉ lọc doanh thu, không sắp xếp khu vực  
C. Khu vực làm tiêu chí chính, doanh thu giảm dần làm tiêu chí phụ  
D. Sắp xếp riêng khu vực rồi xóa cột doanh thu  

**Đáp án:** C. **Giải thích:** C tạo nhóm theo khu vực rồi sắp xếp doanh thu trong mỗi nhóm. A ưu tiên doanh thu toàn bảng; B không tạo thứ tự theo khu vực; D loại bỏ thông tin cần dùng.

### Câu 8
Nêu ngắn gọn sự khác nhau giữa sắp xếp và lọc dữ liệu trong bảng tính.

**Đáp án:** Sắp xếp đổi thứ tự các hàng theo tiêu chí; lọc chỉ hiển thị những hàng thỏa điều kiện và thường tạm ẩn các hàng còn lại.

## 12. Tóm tắt kiến thức
- Sắp xếp đặt dữ liệu theo thứ tự chữ cái, số, ngày hoặc tiêu chí phù hợp.
- Sắp xếp giúp bảng dễ đọc, hỗ trợ phân tích và so sánh.
- Với một đối tượng dữ liệu trải trên nhiều cột, hãy sắp xếp toàn bộ phạm vi để không làm lệch dữ liệu.
- Nhiều tiêu chí được áp dụng theo thứ tự: chính trước, phụ tiếp theo.
- Lọc giới hạn hàng đang hiển thị theo điều kiện; bỏ lọc để xem lại phần còn lại.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate — Prepare Data for Exploration (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập Module 3: thuật ngữ và đề kiểm tra](./09-on-tap-module-3.md) để củng cố các khái niệm về cơ sở dữ liệu, siêu dữ liệu, nguồn dữ liệu, sắp xếp và lọc.
